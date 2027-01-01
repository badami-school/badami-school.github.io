// Staff screens for the daily work with families: updates, messages, reports, visitors, accounts and logins.
window.SchoolDay = function ({ el, box, heading, button, labelled, choices, buildForm, say, confirmed, today, fitPhoto, photoName, saveOnce, getData, getRank, family }) {
	const CLASSES = ['Nursery', 'LKG', 'UKG'].map((name) => [name, name]);
	const optionsOf = (names) => Object.entries(names);
	const whatsappLink = (phone, text) => {
		const digits = phone.replace(/\D/g, '');
		return `https://wa.me/${digits.length === 10 ? `91${digits}` : digits}?text=${encodeURIComponent(text)}`;
	};
	const activeChildren = () => getData().list('students', '&status=eq.active&order=class_name,full_name&limit=1000');

	// Alerts the phones of one family, or of a class, and answers with a line that tells staff what happened.
	// What was written is already saved, so a failed alert is not an error.
	async function alertParents(target) {
		let sent;
		try { ({ sent } = await getData().alertParents(target)); } catch { return 'The alert did not go out, so call when it is urgent.'; }
		if (!sent) return 'No phone got an alert, because these parents have not turned alerts on. Call when it is urgent.';
		return `Alert sent to ${sent} ${sent === 1 ? 'phone' : 'phones'}.`;
	}

	// ---- Daily updates ----

	async function updates() {
		const data = getData();
		const children = await activeChildren();
		const list = el('div');

		const group = choices(CLASSES, 'Nursery', { name: 'class_name' });
		const child = el('select', { name: 'student_id' });
		const kind = choices(optionsOf(family.UPDATE_KINDS), 'day', { name: 'kind' });
		const body = el('textarea', { name: 'body', rows: '4', maxlength: '2000', required: '' });
		const file = el('input', { type: 'file', accept: 'image/*' });
		const warning = el('p', { class: 'hint' });
		const alert = el('input', { type: 'checkbox', name: 'alert', checked: true });
		const idea = choices([['', 'Write my own'], ...SchoolActivities.map(({ title }, index) => [String(index), title])], '', { name: 'idea' });
		const ideas = el('div', { hidden: true }, labelled('Two-minute activity', idea), el('br'));
		idea.addEventListener('change', () => { body.value = SchoolActivities[idea.value]?.text || ''; });
		kind.addEventListener('change', () => { ideas.hidden = kind.value !== 'homework'; });
		const submit = el('button', { type: 'submit', class: 'button primary small' }, 'Share With Parents');

		function showChildren() {
			const inClass = children.filter((one) => one.class_name === group.value);
			child.replaceChildren(el('option', { value: '' }, 'The whole class'), ...inClass.map((one) => el('option', { value: String(one.id) }, `Only the family of ${one.full_name}`)));
			const no = inClass.filter((one) => !one.photo_ok).map((one) => one.full_name);
			warning.textContent = no.length ? `Do not show these children in a photo, because their parents have not agreed: ${no.join(', ')}.` : 'All parents in this class agreed to photos.';
		}

		async function showList() {
			const names = new Map(children.map((one) => [one.id, one.full_name]));
			const rows = await data.list('updates', '&order=created_at.desc&limit=50');
			list.replaceChildren(box(el('h3', {}, 'Shared'), ...(rows.length ? rows.map((update) => family.updateCard(update,
				update.student_id ? names.get(update.student_id) || 'One child' : update.class_name,
				button('Delete', async () => {
					if (!confirmed('Delete this for good?')) return;
					await data.remove('updates', 'id', update.id);
					if (update.photo_path) await data.removePhoto(update.photo_path, 'class-photos').catch(() => {});
					await showList();
				}, 'button alt small'))) : [el('p', {}, 'Nothing yet.')])));
		}

		const form = el('form', {}, el('div', { class: 'controls' }, labelled('Class', group), labelled('For', child), labelled('Kind', kind)), el('br'), ideas,
			labelled('What to tell parents', body), labelled('Photo (you can leave this out)', file), warning,
			el('label', { class: 'check' }, alert, 'Send an alert to their phones'), submit);
		form.addEventListener('submit', async (event) => {
			event.preventDefault();
			submit.disabled = true;
			try {
				let path = '';
				if (file.files[0]) {
					const photo = await fitPhoto(file.files[0]);
					path = photoName(photo);
					await data.addPhoto(path, photo, 'class-photos');
				}
				const target = { class_name: group.value, student_id: child.value ? Number(child.value) : null };
				await data.add('updates', { ...target, kind: kind.value, body: body.value.trim(), photo_path: path });
				body.value = '';
				file.value = '';
				idea.value = '';
				await showList();
				say(alert.checked ? `Shared. ${await alertParents(target)}` : 'Shared.');
			} catch (error) { say(error.message, true); }
			submit.disabled = false;
		});
		group.addEventListener('change', showChildren);
		showChildren();
		await showList();
		return [heading('Daily Updates', 'Parents see these after signing in.'), box(form), list];
	}

	// ---- Messages ----

	async function messages() {
		const data = getData();
		const place = el('div');

		async function showList() {
			const [children, latest] = await Promise.all([activeChildren(), data.list('latest_messages')]);
			latest.sort((a, b) => Number(a.from_school) - Number(b.from_school) || b.created_at.localeCompare(a.created_at));
			const picker = choices([['', 'Choose a child'], ...children.map((one) => [String(one.id), `${one.full_name}, ${one.class_name}`])], '');
			picker.addEventListener('change', () => {
				const child = children.find((one) => String(one.id) === picker.value);
				if (child) showThread(child.id, child.full_name).catch((error) => say(error.message, true));
			});
			place.replaceChildren(box(labelled('Write to the family of', picker)),
				box(...(latest.length ? latest.map((message) => el('article', { class: 'record' },
					el('h4', {}, message.full_name, el('span', { class: 'tag' }, message.class_name), message.from_school ? null : el('span', { class: 'tag waiting' }, 'Waiting for an answer')),
					el('p', { class: 'hint' }, SchoolLanguage.time(message.created_at)), el('p', {}, message.body.slice(0, 120)),
					button('Open', async () => showThread(message.student_id, message.full_name)))) : [el('p', {}, 'No messages yet.')])));
		}

		async function showThread(studentId, name) {
			const thread = await data.list('messages', `&student_id=eq.${studentId}&order=id.desc&limit=100`);
			place.replaceChildren(
				el('p', {}, button('Back to All Messages', showList, 'button alt small')),
				box(el('h3', {}, `Family of ${name}`), buildForm([{ name: 'body', label: 'Your message', type: 'textarea', max: 1000, required: true }], {}, 'Send', async ({ body }) => {
					await data.add('messages', { student_id: studentId, from_school: true, body });
					await showThread(studentId, name);
					say(`Sent. ${await alertParents({ student_id: studentId })}`);
				})),
				box(...(thread.length ? thread.map((message) => family.messageBubble(message, 'School', 'Parent')) : [el('p', {}, 'No messages yet.')])));
		}

		await showList();
		return [heading('Messages', 'Parents who turned on alerts get one on their phone. Call them when it is urgent.'), place];
	}

	// ---- Progress reports ----

	async function reports() {
		const data = getData();
		const children = await activeChildren();
		const place = el('div');
		if (!children.length) return [heading('Progress Reports'), box(el('p', {}, 'No students yet. Add them on the Students page.'))];
		const picker = choices(children.map((one) => [String(one.id), `${one.full_name}, ${one.class_name}`]), String(children[0].id), { 'aria-label': 'Child' });
		const chosen = () => children.find((one) => String(one.id) === picker.value);

		async function showList() {
			const child = chosen();
			const rows = await data.list('progress_reports', `&student_id=eq.${child.id}&order=created_at.desc`);
			if (chosen() !== child) return;
			place.replaceChildren(el('p', {}, button('Add Report', async () => edit(child, {}), 'button primary small')),
				...rows.map((report) => {
					const card = family.reportCard(child, report);
					card.append(el('p', {}, report.is_shared ? 'Parents can see this.' : 'Parents cannot see this yet.'),
						button('Edit', async () => edit(child, report)), ' ', button('Print', async () => window.print()), ' ',
						...(getRank() >= 2 ? [button('Delete', async () => {
							if (!confirmed('Delete this for good?')) return;
							await data.remove('progress_reports', 'id', report.id);
							await showList();
						}, 'button alt small')] : []));
					return card;
				}));
		}

		function edit(child, report) {
			const areas = optionsOf(family.AREAS);
			const form = buildForm([
				{ name: 'term', label: 'Term, such as Term 1, 2027-28', max: 50, required: true },
				...areas.map(([area, name]) => ({ name: area, label: name, type: 'select', start: '', options: [['', 'Not looked at yet'], ...optionsOf(family.LEVELS)] })),
				{ name: 'note', label: 'A few kind words: what the child enjoys, and what to try next', type: 'textarea', max: 2000 },
				{ name: 'is_shared', label: 'Show this to the parents', type: 'checkbox' }
			], { ...report, ...report.levels }, 'Save', async (values) => {
				const record = {
					term: values.term, note: values.note, is_shared: values.is_shared,
					levels: Object.fromEntries(areas.map(([area]) => [area, values[area]]).filter(([, level]) => level))
				};
				if (report.id) await data.change('progress_reports', 'id', report.id, record);
				else await data.add('progress_reports', { ...record, student_id: child.id });
				await showList();
				say('Saved.');
			});
			form.append(' ', button('Cancel', showList, 'button alt small'));
			place.replaceChildren(box(el('h3', {}, child.full_name), form));
		}

		picker.addEventListener('change', () => showList().catch((error) => say(error.message, true)));
		await showList();
		return [heading('Progress Reports', 'Three levels and no marks. Write what you saw the child do.'), box(labelled('Child', picker)), place];
	}

	// ---- Visitors ----

	async function visitors() {
		const data = getData();
		const place = el('div');
		async function showList() {
			const rows = await data.list('visitors', '&order=came_at.desc&limit=100');
			place.replaceChildren(
				box(buildForm([
					{ name: 'full_name', label: 'Name', max: 100, required: true },
					{ name: 'phone', label: 'Phone number', type: 'tel', max: 20, required: true },
					{ name: 'reason', label: 'Why they came, and whom they are meeting', max: 200, required: true }
				], {}, 'Sign In Visitor', async (values) => {
					await data.add('visitors', values);
					await showList();
					say('Saved.');
				})),
				box(...(rows.length ? rows.map((visitor) => el('article', { class: 'record' },
					el('h4', {}, visitor.full_name, visitor.left_at ? null : el('span', { class: 'tag waiting' }, 'Inside')),
					el('p', {}, `${visitor.reason} · ${visitor.phone}`),
					el('p', { class: 'hint' }, `Came ${SchoolLanguage.time(visitor.came_at)}${visitor.left_at ? `, left ${SchoolLanguage.time(visitor.left_at)}` : ''}`),
					visitor.left_at ? null : button('Has Left', async () => {
						await data.change('visitors', 'id', visitor.id, { left_at: new Date().toISOString() });
						await showList();
					}))) : [el('p', {}, 'No visitors yet.')])));
		}
		await showList();
		return [heading('Visitors', 'Write down everyone who enters the school.'), place];
	}

	// ---- Accounts ----

	// What was deleted, and by whom. Nobody can remove these lines in the app.
	const deletedMoney = (rows) => rows.length ? box(el('h3', {}, 'Deleted'), ...rows.map(({ record, deleted_at, deleted_by }) => el('p', { class: 'hint' },
		`${SchoolModel.rupees(record.amount)} · ${[record.category || (record.kind === 'payment' ? 'Payment' : 'Fee'), SchoolLanguage.date(record.entry_date), record.paid_to, record.note].filter(Boolean).join(' · ')} · deleted by ${deleted_by || 'unknown'}, ${SchoolLanguage.time(deleted_at)}`))) : null;

	const EXPENSES = ['Salaries', 'Rent', 'Food', 'Learning material', 'Repairs', 'Electricity and water', 'Other'].map((name) => [name, name]);

	async function accounts() {
		const data = getData();
		const place = el('div');
		const [year, month] = today().split('-').map(Number);
		const months = Array.from({ length: 24 }, (_, back) => {
			const first = new Date(year, month - 1 - back, 1);
			return [first.toLocaleDateString('en-CA'), first.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })];
		});
		const picker = choices(months, months[0][0], { 'aria-label': 'Month' });

		async function showMonth() {
			const from = picker.value;
			const [y, m] = from.split('-').map(Number);
			const range = `&entry_date=gte.${from}&entry_date=lt.${new Date(y, m, 1).toLocaleDateString('en-CA')}&order=entry_date.desc,id.desc&limit=1000`;
			const [payments, expenses, deleted] = await Promise.all([data.list('fee_entries', `&kind=eq.payment${range}`), data.list('expenses', range),
				data.list('deleted_money', '&kind=eq.expense&order=id.desc&limit=20')]);
			const requestId = crypto.randomUUID();
			if (picker.value !== from) return;
			const sum = (rows) => rows.reduce((total, row) => total + Number(row.amount), 0);
			const [money, spent] = [sum(payments), sum(expenses)];
			const tile = (amount, text, bad) => el('div', { class: bad ? 'tile bad' : 'tile' }, el('strong', {}, SchoolModel.rupees(amount)), text);
			const totals = EXPENSES.map(([name]) => [name, sum(expenses.filter((row) => row.category === name))]).filter(([, total]) => total);
			place.replaceChildren(
				el('div', { class: 'tiles' }, tile(money, 'fees received'), tile(spent, 'spent'), tile(Math.abs(money - spent), money < spent ? 'short' : 'left over', money < spent)),
				totals.length ? box(el('h3', {}, 'Spent on'), el('table', { class: 'alt' }, el('tbody', {}, ...totals.map(([name, total]) => el('tr', {}, el('td', {}, name), el('td', {}, SchoolModel.rupees(total))))))) : '',
				box(el('h3', {}, 'Add money spent'), buildForm([
					{ name: 'category', label: 'For', type: 'select', start: 'Salaries', options: EXPENSES },
					{ name: 'amount', label: 'Amount (₹)', type: 'number', min: 1, required: true },
					{ name: 'entry_date', label: 'Date', type: 'date', required: true, start: today() },
					{ name: 'paid_to', label: 'Paid to', max: 100 },
					{ name: 'note', label: 'Note', max: 200 }
				], {}, 'Add', async (values) => {
					await saveOnce('expenses', { ...values, request_id: requestId }, showMonth);
				})),
				box(el('h3', {}, 'Money spent this month'), ...(expenses.length ? expenses.map((row) => el('article', { class: 'record' },
					el('p', {}, el('b', {}, SchoolModel.rupees(row.amount)), ` · ${[row.category, SchoolLanguage.date(row.entry_date), row.paid_to, row.note, row.recorded_by && `written by ${row.recorded_by}`].filter(Boolean).join(' · ')}`),
					button('Delete', async () => {
						if (!confirmed('Delete this entry for good?')) return;
						await data.remove('expenses', 'id', row.id);
						await showMonth();
					}, 'button alt small'))) : [el('p', {}, 'Nothing yet.')])), deletedMoney(deleted) || '');
		}

		picker.addEventListener('change', () => showMonth().catch((error) => say(error.message, true)));
		await showMonth();
		return [heading('Accounts', 'Fees received and money spent in one month. Only the CEO and admin see this.'), box(labelled('Month', picker)), place];
	}

	// ---- Logins, made with a phone number because the school has no way to send emails ----

	const appAddress = () => location.origin + location.pathname;

	// The school can choose the password. It is readable while typing, because the school passes it on.
	const PASSWORD_FIELD = { name: 'password', label: 'Password, at least 10 characters. Leave it empty for an automatic one.', max: 72, asTyped: true };
	function chosenPassword(text) {
		const password = text.trim();
		if (password && password.length < 10) throw new Error('The password needs at least 10 characters.');
		return password || undefined;
	}
	const passwordInput = () => el('input', { type: 'text', name: 'password', maxlength: '72', autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false' });

	// Shown once. The password cannot be read again, only replaced.
	const newLogin = (name, phone, password) => box(el('h3', {}, `Login for ${name}`),
		el('p', {}, 'Phone number: ', el('b', {}, phone), el('br'), 'Password: ', el('b', { class: 'password' }, password)),
		el('p', {}, 'Send it now, because it is not shown again.'),
		el('p', {}, el('a', { class: 'button primary small', target: '_blank', rel: 'noopener', href: whatsappLink(phone,
			`Elite Pre-School, Badami\n${appAddress()}\n\nಫೋನ್ ಸಂಖ್ಯೆ / Phone number: ${phone}\nಪಾಸ್‌ವರ್ಡ್ / Password: ${password}`) }, 'Send on WhatsApp')));

	async function parentLogin(child, back) {
		const data = getData();
		const links = await data.list('guardians', `&student_id=eq.${child.id}`);
		const logins = links.length ? await data.list('profiles', `&id=in.(${links.map((link) => link.profile_id).join(',')})`) : [];
		const place = el('div');
		const mine = SchoolModel.loginEmail(child.phone);
		const exists = logins.some((login) => login.email === mine);
		const typed = passwordInput();
		place.append(
			el('p', {}, button('Back to Students', back, 'button alt small')),
			box(el('h3', {}, `Parents of ${child.full_name}`),
				el('p', {}, exists ? 'They already have a login. A new password replaces the old one.' : `They will sign in with ${child.phone} and a password, and see only their own children.`),
				labelled(PASSWORD_FIELD.label, typed),
				button(exists ? 'Make a New Password' : 'Make a Login', async () => {
					const { password } = await data.makeLogin({ email: mine, role: 'parent', full_name: child.parent_name, student_id: child.id, reset: exists, password: chosenPassword(typed.value) });
					const page = await parentLogin(child, back);
					page.lastChild.before(password ? newLogin(child.parent_name, child.phone, password) : box(el('h3', {}, 'Added to their login'),
						el('p', {}, `${child.phone} already has a login, such as for a brother or sister. It now shows ${child.full_name} too. The password did not change.`)));
					place.replaceWith(page);
				}, 'button primary small')),
			box(el('h3', {}, 'Who can see this child'), ...(logins.length ? logins.map((login) => el('article', { class: 'record' },
				el('p', {}, [login.full_name, SchoolModel.loginName(login.email)].filter(Boolean).join(' · ')),
				button('Stop Access', async () => {
					if (!confirmed('Stop this person from seeing this child?')) return;
					await data.remove('guardians', 'profile_id', login.id, `&student_id=eq.${child.id}`);
					place.replaceWith(await parentLogin(child, back));
				}, 'button alt small'))) : [el('p', {}, 'Nobody outside the school.')])));
		return place;
	}

	return { updates, messages, reports, visitors, accounts, parentLogin, newLogin, PASSWORD_FIELD, chosenPassword, passwordInput, whatsappLink, deletedMoney };
};
