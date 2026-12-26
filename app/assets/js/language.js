// Kannada for the sign-in page and the parents' screens. The English text itself is the key, so a text
// without a translation simply stays in English. Staff screens are always in English.
window.SchoolLanguage = (function () {
	const KANNADA = {
		'Sign In': 'ಸೈನ್ ಇನ್',
		'For parents and staff.': 'ಪೋಷಕರು ಮತ್ತು ಸಿಬ್ಬಂದಿಗಾಗಿ.',
		'Phone number or email': 'ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ಇಮೇಲ್',
		'Password': 'ಪಾಸ್‌ವರ್ಡ್',
		'Keep me signed in. Do not tick this on a shared phone.': 'ಈ ಫೋನ್‌ನಲ್ಲಿ ಸೈನ್ ಇನ್ ಆಗಿಯೇ ಇರಲಿ. ಬೇರೆಯವರೂ ಬಳಸುವ ಫೋನ್‌ನಲ್ಲಿ ಇದನ್ನು ಆಯ್ಕೆ ಮಾಡಬೇಡಿ.',
		'Forgot password?': 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ?',
		'No login yet? Ask the school for one.': 'ಇನ್ನೂ ಲಾಗಿನ್ ಇಲ್ಲವೇ? ಶಾಲೆಯನ್ನು ಕೇಳಿ.',
		'Ask the school for a new password.': 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್‌ಗಾಗಿ ಶಾಲೆಯನ್ನು ಕೇಳಿ.',
		'The phone number, email or password is wrong.': 'ಫೋನ್ ಸಂಖ್ಯೆ, ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ.',
		'Today': 'ಇಂದು',
		'Messages': 'ಸಂದೇಶಗಳು',
		'Absence': 'ಗೈರುಹಾಜರಿ',
		'Fees': 'ಶುಲ್ಕ',
		'Progress': 'ಪ್ರಗತಿ',
		'My Child': 'ನನ್ನ ಮಗು',
		'My Account': 'ನನ್ನ ಖಾತೆ',
		'Child': 'ಮಗು',
		'Class': 'ತರಗತಿ',
		'At school today': 'ಇಂದು ಹಾಜರು',
		'Absent today': 'ಇಂದು ಗೈರುಹಾಜರು',
		'Attendance is not marked yet today': 'ಇಂದಿನ ಹಾಜರಾತಿ ಇನ್ನೂ ದಾಖಲಾಗಿಲ್ಲ',
		'Went home at {time} with {name}': 'ಮನೆಗೆ ಹೋದ ಸಮಯ: {time}. ಕರೆದೊಯ್ದವರು: {name}',
		'Coming up': 'ಮುಂದಿನ ದಿನಗಳು',
		'Holiday': 'ರಜೆ',
		'Event': 'ಕಾರ್ಯಕ್ರಮ',
		'From the classroom': 'ತರಗತಿಯಿಂದ',
		'Nothing yet. Updates from the teacher appear here.': 'ಇನ್ನೂ ಏನೂ ಇಲ್ಲ. ಶಿಕ್ಷಕರು ಕಳುಹಿಸುವ ಸುದ್ದಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.',
		'In class': 'ತರಗತಿಯಲ್ಲಿ',
		'To do at home': 'ಮನೆಯಲ್ಲಿ ಮಾಡಲು',
		'This week\'s plan': 'ಈ ವಾರದ ಯೋಜನೆ',
		'Food': 'ಆಹಾರ',
		'News': 'ಸುದ್ದಿ',
		'Only for your child': 'ನಿಮ್ಮ ಮಗುವಿಗೆ ಮಾತ್ರ',
		'Photo from the class': 'ತರಗತಿಯ ಫೋಟೋ',
		'The photo could not be loaded.': 'ಫೋಟೋ ತೆರೆಯಲಿಲ್ಲ.',
		'Write to the school. In an emergency, please call.': 'ಶಾಲೆಗೆ ಬರೆಯಿರಿ. ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ದಯವಿಟ್ಟು ಕರೆ ಮಾಡಿ.',
		'Your message': 'ನಿಮ್ಮ ಸಂದೇಶ',
		'Send': 'ಕಳುಹಿಸಿ',
		'Sent.': 'ಕಳುಹಿಸಲಾಗಿದೆ.',
		'School': 'ಶಾಲೆ',
		'You': 'ನೀವು',
		'No messages yet.': 'ಇನ್ನೂ ಸಂದೇಶಗಳಿಲ್ಲ.',
		'Tell the school when your child will not come.': 'ನಿಮ್ಮ ಮಗು ಬರದ ದಿನಗಳನ್ನು ಶಾಲೆಗೆ ತಿಳಿಸಿ.',
		'First day': 'ಮೊದಲ ದಿನ',
		'Last day': 'ಕೊನೆಯ ದಿನ',
		'Reason': 'ಕಾರಣ',
		'The last day cannot be before the first day.': 'ಕೊನೆಯ ದಿನ ಮೊದಲ ದಿನಕ್ಕಿಂತ ಮುಂಚೆ ಇರಬಾರದು.',
		'Tell the School': 'ಶಾಲೆಗೆ ತಿಳಿಸಿ',
		'The school can see it now.': 'ಶಾಲೆಗೆ ಈಗ ತಿಳಿಯುತ್ತದೆ.',
		'Days you told us about': 'ನೀವು ತಿಳಿಸಿದ ದಿನಗಳು',
		'None.': 'ಯಾವುದೂ ಇಲ್ಲ.',
		'Take Back': 'ಹಿಂಪಡೆಯಿರಿ',
		'Still to be paid': 'ಇನ್ನೂ ಪಾವತಿಸಬೇಕು',
		'Everything is paid. Thank you!': 'ಎಲ್ಲವೂ ಪಾವತಿಯಾಗಿದೆ. ಧನ್ಯವಾದಗಳು!',
		'Pay by UPI': 'UPI ಮೂಲಕ ಪಾವತಿಸಿ',
		'Pay to this UPI address in any UPI app:': 'ಯಾವುದೇ UPI ಆ್ಯಪ್‌ನಲ್ಲಿ ಈ UPI ವಿಳಾಸಕ್ಕೆ ಪಾವತಿಸಿ:',
		'Open My UPI App': 'ನನ್ನ UPI ಆ್ಯಪ್ ತೆರೆಯಿರಿ',
		'Then tell us, so that we can check it and give you a receipt.': 'ನಂತರ ನಮಗೆ ತಿಳಿಸಿ. ನಾವು ಪರಿಶೀಲಿಸಿ ರಸೀದಿ ನೀಡುತ್ತೇವೆ.',
		'Amount you paid (₹)': 'ನೀವು ಪಾವತಿಸಿದ ಮೊತ್ತ (₹)',
		'Reference number from the UPI app': 'UPI ಆ್ಯಪ್‌ನ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ',
		'I Have Paid': 'ನಾನು ಪಾವತಿಸಿದ್ದೇನೆ',
		'We will check it and add your receipt here.': 'ನಾವು ಪರಿಶೀಲಿಸಿ ನಿಮ್ಮ ರಸೀದಿಯನ್ನು ಇಲ್ಲಿ ಸೇರಿಸುತ್ತೇವೆ.',
		'History': 'ಇತಿಹಾಸ',
		'Paid': 'ಪಾವತಿಸಲಾಗಿದೆ',
		'Fee': 'ಶುಲ್ಕ',
		'Receipt': 'ರಸೀದಿ',
		'Back': 'ಹಿಂದೆ',
		'Print or Save as PDF': 'ಮುದ್ರಿಸಿ ಅಥವಾ PDF ಆಗಿ ಉಳಿಸಿ',
		'No reports yet.': 'ಇನ್ನೂ ವರದಿಗಳಿಲ್ಲ.',
		'English': 'ಇಂಗ್ಲಿಷ್',
		'Kannada': 'ಕನ್ನಡ',
		'Numbers': 'ಸಂಖ್ಯೆಗಳು',
		'Movement and play': 'ಚಲನೆ ಮತ್ತು ಆಟ',
		'Friends and feelings': 'ಸ್ನೇಹ ಮತ್ತು ಭಾವನೆಗಳು',
		'Art and music': 'ಕಲೆ ಮತ್ತು ಸಂಗೀತ',
		'Daily habits': 'ದಿನನಿತ್ಯದ ಅಭ್ಯಾಸಗಳು',
		'Just starting': 'ಈಗಷ್ಟೇ ಆರಂಭ',
		'Growing': 'ಪ್ರಗತಿಯಲ್ಲಿದೆ',
		'Confident': 'ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ಮಾಡುತ್ತದೆ',
		'Birthday': 'ಹುಟ್ಟಿದ ದಿನಾಂಕ',
		'Parent': 'ಪೋಷಕರು',
		'Phone number': 'ಫೋನ್ ಸಂಖ್ಯೆ',
		'Emergency contact': 'ತುರ್ತು ಸಂಪರ್ಕ',
		'May take the child home': 'ಮಗುವನ್ನು ಮನೆಗೆ ಕರೆದೊಯ್ಯಬಹುದಾದವರು',
		'Health': 'ಆರೋಗ್ಯ',
		'Photos in class updates': 'ತರಗತಿಯ ಸುದ್ದಿಯಲ್ಲಿ ಫೋಟೋ',
		'You agreed': 'ನೀವು ಒಪ್ಪಿದ್ದೀರಿ',
		'You have not agreed': 'ನೀವು ಒಪ್ಪಿಲ್ಲ',
		'Is something wrong or missing? Send us a message.': 'ಏನಾದರೂ ತಪ್ಪಾಗಿದೆಯೇ ಅಥವಾ ಬಿಟ್ಟುಹೋಗಿದೆಯೇ? ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ.',
		'Attendance': 'ಹಾಜರಾತಿ',
		'Present {present} of the last {total} school days.': 'ಕಳೆದ {total} ಶಾಲಾ ದಿನಗಳಲ್ಲಿ {present} ದಿನ ಹಾಜರು.',
		'Absent on:': 'ಗೈರುಹಾಜರಾದ ದಿನಗಳು:',
		'New password, at least 10 characters': 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್, ಕನಿಷ್ಠ 10 ಅಕ್ಷರಗಳು',
		'Save Password': 'ಪಾಸ್‌ವರ್ಡ್ ಉಳಿಸಿ',
		'Your new password is saved.': 'ನಿಮ್ಮ ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಉಳಿಸಲಾಗಿದೆ.',
		'Sign Out': 'ಸೈನ್ ಔಟ್',
		'Try Again': 'ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ',
		'No child is linked to this login. Please call the school.': 'ಈ ಲಾಗಿನ್‌ಗೆ ಯಾವ ಮಗುವೂ ಸೇರಿಲ್ಲ. ದಯವಿಟ್ಟು ಶಾಲೆಗೆ ಕರೆ ಮಾಡಿ.'
	};
	const REMEMBERED = 'school-language';

	let chosen = 'en';
	let allowed = true; // Off while a staff member is signed in.
	try { chosen = localStorage.getItem(REMEMBERED) === 'kn' ? 'kn' : 'en'; } catch { /* Storage can be turned off. */ }

	const isKannada = () => allowed && chosen === 'kn';

	return {
		isKannada,
		allow(value) {
			allowed = value;
			document.documentElement.lang = isKannada() ? 'kn' : 'en';
		},
		choose(language) {
			chosen = language;
			document.documentElement.lang = isKannada() ? 'kn' : 'en';
			try { localStorage.setItem(REMEMBERED, language); } catch { /* See above. */ }
		},
		t(text, values = {}) {
			const found = (isKannada() && KANNADA[text]) || text;
			return found.replace(/\{(\w+)\}/g, (_, name) => values[name]);
		},
		date: (day) => new Date(`${day}T00:00:00`).toLocaleDateString(isKannada() ? 'kn-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
		time: (moment) => new Date(moment).toLocaleString(isKannada() ? 'kn-IN' : 'en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }),
		clock: (moment) => new Date(moment).toLocaleTimeString(isKannada() ? 'kn-IN' : 'en-IN', { hour: 'numeric', minute: '2-digit' })
	};
})();
