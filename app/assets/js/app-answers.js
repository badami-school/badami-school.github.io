// What the chat helper of the app knows. shared/assets/js/helper.js explains the parts of an answer.
// There is one list for the sign-in page, one for parents and one for staff. Staff screens are in English, so their
// answers are too. This file is public: write how the app works, and never names, figures or plans.
window.SchoolAnswers = (function () {
	// On the sign-in page and for parents and staff alike.
	const INSTALL = {
		ask: ['How do I install the app?', 'ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವುದು ಹೇಗೆ?'],
		words: 'install|apk|play store|download app|download the app|android app|ಇನ್ಸ್ಟಾಲ್|ಆ್ಯಪ್ ಡೌನ್ಲೋಡ್|ಪ್ಲೇ ಸ್ಟೋರ್',
		say: ['On an Android phone, tap "Download the App". It is on the sign-in page, and at the bottom of the first page after you sign in. Then open the file and tap Install. On an iPhone, open this page in Safari, tap Share, then Add to Home Screen.', 'ಆಂಡ್ರಾಯ್ಡ್ ಫೋನ್‌ನಲ್ಲಿ "ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ" ಒತ್ತಿ. ಅದು ಸೈನ್ ಇನ್ ಪುಟದಲ್ಲಿ ಮತ್ತು ಸೈನ್ ಇನ್ ಆದ ಮೇಲೆ ಮೊದಲ ಪುಟದ ಕೊನೆಯಲ್ಲಿದೆ. ನಂತರ ಫೈಲ್ ತೆರೆದು Install ಒತ್ತಿ. ಐಫೋನ್‌ನಲ್ಲಿ ಈ ಪುಟವನ್ನು Safari ಯಲ್ಲಿ ತೆರೆದು Share, ನಂತರ Add to Home Screen ಒತ್ತಿ.']
	};
	const SIGN_IN = [
		{
			top: true,
			ask: ['I forgot my password', 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೇನೆ'],
			words: 'forgot|forget|password|new password|wrong|reset|not working|ಪಾಸ್ವರ್ಡ್|ಮರೆತ|ತಪ್ಪು|maretu|marethe',
			say: ['Ask the school for a new password. They can make one for you at once. If you sign in with an email address, write it above and tap "Forgot password?".', 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್‌ಗಾಗಿ ಶಾಲೆಯನ್ನು ಕೇಳಿ. ಅವರು ತಕ್ಷಣ ಮಾಡಿಕೊಡಬಹುದು. ನೀವು ಇಮೇಲ್ ಬಳಸಿ ಸೈನ್ ಇನ್ ಆಗುವುದಾದರೆ, ಅದನ್ನು ಮೇಲೆ ಬರೆದು "ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿದ್ದೀರಾ?" ಒತ್ತಿ.'],
			contact: true
		},
		{
			top: true,
			ask: ['How do I get a login?', 'ಲಾಗಿನ್ ಪಡೆಯುವುದು ಹೇಗೆ?'],
			words: 'get login|no login|new login|account|register|sign up|first time|get a login|ಲಾಗಿನ್|ಖಾತೆ|ಮೊದಲ ಬಾರಿ',
			weak: 'login',
			say: ['The school makes a login for each parent when the child joins. Ask the school for yours.', 'ಮಗು ಶಾಲೆಗೆ ಸೇರಿದಾಗ ಶಾಲೆ ಪ್ರತಿ ಪೋಷಕರಿಗೆ ಲಾಗಿನ್ ಮಾಡಿಕೊಡುತ್ತದೆ. ನಿಮ್ಮ ಲಾಗಿನ್‌ಗಾಗಿ ಶಾಲೆಯನ್ನು ಕೇಳಿ.'],
			contact: true
		},
		{
			top: true,
			ask: ['What do I write to sign in?', 'ಸೈನ್ ಇನ್ ಆಗಲು ಏನು ಬರೆಯಬೇಕು?'],
			words: 'phone number|how to sign in|sign in|log in|which number|email|user name|username|ಸೈನ್ ಇನ್|ಫೋನ್ ಸಂಖ್ಯೆ|ಯಾವ ಸಂಖ್ಯೆ|ಇಮೇಲ್',
			say: ['First choose who you are, such as Parent or Staff. Then write the phone number that you gave the school, and the password that the school gave you.', 'ಮೊದಲು ನೀವು ಯಾರೆಂದು ಆಯ್ಕೆ ಮಾಡಿ, ಉದಾಹರಣೆಗೆ ಪೋಷಕರು ಅಥವಾ ಸಿಬ್ಬಂದಿ. ನಂತರ ನೀವು ಶಾಲೆಗೆ ಕೊಟ್ಟ ಫೋನ್ ಸಂಖ್ಯೆ ಮತ್ತು ಶಾಲೆ ನಿಮಗೆ ಕೊಟ್ಟ ಪಾಸ್‌ವರ್ಡ್ ಬರೆಯಿರಿ.']
		},
		{
			top: true,
			ask: ['How do I join the school?', 'ಶಾಲೆಗೆ ಸೇರುವುದು ಹೇಗೆ?'],
			words: 'admission|apply|join|enrol|waitlist|about school|website|timing|class|ಪ್ರವೇಶ|ಅರ್ಜಿ|ಸೇರ|ತರಗತಿ|ವೆಬ್ಸೈಟ್|arji|pravesha',
			say: ['The school website tells you about the classes and has the form to apply.', 'ಶಾಲೆಯ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ತರಗತಿಗಳ ವಿವರ ಮತ್ತು ಪ್ರವೇಶದ ಅರ್ಜಿ ಇದೆ.'],
			go: ['../apply.html', 'Open the form', 'ಅರ್ಜಿ ತೆರೆಯಿರಿ']
		},
		{
			ask: ['Can I stay signed in?', 'ಯಾವಾಗಲೂ ಸೈನ್ ಇನ್ ಆಗಿಯೇ ಇರಬಹುದೇ?'],
			words: 'stay signed|keep me|every time|again and again|remember|shared phone|ಪ್ರತಿ ಸಲ|ಪ್ರತಿ ಬಾರಿ',
			say: ['Yes. Tick "Keep me signed in" before you sign in. Do not tick it on a phone that others use too.', 'ಹೌದು. ಸೈನ್ ಇನ್ ಆಗುವ ಮೊದಲು "ಈ ಫೋನ್‌ನಲ್ಲಿ ಸೈನ್ ಇನ್ ಆಗಿಯೇ ಇರಲಿ" ಎಂಬುದನ್ನು ಆಯ್ಕೆ ಮಾಡಿ. ಬೇರೆಯವರೂ ಬಳಸುವ ಫೋನ್‌ನಲ್ಲಿ ಮಾಡಬೇಡಿ.']
		},
		INSTALL
	];

	const PARENT = [
		{
			top: true,
			ask: ['My child will not come to school', 'ನನ್ನ ಮಗು ಶಾಲೆಗೆ ಬರುವುದಿಲ್ಲ'],
			words: 'absent|absence|leave|not come|not coming|day off|sick|fever|ill|unwell|ಬರಲ್ಲ|ಬರುವುದಿಲ್ಲ|ಗೈರು|ರಜೆ ಬೇಕು|ಜ್ವರ|ಹುಷಾರಿಲ್ಲ|jwara|jvara|baralla|husharilla',
			say: ['Tell the school under Absence. Choose the first and the last day, and write the reason.', '"ಗೈರುಹಾಜರಿ"ಯಲ್ಲಿ ಶಾಲೆಗೆ ತಿಳಿಸಿ. ಮೊದಲ ಮತ್ತು ಕೊನೆಯ ದಿನವನ್ನು ಆರಿಸಿ, ಕಾರಣ ಬರೆಯಿರಿ.'],
			go: ['#absence', 'Open Absence', 'ಗೈರುಹಾಜರಿ ತೆರೆಯಿರಿ']
		},
		{
			top: true,
			ask: ['What did my child do today?', 'ಇಂದು ನನ್ನ ಮಗು ಏನು ಮಾಡಿತು?'],
			words: 'today|homework|home work|update|classwork|activity|meal|ate|ಇಂದು|ಇವತ್ತು|ಮನೆಗೆಲಸ|ಹೋಂವರ್ಕ್|ಸುದ್ದಿ|ivattu|homwork',
			say: ['Open Today. It shows what the teacher shared, with photos and things to do at home.', '"ಇಂದು" ತೆರೆಯಿರಿ. ಶಿಕ್ಷಕರು ಹಂಚಿಕೊಂಡ ಸುದ್ದಿ, ಫೋಟೋ ಮತ್ತು ಮನೆಯಲ್ಲಿ ಮಾಡುವ ಕೆಲಸ ಅಲ್ಲಿ ಕಾಣುತ್ತದೆ.'],
			go: ['#today', 'Open Today', 'ಇಂದು ತೆರೆಯಿರಿ']
		},
		{
			top: true,
			ask: ['How do I see and pay the fees?', 'ಶುಲ್ಕ ನೋಡುವುದು ಮತ್ತು ಪಾವತಿಸುವುದು ಹೇಗೆ?'],
			words: 'fee|fees|pay|paid|payment|upi|due|receipt|balance|ಶುಲ್ಕ|ಫೀಸ್|ಪಾವತಿ|ರಸೀದಿ|ಹಣ|shulka|duddu|rasidi',
			say: ['Open Fees. It shows what is still to be paid and your receipts. When you have paid by UPI, tell us there with the reference number, and we will check it.', '"ಶುಲ್ಕ" ತೆರೆಯಿರಿ. ಇನ್ನೂ ಪಾವತಿಸಬೇಕಾದ ಮೊತ್ತ ಮತ್ತು ರಸೀದಿಗಳು ಅಲ್ಲಿವೆ. UPI ಮೂಲಕ ಪಾವತಿಸಿದ್ದರೆ, ಉಲ್ಲೇಖ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಅಲ್ಲಿಯೇ ತಿಳಿಸಿ. ನಾವು ಪರಿಶೀಲಿಸುತ್ತೇವೆ.'],
			go: ['#fees', 'Open Fees', 'ಶುಲ್ಕ ತೆರೆಯಿರಿ']
		},
		{
			top: true,
			ask: ['How do I write to the teacher?', 'ಶಿಕ್ಷಕರಿಗೆ ಬರೆಯುವುದು ಹೇಗೆ?'],
			words: 'message|write|teacher|contact|talk|complaint|ask the school|ಸಂದೇಶ|ಶಿಕ್ಷಕ|ಟೀಚರ್|ಬರೆಯ|ಸಂಪರ್ಕ|sandesha',
			say: ['Open Messages and write there. In an emergency, please call the school.', '"ಸಂದೇಶಗಳು" ತೆರೆದು ಅಲ್ಲಿ ಬರೆಯಿರಿ. ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ದಯವಿಟ್ಟು ಶಾಲೆಗೆ ಕರೆ ಮಾಡಿ.'],
			contact: true,
			go: ['#messages', 'Open Messages', 'ಸಂದೇಶಗಳನ್ನು ತೆರೆಯಿರಿ']
		},
		{
			ask: ['It is urgent', 'ಇದು ತುರ್ತು'],
			words: 'emergency|urgent|accident|hurt|lost|call the school|phone number|ತುರ್ತು|ಅಪಘಾತ|ಗಾಯ|ಕರೆ ಮಾಡ|turtu',
			say: ['Please call the school now. Do not wait for an answer in the app. For an ambulance or the police, call 112.', 'ದಯವಿಟ್ಟು ಈಗಲೇ ಶಾಲೆಗೆ ಕರೆ ಮಾಡಿ. ಆ್ಯಪ್‌ನಲ್ಲಿ ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯಬೇಡಿ. ಆಂಬ್ಯುಲೆನ್ಸ್ ಅಥವಾ ಪೊಲೀಸರಿಗಾಗಿ 112ಕ್ಕೆ ಕರೆ ಮಾಡಿ.'],
			contact: true
		},
		{
			ask: ['Someone else will take my child home', 'ಬೇರೆಯವರು ಮಗುವನ್ನು ಕರೆದೊಯ್ಯುತ್ತಾರೆ'],
			words: 'take home|pick up|pickup|picked up|collect|who took|went home|someone else|ಕರೆದೊಯ್ಯ|ಕರೆದುಕೊಂಡು|ಮನೆಗೆ ಹೋ',
			say: ['Tell the school before home time in Messages, with the person\'s name. My Child shows who may take your child home. If it is for today, please call.', 'ಮನೆಗೆ ಹೋಗುವ ಸಮಯಕ್ಕೆ ಮೊದಲು, ಆ ವ್ಯಕ್ತಿಯ ಹೆಸರನ್ನು "ಸಂದೇಶಗಳು" ಮೂಲಕ ಶಾಲೆಗೆ ತಿಳಿಸಿ. ಯಾರು ಕರೆದೊಯ್ಯಬಹುದು ಎಂಬುದು "ನನ್ನ ಮಗು"ವಿನಲ್ಲಿದೆ. ಇಂದೇ ಆದರೆ ದಯವಿಟ್ಟು ಕರೆ ಮಾಡಿ.'],
			contact: true,
			go: ['#messages', 'Open Messages', 'ಸಂದೇಶಗಳನ್ನು ತೆರೆಯಿರಿ']
		},
		{
			ask: ['Where are the photos?', 'ಫೋಟೋಗಳು ಎಲ್ಲಿವೆ?'],
			words: 'photo|picture|album|image|download photo|save photo|ಫೋಟೋ|ಚಿತ್ರ',
			say: ['Open Photos. You can save a photo there. Other children can be in it too, so please do not post it in public.', '"ಫೋಟೋಗಳು" ತೆರೆಯಿರಿ. ಅಲ್ಲಿ ಫೋಟೋ ಉಳಿಸಬಹುದು. ಅದರಲ್ಲಿ ಬೇರೆ ಮಕ್ಕಳೂ ಇರಬಹುದು, ದಯವಿಟ್ಟು ಸಾರ್ವಜನಿಕವಾಗಿ ಹಂಚಬೇಡಿ.'],
			go: ['#photos', 'Open Photos', 'ಫೋಟೋಗಳನ್ನು ತೆರೆಯಿರಿ']
		},
		{
			ask: ['How is my child doing?', 'ನನ್ನ ಮಗುವಿನ ಪ್ರಗತಿ ಹೇಗಿದೆ?'],
			words: 'progress|report|marks|exam|doing|result|ಪ್ರಗತಿ|ವರದಿ|ಅಂಕ|ಪರೀಕ್ಷೆ|pragati',
			say: ['Open Progress to read the teacher\'s reports. They have three levels and no marks.', 'ಶಿಕ್ಷಕರ ವರದಿಗಳನ್ನು ಓದಲು "ಪ್ರಗತಿ" ತೆರೆಯಿರಿ. ಅವುಗಳಲ್ಲಿ ಮೂರು ಹಂತಗಳಿವೆ, ಅಂಕಗಳಿಲ್ಲ.'],
			go: ['#progress', 'Open Progress', 'ಪ್ರಗತಿ ತೆರೆಯಿರಿ']
		},
		{
			ask: ['Was my child at school?', 'ಮಗು ಶಾಲೆಯಲ್ಲಿತ್ತೇ?'],
			words: 'attendance|present|at school|reached|ಹಾಜರಾತಿ|ಹಾಜರ|ತಲುಪಿ|hajarati',
			say: ['Today shows whether your child is at school, and who took them home. My Child shows the days before.', 'ಮಗು ಶಾಲೆಯಲ್ಲಿದೆಯೇ ಮತ್ತು ಯಾರು ಮನೆಗೆ ಕರೆದೊಯ್ದರು ಎಂಬುದು "ಇಂದು"ವಿನಲ್ಲಿ ಕಾಣುತ್ತದೆ. ಹಿಂದಿನ ದಿನಗಳು "ನನ್ನ ಮಗು"ವಿನಲ್ಲಿವೆ.'],
			go: ['#today', 'Open Today', 'ಇಂದು ತೆರೆಯಿರಿ']
		},
		{
			ask: ['When is the next holiday?', 'ಮುಂದಿನ ರಜೆ ಯಾವಾಗ?'],
			words: 'holiday|event|calendar|vacation|closed|school tomorrow|ರಜೆ|ಕಾರ್ಯಕ್ರಮ|ನಾಳೆ|raje|nale',
			say: ['Coming events and holidays are on Today, under "Coming up", once the school has added them.', 'ಮುಂದಿನ ಕಾರ್ಯಕ್ರಮ ಮತ್ತು ರಜೆಗಳನ್ನು ಶಾಲೆ ಸೇರಿಸಿದಾಗ, ಅವು "ಇಂದು"ವಿನಲ್ಲಿ "ಮುಂದಿನ ದಿನಗಳು" ಕೆಳಗೆ ಕಾಣುತ್ತವೆ.'],
			go: ['#today', 'Open Today', 'ಇಂದು ತೆರೆಯಿರಿ']
		},
		{
			ask: ['How do I get alerts on my phone?', 'ಫೋನ್‌ನಲ್ಲಿ ಸೂಚನೆ ಪಡೆಯುವುದು ಹೇಗೆ?'],
			words: 'alert|notification|notify|ಸೂಚನೆ|ನೋಟಿಫಿಕೇಶನ್',
			say: ['Open My Account and tap "Turn On Alerts". You can turn them off there too.', '"ನನ್ನ ಖಾತೆ" ತೆರೆದು "ಸೂಚನೆಗಳನ್ನು ಆನ್ ಮಾಡಿ" ಒತ್ತಿ. ಅಲ್ಲಿಯೇ ಆಫ್ ಕೂಡ ಮಾಡಬಹುದು.'],
			go: ['#account', 'Open My Account', 'ನನ್ನ ಖಾತೆ ತೆರೆಯಿರಿ']
		},
		{
			ask: ['How do I change my password?', 'ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸುವುದು ಹೇಗೆ?'],
			words: 'password|sign out|log out|logout|account|ಪಾಸ್ವರ್ಡ್|ಸೈನ್ ಔಟ್|ಖಾತೆ',
			say: ['Open My Account. You can save a new password there, and sign out.', '"ನನ್ನ ಖಾತೆ" ತೆರೆಯಿರಿ. ಅಲ್ಲಿ ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಉಳಿಸಬಹುದು ಮತ್ತು ಸೈನ್ ಔಟ್ ಮಾಡಬಹುದು.'],
			go: ['#account', 'Open My Account', 'ನನ್ನ ಖಾತೆ ತೆರೆಯಿರಿ']
		},
		{
			ask: ['Something about my child is wrong', 'ಮಗುವಿನ ವಿವರ ತಪ್ಪಾಗಿದೆ'],
			words: 'wrong|correct|change number|change address|birthday|allergy|health|details|mistake|ತಪ್ಪ|ಬದಲಿಸ|ಅಲರ್ಜಿ|ಆರೋಗ್ಯ|ವಿವರ',
			say: ['My Child shows what the school has written down. Send us a message if something is wrong, or if we should know about an allergy.', 'ಶಾಲೆ ಬರೆದುಕೊಂಡಿರುವುದು "ನನ್ನ ಮಗು"ವಿನಲ್ಲಿದೆ. ಏನಾದರೂ ತಪ್ಪಾಗಿದ್ದರೆ ಅಥವಾ ಅಲರ್ಜಿ ಇದ್ದರೆ ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ.'],
			go: ['#child', 'Open My Child', 'ನನ್ನ ಮಗು ತೆರೆಯಿರಿ']
		},
		{
			ask: ['How do I change the language?', 'ಭಾಷೆ ಬದಲಿಸುವುದು ಹೇಗೆ?'],
			words: 'language|kannada|english|ಭಾಷೆ|ಕನ್ನಡ|ಇಂಗ್ಲಿಷ್',
			say: ['Tap "ಕನ್ನಡ" or "English" at the top of the app.', 'ಆ್ಯಪ್‌ನ ಮೇಲ್ಭಾಗದಲ್ಲಿರುವ "English" ಅಥವಾ "ಕನ್ನಡ" ಒತ್ತಿ.']
		},
		INSTALL
	];

	// The same text for both languages, because the staff screens have only one.
	const only = (text) => [text, text];
	const staff = (id, title, ask, words, say, extra = {}) => ({ ask: only(ask), words, say: only(say), go: [`#${id}`, ...only(`Open ${title}`)], ...extra });
	const STAFF = [
		staff('attendance', 'Attendance', 'How do I mark attendance?', 'attendance|present|absent|mark', 'Choose the class. Remove the tick for each child who is absent, then tap Save Attendance.', { top: true }),
		staff('attendance', 'Attendance', 'How do I note who took a child home?', 'pickup|pick up|take home|took home|gone home|went home|going home', 'Save today\'s attendance first. Then choose the child under "Going home", write who came, and tap Gone Home. Parents see it at once.'),
		staff('updates', 'Daily Updates', 'How do I share homework or photos?', 'homework|update|share|photo|class photo|activity|activities|meal|weekly plan', 'Choose the class, or one child, and the kind. Write a few words, add a photo if you like, and tap Share With Parents. The page names children who must not be in a photo.', { top: true }),
		staff('messages', 'Messages', 'How do I write to a parent?', 'message|write|parent message|reply|answer|chat', 'Choose the child to write to the family, or open a message to answer it. Call them when it is urgent.', { top: true }),
		staff('reports', 'Progress Reports', 'How do I write a report?', 'report|progress|marks|level|term', 'Choose the child and tap Add Report. There are three levels and no marks.'),
		staff('visitors', 'Visitors', 'How do I note a visitor?', 'visitor|guest|gate', 'Write down everyone who enters the school, and tap Has Left when they go.'),
		staff('students', 'Students', 'How do I add a student?', 'student|add student|new child|add child|admit|delete child|class change|allergy|consent', 'Tap Add Student. When the family filled in the form on the website, open Enquiries and tap Admit, so that you need not type it again.', { top: true }),
		staff('students', 'Students', 'How do I make a login for a parent?', 'parent login|parents login|login for parent|parent password|make login|stop access', 'Open the child and tap Parents\' Login, then Make a Login. Type a password, or leave it empty for an automatic one. The password shows only once, so send it at once. A forgotten password is replaced the same way.', { top: true }),
		staff('enquiries', 'Enquiries', 'Where are the admission forms?', 'enquiry|enquiries|admission|waitlist|application form|website form', 'Every form that a family sends from the website is in Enquiries. Tap Admit when the child joins.'),
		staff('fees', 'Fees', 'How do I record a payment?', 'fee|fees|payment|paid|receipt|due|remind|reminder', 'Open the child. Choose "Payment received" or "Fee to be paid", write the amount and tap Add. Each payment has a receipt, and the list has a button to remind a family on WhatsApp.', { top: true }),
		staff('accounts', 'Accounts', 'How do I write down an expense?', 'expense|accounts|spent|money|salary|month total', 'Choose the month and use "Add money spent". Fees received are added up by themselves.'),
		staff('calendar', 'Calendar', 'How do I add a holiday?', 'holiday|event|calendar|date', 'Tap Add Date. Parents see it in the app, and on the Notices page of the website.'),
		staff('notices', 'Notices', 'How do I put up a notice?', 'notice|news|announcement', 'Tap Add Notice. It shows on the school website as soon as it is published.'),
		staff('pages', 'Website Pages', 'How do I change the website, or teach this helper an answer?', 'website|words|home page|edit page|banner|helper|chatbot|teach|ready answer', 'Choose the page, change the words or photos, and tap Save Changes. To teach the helper on the website a new answer, open the Admissions page and add a line under "Questions and answers", such as: **Is there school on Saturday?** No, only Monday to Friday.'),
		staff('gallery', 'Gallery', 'How do I add photos to the website?', 'gallery|website photo|public photo', 'Tap Add Photo. Everyone can see the gallery, so use only photos that the parents agreed to.'),
		staff('settings', 'Contact Details', 'How do I change the school\'s phone number?', 'contact|phone|whatsapp number|address|upi|school number', 'Write the phone, WhatsApp, address and UPI address here. The website and the parents\' app use them at once.'),
		staff('staff', 'Staff Profiles', 'How do I add a teacher to the website?', 'staff profile|profile|teacher photo|teacher website', 'Tap Add Person. Ask each person before you publish their profile.'),
		staff('people', 'People', 'How do I make a login for a teacher?', 'staff login|teacher login|role|principal login|new staff|login for teacher|login for staff', 'Use "Add a staff login". Type a password, or leave it empty for an automatic one. The password shows only once. To stop someone\'s access, tap their name, choose the role "No access" and save.'),
		staff('people', 'People', 'How do I delete a user?', 'delete user|delete login|remove user|remove login|delete person|remove teacher|delete staff|user delete', 'Tap the person, then Delete Login. They can no longer sign in, and what they wrote stays. Parents are under "Parents\' logins". To stop someone only for a while, choose the role "No access" instead.'),
		staff('people', 'People', 'How do I make a backup?', 'backup|back up|download everything|copy of data', 'Tap Download a Backup once a week, and Download With Photos once a month. Keep the file private.'),
		staff('openings', 'Job Openings', 'How do I add a job?', 'job|vacancy|opening|hire|hiring', 'Tap Add Job. It shows on the Careers page. What people send is under Job Applications.'),
		staff('account', 'My Account', 'How do I change my password or get alerts?', 'password|my password|sign out|log out|alert|notification', 'My Account has your password, the alerts on this phone, and Sign Out.'),
		staff('checklist', 'Checklist', 'What is left before the school opens?', 'checklist|to do|task|left|license|registration|legal', 'The Checklist has the steps and how far each one is. The Documents page has the details.'),
		staff('co-pilot', 'AI Co-Pilot', 'Can an AI write something for me?', 'ai|co pilot|copilot|gemini|draft|vendor|interview', 'The AI Co-Pilot drafts vendor messages and interview questions, and answers legal questions. It needs your own free key: paste it there once and tap Save Key. Never type names of families into it.'),
		{ ...INSTALL, ask: only(INSTALL.ask[0]), say: only(INSTALL.say[0]) }
	];

	const UNKNOWN = {
		signIn: { ask: ['Something else', 'ಬೇರೆ ಪ್ರಶ್ನೆ'], say: ['I have no ready answer for that. Please ask the school, or try one of these questions.', 'ಇದಕ್ಕೆ ನನ್ನಲ್ಲಿ ಸಿದ್ಧ ಉತ್ತರ ಇಲ್ಲ. ದಯವಿಟ್ಟು ಶಾಲೆಯನ್ನು ಕೇಳಿ, ಅಥವಾ ಈ ಪ್ರಶ್ನೆಗಳನ್ನು ನೋಡಿ.'], contact: true },
		parent: { ask: ['Something else', 'ಬೇರೆ ಪ್ರಶ್ನೆ'], say: ['I have no ready answer for that. Write to the school in Messages, or try one of these questions.', 'ಇದಕ್ಕೆ ನನ್ನಲ್ಲಿ ಸಿದ್ಧ ಉತ್ತರ ಇಲ್ಲ. "ಸಂದೇಶಗಳು" ಮೂಲಕ ಶಾಲೆಗೆ ಬರೆಯಿರಿ, ಅಥವಾ ಈ ಪ್ರಶ್ನೆಗಳನ್ನು ನೋಡಿ.'], go: ['#messages', 'Open Messages', 'ಸಂದೇಶಗಳನ್ನು ತೆರೆಯಿರಿ'] },
		staff: { ask: only('Something else'), say: only('I have no ready answer for that. Try one of these questions, or ask the school admin.') }
	};
	const NOT_ALLOWED = only('Your role does not open this page. Please ask the principal or the school admin.');
	const LISTS = { signIn: SIGN_IN, parent: PARENT, staff: STAFF };

	// A staff member is offered only the questions about screens that their role opens.
	function showFor(who, screens = []) {
		const isOpen = (answer) => !answer.go?.[0].startsWith('#') || screens.includes(answer.go[0].slice(1));
		const answers = LISTS[who].map((answer) => answer.top && !isOpen(answer) ? { ...answer, top: false } : answer);
		SchoolHelper.show({ answers, unknown: UNKNOWN[who], isKannada: SchoolLanguage.isKannada(), screens, notAllowed: NOT_ALLOWED });
	}

	return { LISTS, UNKNOWN, showFor };
})();
