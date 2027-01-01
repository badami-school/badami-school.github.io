// The one model behind both websites: how to reach the data, and the school's calculations.
window.SchoolModel = (function () {
	const TIMEOUT_MS = 15000;
	const CHILDREN_PER_CLASS = 20;

	// getToken returns the signed-in person's token, or nothing for a visitor.
	function connect({ url, key }, getToken = async () => null) {
		async function request(path, { method = 'GET', body, headers = {}, asFile = false } = {}) {
			const token = await getToken();
			let response;
			try {
				response = await fetch(url + path, {
					method,
					body,
					headers: { apikey: key, ...(token ? { Authorization: `Bearer ${token}` } : {}), ...headers },
					signal: AbortSignal.timeout(TIMEOUT_MS)
				});
			} catch {
				throw new Error('Could not reach the school database. Check your internet connection and try again.');
			}
			if (!response.ok) {
				const problem = await response.json().catch(() => ({}));
				const error = new Error(problem.message || 'The database refused this request.');
				error.code = problem.code;
				error.status = response.status;
				throw error;
			}
			if (asFile) return response.blob();
			const text = await response.text();
			return text ? JSON.parse(text) : null;
		}

		const write = (method, table, query, values) => request(`/rest/v1/${table}${query}`, {
			method,
			body: values && JSON.stringify(values),
			headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal' }
		});

		return {
			list: (table, query = '') => request(`/rest/v1/${table}?select=*${query}`),
			add: (table, values) => write('POST', table, '', values),
			// Adds the row, or replaces the one that has the same key.
			put: (table, values) => request(`/rest/v1/${table}`, {
				method: 'POST',
				body: JSON.stringify(values),
				headers: { 'Content-Type': 'application/json', Prefer: 'return=minimal,resolution=merge-duplicates' }
			}),
			change: (table, column, value, values) => write('PATCH', table, `?${column}=eq.${encodeURIComponent(value)}`, values),
			remove: (table, column, value, also = '') => write('DELETE', table, `?${column}=eq.${encodeURIComponent(value)}${also}`),
			// Makes a login or a new password on the server (supabase/functions/make-login).
			makeLogin: (values) => request('/functions/v1/make-login', { method: 'POST', body: JSON.stringify(values), headers: { 'Content-Type': 'application/json' } }),

			// Deletes a login for good. The database allows it only for an admin, and never for their own.
			deleteLogin: (id) => request('/rest/v1/rpc/delete_login', { method: 'POST', body: JSON.stringify({ login: id }), headers: { 'Content-Type': 'application/json' } }),

			// Asks for a code on WhatsApp, or swaps the code for a pass to sign in with (supabase/functions/whatsapp-code).
			whatsappCode: (values) => request('/functions/v1/whatsapp-code', { method: 'POST', body: JSON.stringify(values), headers: { 'Content-Type': 'application/json' } }),

			// Phone alerts (supabase/functions/alert-parents).
			alertKey: () => request('/functions/v1/alert-parents'),
			saveAlertDevice: (endpoint) => request('/rest/v1/rpc/save_alert_device', { method: 'POST', body: JSON.stringify({ device: endpoint }), headers: { 'Content-Type': 'application/json' } }),
			alertParents: (values) => request('/functions/v1/alert-parents', { method: 'POST', body: JSON.stringify(values), headers: { 'Content-Type': 'application/json' } }),

			// Tells staff that something new arrived. It is saved already, so a failed alert is not an error.
			alertStaff: () => request('/functions/v1/alert-parents', { method: 'POST', body: '{"to_staff":true}', headers: { 'Content-Type': 'application/json' } }).catch(() => {}),

			publishedNotices: () => request('/rest/v1/notices?select=id,title,body,kind,notice_date&is_published=is.true&order=notice_date.desc,id.desc&limit=20'),
			publishedStaff: () => request('/rest/v1/staff_members?select=id,full_name,job_title,qualification,experience,about,photo_path&is_published=is.true&order=sort_order,id&limit=100'),
			openJobs: () => request('/rest/v1/job_openings?select=category,title,requirements&is_open=is.true&order=sort_order,id&limit=100'),
			events: (from) => request(`/rest/v1/events?select=title,kind,from_day,to_day&to_day=gte.${from}&order=from_day&limit=20`),
			gallery: () => request('/rest/v1/gallery_photos?select=caption,photo_path&is_published=is.true&order=sort_order,id&limit=60'),
			testimonials: () => request('/rest/v1/testimonials?select=parent_name,words&is_published=is.true&order=sort_order,id&limit=12'),
			siteContent: () => request('/rest/v1/site_content?select=key,value,alt'),
			async settings() {
				const rows = await request('/rest/v1/settings?select=key,value');
				return Object.fromEntries(rows.map((row) => [row.key, row.value]));
			},

			publicPhoto: (path, folder) => request(`/storage/v1/object/public/${folder}/${encodeURIComponent(path)}`, { asFile: true }),
			photoUrl: (path, folder = 'staff-photos') => path ? `${url}/storage/v1/object/public/${folder}/${encodeURIComponent(path)}` : '',
			privatePhoto: (path) => request(`/storage/v1/object/authenticated/class-photos/${encodeURIComponent(path)}`, { asFile: true }),
			addPhoto: (path, blob, folder = 'staff-photos') => request(`/storage/v1/object/${folder}/${encodeURIComponent(path)}`, {
				method: 'POST', body: blob, headers: { 'Content-Type': blob.type }
			}),
			removePhoto: (path, folder = 'staff-photos') => request(`/storage/v1/object/${folder}/${encodeURIComponent(path)}`, { method: 'DELETE' })
		};
	}

	// People without an email address sign in with their phone number. Supabase wants an email address,
	// so the number is turned into one that can never receive mail.
	const PHONE_LOGIN = '@phone.badami-school.invalid';
	const loginEmail = (text) => text.includes('@') ? text.trim().toLowerCase() : text.replace(/\D/g, '').slice(-10) + PHONE_LOGIN;
	const loginName = (email) => email.endsWith(PHONE_LOGIN) ? email.slice(0, -PHONE_LOGIN.length) : email;

	const isConnected = () => Boolean(window.SCHOOL_DATABASE?.url && window.SCHOOL_DATABASE?.key);

	const classesFor = (children) => Math.max(1, Math.ceil(children / CHILDREN_PER_CLASS));

	// Each class needs one teacher and one ayah, so costs rise with the number of children.
	const monthlyCost = (plan, children) => plan.rent + plan.utils + (plan['teacher-sal'] + plan['ayah-sal']) * classesFor(children);

	// The fewest children whose fees cover a year's costs, or null if no number up to 1000 does.
	function breakEven(plan) {
		for (let children = 1; children <= 1000; children++) {
			if (children * plan.fee >= 12 * monthlyCost(plan, children)) return children;
		}
		return null;
	}

	function calculatePlan(plan, today = new Date()) {
		const monthly = monthlyCost(plan, plan.students);
		const fees = plan.students * plan.fee;
		const days = plan['time-legal'] + plan['time-infra'] + plan['time-ops'];
		const opening = new Date(today);
		opening.setDate(opening.getDate() + days);
		return {
			setup: plan.civil + plan.furn + plan.deposit + plan.legal,
			monthly,
			fees,
			yearResult: fees - 12 * monthly,
			breakEven: breakEven(plan),
			days,
			opening
		};
	}

	const rupees = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
	const longDate = (date) => new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

	return { connect, isConnected, loginEmail, loginName, calculatePlan, rupees, longDate };
})();
