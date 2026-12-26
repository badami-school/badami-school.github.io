// What a parent sees after signing in, and the cards that parents and staff both see. The database's
// access rules decide which children a parent can reach, so these screens only ask for "the students".
window.SchoolFamily = function ({ el, box, heading, button, labelled, choices, buildForm, say, today, getData }) {
	const { t, date, time, clock } = window.SchoolLanguage;

	const UPDATE_KINDS = { day: 'In class', homework: 'To do at home', plan: 'This week\'s plan', meal: 'Food', news: 'News' };
	const AREAS = {
		kannada: 'Kannada', english: 'English', numbers: 'Numbers', movement: 'Movement and play',
		friends: 'Friends and feelings', art: 'Art and music', habits: 'Daily habits'
	};
	const LEVELS = { starting: 'Just starting', growing: 'Growing', confident: 'Confident' };

	// ---- Cards for parents and staff ----

	// The photos are private, so they are fetched with the person's own sign-in.
	function privatePhoto(path) {
		const place = el('div', { class: 'update-photo' });
		getData().privatePhoto(path).then((blob) => {
			const address = URL.createObjectURL(blob);
			const image = el('img', { src: address, alt: t('Photo from the class') });
			image.addEventListener('load', () => URL.revokeObjectURL(address));
			place.append(image);
		}).catch(() => place.append(el('p', { class: 'hint' }, t('The photo could not be loaded.'))));
		return place;
	}

	const updateCard = (update, tag, ...extra) => el('article', { class: 'record' },
		el('h4', {}, t(UPDATE_KINDS[update.kind]), tag ? el('span', { class: 'tag' }, tag) : null),
		el('p', { class: 'hint' }, time(update.created_at)),
		el('p', { class: 'keep-lines' }, update.body),
		update.photo_path ? privatePhoto(update.photo_path) : null,
		...extra);

	const messageBubble = (message, schoolName, parentName) => el('div', { class: message.from_school ? 'bubble school' : 'bubble' },
		el('p', { class: 'hint' }, `${message.from_school ? schoolName : parentName} · ${time(message.created_at)}`),
		el('p', { class: 'keep-lines' }, message.body));

	const line = (name, value) => el('tr', {}, el('td', {}, name), el('td', {}, value));

	const receipt = (child, entry) => el('section', { class: 'box receipt' },
		el('h3', {}, 'Elite Pre-School, Badami'), el('p', {}, `Fee receipt no. ${entry.id}`),
		el('table', { class: 'alt' }, el('tbody', {},
			line('Date', SchoolModel.longDate(`${entry.entry_date}T00:00:00`)), line('Child', `${child.full_name}, ${child.class_name}`), line('Received from', child.parent_name),
			line('Amount', SchoolModel.rupees(entry.amount)), line('Paid by', entry.method), entry.note ? line('For', entry.note) : '')),
		el('p', {}, 'Signature: ______________________'));

	const reportCard = (child, report) => el('section', { class: 'box report' },
		el('h3', {}, `${child.full_name} · ${report.term}`), el('p', {}, child.class_name),
		el('table', { class: 'alt' }, el('tbody', {}, ...Object.entries(AREAS).filter(([area]) => report.levels[area]).map(([area, name]) => line(t(name), t(LEVELS[report.levels[area]]))))),
		report.note ? el('p', { class: 'keep-lines' }, report.note) : null);

	const printButton = () => button(t('Print or Save as PDF'), async () => window.print(), 'button primary small');

	// ---- The parents' screens ----

	let children = [];
	let child = null;

	async function load() {
		children = await getData().list('students', '&order=full_name');
		child = children.find((one) => one.id === child?.id) || children[0] || null;
	}

	// Adds the choice between brothers and sisters, and loads the screen again when it changes.
	const screen = (title, show) => async function () {
		await load();
		if (!child) return [heading(t(title)), box(el('p', {}, t('No child is linked to this login. Please call the school.')))];
		const place = el('div');
		const fill = async () => place.replaceChildren(...(await show(place, fill)).filter(Boolean));
		await fill();
		const picker = choices(children.map((one) => [String(one.id), one.full_name]), String(child.id));
		picker.addEventListener('change', async () => {
			child = children.find((one) => String(one.id) === picker.value);
			try { await fill(); } catch (error) { say(error.message, true); }
		});
		return [heading(t(title), children.length > 1 ? null : `${child.full_name}, ${child.class_name}`), children.length > 1 ? box(labelled(t('Child'), picker)) : null, place];
	};

	const eventLine = (event) => el('p', {}, el('b', {}, event.title), el('span', { class: 'tag' }, t(event.kind === 'holiday' ? 'Holiday' : 'Event')), el('br'),
		event.from_day === event.to_day ? date(event.from_day) : `${date(event.from_day)} - ${date(event.to_day)}`);

	const todayScreen = screen('Today', async () => {
		const data = getData();
		const [marks, updates, events] = await Promise.all([
			data.list('attendance', `&student_id=eq.${child.id}&day=eq.${today()}`),
			data.list('updates', `&or=(student_id.eq.${child.id},and(student_id.is.null,class_name.eq.${child.class_name}))&order=created_at.desc&limit=30`),
			data.list('events', `&to_day=gte.${today()}&order=from_day&limit=5`)
		]);
		const [mark] = marks;
		let state = 'Attendance is not marked yet today';
		if (mark) state = mark.is_present ? 'At school today' : 'Absent today';
		return [
			el('div', { class: 'tiles' }, el('div', { class: mark && !mark.is_present ? 'tile bad' : 'tile' }, el('strong', {}, child.full_name),
				mark?.picked_up_at ? t('Went home at {time} with {name}', { time: clock(mark.picked_up_at), name: mark.picked_up_by }) : t(state))),
			events.length ? box(el('h3', {}, t('Coming up')), ...events.map(eventLine)) : null,
			box(el('h3', {}, t('From the classroom')), ...(updates.length
				? updates.map((update) => updateCard(update, update.student_id ? t('Only for your child') : null))
				: [el('p', {}, t('Nothing yet. Updates from the teacher appear here.'))]))
		];
	});

	const messagesScreen = screen('Messages', async (place, again) => {
		const messages = await getData().list('messages', `&student_id=eq.${child.id}&order=id.desc&limit=100`);
		return [
			box(el('p', {}, t('Write to the school. In an emergency, please call.')),
				buildForm([{ name: 'body', label: t('Your message'), type: 'textarea', max: 1000, required: true }], {}, t('Send'), async ({ body }) => {
					await getData().add('messages', { student_id: child.id, from_school: false, body });
					await again();
					say(t('Sent.'));
				})),
			box(...(messages.length ? messages.map((message) => messageBubble(message, t('School'), t('You'))) : [el('p', {}, t('No messages yet.'))]))
		];
	});

	const absenceScreen = screen('Absence', async (place, again) => {
		const absences = await getData().list('absences', `&student_id=eq.${child.id}&order=from_day.desc&limit=30`);
		return [
			box(el('p', {}, t('Tell the school when your child will not come.')), buildForm([
				{ name: 'from_day', label: t('First day'), type: 'date', required: true, start: today() },
				{ name: 'to_day', label: t('Last day'), type: 'date', required: true, start: today() },
				{ name: 'reason', label: t('Reason'), max: 300, required: true }
			], {}, t('Tell the School'), async (values) => {
				if (values.to_day < values.from_day) throw new Error(t('The last day cannot be before the first day.'));
				await getData().add('absences', { ...values, student_id: child.id });
				await again();
				say(t('The school can see it now.'));
			})),
			box(el('h3', {}, t('Days you told us about')), ...(absences.length ? absences.map((absence) => el('article', { class: 'record' },
				el('p', {}, el('b', {}, absence.from_day === absence.to_day ? date(absence.from_day) : `${date(absence.from_day)} - ${date(absence.to_day)}`), el('br'), absence.reason),
				absence.to_day >= today() ? button(t('Take Back'), async () => {
					await getData().remove('absences', 'id', absence.id);
					await again();
				}, 'button alt small') : null)) : [el('p', {}, t('None.'))]))
		];
	});

	const feesScreen = screen('Fees', async (place, again) => {
		const [entries, settings] = await Promise.all([
			getData().list('fee_entries', `&student_id=eq.${child.id}&order=entry_date.desc,id.desc`), getData().settings()
		]);
		const due = entries.reduce((sum, entry) => sum + (entry.kind === 'charge' ? 1 : -1) * Number(entry.amount), 0);
		const upi = settings.upi;
		const link = `upi://pay?${new URLSearchParams({ pa: upi, pn: 'Elite Pre-School', am: due.toFixed(2), cu: 'INR', tn: `Fees ${child.full_name}` }).toString().replaceAll('+', '%20')}`;
		return [
			el('div', { class: 'tiles' }, due > 0
				? el('div', { class: 'tile bad' }, el('strong', {}, SchoolModel.rupees(due)), t('Still to be paid'))
				: el('div', { class: 'tile' }, t('Everything is paid. Thank you!'))),
			due > 0 && upi ? box(el('h3', {}, t('Pay by UPI')), el('p', {}, t('Pay to this UPI address in any UPI app:'), ' ', el('b', { class: 'upi' }, upi)),
				el('p', {}, el('a', { class: 'button small', href: link }, t('Open My UPI App'))),
				el('p', {}, t('Then tell us, so that we can check it and give you a receipt.')),
				buildForm([
					{ name: 'amount', label: t('Amount you paid (₹)'), type: 'number', min: 1, required: true, start: due },
					{ name: 'reference', label: t('Reference number from the UPI app'), max: 50, required: true }
				], {}, t('I Have Paid'), async ({ amount, reference }) => {
					await getData().add('messages', { student_id: child.id, from_school: false, body: `I paid ${SchoolModel.rupees(amount)} by UPI. Reference number: ${reference}` });
					await again();
					say(t('We will check it and add your receipt here.'));
				})) : null,
			box(el('h3', {}, t('History')), ...(entries.length ? entries.map((entry) => el('article', { class: 'record' },
				el('p', {}, el('b', {}, `${t(entry.kind === 'payment' ? 'Paid' : 'Fee')} ${SchoolModel.rupees(entry.amount)}`), ` · ${date(entry.entry_date)}`, entry.note ? ` · ${entry.note}` : ''),
				entry.kind === 'payment' ? button(t('Receipt'), async () => place.replaceChildren(receipt(child, entry), el('p', {}, printButton(), ' ', button(t('Back'), again, 'button alt small')))) : null))
				: [el('p', {}, t('None.'))]))
		];
	});

	const progressScreen = screen('Progress', async () => {
		const reports = await getData().list('progress_reports', `&student_id=eq.${child.id}&order=created_at.desc`);
		return reports.length ? [...reports.map((report) => reportCard(child, report)), el('p', {}, printButton())] : [box(el('p', {}, t('No reports yet.')))];
	});

	const childScreen = screen('My Child', async () => {
		const marks = await getData().list('attendance', `&student_id=eq.${child.id}&order=day.desc&limit=60`);
		const absent = marks.filter((mark) => !mark.is_present);
		const rows = [
			['Class', child.class_name], ['Birthday', child.birth_date && date(child.birth_date)], ['Parent', child.parent_name], ['Phone number', child.phone],
			['Emergency contact', child.other_contact], ['May take the child home', child.pickup_people], ['Health', child.health_notes],
			['Photos in class updates', t(child.photo_ok ? 'You agreed' : 'You have not agreed')]
		];
		return [
			box(el('h3', {}, child.full_name), el('div', { class: 'table-wrapper' }, el('table', { class: 'alt' }, el('tbody', {}, ...rows.map(([name, value]) => line(t(name), value || '-'))))),
				el('p', {}, el('a', { href: '#messages' }, t('Is something wrong or missing? Send us a message.')))),
			marks.length ? box(el('h3', {}, t('Attendance')), el('p', {}, t('Present {present} of the last {total} school days.', { present: marks.length - absent.length, total: marks.length })),
				absent.length ? el('p', {}, `${t('Absent on:')} ${absent.map((mark) => date(mark.day)).join(', ')}`) : null) : null
		];
	});

	const SCREENS = [
		{ id: 'today', title: 'Today', show: todayScreen },
		{ id: 'messages', title: 'Messages', show: messagesScreen },
		{ id: 'absence', title: 'Absence', show: absenceScreen },
		{ id: 'fees', title: 'Fees', show: feesScreen },
		{ id: 'progress', title: 'Progress', show: progressScreen },
		{ id: 'child', title: 'My Child', show: childScreen }
	];

	return { SCREENS, UPDATE_KINDS, AREAS, LEVELS, updateCard, messageBubble, receipt, reportCard };
};
