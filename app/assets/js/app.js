// The staff website: sign in, then one screen for each job. Hiding a screen here is only for
// convenience. The database's access rules (supabase/migrations) decide what each role can do.
(function () {
	const RANKS = { staff: 1, principal: 2, ceo: 3, admin: 4 };
	const ROLE_NAMES = { staff: 'Staff', principal: 'Principal', ceo: 'CEO', admin: 'Admin' };

	const view = document.getElementById('view');
	const menu = document.getElementById('menu');
	const person = document.getElementById('person');
	const messageBox = document.getElementById('message');

	const { t } = window.SchoolLanguage;

	let auth, data, profile = null;

	// ---- Small helpers for building the page. Text always goes in as text, never as HTML. ----

	function el(tag, attributes = {}, ...children) {
		const element = document.createElement(tag);
		for (const [name, value] of Object.entries(attributes)) {
			if (name.startsWith('on')) element.addEventListener(name.slice(2), value);
			else if (name in element && typeof value !== 'string') element[name] = value;
			else element.setAttribute(name, value);
		}
		element.append(...children.filter((child) => child !== null && child !== undefined));
		return element;
	}

	let messageTimer;
	function say(text, bad = false) {
		messageBox.textContent = text;
		messageBox.className = bad ? 'bad' : '';
		clearTimeout(messageTimer);
		messageTimer = setTimeout(() => { messageBox.textContent = ''; }, 6000);
	}

	// Runs a button's work once at a time, and shows what went wrong.
	function button(text, work, className = 'button small') {
		const element = el('button', { type: 'button', class: className }, text);
		element.addEventListener('click', async () => {
			element.disabled = true;
			try { await work(); } catch (error) { say(error.message, true); }
			element.disabled = false;
		});
		return element;
	}

	// Saves a money record. When the first try was saved but its answer got lost, the database knows the request_id.
	async function saveOnce(table, values, showAgain) {
		try {
			await data.add(table, values);
		} catch (error) {
			if (error.code !== '23505') throw error;
			await showAgain();
			throw new Error('This was saved the first time already, so it was not added again. Check the list below.');
		}
		await showAgain();
		say('Saved.');
	}

	const box = (...children) => el('section', { class: 'box' }, ...children);
	const heading = (title, text) => el('header', {}, el('h2', {}, title), text ? el('p', {}, text) : null);
	const capital = (text) => text.charAt(0).toUpperCase() + text.slice(1);

	function choices(options, selected, attributes = {}) {
		const select = el('select', attributes, ...options.map(([value, label]) => el('option', { value }, label)));
		select.value = selected;
		return select;
	}

	const labelled = (label, input) => el('label', { class: 'field' }, el('span', {}, label), input);

	// Builds a form from a list of fields and gives save() the values as an object.
	function buildForm(fields, record, saveLabel, save) {
		const inputs = {};
		const rows = fields.map((field) => {
			const value = record[field.name] ?? field.start ?? '';
			let input;
			if (field.type === 'checkbox') {
				input = el('input', { type: 'checkbox', checked: Boolean(value) });
				inputs[field.name] = () => input.checked;
				return el('label', { class: 'check' }, input, field.label);
			}
			if (field.type === 'select') input = choices(field.options, value, { name: field.name });
			else if (field.type === 'textarea') input = el('textarea', { name: field.name, rows: field.rows || 4 });
			else input = el('input', { type: field.type || 'text', name: field.name });
			if (field.type !== 'select') input.value = value;
			if (field.max) input.maxLength = field.max;
			if (field.required) input.required = true;
			if (field.asTyped) Object.assign(input, { autocomplete: 'off', autocapitalize: 'none', spellcheck: false });
			if (field.min !== undefined) input.min = field.min;
			inputs[field.name] = () => {
				if (field.type === 'number') return Number(input.value);
				return field.type === 'date' ? input.value || null : input.value.trim();
			};
			return labelled(field.label, input);
		});
		const submit = el('button', { type: 'submit', class: 'button primary small' }, saveLabel);
		const form = el('form', {}, ...rows, submit);
		form.addEventListener('submit', async (event) => {
			event.preventDefault();
			submit.disabled = true;
			try { await save(Object.fromEntries(Object.entries(inputs).map(([name, read]) => [name, read()]))); } catch (error) { say(error.message, true); }
			submit.disabled = false;
		});
		return form;
	}

	const confirmed = (question) => window.confirm(question);

	function saveFile(name, text, type) {
		const link = el('a', { href: URL.createObjectURL(new Blob([text], { type })), download: name });
		link.click();
		setTimeout(() => URL.revokeObjectURL(link.href), 1000);
	}

	function download(name, rows) {
		// A cell that starts with = + - or @ would run as a formula in Excel, so it gets a quote in front.
		const cell = (value) => {
			const text = String(value ?? '');
			return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replaceAll('"', '""')}"`;
		};
		const columns = Object.keys(rows[0]);
		const lines = [columns.map(cell), ...rows.map((row) => columns.map((column) => cell(row[column])))];
		saveFile(name, '\ufeff' + lines.map((line) => line.join(',')).join('\r\n'), 'text/csv');
	}

	// ---- Screens ----

	async function dashboard() {
		const rank = RANKS[profile.role];
		const [checklist, children, marks, messages, enquiries, jobs, backups] = await Promise.all([
			data.list('checklist_items'),
			data.list('students', '&status=eq.active'),
			data.list('attendance', `&day=eq.${today()}&is_present=is.true`),
			data.list('latest_messages', '&from_school=is.false'),
			rank >= 2 ? data.list('enquiries', '&status=eq.new') : [],
			rank >= 2 ? data.list('job_applications', '&status=eq.new') : [],
			rank >= 4 ? data.list('backup_log', '&order=id.desc&limit=100') : null
		]);
		const done = checklist.filter((item) => item.status === 'done').length;
		const tile = (href, number, text) => el('a', { class: 'tile', href }, el('strong', {}, String(number)), text);
		const next = checklist.filter((item) => item.status !== 'done').sort((a, b) => a.sort_order - b.sort_order).slice(0, 3);
		return [
			heading('Dashboard', `Signed in as ${ROLE_NAMES[profile.role]}.`),
			backups && backupReminder(backups),
			await family.alertsBox(showScreen),
			el('div', { class: 'tiles' },
				rank >= 2 ? tile('#enquiries', enquiries.length, 'new admission enquiries') : null,
				rank >= 2 ? tile('#jobs', jobs.length, 'new job applications') : null,
				tile('#students', children.length, 'students'),
				children.length ? tile('#attendance', marks.length, 'marked present today') : null,
				messages.length ? tile('#messages', messages.length, 'messages waiting for an answer') : null,
				tile('#checklist', `${done} of ${checklist.length}`, 'checklist items done')),
			box(el('h3', {}, 'Next on the checklist'), ...(next.length
				? next.map((item) => el('p', {}, el('b', {}, item.title), ` (${item.status})`))
				: [el('p', {}, 'Everything on the checklist is done.')])),
			downloadBox()
		];
	}

	// Enquiries and job applications work the same way: a filter, a list, a status and a note.
	function inbox({ table, title, intro, statuses, describe, fileName, empty, extraButton }) {
		return async function () {
			let records = await data.list(table, '&order=created_at.desc&limit=1000');
			const list = el('div');
			const filter = choices([['', 'All'], ...statuses.map((status) => [status, capital(status)])], '', { 'aria-label': 'Show' });

			function show() {
				const shown = records.filter((record) => !filter.value || record.status === filter.value);
				list.replaceChildren(...(shown.length ? shown.map(row) : [el('p', {}, records.length ? 'Nothing has this status.' : empty)]));
			}

			function row(record) {
				const status = choices(statuses.map((name) => [name, capital(name)]), record.status);
				const note = el('input', { type: 'text', value: record.note, maxlength: '1000' });
				const digits = record.phone.replace(/\D/g, '');
				return el('article', { class: 'record' },
					...describe(record),
					el('p', {}, el('a', { href: `tel:${record.phone.replace(/[^\d+]/g, '')}` }, record.phone), ' · ',
						el('a', { href: `https://wa.me/${digits.length === 10 ? `91${digits}` : digits}`, target: '_blank', rel: 'noopener' }, 'WhatsApp'),
						` · ${SchoolModel.longDate(record.created_at)}`),
					el('div', { class: 'controls' }, labelled('Status', status), labelled('Note', note),
						button('Save', async () => {
							const changes = { status: status.value, note: note.value.trim() };
							await data.change(table, 'id', record.id, changes);
							Object.assign(record, changes);
							say('Saved.');
						}, 'button primary small'),
						extraButton ? extraButton(record, show) : null,
						button('Delete', async () => {
							if (!confirmed('Delete this for good?')) return;
							await data.remove(table, 'id', record.id);
							records = records.filter((other) => other !== record);
							show();
						}, 'button alt small')));
			}

			filter.addEventListener('change', show);
			show();
			return [
				heading(title, intro),
				box(el('div', { class: 'controls' }, labelled('Show', filter),
					button('Download for Excel', async () => {
						if (records.length) download(fileName, records);
						else say('There is nothing to download yet.');
					})), el('hr'), list)
			];
		};
	}

	const enquiries = inbox({
		table: 'enquiries', title: 'Admission Enquiries', intro: 'Sent by parents from the school website.', fileName: 'enquiries.csv',
		statuses: ['new', 'contacted', 'visited', 'admitted', 'closed'], empty: 'No enquiries yet. They appear here when a parent sends the admission form.',
		describe: (record) => [
			el('h4', {}, record.child_name, el('span', { class: 'tag' }, record.class_name)),
			el('p', {}, `Parent: ${record.parent_name}`),
			record.visit_on ? el('p', {}, `Wants to visit on ${SchoolLanguage.date(record.visit_on)}`) : null
		],
		extraButton: (record, show) => record.status === 'admitted' ? null : button('Admit', async () => {
			if (!confirmed(`Add ${record.child_name} to Students?`)) return;
			await data.add('students', { full_name: record.child_name, class_name: record.class_name, parent_name: record.parent_name, phone: record.phone });
			await data.change('enquiries', 'id', record.id, { status: 'admitted' });
			record.status = 'admitted';
			show();
			say('Added to Students. Fill in the birthday, pickup people and health notes there.');
		})
	});

	const jobs = inbox({
		table: 'job_applications', title: 'Job Applications', intro: 'Sent from the Careers page of the school website.', fileName: 'job-applications.csv',
		statuses: ['new', 'interview', 'hired', 'closed'], empty: 'No applications yet. They appear here when someone sends the Careers form.',
		describe: (record) => [
			el('h4', {}, record.full_name, el('span', { class: 'tag' }, record.job_role)),
			record.experience ? el('p', { class: 'keep-lines' }, record.experience) : null
		]
	});

	// Notices, staff profiles and the checklist work the same way: a list, and a form to add or edit.
	function records({ table, order, title, intro, addLabel, empty, fields, describe, editRank = 2, fileName, photo, action, search, photosWith }) {
		return async function () {
			const canEdit = RANKS[profile.role] >= editRank;
			const place = el('div');

			async function showList() {
				const rows = await data.list(table, `&order=${order}`);
				const cards = rows.map(card);
				const find = el('input', { type: 'search', name: 'find' });
				find.addEventListener('input', () => {
					const words = find.value.trim().toLowerCase();
					cards.forEach((one, index) => { one.hidden = !search(rows[index]).toLowerCase().includes(words); });
				});
				place.replaceChildren(box(
					canEdit ? button(addLabel, async () => edit({}), 'button primary small') : null,
					canEdit && fileName && rows.length ? ' ' : null,
					canEdit && fileName && rows.length ? button('Download for Excel', async () => download(fileName, rows)) : null,
					canEdit ? el('hr') : null,
					search && rows.length > 5 ? labelled('Find', find) : null,
					...(rows.length ? cards : [el('p', {}, empty)])));
			}

			const card = (record) => el('article', { class: 'record' }, ...describe(record),
				canEdit ? el('div', { class: 'controls' },
					button('Edit', async () => edit(record)),
					action ? button(action.label, async () => place.replaceChildren(await action.open(record, showList))) : null,
					button('Delete', async () => {
						if (!confirmed('Delete this for good?')) return;
						const photos = photosWith ? await photosWith(record) : [];
						if (record.photo_path) photos.push([record.photo_path, photo.folder]);
						try {
							await data.remove(table, 'id', record.id);
						} catch (error) {
							if (error.code !== '23503') throw error;
							throw new Error('This child has fee records, so it cannot be deleted. Change the status to Left instead.');
						}
						const results = await Promise.allSettled(photos.map(([path, folder]) => data.removePhoto(path, folder)));
						await showList();
						if (results.some((result) => result.status === 'rejected')) throw new Error('Deleted, but a photo is still in the storage. Tell the person who looks after the app.');
					}, 'button alt small')) : null);

			function edit(record) {
				const file = photo ? el('input', { type: 'file', accept: 'image/*' }) : null;
				const form = buildForm(fields, record, 'Save', async (values) => {
					if (photo?.required && !record.photo_path && !file.files[0]) throw new Error('Choose a photo first.');
					if (file?.files[0]) {
						const small = await smallPhoto(file.files[0], photo.width, photo.height);
						values.photo_path = photoName(small);
						await data.addPhoto(values.photo_path, small, photo.folder);
						if (record.photo_path) await data.removePhoto(record.photo_path, photo.folder).catch(() => {});
					}
					if (record.id) await data.change(table, 'id', record.id, values);
					else await data.add(table, values);
					say('Saved.');
					await showList();
				});
				if (file) form.lastChild.before(labelled(record.photo_path ? 'New photo (leave empty to keep the old one)' : 'Photo', file));
				form.append(' ', button('Cancel', showList, 'button alt small'));
				place.replaceChildren(box(form));
			}

			await showList();
			return [heading(title, intro), place];
		};
	}

	const published = { name: 'is_published', label: 'Show on the school website', type: 'checkbox', start: false };
	const hiddenTag = (record) => record.is_published ? null : el('span', { class: 'tag' }, 'Hidden');

	const notices = records({
		table: 'notices', order: 'notice_date.desc,id.desc', title: 'Notices', intro: 'Shown on the Notices page of the school website.',
		addLabel: 'Add Notice', empty: 'No notices yet.',
		fields: [
			{ name: 'title', label: 'Title', max: 150, required: true },
			{ name: 'body', label: 'Text', type: 'textarea', max: 3000, required: true },
			{ name: 'kind', label: 'Kind', type: 'select', start: 'info', options: [['info', 'News'], ['event', 'Event'], ['urgent', 'Urgent']] },
			{ name: 'notice_date', label: 'Date', type: 'date', required: true, start: new Date().toLocaleDateString('en-CA') },
			published
		],
		describe: (record) => [
			el('h4', {}, record.title, hiddenTag(record)),
			el('p', {}, SchoolModel.longDate(`${record.notice_date}T00:00:00`)),
			el('p', { class: 'keep-lines' }, record.body)
		]
	});

	// Cuts the photo to the shape the page needs and makes it small, so parents on slow phones do not
	// download a huge file.
	async function smallPhoto(file, width, height) {
		let picture;
		try { picture = await createImageBitmap(file); } catch { throw new Error('This picture could not be opened. Try a JPG or PNG photo.'); }
		const scale = Math.max(width / picture.width, height / picture.height);
		const [cutWidth, cutHeight] = [width / scale, height / scale];
		const canvas = el('canvas', { width, height });
		canvas.getContext('2d').drawImage(picture, (picture.width - cutWidth) / 2, (picture.height - cutHeight) / 2, cutWidth, cutHeight, 0, 0, width, height);
		const save = (type) => new Promise((resolve) => { canvas.toBlob(resolve, type, 0.8); });
		// WebP is smaller. A browser that cannot make it answers with a large PNG, and then JPEG is better.
		const webp = await save('image/webp');
		return webp?.type === 'image/webp' ? webp : save('image/jpeg');
	}

	const photoName = (blob) => `${crypto.randomUUID()}.${blob.type === 'image/webp' ? 'webp' : 'jpg'}`;

	// Keeps the whole picture and only makes it smaller.
	async function fitPhoto(file) {
		const picture = await createImageBitmap(file).catch(() => { throw new Error('This picture could not be opened. Try a JPG or PNG photo.'); });
		const scale = Math.min(1, 1200 / Math.max(picture.width, picture.height));
		return smallPhoto(file, Math.round(picture.width * scale), Math.round(picture.height * scale));
	}

	const staff = records({
		table: 'staff_members', order: 'sort_order,id', title: 'Staff Profiles', intro: 'Parents see these on the Our Staff page. Ask each person before you publish their name and photo.',
		addLabel: 'Add Person', empty: 'No profiles yet. Add the first person when they join.',
		fields: [
			{ name: 'full_name', label: 'Name', max: 100, required: true },
			{ name: 'job_title', label: 'Job, such as Nursery Teacher', max: 100, required: true },
			{ name: 'qualification', label: 'Qualification', max: 200 },
			{ name: 'experience', label: 'Experience', max: 200 },
			{ name: 'about', label: 'A few lines for parents', type: 'textarea', max: 1000 },
			{ name: 'sort_order', label: 'Position in the list (1 comes first)', type: 'number', start: 100, min: 0, required: true },
			published
		],
		describe: (record) => [
			el('h4', {}, record.full_name, hiddenTag(record)),
			el('p', {}, [record.job_title, record.qualification, record.experience].filter(Boolean).join(' · ')),
			el('p', {}, record.photo_path ? 'Has a photo' : 'No photo')
		],
		photo: { folder: 'staff-photos', width: 480, height: 480 }
	});

	const gallery = records({
		table: 'gallery_photos', order: 'sort_order,id', title: 'Gallery', intro: 'Shown on the About page. Everyone can see these, so ask the parents of every child in the photo first.',
		addLabel: 'Add Photo', empty: 'No photos yet. The gallery stays hidden until you publish the first one.',
		fields: [
			{ name: 'caption', label: 'What the photo shows', max: 150, required: true },
			{ name: 'sort_order', label: 'Position (1 comes first)', type: 'number', start: 100, min: 0, required: true },
			published
		],
		describe: (record) => [
			el('h4', {}, record.caption, hiddenTag(record)),
			el('img', { class: 'photo-preview', src: data.photoUrl(record.photo_path, 'gallery'), alt: '', width: '1200', height: '800' })
		],
		photo: { folder: 'gallery', width: 1200, height: 800, required: true }
	});

	const testimonials = records({
		table: 'testimonials', order: 'sort_order,id', title: 'Parents\' Words', intro: 'Shown on the home page. Use only what a parent really said, and ask before you publish it.',
		addLabel: 'Add Words', empty: 'Nothing yet. This part of the home page stays hidden until you publish the first one.',
		fields: [
			{ name: 'words', label: 'What the parent said', type: 'textarea', max: 600, required: true },
			{ name: 'parent_name', label: 'Name, such as Mother of Meena, LKG', max: 100, required: true },
			{ name: 'sort_order', label: 'Position (1 comes first)', type: 'number', start: 100, min: 0, required: true },
			published
		],
		describe: (record) => [el('h4', {}, record.parent_name, hiddenTag(record)), el('p', { class: 'keep-lines' }, record.words)]
	});

	const events = records({
		table: 'events', order: 'from_day.desc', title: 'Calendar', intro: 'Events and holidays. Shown on the Notices page and in the parents\' app.',
		addLabel: 'Add Date', empty: 'The calendar is empty.',
		fields: [
			{ name: 'title', label: 'What happens', max: 150, required: true },
			{ name: 'kind', label: 'Kind', type: 'select', start: 'event', options: [['event', 'Event'], ['holiday', 'Holiday, school is closed']] },
			{ name: 'from_day', label: 'First day', type: 'date', required: true },
			{ name: 'to_day', label: 'Last day', type: 'date', required: true }
		],
		describe: (record) => [
			el('h4', {}, record.title, el('span', { class: 'tag' }, capital(record.kind))),
			el('p', {}, record.from_day === record.to_day ? SchoolLanguage.date(record.from_day) : `${SchoolLanguage.date(record.from_day)} - ${SchoolLanguage.date(record.to_day)}`)
		]
	});

	const openings = records({
		table: 'job_openings', order: 'sort_order,id', title: 'Job Openings', intro: 'Shown on the Careers page, grouped by category.',
		addLabel: 'Add Job', empty: 'No jobs yet.',
		fields: [
			{ name: 'category', label: 'Category, such as Teaching. Use the same words to group jobs together.', max: 50, required: true },
			{ name: 'title', label: 'Job', max: 100, required: true },
			{ name: 'requirements', label: 'What you are looking for', type: 'textarea', max: 500 },
			{ name: 'sort_order', label: 'Position in the list (lowest comes first)', type: 'number', start: 100, min: 0, required: true },
			{ name: 'is_open', label: 'Show on the school website', type: 'checkbox', start: true }
		],
		describe: (record) => [
			el('h4', {}, record.title, el('span', { class: 'tag' }, record.category), record.is_open ? null : el('span', { class: 'tag' }, 'Hidden')),
			record.requirements ? el('p', { class: 'keep-lines' }, record.requirements) : null
		]
	});

	const CLASSES = ['Nursery', 'LKG', 'UKG'].map((name) => [name, name]);
	const today = () => new Date().toLocaleDateString('en-CA'); // Year-month-day, in local time.

	const students = records({
		table: 'students', order: 'status,class_name,full_name', title: 'Students', intro: 'Private records. Parents see only their own child, in their own app.',
		addLabel: 'Add Student', empty: 'No students yet. Admit one from Enquiries, or add one here.', fileName: 'students.csv',
		fields: [
			{ name: 'full_name', label: 'Child\'s name', max: 100, required: true },
			{ name: 'birth_date', label: 'Birthday', type: 'date' },
			{ name: 'class_name', label: 'Class. When the child moves up, change it here. The parents keep the photos of the old class.', type: 'select', start: 'Nursery', options: CLASSES },
			{ name: 'parent_name', label: 'Parent\'s name', max: 100, required: true },
			{ name: 'phone', label: 'Phone number', type: 'tel', max: 20, required: true },
			{ name: 'other_contact', label: 'Another person to call in an emergency', max: 200 },
			{ name: 'pickup_people', label: 'Who may take the child home', max: 300 },
			{ name: 'health_notes', label: 'Allergies and health notes', type: 'textarea', max: 1000 },
			{ name: 'consent_by', label: 'Parent who signed that the school may keep these details', max: 100 },
			{ name: 'consent_on', label: 'Signed on', type: 'date' },
			{ name: 'photo_ok', label: 'Parents agree to photos in class updates', type: 'checkbox', start: false },
			{ name: 'admitted_on', label: 'Joined on', type: 'date', required: true, start: today() },
			{ name: 'status', label: 'Status', type: 'select', start: 'active', options: [['active', 'Active'], ['left', 'Left the school']] }
		],
		describe: (record) => [
			el('h4', {}, record.full_name, el('span', { class: 'tag' }, record.class_name), record.status === 'left' ? el('span', { class: 'tag' }, 'Left') : null),
			el('p', {}, `Parent: ${record.parent_name} · `, el('a', { href: `tel:${record.phone.replace(/[^\d+]/g, '')}` }, record.phone)),
			record.birth_date ? el('p', {}, `Birthday: ${SchoolModel.longDate(`${record.birth_date}T00:00:00`)}`) : null,
			record.other_contact ? el('p', {}, `Emergency: ${record.other_contact}`) : null,
			record.pickup_people ? el('p', {}, `May take the child home: ${record.pickup_people}`) : null,
			record.health_notes ? el('p', { class: 'keep-lines' }, el('b', {}, 'Health: '), record.health_notes) : null,
			el('p', {}, record.consent_by && record.consent_on ? `Consent: ${record.consent_by}, ${SchoolLanguage.date(record.consent_on)}` : el('span', { class: 'tag waiting' }, 'No signed consent yet')),
			el('p', {}, record.photo_ok ? 'Photos: parents agreed' : 'Photos: parents have not agreed')
		],
		search: (record) => `${record.full_name} ${record.parent_name} ${record.phone} ${record.class_name}`,
		// The updates about a child are deleted with the child, so their photos must go too.
		photosWith: async (record) => (await data.list('updates', `&student_id=eq.${record.id}&photo_path=neq.`)).map((update) => [update.photo_path, 'class-photos']),
		action: { label: 'Parents\' Login', open: (record, back) => schoolDay.parentLogin(record, back) }
	});

	async function attendance() {
		const place = el('div');
		const day = el('input', { type: 'date', max: today() });
		day.value = today();
		const group = choices(CLASSES, 'Nursery', { 'aria-label': 'Class' });

		async function showList() {
			const [chosenDay, chosenClass] = [day.value, group.value];
			if (!chosenDay) return;
			const [children, marks, absences, notes] = await Promise.all([
				data.list('students', `&status=eq.active&class_name=eq.${chosenClass}&admitted_on=lte.${chosenDay}&order=full_name`),
				data.list('attendance', `&day=eq.${chosenDay}&limit=1000`),
				data.list('absences', `&from_day=lte.${chosenDay}&to_day=gte.${chosenDay}&limit=1000`),
				data.list('morning_notes', `&day=eq.${chosenDay}&limit=1000`)
			]);
			if (day.value !== chosenDay || group.value !== chosenClass) return; // Something else was chosen meanwhile.
			const marked = new Map(marks.map((mark) => [mark.student_id, mark]));
			const reasons = new Map(absences.map((absence) => [absence.student_id, absence.reason]));
			const mornings = new Map(notes.map((note) => [note.student_id, [...note.signs.map((sign) => family.SIGNS[sign]), note.words].filter(Boolean).join(', ')]));
			const saved = children.some((child) => marked.has(child.id));
			const ticks = children.map((child) => el('input', { type: 'checkbox', checked: marked.get(child.id)?.is_present ?? !reasons.has(child.id) }));
			const count = el('p');
			const showCount = () => { count.textContent = `${ticks.filter((tick) => tick.checked).length} of ${children.length} present`; };
			ticks.forEach((tick) => tick.addEventListener('change', showCount));
			showCount();
			place.replaceChildren(box(...(children.length ? [
				el('p', {}, saved ? 'Attendance is saved for this day. You can still correct it.' : 'Not saved yet. Remove the tick for each child who is absent.'),
				...children.map((child, index) => el('label', { class: 'check' }, ticks[index], child.full_name, reasons.has(child.id) ? el('span', { class: 'tag' }, `Parents: ${reasons.get(child.id)}`) : null,
					mornings.has(child.id) ? el('span', { class: 'tag waiting' }, `This morning: ${mornings.get(child.id)}`) : null)),
				count,
				button('Save Attendance', async () => {
					await data.put('attendance', children.map((child, index) => ({ student_id: child.id, day: chosenDay, is_present: ticks[index].checked })));
					await showList();
					say('Saved.');
				}, 'button primary')
			] : [el('p', {}, 'No students in this class on this day.')])));
			if (saved && chosenDay === today()) place.append(goingHome(children.filter((child) => marked.get(child.id)?.is_present), marked, showList));
		}

		// Records who took each child home. Parents see it at once.
		function goingHome(children, marked, refresh) {
			const waiting = children.filter((child) => !marked.get(child.id).picked_up_at);
			const gone = children.filter((child) => marked.get(child.id).picked_up_at);
			const picker = choices(waiting.map((child) => [String(child.id), child.full_name]), String(waiting[0]?.id), { name: 'going-home' });
			const person = el('input', { type: 'text', name: 'picked-up-by', maxlength: '100' });
			const allowed = el('p', { class: 'hint' });
			const chosen = () => waiting.find((child) => String(child.id) === picker.value);
			const showAllowed = () => {
				allowed.textContent = chosen().pickup_people ? `May take the child home: ${chosen().parent_name}, ${chosen().pickup_people}` : `Only ${chosen().parent_name} is on record. Call before you let anyone else take the child.`;
			};
			picker.addEventListener('change', showAllowed);
			if (waiting.length) showAllowed();
			return box(el('h3', {}, 'Going home'), ...(waiting.length ? [
				el('div', { class: 'controls' }, labelled('Child', picker), labelled('Taken home by', person), button('Gone Home', async () => {
					if (!person.value.trim()) throw new Error('Write who took the child home.');
					await data.put('attendance', [{ student_id: chosen().id, day: today(), is_present: true, picked_up_at: new Date().toISOString(), picked_up_by: person.value.trim() }]);
					await refresh();
				}, 'button primary small')), allowed] : [el('p', {}, 'Every child has gone home.')]),
				...gone.map((child) => el('p', {}, `${child.full_name}: ${SchoolLanguage.clock(marked.get(child.id).picked_up_at)} with ${marked.get(child.id).picked_up_by}`)));
		}

		const refresh = () => showList().catch((error) => say(error.message, true));
		day.addEventListener('change', refresh);
		group.addEventListener('change', refresh);
		await showList();
		return [heading('Attendance'), box(el('div', { class: 'controls' }, labelled('Day', day), labelled('Class', group))), place];
	}

	async function fees() {
		const place = el('div');
		const due = (row) => Number(row.charged) - Number(row.paid);

		async function showList() {
			const [children, balances] = await Promise.all([data.list('students', '&order=class_name,full_name'), data.list('fee_balances')]);
			const known = new Map(balances.map((row) => [row.id, row]));
			const rows = children.map((child) => ({ ...child, ...(known.get(child.id) || { charged: 0, paid: 0 }) }))
				.filter((row) => row.status === 'active' || due(row) !== 0);
			const total = rows.reduce((sum, row) => sum + Math.max(0, due(row)), 0);
			place.replaceChildren(
				el('div', { class: 'tiles' }, el('div', { class: total ? 'tile bad' : 'tile' }, el('strong', {}, SchoolModel.rupees(total)), 'still to be paid')),
				box(
					rows.length ? button('Download for Excel', async () => download('fees.csv', rows.map((row) => ({ child: row.full_name, class: row.class_name, parent: row.parent_name, phone: row.phone, charged: row.charged, paid: row.paid, due: due(row) })))) : null,
					...(rows.length ? rows.map((row) => el('article', { class: 'record' },
						el('h4', {}, row.full_name, el('span', { class: 'tag' }, row.class_name)),
						el('p', {}, `Fees ${SchoolModel.rupees(row.charged)} · Paid ${SchoolModel.rupees(row.paid)} · `, el('b', {}, due(row) < 0 ? `Paid ${SchoolModel.rupees(-due(row))} extra` : `Due ${SchoolModel.rupees(due(row))}`)),
						button('Open', async () => showChild(row)), ' ',
						due(row) > 0 ? el('a', { class: 'button alt small', target: '_blank', rel: 'noopener', href: schoolDay.whatsappLink(row.phone, `Namaste ${row.parent_name}. ${SchoolModel.rupees(due(row))} of the school fees for ${row.full_name} is still to be paid. If you have already paid, please tell us. Thank you, Elite Pre-School, Badami.`) }, 'Remind on WhatsApp') : null)) : [el('p', {}, 'No students yet. Add them on the Students page.')])));
		}

		async function showChild(child) {
			const [entries, deleted] = await Promise.all([data.list('fee_entries', `&student_id=eq.${child.id}&order=entry_date.desc,id.desc`),
				data.list('deleted_money', `&student_id=eq.${child.id}&order=id.desc`)]);
			const requestId = crypto.randomUUID();
			const sum = (kind) => entries.filter((entry) => entry.kind === kind).reduce((total, entry) => total + Number(entry.amount), 0);
			const form = buildForm([
				{ name: 'kind', label: 'What to add', type: 'select', start: 'payment', options: [['payment', 'Payment received'], ['charge', 'Fee to be paid']] },
				{ name: 'amount', label: 'Amount (₹)', type: 'number', min: 1, required: true },
				{ name: 'entry_date', label: 'Date', type: 'date', required: true, start: today() },
				{ name: 'method', label: 'Paid by (for a payment)', type: 'select', start: '', options: [['', '-'], ...['Cash', 'UPI', 'Bank transfer', 'Cheque'].map((name) => [name, name])] },
				{ name: 'note', label: 'Note, such as Term 1', max: 200 }
			], {}, 'Add', async (values) => {
				if (values.kind === 'payment' && !values.method) throw new Error('Choose how it was paid.');
				if (values.kind === 'charge') values.method = '';
				await saveOnce('fee_entries', { ...values, student_id: child.id, request_id: requestId }, () => showChild(child));
			});
			place.replaceChildren(
				el('p', {}, button('Back to All Students', showList, 'button alt small')),
				box(el('h3', {}, child.full_name), el('p', {}, `Fees ${SchoolModel.rupees(sum('charge'))} · Paid ${SchoolModel.rupees(sum('payment'))} · `, el('b', {}, `Due ${SchoolModel.rupees(sum('charge') - sum('payment'))}`)), el('hr'), form),
				box(el('h3', {}, 'History'), ...(entries.length ? entries.map((entry) => el('article', { class: 'record' },
					el('p', {}, el('b', {}, `${entry.kind === 'payment' ? 'Paid' : 'Fee'} ${SchoolModel.rupees(entry.amount)}`), ` · ${SchoolModel.longDate(`${entry.entry_date}T00:00:00`)}`, entry.method ? ` · ${entry.method}` : '', entry.note ? ` · ${entry.note}` : '', entry.recorded_by ? ` · written by ${entry.recorded_by}` : ''),
					entry.kind === 'payment' ? button('Receipt', async () => showReceipt(child, entry)) : null, ' ',
					RANKS[profile.role] >= 3 ? button('Delete', async () => {
						if (!confirmed('Delete this entry for good?')) return;
						await data.remove('fee_entries', 'id', entry.id);
						await showChild(child);
					}, 'button alt small') : null)) : [el('p', {}, 'Nothing yet. Start by adding the fee to be paid.')])), schoolDay.deletedMoney(deleted) || '');
		}

		function showReceipt(child, entry) {
			place.replaceChildren(family.receipt(child, entry),
				el('p', {}, button('Print or Save as PDF', async () => window.print(), 'button primary small'), ' ', button('Back', async () => showChild(child), 'button alt small')));
		}

		await showList();
		return [heading('Fees', 'Record what each family has to pay and what it has paid.'), place];
	}

	const checklist = records({
		table: 'checklist_items', order: 'sort_order,id', title: 'Checklist', intro: 'Finish one phase before starting the next.',
		addLabel: 'Add Item', empty: 'The checklist is empty.',
		fields: [
			{ name: 'phase', label: 'Phase', max: 50, required: true },
			{ name: 'title', label: 'What to do', max: 150, required: true },
			{ name: 'instructions', label: 'Details', type: 'textarea', max: 1000 },
			{ name: 'status', label: 'Status', type: 'select', start: 'pending', options: [['pending', 'Pending'], ['in progress', 'In progress'], ['done', 'Done']] },
			{ name: 'sort_order', label: 'Position in the list', type: 'number', start: 100, min: 0, required: true }
		],
		describe: (record) => [
			el('h4', {}, `${record.phase}: ${record.title}`, el('span', { class: 'tag' }, capital(record.status))),
			record.instructions ? el('p', { class: 'keep-lines' }, record.instructions) : null
		]
	});

	async function documents() {
		const files = await data.list('documents', '&order=sort_order');
		const place = el('div');
		const canEdit = RANKS[profile.role] >= 3;

		function show(file) {
			const body = el('div', { class: 'document' });
			body.innerHTML = DOMPurify.sanitize(marked.parse(file.body));
			body.querySelectorAll('table').forEach((table) => table.classList.add('alt'));
			place.replaceChildren(box(el('h2', {}, file.title), body, canEdit ? button('Edit', async () => edit(file)) : null));
		}

		function edit(file) {
			const form = buildForm([
				{ name: 'title', label: 'Title', max: 100, required: true },
				{ name: 'body', label: 'Text. ## makes a heading and **bold** makes bold.', type: 'textarea', rows: 20, max: 50000 }
			], file, 'Save', async (values) => {
				await data.change('documents', 'slug', file.slug, values);
				Object.assign(file, values);
				say('Saved.');
				show(file);
			});
			form.append(' ', button('Cancel', async () => show(file), 'button alt small'));
			place.replaceChildren(box(form));
		}

		if (!files.length) return [heading('Documents'), box(el('p', {}, 'There are no documents for your role.'))];
		show(files[0]);
		return [
			heading('Documents', 'You see the ones meant for your role.'),
			files.length > 1 ? el('p', {}, ...files.flatMap((file) => [button(file.title, async () => show(file)), ' '])) : null,
			place
		];
	}

	const PLAN = [
		['One-time setup (₹)', [['civil', 'Building work and washrooms'], ['furn', 'Furniture and play equipment'], ['deposit', 'Lease deposit'], ['legal', 'Legal and marketing']]],
		['Every month (₹)', [['rent', 'Rent'], ['teacher-sal', 'Pay for one teacher'], ['ayah-sal', 'Pay for one ayah'], ['utils', 'Electricity, water and other costs']]],
		['Fees and children', [['fee', 'Yearly fee for one child (₹)'], ['students', 'Children expected in year 1']]],
		['Days until opening', [['time-legal', 'Legal work'], ['time-infra', 'Building work'], ['time-ops', 'Hiring and setup']]]
	];

	async function simulator() {
		const saved = await data.list('plan_figures');
		const plan = Object.fromEntries(saved.map((row) => [row.key, Number(row.value)]));
		const results = el('div', { class: 'tiles', 'aria-live': 'polite' });

		function calculate() {
			const result = SchoolModel.calculatePlan(plan);
			const tile = (value, text, bad) => el('div', { class: bad ? 'tile bad' : 'tile' }, el('strong', {}, value), text);
			const loss = result.yearResult < 0;
			results.replaceChildren(
				tile(SchoolModel.rupees(result.setup), 'needed once, for setup'),
				tile(SchoolModel.rupees(result.monthly), 'spent every month'),
				tile(SchoolModel.rupees(result.fees), 'from fees in year 1'),
				tile(SchoolModel.rupees(Math.abs(result.yearResult)), loss ? 'short in year 1' : 'left over in year 1', loss),
				tile(result.breakEven ? `${result.breakEven} children` : 'Not reachable', 'needed to break even'),
				tile(SchoolModel.longDate(result.opening), `opening date, in ${result.days} days`));
		}

		const groups = PLAN.map(([title, fields]) => box(el('h3', {}, title), el('div', { class: 'controls' }, ...fields.map(([key, label]) => {
			const input = el('input', { type: 'number', min: '0', name: key });
			input.value = plan[key];
			input.addEventListener('input', () => { plan[key] = Math.max(0, Number(input.value) || 0); calculate(); });
			return labelled(label, input);
		}))));
		calculate();
		return [
			heading('Simulator', 'Change a figure to see what it does. Each class of 20 children needs one teacher and one ayah.'),
			results, ...groups,
			button('Save These Figures', async () => {
				await Promise.all(saved.filter((row) => Number(row.value) !== plan[row.key]).map(async (row) => {
					await data.change('plan_figures', 'key', row.key, { value: plan[row.key] });
					row.value = plan[row.key];
				}));
				say('Saved for everyone who can see this page.');
			}, 'button primary')
		];
	}

	async function coPilot() {
		// The screen has to be on the page before the script looks for its buttons.
		setTimeout(() => window.startCoPilot(profile.id));
		return [heading('AI Co-Pilot', 'Drafts vendor messages, interview questions and answers to legal questions.'), document.getElementById('co-pilot').content.cloneNode(true)];
	}

	// The page editor. It reads each school page and offers every part marked with data-edit, so a new
	// part of a page needs no change here.
	const PAGES = [['index', 'Home'], ['about', 'About'], ['academics', 'Academics'], ['faculty', 'Our Staff'], ['noticeboard', 'Notices'], ['careers', 'Careers'], ['apply', 'Admissions'], ['privacy', 'Privacy'], ['terms', 'Terms of Use'], ['site', 'Every page']];
	const HINTS = {
		list: 'Write one point on each line.',
		table: 'Write one row on each line, with | between the time and the activity.',
		photo: 'The photo is cut to fit its place on the page.'
	};

	async function pages() {
		const website = window.SCHOOL_WEBSITE;
		const place = el('div');
		const picker = choices(PAGES, 'index', { 'aria-label': 'Page' });
		let fields = [];

		// One box for each part. changed() tells what to save, and save() writes it.
		function makeField(element, saved) {
			const key = element.dataset.edit;
			const kind = SchoolContent.kindOf(element);
			const title = element.dataset.label;
			if (kind !== 'photo') {
				const original = SchoolContent.read(element);
				const input = el('textarea', { maxlength: '5000', name: key });
				input.value = saved?.value ?? original;
				input.rows = Math.min(12, Math.max(1, input.value.split('\n').length, Math.ceil(input.value.length / 80)));
				const start = input.value;
				const value = () => input.value.replace(/\r/g, '').trim();
				const reset = button('Use the Original Text', async () => {
					input.value = original;
					showReset();
				}, 'button alt small');
				const showReset = () => { reset.hidden = value() === original; };
				input.addEventListener('input', showReset);
				showReset();
				return {
					box: el('div', { class: 'record' }, labelled(title, input), HINTS[kind] ? el('p', { class: 'hint' }, HINTS[kind]) : null, reset),
					changed: () => value() !== start,
					async save() {
						if (!value()) throw new Error(`"${title}" is empty. Write something, or use the original text.`);
						if (value() !== original) await data.put('site_content', { key, value: value(), alt: '' });
						else if (saved) await data.remove('site_content', 'key', key);
					}
				};
			}

			const originalPhoto = new URL(element.dataset.photo || element.getAttribute('src'), website).href;
			const originalAlt = element.getAttribute('alt') || '';
			const width = Number(element.dataset.width || element.getAttribute('width'));
			const height = Number(element.dataset.height || element.getAttribute('height'));
			const isImage = element.tagName === 'IMG';
			const preview = el('img', { class: 'photo-preview', src: saved ? data.photoUrl(saved.value, 'site-photos') : originalPhoto, alt: '', width: String(width), height: String(height) });
			const file = el('input', { type: 'file', accept: 'image/*', name: key });
			const alt = el('input', { type: 'text', maxlength: '200' });
			alt.value = saved?.alt ?? originalAlt;
			const startAlt = alt.value;
			let useOriginal = false;
			let shown = '';
			function show(address) {
				if (shown) URL.revokeObjectURL(shown);
				shown = address.startsWith('blob:') ? address : '';
				preview.src = address;
			}
			file.addEventListener('change', () => {
				if (!file.files[0]) return;
				useOriginal = false;
				show(URL.createObjectURL(file.files[0]));
			});
			return {
				box: el('div', { class: 'record' }, el('p', {}, el('b', {}, title)), preview, labelled('Choose a new photo', file), el('p', { class: 'hint' }, HINTS.photo),
					isImage ? labelled('What the photo shows, for people who cannot see it', alt) : null,
					button('Use the Original Photo', async () => {
						file.value = '';
						alt.value = originalAlt;
						useOriginal = true;
						show(originalPhoto);
					}, 'button alt small')),
				changed: () => Boolean(file.files[0]) || (useOriginal && Boolean(saved)) || alt.value.trim() !== startAlt,
				async save() {
					if (useOriginal) {
						if (saved) await data.remove('site_content', 'key', key);
					} else if (file.files[0]) {
						const small = await smallPhoto(file.files[0], width, height);
						const path = photoName(small);
						await data.addPhoto(path, small, 'site-photos');
						await data.put('site_content', { key, value: path, alt: alt.value.trim() });
					} else if (saved) {
						await data.put('site_content', { key, value: saved.value, alt: alt.value.trim() });
						return;
					} else {
						throw new Error('Choose a new photo first. The description belongs to the photo.');
					}
					if (saved) await data.removePhoto(saved.value, 'site-photos').catch(() => {});
				}
			};
		}

		async function showPage() {
			const page = picker.value;
			const address = `${website}${page === 'site' ? 'index' : page}.html`;
			place.replaceChildren(el('p', {}, 'Loading the page...'));
			let html;
			try {
				const response = await fetch(address, { cache: 'no-cache', signal: AbortSignal.timeout(15000) });
				if (!response.ok) throw new Error();
				html = await response.text();
			} catch {
				throw new Error('Could not open the school website. Check your internet connection and try again.');
			}
			const saved = new Map((await data.list('site_content')).map((row) => [row.key, row]));
			if (picker.value !== page) return; // Another page was chosen while this one loaded.
			const parts = [...new DOMParser().parseFromString(html, 'text/html').querySelectorAll('[data-edit]')]
				.filter((element) => element.dataset.edit.startsWith('site.') === (page === 'site'));
			fields = parts.map((element) => makeField(element, saved.get(element.dataset.edit)));
			place.replaceChildren(
				box(el('p', { class: 'hint' }, 'Put ** around words to make them bold.'), ...fields.map((field) => field.box), el('div', { class: 'save-bar' }, button('Save Changes', async () => {
					const changed = fields.filter((field) => field.changed());
					if (!changed.length) {
						say('Nothing has changed yet.');
						return;
					}
					for (const field of changed) await field.save();
					await showPage();
					say('Saved. The school website shows it now.');
				}, 'button primary'), ' ', el('a', { class: 'button alt', href: address, target: '_blank', rel: 'noopener' }, 'Open the Page'))),
				box(el('h3', {}, 'How it looks now'), el('iframe', { class: 'page-preview', src: address, title: 'The page on the school website', loading: 'lazy' })));
		}

		let current = picker.value;
		picker.addEventListener('change', async () => {
			if (fields.some((field) => field.changed()) && !confirmed('You have changes that are not saved. Leave them?')) {
				picker.value = current;
				return;
			}
			current = picker.value;
			fields = [];
			try { await showPage(); } catch (error) { place.replaceChildren(box(el('p', {}, error.message))); }
		});
		await showPage();
		return [
			heading('Website Pages', 'Change the words and photos on the school website. Notices, jobs, staff and contact details have their own pages in the menu.'),
			box(labelled('Page to change', picker)), place
		];
	}

	async function settings() {
		const rows = Object.fromEntries((await data.list('settings')).map((row) => [row.key, row.value]));
		return [
			heading('Contact Details', 'Shown on the school website. Leave one empty to hide it.'),
			box(buildForm([
				{ name: 'whatsapp', label: 'WhatsApp number with country code, such as 919876543210', type: 'tel', max: 20 },
				{ name: 'phone', label: 'Phone number for calls', type: 'tel', max: 20 },
				{ name: 'email', label: 'Email address', type: 'email', max: 200 },
				{ name: 'address', label: 'School address', max: 200 },
				{ name: 'upi', label: 'UPI address for fees, such as school@bank. Only signed-in parents see it.', max: 100 }
			], rows, 'Save', async (values) => {
				values.whatsapp = values.whatsapp.replace(/\D/g, '');
				if (values.whatsapp && values.whatsapp.length < 11) throw new Error('Add the country code to the WhatsApp number, such as 91 for India.');
				if (values.upi && !/^[\w.-]+@[\w.-]+$/.test(values.upi)) throw new Error('Check the UPI address. It looks like name@bank.');
				await Promise.all(Object.entries(values).filter(([key, value]) => value !== rows[key]).map(([key, value]) => data.change('settings', 'key', key, { value })));
				Object.assign(rows, values);
				say('Saved. The school website shows it now.');
			}))
		];
	}

	// Everything in the database except the phones, key and counters for alerts, which are made again when needed. Reads in parts, because the database sends at most 1000 rows at once.
	const TABLES = {
		students: 'id', guardians: 'profile_id,student_id', class_times: 'student_id,from_at', deleted_money: 'id', backup_log: 'id', updates: 'id', messages: 'id', absences: 'id', progress_reports: 'id', attendance: 'day,student_id',
		events: 'id', visitors: 'id', expenses: 'id', gallery_photos: 'id', testimonials: 'id', fee_entries: 'id', enquiries: 'id', job_applications: 'id', notices: 'id', staff_members: 'id', job_openings: 'id',
		site_content: 'key', settings: 'key', morning_notes: 'day,student_id', checklist_items: 'id', documents: 'slug', plan_figures: 'key', profiles: 'id'
	};

	const PHOTO_FOLDERS = {
		staff_members: 'staff-photos', gallery_photos: 'gallery', updates: 'class-photos'
	};

	// Every photo that the backup names, as [folder, file name].
	const photosIn = (backup) => [
		...Object.entries(PHOTO_FOLDERS).flatMap(([table, folder]) => backup[table].filter((row) => row.photo_path).map((row) => [folder, row.photo_path])),
		...backup.site_content.filter((row) => /^[\w-]{36}\.(webp|jpg)$/.test(row.value)).map((row) => ['site-photos', row.value])
	];

	const daysSince = (row) => row ? Math.floor((Date.now() - new Date(row.made_at)) / (24 * 60 * 60 * 1000)) : Infinity;

	// Data once a week. Photos once a month, because they are large and the free plan limits downloads.
	function backupReminder(log) {
		const last = daysSince(log[0]);
		const lastPhotos = daysSince(log.find((row) => row.with_photos));
		if (last < 7 && lastPhotos < 31) return null;
		const text = last < 7 ? 'The photos have not been in a backup for a month.' : last === Infinity ? 'No backup has been made yet.' : `The last backup was ${last} days ago.`;
		return box(el('h3', {}, 'Time for a backup'), el('p', {}, `${text} If the database is lost, a backup is the only way to get everything back.`), el('a', { class: 'button primary small', href: '#people/backup' }, 'Go to Backup'));
	}

	async function backUp(withPhotos) {
		const backup = {};
		for (const [table, order] of Object.entries(TABLES)) {
			backup[table] = [];
			let part;
			do {
				part = await data.list(table, `&order=${order}&limit=1000&offset=${backup[table].length}`);
				backup[table].push(...part);
			} while (part.length === 1000);
		}
		const name = `school-backup-${today()}`;
		const text = JSON.stringify(backup, null, '\t');
		const lost = [];
		if (withPhotos) {
			const photos = photosIn(backup);
			const files = [{ name: 'school-backup.json', blob: new Blob([text]) }];
			for (const [index, [folder, path]] of photos.entries()) {
				say(`Getting photo ${index + 1} of ${photos.length}. Keep this page open.`);
				try {
					files.push({ name: `photos/${folder}/${path}`, blob: folder === 'class-photos' ? await data.privatePhoto(path) : await data.publicPhoto(path, folder) });
				} catch { lost.push(path); }
			}
			saveFile(`${name}.zip`, await SchoolZip.make(files), 'application/zip');
		} else {
			saveFile(`${name}.json`, text, 'application/json');
		}
		if (lost.length) throw new Error(`The backup is saved, but ${lost.length} photos could not be read. Try again with a better connection.`);
		await data.add('backup_log', { with_photos: withPhotos });
		say('Backup downloaded. Keep it somewhere private.');
	}

	async function people() {
		const log = await data.list('backup_log', '&order=id.desc&limit=1');
		const made = el('div');
		const team = el('div');
		const parents = el('div');

		async function makeLogin(phone, fullName, role, typed, reset = false) {
			if (phone.replace(/\D/g, '').length < 10) throw new Error('Write the whole phone number.');
			const { password } = await data.makeLogin({ email: SchoolModel.loginEmail(phone), role, full_name: fullName, reset, password: schoolDay.chosenPassword(typed) });
			made.replaceChildren(schoolDay.newLogin(fullName, phone, password));
			made.scrollIntoView({ block: 'center' });
			await showLogins();
		}

		const deleteButton = (record) => button('Delete Login', async () => {
			const login = [record.full_name && SchoolModel.loginName(record.email), ROLE_NAMES[record.role] || (record.role ? 'Parent' : 'No access')].filter(Boolean).join(', ');
			if (!confirmed(`Delete the login of ${nameOf(record)} (${login}) for good? They can no longer sign in. What they wrote in the app stays.`)) return;
			await data.deleteLogin(record.id);
			made.replaceChildren(); // It may show the password of this login.
			await showLogins();
			say('Login deleted.');
		}, 'button danger small');

		const nameOf = (record) => record.full_name || SchoolModel.loginName(record.email);

		// One line for each person. A tap opens it, and closes the one that was open.
		const row = (record, tags, about, ...controls) => el('details', { class: 'person', name: 'person' },
			el('summary', {}, el('span', { class: 'person-name' }, el('b', {}, nameOf(record)), ...tags), el('span', { class: 'hint' }, about)),
			...controls);

		function teamRow(record) {
			const login = SchoolModel.loginName(record.email);
			const isMe = record.id === profile.id;
			const name = el('input', { type: 'text', value: record.full_name, maxlength: '100' });
			const newPassword = schoolDay.passwordInput();
			const role = choices([['', 'No access'], ...Object.entries(ROLE_NAMES)], record.role || '');
			return row(record, [
				el('span', { class: record.role ? 'tag' : 'tag waiting' }, ROLE_NAMES[record.role] || 'No access'),
				isMe ? el('span', { class: 'tag' }, 'You') : null
			].filter(Boolean), record.full_name ? login : 'No name yet',
			el('div', { class: 'controls' }, labelled('Name', name), labelled('Role', role)),
			el('div', { class: 'controls' }, button('Save', async () => {
				await data.change('profiles', 'id', record.id, { full_name: name.value.trim(), role: role.value || null });
				await showLogins();
				say('Saved.');
			}, 'button primary small')),
			record.role && !isMe && login !== record.email ? el('div', { class: 'controls' }, labelled(schoolDay.PASSWORD_FIELD.label, newPassword),
				button('New Password', async () => makeLogin(login, record.full_name, record.role, newPassword.value, true), 'button alt small')) : null,
			isMe ? null : el('div', { class: 'controls' }, deleteButton(record)),
			isMe ? el('p', { class: 'hint' }, 'This is your own login, so it cannot be deleted here. Your password is under My Account.') : null);
		}

		async function showLogins() {
			const [everyone, links, children] = await Promise.all([data.list('profiles', '&order=created_at'), data.list('guardians'), data.list('students')]);
			const rank = (record) => RANKS[record.role] || 0;
			const staff = everyone.filter((record) => record.role !== 'parent').sort((a, b) => rank(b) - rank(a));
			const families = everyone.filter((record) => record.role === 'parent');
			team.replaceChildren(box(el('h3', {}, 'Staff logins'), el('p', { class: 'hint' }, 'Tap a person to change the name or role, make a new password, or delete the login.'), ...staff.map(teamRow)));
			const childrenOf = (record) => children.filter((child) => links.some((link) => link.profile_id === record.id && link.student_id === child.id)).map((child) => child.full_name);
			const wasOpen = Boolean(parents.querySelector('.all-parents')?.open);
			parents.replaceChildren(...(families.length ? [box(el('h3', {}, 'Parents\' logins'),
				el('p', { class: 'hint' }, 'New logins and passwords for parents are on the Students page.'),
				el('details', { class: 'all-parents', open: wasOpen }, el('summary', {}, `Show all (${families.length})`), ...families.map((record) => row(record, [],
					[record.full_name && SchoolModel.loginName(record.email), childrenOf(record).length ? `Sees ${childrenOf(record).join(', ')}` : 'Sees no child'].filter(Boolean).join(' · '),
					el('div', { class: 'controls' }, deleteButton(record))))))] : []));
		}

		await showLogins();
		return [
			heading('People', 'Everyone who can sign in to the app.'),
			made,
			team,
			box(el('h3', {}, 'Add a staff login'), buildForm([
				{ name: 'full_name', label: 'Name', max: 100, required: true },
				{ name: 'phone', label: 'Phone number', type: 'tel', max: 20, required: true },
				{ name: 'role', label: 'Role', type: 'select', start: 'staff', options: Object.entries(ROLE_NAMES) },
				schoolDay.PASSWORD_FIELD
			], {}, 'Make a Login', async (values) => makeLogin(values.phone, values.full_name, values.role, values.password))),
			parents,
			el('section', { class: 'box', id: 'backup' }, el('h3', {}, 'Backup'), el('p', {}, 'The database keeps no backups of its own. Download one every week, and one with photos every month. The file has private details of children and families, so keep it somewhere safe.'),
				log[0] ? el('p', {}, `Last backup: ${SchoolLanguage.time(log[0].made_at)}`) : null,
				button('Download a Backup', async () => backUp(false)), ' ', button('Download With Photos', async () => backUp(true))),
			box(el('h3', {}, 'What each role can do'), el('ul', {},
				el('li', {}, 'Staff: see the students, mark attendance, share daily updates, answer parents, write reports, note visitors, see the checklist and the playbook, and use the AI Co-Pilot.'),
				el('li', {}, 'Principal: also manage students, parents\' logins, fees, enquiries, job applications, the calendar, notices, gallery, parents\' words, staff profiles, job openings, contact details and the checklist.'),
				el('li', {}, 'CEO: also see and change accounts, finances and the simulator, and edit documents.'),
				el('li', {}, 'Parents: see only their own children, in the parents\' app.'),
				el('li', {}, 'Admin: everything, change the words and photos on the school website, and give people their role.')))
		];
	}

	// The pages are on the school website, one folder up. It remembers the same language.
	const legalLinks = (text) => el('p', { class: 'legal' }, text ? `${text} ` : '', el('a', { href: '../terms.html' }, t('Terms of Use')), ' · ', el('a', { href: '../privacy.html' }, t('Privacy')));

	const websiteLink = () => el('p', {}, el('a', { class: 'website-link', href: '../index.html' }, t('Go to the school website')));

	// The Android app (android/) shows these same pages. Only an Android phone can use the file, and inside the app
	// there is nothing to download. Other apps, such as WhatsApp, can open this page too, so the name has to match.
	const isInsideApp = () => window.matchMedia('(display-mode: standalone)').matches || document.referrer.startsWith('android-app://io.github.elitepreschool.app');

	function downloadBox() {
		if (!/Android/.test(navigator.userAgent) || isInsideApp()) return null;
		return box(el('h3', {}, t('The app for this phone')),
			el('p', {}, el('a', { class: 'button small', href: 'elite-pre-school.apk', download: 'elite-pre-school.apk' }, t('Download the App'))),
			el('ol', {},
				el('li', {}, t('Tap the button. If the phone asks, choose to download.')),
				el('li', {}, t('Open the downloaded file and tap Install.')),
				el('li', {}, t('The phone may ask you to allow apps from this browser, because this app comes from the school and not from the Play Store.'))));
	}

	async function account() {
		return [heading(t('My Account'), SchoolModel.loginName(profile.email)), await family.alertsSetting(), box(passwordForm()), button(t('Sign Out'), signOut, 'button alt'), websiteLink(), legalLinks(), el('p', { class: 'hint version' }, `${t('Version')} ${window.SCHOOL_VERSION}`)];
	}

	const tools = { downloadBox, el, box, heading, button, labelled, choices, buildForm, say, confirmed, today, fitPhoto, photoName, saveOnce, getData: () => data, getRank: () => RANKS[profile.role] };
	const family = window.SchoolFamily(tools);
	const schoolDay = window.SchoolDay({ ...tools, family });

	const PARENT_SCREENS = [...family.SCREENS, { id: 'account', title: 'My Account', show: account }].map((screen) => ({ ...screen, group: 'Family' }));

	const SCREENS = [
		{ id: 'dashboard', group: 'Home', title: 'Dashboard', rank: 1, show: dashboard },
		{ id: 'account', group: 'Home', title: 'My Account', rank: 1, show: account },
		{ id: 'people', group: 'Home', title: 'People', rank: 4, show: people },
		{ id: 'enquiries', group: 'Families', title: 'Enquiries', rank: 2, show: enquiries },
		{ id: 'students', group: 'Families', title: 'Students', rank: 1, show: students },
		{ id: 'messages', group: 'Families', title: 'Messages', rank: 1, show: schoolDay.messages },
		{ id: 'attendance', group: 'School Day', title: 'Attendance', rank: 1, show: attendance },
		{ id: 'updates', group: 'School Day', title: 'Daily Updates', rank: 1, show: schoolDay.updates },
		{ id: 'reports', group: 'School Day', title: 'Progress Reports', rank: 1, show: schoolDay.reports },
		{ id: 'calendar', group: 'School Day', title: 'Calendar', rank: 2, show: events },
		{ id: 'visitors', group: 'School Day', title: 'Visitors', rank: 1, show: schoolDay.visitors },
		{ id: 'fees', group: 'Money', title: 'Fees', rank: 2, show: fees },
		{ id: 'accounts', group: 'Money', title: 'Accounts', rank: 3, show: schoolDay.accounts },
		{ id: 'notices', group: 'School Website', title: 'Notices', rank: 2, show: notices },
		{ id: 'pages', group: 'School Website', title: 'Website Pages', rank: 4, show: pages },
		{ id: 'gallery', group: 'School Website', title: 'Gallery', rank: 2, show: gallery },
		{ id: 'testimonials', group: 'School Website', title: 'Parents\' Words', rank: 2, show: testimonials },
		{ id: 'staff', group: 'School Website', title: 'Staff Profiles', rank: 2, show: staff },
		{ id: 'settings', group: 'School Website', title: 'Contact Details', rank: 2, show: settings },
		{ id: 'openings', group: 'Hiring', title: 'Job Openings', rank: 2, show: openings },
		{ id: 'jobs', group: 'Hiring', title: 'Job Applications', rank: 2, show: jobs },
		{ id: 'checklist', group: 'Planning', title: 'Checklist', rank: 1, show: checklist },
		{ id: 'documents', group: 'Planning', title: 'Documents', rank: 1, show: documents },
		{ id: 'simulator', group: 'Planning', title: 'Simulator', rank: 3, show: simulator },
		{ id: 'co-pilot', group: 'Planning', title: 'AI Co-Pilot', rank: 1, show: coPilot }
	];

	// ---- Signing in ----

	// The sign-in ends when the tab is closed, which is safer on a shared phone or computer. Someone who
	// ticks "Keep me signed in" keeps it on the device until they sign out.
	const KEPT = 'school-keep';
	const isKept = () => { try { return localStorage.getItem(KEPT) === 'yes'; } catch { return false; } };
	const setKept = (kept) => { try { localStorage.setItem(KEPT, kept ? 'yes' : 'no'); } catch { /* Storage can be turned off. */ } };
	const signInStorage = {
		getItem: (key) => (isKept() ? localStorage : sessionStorage).getItem(key),
		setItem: (key, value) => (isKept() ? localStorage : sessionStorage).setItem(key, value),
		removeItem: (key) => (isKept() ? localStorage : sessionStorage).removeItem(key)
	};

	function languageButton(again) {
		const label = () => SchoolLanguage.isKannada() ? 'English' : 'ಕನ್ನಡ';
		const element = button(label(), async () => {
			SchoolLanguage.choose(SchoolLanguage.isKannada() ? 'en' : 'kn');
			element.textContent = label();
			await again();
		}, 'button small language');
		return element;
	}

	// The choice only changes the words on the sign-in page, and the device remembers it. What someone can
	// open comes from their role in the database, so a wrong choice does no harm.
	const CHOSEN = 'school-role';
	let chosen = 'parent';
	try { chosen = localStorage.getItem(CHOSEN) || chosen; } catch { /* Storage can be turned off. */ }

	function roleChoice(changed) {
		const roles = [['parent', t('Parent')], ['staff', t('Staff')], ['principal', t('Principal')], ['ceo', t('CEO')], ['admin', t('Admin')]];
		const choose = (role) => {
			chosen = role;
			try { localStorage.setItem(CHOSEN, role); } catch { /* Storage can be turned off. */ }
			changed();
		};
		return el('fieldset', { class: 'roles' }, el('legend', {}, t('Who is signing in?')), ...roles.map(([role, name]) => el('label', {},
			el('input', { type: 'radio', name: 'role', value: role, checked: role === chosen, onchange: () => choose(role) }), el('span', {}, name))));
	}

	function signInScreen() {
		SchoolLanguage.allow(true);
		SchoolAnswers.showFor('signIn');
		menu.replaceChildren();
		person.replaceChildren(languageButton(signInScreen));
		const loginLabel = el('span');
		const login = el('input', { type: 'text', name: 'login', required: true, autocomplete: 'username', autocapitalize: 'none' });
		const password = el('input', { type: 'password', required: true, autocomplete: 'current-password' });
		const keep = el('input', { type: 'checkbox', checked: isKept() });
		const submit = el('button', { type: 'submit', class: 'button primary fit' }, t('Sign In'));
		const codeButton = el('p');
		// The app makes logins with a phone number. Only the first admin signs in with an email address.
		const fitRole = () => {
			loginLabel.textContent = chosen === 'admin' ? t('Email or phone number') : t('Phone number');
			login.inputMode = chosen === 'admin' ? 'email' : 'tel';
			codeButton.hidden = chosen !== 'parent';
		};
		const form = el('form', {}, roleChoice(fitRole), el('label', { class: 'field' }, loginLabel, login), labelled(t('Password'), password),
			el('label', { class: 'check' }, keep, t('Keep me signed in. Do not tick this on a shared phone.')), submit);
		form.addEventListener('submit', async (event) => {
			event.preventDefault();
			submit.disabled = true;
			setKept(keep.checked);
			const { error } = await auth.signInWithPassword({ email: SchoolModel.loginEmail(login.value), password: password.value });
			submit.disabled = false;
			if (error) say(error.message === 'Invalid login credentials' ? t('The phone number, email or password is wrong.') : error.message, true);
			else await start();
		});
		codeButton.append(button(t('Get a code on WhatsApp'), async () => {
			if (!login.reportValidity()) return;
			const email = SchoolModel.loginEmail(login.value);
			if (!/^\d{10}@/.test(email)) {
				say(t('Type your 10-digit phone number first.'), true);
				return;
			}
			await data.whatsappCode({ email });
			setKept(keep.checked);
			codeScreen(email);
		}, 'button alt small'));
		fitRole();
		view.replaceChildren(el('div', { class: 'narrow' }, el('div', { class: 'welcome-picture' }), heading(t('Sign In'), el('span', {}, t('For parents and staff.'), el('br'), t('Run by Shri Shankari Educational Society'))), websiteLink(), box(form,
			el('p', {}, button(t('Forgot password?'), async () => {
				if (!login.reportValidity()) return;
				if (!login.value.includes('@')) {
					say(t('Ask the school for a new password.'));
					return;
				}
				const { error } = await auth.resetPasswordForEmail(login.value.trim(), { redirectTo: location.origin + location.pathname });
				if (error) throw error;
				say('If this email has an account, a link to set a new password is on its way.');
			}, 'button alt small')),
			window.SCHOOL_WHATSAPP_CODES ? codeButton : ''),
			el('p', {}, t('No login yet? Ask the school for one.')), downloadBox() || '', legalLinks(t('When you sign in, you agree to the terms of use.'))));
	}

	// The parent types the code that came on WhatsApp.
	function codeScreen(email) {
		const code = el('input', { type: 'text', name: 'code', required: true, inputmode: 'numeric', autocomplete: 'one-time-code', pattern: '[0-9 ]{4,11}', maxlength: '11' });
		const submit = el('button', { type: 'submit', class: 'button primary fit' }, t('Sign In'));
		const form = el('form', {}, labelled(t('Code from WhatsApp'), code), submit);
		form.addEventListener('submit', async (event) => {
			event.preventDefault();
			submit.disabled = true;
			try {
				const { pass } = await data.whatsappCode({ email, code: code.value.replace(/\D/g, '') });
				const { error } = await auth.verifyOtp({ token_hash: pass, type: 'email' });
				if (error) throw error;
				await start();
			} catch (error) {
				say(error.status === 403 ? t('This code is wrong or too old.') : error.message, true);
			}
			submit.disabled = false;
		});
		person.replaceChildren(languageButton(() => codeScreen(email)));
		view.replaceChildren(el('div', { class: 'narrow' }, heading(t('Code from WhatsApp'), SchoolModel.loginName(email)), box(
			el('p', {}, t('If this number has a parent login, a code will reach its WhatsApp within a minute.')), form,
			el('p', {}, t('No code? Sign in with your password, or ask the school.')),
			el('p', {}, button(t('Back'), signInScreen, 'button alt small')))));
		code.focus();
	}

	function passwordForm(done) {
		const password = el('input', { type: 'password', minlength: '10', required: true, autocomplete: 'new-password' });
		const form = el('form', {}, labelled(t('New password, at least 10 characters'), password), el('button', { type: 'submit', class: 'button primary small' }, t('Save Password')));
		form.addEventListener('submit', async (event) => {
			event.preventDefault();
			const { error } = await auth.updateUser({ password: password.value });
			if (error) {
				say(error.message, true);
				return;
			}
			password.value = '';
			say(t('Your new password is saved.'));
			if (done) await done();
		});
		return form;
	}

	async function signOut() {
		// The next person on this phone must not get this person's alerts.
		if (profile?.role) await SchoolAlerts.turnOff(data).catch(() => {});
		await auth.signOut({ scope: 'local' });
		profile = null;
		SchoolHelper.hide(); // The next person must not see this person's questions.
		location.hash = '';
		signInScreen();
	}

	// The first row has the groups, and the second row has the screens of the open group.
	function showMenu(allowed, current) {
		const link = (screen, text, isCurrent) => el('a', { href: `#${screen.id}`, ...(isCurrent ? { 'aria-current': 'page' } : {}) }, t(text));
		const groups = [...new Set(allowed.map((screen) => screen.group))];
		menu.className = groups.length === 1 ? '' : 'is-long';
		menu.replaceChildren(
			groups.length === 1 ? '' : el('div', { class: 'menu-groups' }, ...groups.map((group) => link(allowed.find((screen) => screen.group === group), group, group === current.group))),
			el('div', { class: 'menu-screens' }, ...allowed.filter((screen) => screen.group === current.group).map((screen) => link(screen, screen.title, screen === current))));
		// On a phone each row of the long menu slides sideways, so the open screen is brought into view.
		menu.querySelectorAll('[aria-current]').forEach((open) => { open.parentElement.scrollLeft = open.offsetLeft - open.parentElement.offsetLeft - 60; });
	}

	let latest = 0;
	async function showScreen() {
		if (!profile?.role) return;
		const allowed = profile.role === 'parent' ? PARENT_SCREENS : SCREENS.filter((screen) => RANKS[profile.role] >= screen.rank);
		const [wanted, part] = location.hash.slice(1).split('/'); // #people/backup is the box "backup" on the screen People.
		const screen = allowed.find(({ id }) => id === wanted) || allowed[0];
		showMenu(allowed, screen);
		SchoolAnswers.showFor(profile.role === 'parent' ? 'parent' : 'staff', allowed.map(({ id }) => id));

		// Someone can open another screen before this one has loaded. Only the latest is shown.
		const turn = ++latest;
		view.replaceChildren(el('div', { 'aria-busy': 'true' }, ...[1, 2, 3, 4].map(() => el('div', { class: 'skeleton-line' }))));
		let content;
		try {
			content = await screen.show();
		} catch (error) {
			content = [heading(t(screen.title)), box(el('p', {}, error.message), button(t('Try Again'), showScreen))];
		}
		if (turn !== latest) return;
		view.replaceChildren(...content.filter(Boolean));
		if (part) document.getElementById(part)?.scrollIntoView();
	}

	async function start() {
		const { data: { session } } = await auth.getSession();
		if (!session) {
			signInScreen();
			return;
		}
		try {
			[profile] = await data.list('profiles', `&id=eq.${session.user.id}`);
		} catch (error) {
			view.replaceChildren(box(el('p', {}, error.message), button('Try Again', start), ' ', button('Sign Out', signOut, 'button alt small')));
			return;
		}
		SchoolLanguage.allow(profile?.role === 'parent');
		person.replaceChildren(profile ? profile.full_name || SchoolModel.loginName(profile.email) : '', ...(profile?.role === 'parent' ? [' ', languageButton(showScreen)] : []));
		if (!profile?.role) {
			view.replaceChildren(el('div', { class: 'narrow' }, heading('Almost there'), box(
				el('p', {}, 'You are signed in, but you have no role yet. Ask the school admin to give you one on the People page.'),
				button('Try Again', start), ' ', button('Sign Out', signOut, 'button alt small'))));
			return;
		}
		SchoolAlerts.keepUp(data).catch(() => {});
		await showScreen();
	}

	if (!SchoolModel.isConnected()) {
		view.replaceChildren(el('div', { class: 'narrow' }, heading('Not connected yet'), box(el('p', {}, 'The school database is not connected. Fill in shared/assets/js/config.js first.'))));
		return;
	}

	// Links in invitation and password emails open this page with the reason in the address.
	const fromEmail = /type=(invite|recovery)|error_code=/.test(location.hash);
	const { url, key } = window.SCHOOL_DATABASE;
	auth = supabase.createClient(url, key, { auth: { storage: signInStorage } }).auth;
	data = SchoolModel.connect({ url, key }, async () => (await auth.getSession()).data.session?.access_token);

	window.addEventListener('hashchange', showScreen);
	(async function () {
		const { data: { session } } = await auth.getSession();
		if (fromEmail && session) {
			history.replaceState(null, '', location.pathname);
			view.replaceChildren(el('div', { class: 'narrow' }, heading('Choose your password'), box(passwordForm(start))));
			return;
		}
		if (fromEmail) say('This link has expired. Ask for a new one.', true);
		await start();
	})();
})();
