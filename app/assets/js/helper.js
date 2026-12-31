// The chat helper of both websites. It is not an AI: it looks for known words in a question and shows the answer
// that the school wrote for them, so it is free, works at once, and never makes anything up.
// What someone types stays on their screen. It is not sent or saved anywhere.
//
// An answer looks like this, with each text in English and Kannada:
//   ask    the question, as a button shows it
//   words  what people write when they mean it, with | between them. More words together count for more
//   weak   words that only decide when nothing else fits
//   say    the answer
//   go     where to read more: the address and its text
//   from   names of texts that an admin can change (data-edit). A changed text is shown in place of "say"
//   contact  true to add the school's phone number and WhatsApp
window.SchoolHelper = (function () {
	const TEXTS = {
		open: ['Ask a question', 'ಪ್ರಶ್ನೆ ಕೇಳಿ'],
		title: ['School helper', 'ಶಾಲೆಯ ಸಹಾಯಕ'],
		close: ['Close', 'ಮುಚ್ಚಿ'],
		hello: ['Namaste! Tap a question, or write your own. I am a simple helper with ready answers, not a person. What you write here is not sent to anyone.', 'ನಮಸ್ಕಾರ! ಒಂದು ಪ್ರಶ್ನೆಯನ್ನು ಒತ್ತಿ, ಅಥವಾ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ. ನಾನು ಸಿದ್ಧ ಉತ್ತರಗಳನ್ನು ಕೊಡುವ ಸರಳ ಸಹಾಯಕ, ವ್ಯಕ್ತಿಯಲ್ಲ. ನೀವು ಇಲ್ಲಿ ಬರೆದದ್ದು ಯಾರಿಗೂ ಹೋಗುವುದಿಲ್ಲ.'],
		question: ['Your question', 'ನಿಮ್ಮ ಪ್ರಶ್ನೆ'],
		send: ['Ask', 'ಕೇಳಿ'],
		which: ['Which one do you mean?', 'ನೀವು ಯಾವುದರ ಬಗ್ಗೆ ಕೇಳುತ್ತಿದ್ದೀರಿ?'],
		call: ['Call', 'ಕರೆ ಮಾಡಿ'],
		whatsapp: ['WhatsApp', 'ವಾಟ್ಸ್‌ಆ್ಯಪ್']
	};

	// ---- Finding the answer ----

	const wordsOf = (text) => text.normalize('NFC').toLowerCase().replace(/[\u200b-\u200d'’]/g, '').split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);

	// True when one letter is wrong, missing or extra.
	function isTypo(word, known) {
		if (Math.abs(word.length - known.length) > 1 || word[0] !== known[0]) return false;
		let start = 0;
		while (start < word.length && word[start] === known[start]) start++;
		const rest = (text, skip) => text.slice(start + skip);
		return rest(word, 1) === rest(known, 1) || rest(word, 1) === rest(known, 0) || rest(word, 0) === rest(known, 1);
	}

	// Kannada adds endings to a word, so its beginning is enough. English allows a short ending, such as "timings" for "timing".
	function isSame(word, known) {
		if (word === known) return true;
		if (/[\u0c80-\u0cff]/.test(known)) return word.startsWith(known);
		if (known.length >= 4 && word.startsWith(known) && word.length - known.length <= 3) return true;
		return known.length >= 6 && isTypo(word, known);
	}

	function points(asked, list, each) {
		return (list || '').split('|').map(wordsOf).filter((known) => known.length).reduce((sum, known) => {
			const found = asked.some((_, at) => known.every((word, index) => asked[at + index] && isSame(asked[at + index], word)));
			return sum + (found ? each * (2 * known.length - 1) : 0);
		}, 0);
	}

	// The best answers: none, one, or a few that fit equally well. An answer that the school added wins from ours.
	function find(question, answers) {
		const asked = wordsOf(question);
		const scored = answers.map((answer) => ({ answer, score: points(asked, answer.words, 2) + points(asked, answer.weak, 1) }))
			.filter(({ answer, score }) => score >= (answer.least || 1));
		const best = Math.max(...scored.map(({ score }) => score));
		const found = scored.filter(({ score }) => score === best).map(({ answer }) => answer);
		return found.some((answer) => answer.least) ? found.slice(0, 1) : found.slice(0, 3);
	}

	// ---- What the school changed or added in the app ----

	const plain = (text) => text.replace(/\*\*/g, '').replace(/ *\| */g, ' - ');
	const COMMON = new Set('a an the is are was be do does did can will would should i my me we our us you your it its to of in on at for and or with by from about what when where which who why how much many there this that have has any get need know child children school'.split(' '));

	// Under "Questions and answers" on the Admissions page, an admin can write new lines such as "**Question?** Answer".
	function addedAnswers(rows) {
		const lines = rows.get('apply.questions')?.split('\n') || [];
		return lines.map((line) => line.match(/^\s*\*\*(.+?)\*\*\s*(.+)$/)).filter(Boolean).map(([, ask, say]) => {
			const words = wordsOf(ask).filter((word) => !COMMON.has(word)).map((word) => /^[a-z]{4,}s$/.test(word) ? word.slice(0, -1) : word);
			// At least half of its words must be in the question.
			return { ask: [ask, ask], say: [plain(say), plain(say)], words: words.join('|'), least: Math.max(2, words.length) };
		});
	}

	// Asked only when someone opens the helper, and never with what they typed. On a slow connection the first
	// answer waits only this long. Until the database answers, the changes that live.js kept in the browser are used.
	const LONGEST_WAIT_MS = 1000;
	const byKey = (rows) => new Map(rows.map((row) => [row.key, row.value]));
	function remembered() {
		try { return byKey(JSON.parse(localStorage.getItem('school-content') || '[]')); } catch { return new Map(); }
	}

	let ready;
	const saved = { rows: new Map(), settings: {} };
	async function getSaved() {
		if (!SchoolModel.isConnected()) return saved;
		if (!ready) {
			saved.rows = remembered();
			const school = SchoolModel.connect(window.SCHOOL_DATABASE);
			const loading = Promise.all([
				school.siteContent().then((rows) => { saved.rows = byKey(rows); }).catch(() => {}),
				school.settings().then((settings) => { saved.settings = settings; }).catch(() => {})
			]);
			ready = Promise.race([loading, new Promise((resolve) => { setTimeout(resolve, LONGEST_WAIT_MS); })]);
		}
		await ready;
		return saved;
	}

	// ---- The chat ----

	// The answers are typed out, which is easier to follow. A tap shows the rest at once, and people who
	// turned off animations on their phone get the whole answer straight away.
	const THINKING_MS = 350;
	const WORD_MS = 45;
	const TYPING_MS = 1400;

	function make(tag, className, ...children) {
		const element = document.createElement(tag);
		if (className) element.className = className;
		element.append(...children);
		return element;
	}

	function makeButton(className, text, work) {
		const element = make('button', className, text);
		element.type = 'button';
		element.addEventListener('click', work);
		return element;
	}

	let button = null;
	let panel = null;
	let shown = null;

	function hide() {
		panel?.remove();
		button?.remove();
		panel = button = shown = null;
	}

	// Shows the button for a list of answers. The last answer is for questions that fit nothing.
	// "screens" is the list of screens a person may open, for answers that lead to one of them.
	function show({ answers, unknown, isKannada = false, screens = null, notAllowed = null }) {
		const now = JSON.stringify([answers.length && answers[0].ask, isKannada, screens]);
		if (shown === now) return; // The same person opened another screen, so the chat stays.
		hide();
		shown = now;
		const t = (pair) => pair[isKannada ? 1 : 0];
		const talk = make('div', 'helper-talk');
		const isStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
		// A screen reader hears each answer once and whole from here, and not word by word.
		const read = make('p', 'helper-read');
		read.setAttribute('role', 'status');
		const told = new Set();

		// Each question and its answer are one turn. The newest turn is at least as high as the chat (helper.css), so its
		// question moves to the top once, and nothing moves again while the answer grows below it.
		let turn = null;
		let finish = () => {}; // Shows the rest of the answer that is being typed.

		function add(element) {
			turn.append(element);
			return element;
		}

		function startTurn(question) {
			finish();
			talk.querySelectorAll('.helper-choices').forEach((old) => old.remove()); // Only the newest questions can be tapped.
			turn = make('div', 'helper-turn', make('div', 'helper-asked', make('p', '', question)), make('div', 'helper-dots', make('i'), make('i'), make('i')));
			talk.append(turn);
			talk.scrollTo({ top: turn.offsetTop, behavior: isStill() ? 'instant' : 'smooth' });
			return turn;
		}

		const pause = (time) => new Promise((resolve) => { setTimeout(resolve, isStill() ? 0 : time); });

		// Shows a text word by word. A long one goes faster, so that nobody waits longer than TYPING_MS.
		function type(place, text) {
			if (isStill()) {
				place.textContent = text;
				return Promise.resolve();
			}
			const words = text.split(/(?<=\s)/);
			const time = Math.min(TYPING_MS, words.length * WORD_MS);
			return new Promise((resolve) => {
				const start = performance.now();
				let isDone = false;
				finish = () => {
					if (isDone) return;
					isDone = true;
					place.textContent = text;
					resolve();
				};
				(function step() {
					if (isDone) return;
					const count = Math.ceil(words.length * (performance.now() - start) / time);
					if (count >= words.length) {
						finish();
						return;
					}
					place.textContent = words.slice(0, count).join('');
					requestAnimationFrame(step);
				})();
			});
		}

		function link(href, text) {
			const element = make('a', '', text);
			element.href = href;
			if (/^https:/.test(href)) {
				element.target = '_blank';
				element.rel = 'noopener';
			}
			if (href.startsWith('#')) element.addEventListener('click', close);
			return element;
		}

		const choices = (list) => {
			if (list.length) add(make('div', 'helper-choices', ...list.map((answer) => makeButton('', t(answer.ask), () => {
				panel.focus({ preventScroll: true }); // The tapped button goes away.
				reply(t(answer.ask), () => [answer]);
			}))));
		};
		// Questions that were not asked yet come first.
		function suggest(count, current = null) {
			const others = answers.filter((answer) => answer.top && answer !== current);
			choices([...others.filter((answer) => !told.has(answer)), ...others.filter((answer) => told.has(answer))].slice(0, count));
		}

		// Answers a question. "search" gives the answers that fit, after the school's own changes are known.
		async function reply(question, search) {
			const mine = startTurn(question);
			const [{ rows, settings }] = await Promise.all([getSaved(), pause(THINKING_MS)]);
			mine.querySelector('.helper-dots').remove();
			const found = search(rows);
			const answer = found.length > 1 ? null : found[0] || unknown;
			const isClosed = answer && screens && answer.go?.[0].startsWith('#') && !screens.includes(answer.go[0].slice(1));
			const changed = (answer?.from || []).filter((name) => rows.get(name)).map((name) => plain(rows.get(name)));
			let text = t(TEXTS.which);
			if (answer) text = isClosed ? t(notAllowed) : changed.join('\n') || t(answer.say);

			const words = make('p');
			const bubble = make('div', 'helper-answer', words);
			mine.append(bubble);
			read.textContent = text;
			if (mine === turn) await type(words, text);
			else words.textContent = text; // Another question was asked meanwhile.

			if (answer?.go && !isClosed) bubble.append(link(answer.go[0], t(answer.go.slice(1))));
			if (answer?.contact) {
				const { phone, whatsapp } = settings;
				if (phone) bubble.append(link(`tel:${phone.replace(/[^\d+]/g, '')}`, `${t(TEXTS.call)}: ${phone}`));
				if (whatsapp) bubble.append(link(`https://wa.me/${whatsapp}`, t(TEXTS.whatsapp)));
			}
			if (answer) told.add(answer);
			if (mine !== turn) return;
			if (answer) suggest(answer === unknown ? 4 : 3, answer);
			else choices(found);
		}

		const ask = (question) => reply(question, (rows) => find(question, screens ? answers : [...addedAnswers(rows), ...answers]));

		function open() {
			getSaved();
			if (!turn) {
				turn = make('div', 'helper-turn', make('div', 'helper-answer', make('p', '', t(TEXTS.hello))));
				talk.append(turn);
				suggest(5);
			}
			button.hidden = true;
			panel.hidden = false;
			button.setAttribute('aria-expanded', 'true');
			panel.focus({ preventScroll: true });
		}

		function close() {
			panel.hidden = true;
			button.hidden = false;
			button.setAttribute('aria-expanded', 'false');
			button.focus({ preventScroll: true });
		}

		const field = make('input');
		field.type = 'text';
		field.maxLength = 200;
		field.autocomplete = 'off';
		field.placeholder = t(TEXTS.question);
		field.setAttribute('aria-label', t(TEXTS.question));
		const send = make('button', '', t(TEXTS.send));
		send.type = 'submit';
		const form = make('form', '', field, send);
		form.addEventListener('submit', (event) => {
			event.preventDefault();
			const question = field.value.trim();
			field.value = '';
			if (!question) return;
			// The keyboard of a phone would cover the chat, so it goes away and the whole answer can be seen.
			if (matchMedia('(pointer: coarse)').matches) panel.focus({ preventScroll: true });
			ask(question);
		});

		const cross = makeButton('helper-close', '×', close);
		cross.setAttribute('aria-label', t(TEXTS.close));
		panel = make('section', 'helper', make('div', 'helper-top', make('b', '', t(TEXTS.title)), cross), talk, read, form);
		talk.addEventListener('click', () => finish());
		panel.hidden = true;
		panel.tabIndex = -1;
		panel.setAttribute('role', 'dialog');
		panel.setAttribute('aria-label', t(TEXTS.title));
		panel.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
		const icon = make('span', 'icon solid fa-comments');
		icon.setAttribute('aria-hidden', 'true');
		button = makeButton('helper-button', icon, open);
		button.append(t(TEXTS.open));
		button.setAttribute('aria-expanded', 'false');
		document.body.append(button, panel);
	}

	return { show, hide, find, addedAnswers };
})();
