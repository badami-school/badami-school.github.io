// What a parent sees after signing in, and the cards that parents and staff both see. The database's
// access rules decide which children a parent can reach, so these screens only ask for "the students".
window.SchoolFamily = function ({ el, box, heading, button, labelled, choices, buildForm, say, today, downloadBox, getData, getRank }) {
	const { t, date, time, clock } = window.SchoolLanguage;

	const UPDATE_KINDS = { day: 'In class', homework: 'To do at home', plan: 'This week\'s plan', meal: 'Food', news: 'News' };
	const AREAS = {
		kannada: 'Kannada', english: 'English', numbers: 'Numbers', movement: 'Movement and play',
		friends: 'Friends and feelings', art: 'Art and music', habits: 'Daily habits'
	};
	const SIGNS = { sleep: 'Slept badly', food: 'Did not eat', unwell: 'A little unwell', upset: 'Upset or sad' };
	const LEVELS = { starting: 'Just starting', growing: 'Growing', confident: 'Confident' };

	// ---- Cards for parents and staff ----

	// A photo is fetched only when the person scrolls near it, which saves mobile data.
	const waiting = new WeakMap();
	const watcher = new IntersectionObserver((places) => places.filter((place) => place.isIntersecting).forEach(({ target }) => {
		watcher.unobserve(target);
		waiting.get(target)();
	}), { rootMargin: '300px' });

	// The photos are private, so they are fetched with the person's own sign-in.
	function privatePhoto(path, canSave = false) {
		const place = el('div', { class: 'update-photo is-waiting' });
		waiting.set(place, () => getData().privatePhoto(path).then((blob) => {
			const address = URL.createObjectURL(blob);
			const image = el('img', { src: address, alt: t('Photo from the class') });
			place.append(image);
			// A photo that can be saved keeps its address for as long as the page is open.
			if (canSave) place.append(el('a', { class: 'button small', href: address, download: `school-photo-${path}` }, t('Save Photo')));
			else image.addEventListener('load', () => URL.revokeObjectURL(address));
		}).catch(() => place.append(el('p', { class: 'hint' }, t('The photo could not be loaded.'))))
			.finally(() => place.classList.remove('is-waiting')));
		watcher.observe(place);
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

	// Receipts and reports are printed, so they say whose they are.
	const letterhead = () => el('p', {}, el('b', {}, 'Elite Pre-School, Badami'), el('br'), t('Run by Shri Shankari Educational Society'));

	const receipt = (child, entry) => el('section', { class: 'box receipt' },
		letterhead(), el('h3', {}, `Fee receipt no. ${entry.id}`),
		el('table', { class: 'alt' }, el('tbody', {},
			line('Date', SchoolModel.longDate(`${entry.entry_date}T00:00:00`)), line('Child', `${child.full_name}, ${child.class_name}`), line('Received from', child.parent_name),
			line('Amount', SchoolModel.rupees(entry.amount)), line('Paid by', entry.method), entry.note ? line('For', entry.note) : '')),
		el('p', {}, 'Signature: ______________________'));

	const reportCard = (child, report) => el('section', { class: 'box report' },
		letterhead(), el('h3', {}, `${child.full_name} · ${report.term}`), el('p', {}, child.class_name),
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

	// What is only for this child, and what each class shared while the child was in it.
	async function forChild() {
		const times = await getData().list('class_times', `&student_id=eq.${child.id}`);
		const moment = (text) => `"${encodeURIComponent(text)}"`;
		const classes = times.map((time) => `and(student_id.is.null,class_name.eq.${time.class_name},created_at.gte.${moment(time.from_at)}${time.to_at ? `,created_at.lt.${moment(time.to_at)}` : ''})`);
		return `&or=(${[`student_id.eq.${child.id}`, ...classes].join(',')})&order=created_at.desc`;
	}

	const whyAlerts = () => getRank() ? 'Get an alert when a parent writes or a new form arrives.' : t('Get an alert when the school writes to you or shares something.');

	async function alertsBox(again) {
		if (!SchoolAlerts.isPossible() || SchoolAlerts.isBlocked() || SchoolAlerts.isPutOff() || await SchoolAlerts.isOn()) return null;
		return box(el('h3', {}, t('Alerts on this phone')), el('p', {}, whyAlerts()),
			button(t('Turn On Alerts'), async () => {
				const isOn = await SchoolAlerts.turnOn(getData(), Boolean(getRank()));
				await again();
				say(t(isOn ? 'Alerts are on.' : 'Alerts stay off. You can turn them on later under My Account.'));
			}, 'button primary small'), ' ',
			button(t('Not Now'), async () => {
				SchoolAlerts.putOff();
				await again();
			}, 'button alt small'));
	}

	// Alerts can be turned on and off here at any time.
	async function alertsSetting() {
		const place = el('div');
		async function show() {
			let content;
			if (SchoolAlerts.needsHomeScreen()) content = [el('p', {}, t('On an iPhone, first add this app to the Home Screen: tap Share, then Add to Home Screen. Then open it from there.'))];
			else if (!SchoolAlerts.isPossible()) content = [el('p', {}, t('This browser cannot show alerts. Try Chrome.'))];
			else if (SchoolAlerts.isBlocked()) content = [el('p', {}, t('Alerts are blocked on this phone. Allow notifications for this app in the browser settings.'))];
			else if (await SchoolAlerts.isOn()) {
				content = [el('p', {}, t('Alerts are on.')), button(t('Turn Off Alerts'), async () => {
					await SchoolAlerts.turnOff(getData());
					await show();
				}, 'button alt small')];
			} else {
				content = [el('p', {}, whyAlerts()), button(t('Turn On Alerts'), async () => {
					await SchoolAlerts.turnOn(getData(), Boolean(getRank()));
					await show();
				}, 'button primary small')];
			}
			place.replaceChildren(box(el('h3', {}, t('Alerts on this phone')), ...content));
		}
		await show();
		return place;
	}

	// Only before noon, because the teacher needs it at the start of the day.
	function morningBox(note, mark, again) {
		if (new Date().getHours() >= 12 || mark?.picked_up_at || (mark && !mark.is_present)) return null;
		const title = el('h3', {}, t('How is {name} this morning?', { name: child.full_name }));
		if (note) {
			return box(title, el('p', {}, [...note.signs.map((sign) => t(SIGNS[sign])), note.words].filter(Boolean).join(', ')), el('p', { class: 'hint' }, t('The teacher can see this.')),
				button(t('Change'), async () => again(true), 'button alt small'));
		}
		return box(title, el('p', {}, t('Tell the teacher if something is different today. If all is well, you need not do anything.')),
			buildForm([
				...Object.entries(SIGNS).map(([name, text]) => ({ name, label: t(text), type: 'checkbox' })),
				{ name: 'words', label: t('Anything else (you can leave this out)'), max: 200 }
			], {}, t('Tell the Teacher'), async ({ words, ...signs }) => {
				const chosen = Object.keys(SIGNS).filter((name) => signs[name]);
				if (!chosen.length && !words) throw new Error(t('Choose one, or write a few words.'));
				await getData().put('morning_notes', { student_id: child.id, day: today(), signs: chosen, words });
				await again();
				say(t('The teacher can see this.'));
			}));
	}

	const todayScreen = screen('Today', async (place, again) => {
		const data = getData();
		const mine = await forChild();
		const [marks, updates, events, notes, messages] = await Promise.all([
			data.list('attendance', `&student_id=eq.${child.id}&day=eq.${today()}`),
			data.list('updates', `${mine}&limit=30`),
			data.list('events', `&to_day=gte.${today()}&order=from_day&limit=5`),
			data.list('morning_notes', `&student_id=eq.${child.id}&day=eq.${today()}`),
			data.list('messages', `&student_id=eq.${child.id}&order=id.desc&limit=1`)
		]);
		const [latest] = messages;
		// An alert opens this screen, so a message that waits for the parent is shown here too.
		const isWaiting = latest?.from_school && Date.now() - new Date(latest.created_at) < 7 * 24 * 60 * 60 * 1000;
		const morning = el('div');
		const showMorning = (note) => morning.replaceChildren(morningBox(note, marks[0], (change) => change ? showMorning(null) : again()) || '');
		showMorning(notes[0]);
		const [mark] = marks;
		let state = 'Attendance is not marked yet today';
		if (mark) state = mark.is_present ? 'At school today' : 'Absent today';
		return [
			el('div', { class: 'tiles' }, el('div', { class: mark && !mark.is_present ? 'tile bad' : 'tile' }, el('strong', {}, child.full_name),
				mark?.picked_up_at ? t('Went home at {time} with {name}', { time: clock(mark.picked_up_at), name: mark.picked_up_by }) : t(state))),
			await alertsBox(again),
			isWaiting ? box(el('h3', {}, t('Message from the school')), messageBubble(latest, t('School'), t('You')), el('p', {}, el('a', { class: 'button small', href: '#messages' }, t('Open Messages')))) : null,
			morning,
			events.length ? box(el('h3', {}, t('Coming up')), ...events.map(eventLine)) : null,
			box(el('h3', {}, t('From the classroom')), ...(updates.length
				? updates.map((update) => updateCard(update, update.student_id ? t('Only for your child') : null))
				: [el('p', {}, t('Nothing yet. Updates from the teacher appear here.'))])),
			downloadBox()
		];
	});

	const PHOTOS_AT_ONCE = 12;

	const photosScreen = screen('Photos', async () => {
		const album = el('div', { class: 'album' });
		const mine = await forChild();
		const older = button(t('Show Older Photos'), showMore, 'button alt small');
		let shown = 0;
		async function showMore() {
			// Asks for one more than it shows, to know whether there are older ones.
			const updates = await getData().list('updates', `${mine}&photo_path=neq.&limit=${PHOTOS_AT_ONCE + 1}&offset=${shown}`);
			const now = updates.slice(0, PHOTOS_AT_ONCE);
			shown += now.length;
			album.append(...now.map((update) => el('article', { class: 'box' }, privatePhoto(update.photo_path, true),
				el('p', { class: 'hint' }, time(update.created_at)), el('p', { class: 'keep-lines' }, update.body))));
			older.hidden = updates.length <= PHOTOS_AT_ONCE;
		}
		await showMore();
		if (!shown) return [box(el('p', {}, t('No photos yet. Photos that the teacher shares appear here.')))];
		return [el('p', {}, t('These photos can show other children too. Please do not post them in public.')), album, el('p', {}, older)];
	});

	const messagesScreen = screen('Messages', async (place, again) => {
		const messages = await getData().list('messages', `&student_id=eq.${child.id}&order=id.desc&limit=100`);
		return [
			box(el('p', {}, t('Write to the school. In an emergency, please call.')),
				buildForm([{ name: 'body', label: t('Your message'), type: 'textarea', max: 1000, required: true }], {}, t('Send'), async ({ body }) => {
					await getData().add('messages', { student_id: child.id, from_school: false, body });
					getData().alertStaff();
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
					getData().alertStaff();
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
		{ id: 'photos', title: 'Photos', show: photosScreen },
		{ id: 'absence', title: 'Absence', show: absenceScreen },
		{ id: 'fees', title: 'Fees', show: feesScreen },
		{ id: 'progress', title: 'Progress', show: progressScreen },
		{ id: 'child', title: 'My Child', show: childScreen }
	];

	return { SCREENS, UPDATE_KINDS, AREAS, SIGNS, LEVELS, alertsBox, alertsSetting, updateCard, messageBubble, receipt, reportCard };
};
