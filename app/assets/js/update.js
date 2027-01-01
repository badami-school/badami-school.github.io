// Moves a page that is still open to the newest version, so that nobody has to close or refresh anything.
// build.js writes the version here and in version.txt. When the two differ, something else was published:
// a newer version, or an older one that was put back.
window.SCHOOL_VERSION = '1.3.1';

window.SchoolUpdate = (function () {
	const PAUSE = 5 * 60 * 1000;
	const TRIED = 'school-update';
	let wanted = '';
	let askedAt = -PAUSE;
	let hasTyped = false;

	const now = () => performance.now();

	// Never in the middle of something: words that were typed, work that is running, or a password that is shown only once.
	const isBusy = () => hasTyped || Boolean(document.querySelector('.password, button:disabled, input:disabled'));

	function move() {
		if (!wanted || isBusy()) return;
		// When the new files have not reached this place yet, one try is enough for now.
		let tried;
		try { tried = JSON.parse(sessionStorage.getItem(TRIED)); } catch { return; }
		if (tried?.version === wanted && Date.now() - tried.at < 2 * PAUSE) return;
		try { sessionStorage.setItem(TRIED, JSON.stringify({ version: wanted, at: Date.now() })); } catch { return; }
		location.reload();
	}

	async function look() {
		if (document.hidden) return;
		if (now() - askedAt >= PAUSE) {
			askedAt = now();
			try {
				const answer = await fetch('version.txt', { cache: 'no-store' });
				const version = answer.ok ? (await answer.text()).trim() : '';
				wanted = /^\d+\.\d+\.\d+$/.test(version) && version !== window.SCHOOL_VERSION ? version : '';
			} catch { return; /* No connection. It looks again later. */ }
		}
		move();
	}

	document.addEventListener('input', () => { hasTyped = true; }, true);
	document.addEventListener('visibilitychange', look);
	// In the app this is another screen, where nothing has been typed yet.
	window.addEventListener('hashchange', () => { hasTyped = false; look(); });
	setInterval(look, 15 * 60 * 1000);
	look();

	return { look };
})();
