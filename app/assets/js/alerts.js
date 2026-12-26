// Alerts on the phone of a parent or a staff member. The browser gives this phone an address, the database keeps it, and
// supabase/functions/alert-parents sends to it when somebody writes.
window.SchoolAlerts = (function () {
	const LATER = 'school-alerts-later';

	const isPossible = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
	// An iPhone allows alerts only after the app is on the Home Screen.
	const needsHomeScreen = () => !isPossible() && /iPhone|iPad/.test(navigator.userAgent);
	const isBlocked = () => isPossible() && Notification.permission === 'denied';

	async function subscription() {
		if (!isPossible()) return null;
		const worker = await navigator.serviceWorker.getRegistration();
		return worker ? worker.pushManager.getSubscription() : null;
	}

	const isOn = async () => isPossible() && Notification.permission === 'granted' && Boolean(await subscription());

	const bytes = (text) => Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), (letter) => letter.charCodeAt(0));

	// Answers false when the person says no to the phone's own question.
	async function turnOn(data, isStaff) {
		if (await Notification.requestPermission() !== 'granted') return false;
		const { key } = await data.alertKey();
		await navigator.serviceWorker.register(isStaff ? 'sw.js?for=staff' : 'sw.js');
		const { pushManager } = await navigator.serviceWorker.ready;
		await (await pushManager.getSubscription())?.unsubscribe(); // An old one may belong to an older key.
		const { endpoint } = await pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(key) });
		await data.saveAlertDevice(endpoint);
		return true;
	}

	async function turnOff(data) {
		const current = await subscription();
		if (!current) return;
		await data.remove('alert_devices', 'endpoint', current.endpoint);
		await current.unsubscribe();
	}

	// The browser can change the address, and another person can sign in on this phone.
	async function keepUp(data) {
		if (await isOn()) await data.saveAlertDevice((await subscription()).endpoint);
	}

	const isPutOff = () => { try { return Boolean(localStorage.getItem(LATER)); } catch { return false; } };
	const putOff = () => { try { localStorage.setItem(LATER, 'yes'); } catch { /* Storage can be turned off. */ } };

	return { isPossible, needsHomeScreen, isBlocked, isOn, turnOn, turnOff, keepUp, isPutOff, putOff };
})();
