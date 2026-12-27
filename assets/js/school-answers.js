// What the chat helper of the school website knows. shared/assets/js/helper.js explains the parts of an answer.
// Keep to what the pages already say: no fees, costs or facility details, and plans are called plans.
(function () {
	const ANSWERS = [
		{
			top: true,
			ask: ['How do I apply?', 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು ಹೇಗೆ?'],
			words: 'admission|apply|application form|join|enrol|enroll|waitlist|waiting list|seat|register|how to join|ಪ್ರವೇಶ|ಅರ್ಜಿ|ಸೇರಿಸ|ಸೇರಲು|ಸೀಟು|ದಾಖಲಾತಿ|ಅಡ್ಮಿಷನ್|pravesha|arji|serisu|serisabeku',
			say: ['Send the form on the Admissions page. We then call you, answer your questions and agree on a day to meet you and your child. After that you can confirm the seat.', 'ಪ್ರವೇಶ ಪುಟದಲ್ಲಿರುವ ಅರ್ಜಿಯನ್ನು ಕಳುಹಿಸಿ. ನಂತರ ನಾವು ಕರೆ ಮಾಡಿ, ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ, ನಿಮ್ಮನ್ನು ಮತ್ತು ಮಗುವನ್ನು ಭೇಟಿಯಾಗುವ ದಿನವನ್ನು ನಿಗದಿಪಡಿಸುತ್ತೇವೆ. ಆಮೇಲೆ ಸೀಟು ಖಚಿತಪಡಿಸಬಹುದು.'],
			from: ['apply.steps'],
			go: ['apply.html', 'Open the form', 'ಅರ್ಜಿ ತೆರೆಯಿರಿ']
		},
		{
			top: true,
			ask: ['Which class is right for my child\'s age?', 'ನನ್ನ ಮಗುವಿನ ವಯಸ್ಸಿಗೆ ಯಾವ ತರಗತಿ?'],
			words: 'age|which class|how old|years old|year old|classes|minimum age|ವಯಸ್ಸ|ವರ್ಷ|ಯಾವ ತರಗತಿ|vayassu|varsha|yava class|yava taragati',
			weak: 'nursery|lkg|ukg|kindergarten|class|ನರ್ಸರಿ|ಎಲ್ಕೆಜಿ|ಯುಕೆಜಿ|ತರಗತಿ',
			say: ['Nursery: age 3+\nLKG: age 4+\nUKG: age 5+', 'ನರ್ಸರಿ: 3 ವರ್ಷ ಮೇಲ್ಪಟ್ಟು\nಎಲ್‌ಕೆಜಿ: 4 ವರ್ಷ ಮೇಲ್ಪಟ್ಟು\nಯುಕೆಜಿ: 5 ವರ್ಷ ಮೇಲ್ಪಟ್ಟು'],
			from: ['apply.classes'],
			go: ['apply.html', 'See admissions', 'ಪ್ರವೇಶದ ಬಗ್ಗೆ ನೋಡಿ']
		},
		{
			top: true,
			ask: ['What are the school timings?', 'ಶಾಲೆಯ ಸಮಯ ಯಾವುದು?'],
			words: 'timing|time|what time|hours|half day|full day|ಸಮಯ|ಎಷ್ಟು ಗಂಟೆ|ಗಂಟೆ|ಅರ್ಧ ದಿನ|samaya|eshtu gante|gante|yavaga bidtare',
			say: ['We plan to run from 9:30 AM to 1:00 PM, with a healthy snack break.', 'ಬೆಳಿಗ್ಗೆ 9:30 ರಿಂದ ಮಧ್ಯಾಹ್ನ 1:00 ರವರೆಗೆ ನಡೆಸುವ ಯೋಜನೆ ಇದೆ. ನಡುವೆ ಆರೋಗ್ಯಕರ ತಿಂಡಿಯ ವಿರಾಮ ಇರುತ್ತದೆ.'],
			from: ['home.point-4'],
			go: ['academics.html', 'See a day at school', 'ಶಾಲೆಯ ಒಂದು ದಿನವನ್ನು ನೋಡಿ']
		},
		{
			top: true,
			ask: ['What are the fees?', 'ಶುಲ್ಕ ಎಷ್ಟು?'],
			words: 'fee|fees|cost|price|how much|pay|payment|donation|discount|money|charges|installment|ಶುಲ್ಕ|ಫೀಸ್|ಫೀಜ್|ಹಣ|ಎಷ್ಟು ದುಡ್ಡು|shulka|phees|dudda|duddu|hana',
			say: ['We explain the fees when you visit. Send the form and choose a day that suits you.', 'ನೀವು ಭೇಟಿ ನೀಡಿದಾಗ ಶುಲ್ಕದ ಬಗ್ಗೆ ವಿವರಿಸುತ್ತೇವೆ. ಅರ್ಜಿ ಕಳುಹಿಸಿ, ನಿಮಗೆ ಅನುಕೂಲವಾದ ದಿನವನ್ನು ಆರಿಸಿ.'],
			go: ['apply.html', 'Choose a day to visit', 'ಭೇಟಿಯ ದಿನ ಆರಿಸಿ']
		},
		{
			top: true,
			ask: ['Does my child need to know English?', 'ಮಗುವಿಗೆ ಇಂಗ್ಲಿಷ್ ಗೊತ್ತಿರಬೇಕೇ?'],
			words: 'english|kannada|medium|language|speak|hindi|ಇಂಗ್ಲಿಷ್|ಇಂಗ್ಲೀಷ್|ಕನ್ನಡ|ಮಾಧ್ಯಮ|ಭಾಷೆ|madhyama|bhashe',
			say: ['No. We are an English-medium school, and teachers will explain in Kannada first. They will teach letters, numbers and rhymes in English.', 'ಬೇಕಾಗಿಲ್ಲ. ನಮ್ಮದು ಇಂಗ್ಲಿಷ್ ಮಾಧ್ಯಮದ ಶಾಲೆ, ಶಿಕ್ಷಕರು ಮೊದಲು ಕನ್ನಡದಲ್ಲಿ ವಿವರಿಸುತ್ತಾರೆ. ಅಕ್ಷರ, ಸಂಖ್ಯೆ ಮತ್ತು ಶಿಶುಗೀತೆಗಳನ್ನು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕಲಿಸುತ್ತಾರೆ.']
		},
		{
			top: true,
			ask: ['Where is the school?', 'ಶಾಲೆ ಎಲ್ಲಿದೆ?'],
			words: 'where|address|location|map|place|near|ಎಲ್ಲಿ|ವಿಳಾಸ|ಸ್ಥಳ|yelli|elli|vilasa',
			say: ['The school is in Badami, Bagalkot district. Send the form or contact us, and we will tell you how to reach us.', 'ಶಾಲೆ ಬಾಗಲಕೋಟೆ ಜಿಲ್ಲೆಯ ಬಾದಾಮಿಯಲ್ಲಿದೆ. ಅರ್ಜಿ ಕಳುಹಿಸಿ ಅಥವಾ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ, ಬರುವ ದಾರಿಯನ್ನು ತಿಳಿಸುತ್ತೇವೆ.'],
			contact: true,
			go: ['apply.html', 'Open the form', 'ಅರ್ಜಿ ತೆರೆಯಿರಿ']
		},
		{
			top: true,
			ask: ['When does the school open?', 'ಶಾಲೆ ಯಾವಾಗ ಆರಂಭ?'],
			words: 'when open|school open|school start|when start|opening date|start date|when will school|will it open|already open|academic year|ಯಾವಾಗ ಆರಂಭ|ಆರಂಭ|ಪ್ರಾರಂಭ|ಶುರು|yavaga|shuru|prarambha',
			say: ['The school is not open yet. We are taking names for the waitlist now. News about the opening will be on the Notices page.', 'ಶಾಲೆ ಇನ್ನೂ ಆರಂಭವಾಗಿಲ್ಲ. ಈಗ ಕಾಯುವ ಪಟ್ಟಿಗೆ ಹೆಸರುಗಳನ್ನು ಬರೆದುಕೊಳ್ಳುತ್ತಿದ್ದೇವೆ. ಆರಂಭದ ಸುದ್ದಿ ಸೂಚನಾ ಫಲಕದ ಪುಟದಲ್ಲಿ ಬರುತ್ತದೆ.'],
			go: ['noticeboard.html', 'See the notices', 'ಸೂಚನೆಗಳನ್ನು ನೋಡಿ']
		},
		{
			ask: ['Can I visit the school?', 'ಶಾಲೆಗೆ ಭೇಟಿ ನೀಡಬಹುದೇ?'],
			words: 'visit|meet|come and see|tour|appointment|ಭೇಟಿ|ನೋಡಲು|bheti|beti',
			say: ['Yes, please bring your child. On the form you can choose a day you would like to visit, and we call you to agree on it.', 'ಖಂಡಿತ, ಮಗುವನ್ನೂ ಕರೆತನ್ನಿ. ಅರ್ಜಿಯಲ್ಲಿ ಭೇಟಿಯ ದಿನವನ್ನು ಆರಿಸಬಹುದು. ನಾವು ಕರೆ ಮಾಡಿ ದಿನವನ್ನು ಖಚಿತಪಡಿಸುತ್ತೇವೆ.'],
			go: ['apply.html', 'Choose a day to visit', 'ಭೇಟಿಯ ದಿನ ಆರಿಸಿ']
		},
		{
			ask: ['Which papers are needed?', 'ಯಾವ ದಾಖಲೆಗಳು ಬೇಕು?'],
			words: 'document|papers|birth certificate|certificate|aadhaar|aadhar|ದಾಖಲೆ|ಆಧಾರ್|ಪ್ರಮಾಣಪತ್ರ|dakhale',
			say: ['We tell you which papers are needed when you confirm the seat. You need none to send the form.', 'ಸೀಟು ಖಚಿತಪಡಿಸುವಾಗ ಯಾವ ದಾಖಲೆಗಳು ಬೇಕು ಎಂದು ತಿಳಿಸುತ್ತೇವೆ. ಅರ್ಜಿ ಕಳುಹಿಸಲು ಯಾವ ದಾಖಲೆಯೂ ಬೇಕಾಗಿಲ್ಲ.']
		},
		{
			ask: ['Is there an entrance test?', 'ಪ್ರವೇಶ ಪರೀಕ್ಷೆ ಇದೆಯೇ?'],
			words: 'entrance test|entrance exam|admission test|admission exam|interview for child|ಪ್ರವೇಶ ಪರೀಕ್ಷೆ|pravesha parikshe',
			say: ['No. We only want to meet you and your child.', 'ಇಲ್ಲ. ನಿಮ್ಮನ್ನು ಮತ್ತು ನಿಮ್ಮ ಮಗುವನ್ನು ಭೇಟಿಯಾಗಲು ಮಾತ್ರ ಬಯಸುತ್ತೇವೆ.']
		},
		{
			ask: ['Are there exams and marks?', 'ಪರೀಕ್ಷೆ ಮತ್ತು ಅಂಕಗಳಿವೆಯೇ?'],
			words: 'exam|marks|test|grade|report card|ಪರೀಕ್ಷೆ|ಅಂಕ|parikshe|anka',
			say: ['There are no exams and no marks. Each term, the teacher will write to you about what your child enjoys and what comes next.', 'ಪರೀಕ್ಷೆಗಳಿಲ್ಲ, ಅಂಕಗಳಿಲ್ಲ. ನಿಮ್ಮ ಮಗುವಿಗೆ ಏನು ಇಷ್ಟ ಮತ್ತು ಮುಂದೆ ಏನು ಎಂದು ಶಿಕ್ಷಕರು ಪ್ರತಿ ಅವಧಿಯಲ್ಲಿ ನಿಮಗೆ ಬರೆಯುತ್ತಾರೆ.'],
			go: ['academics.html', 'See how children learn', 'ಮಕ್ಕಳು ಹೇಗೆ ಕಲಿಯುತ್ತಾರೆ ನೋಡಿ']
		},
		{
			ask: ['How will children learn?', 'ಮಕ್ಕಳು ಹೇಗೆ ಕಲಿಯುತ್ತಾರೆ?'],
			words: 'learn|teach|syllabus|curriculum|play|activity|activities|subject|method|bag|books|badami roots|ಕಲಿ|ಪಠ್ಯ|ಆಟ|ಚಟುವಟಿಕೆ|ಪುಸ್ತಕ|kali|aata|pustaka',
			say: ['Children will learn through play: stories, blocks, puzzles and outdoor play, with no heavy school bags. Each week has one small idea from life in Badami.', 'ಮಕ್ಕಳು ಆಟದ ಮೂಲಕ ಕಲಿಯುತ್ತಾರೆ: ಕಥೆ, ಬ್ಲಾಕ್‌ಗಳು, ಒಗಟುಗಳು ಮತ್ತು ಹೊರಾಂಗಣ ಆಟ. ಭಾರವಾದ ಶಾಲಾ ಚೀಲ ಇಲ್ಲ. ಪ್ರತಿ ವಾರ ಬಾದಾಮಿಯ ಜೀವನದ ಒಂದು ಪುಟ್ಟ ವಿಷಯ ಇರುತ್ತದೆ.'],
			go: ['academics.html', 'See how children learn', 'ಮಕ್ಕಳು ಹೇಗೆ ಕಲಿಯುತ್ತಾರೆ ನೋಡಿ']
		},
		{
			ask: ['How many children are in a class?', 'ಒಂದು ತರಗತಿಯಲ್ಲಿ ಎಷ್ಟು ಮಕ್ಕಳು?'],
			words: 'how many children|how many students|how many kids|class size|strength|ayah|helper|ಎಷ್ಟು ಮಕ್ಕಳು|ಆಯಾ|eshtu makkalu',
			say: ['At most 20. We plan one trained teacher and one ayah for every class of 20.', 'ಹೆಚ್ಚೆಂದರೆ 20. 20 ಮಕ್ಕಳ ಪ್ರತಿ ತರಗತಿಗೆ ಒಬ್ಬ ತರಬೇತಿ ಪಡೆದ ಶಿಕ್ಷಕರು ಮತ್ತು ಒಬ್ಬ ಆಯಾ ಇರಬೇಕೆಂಬುದು ನಮ್ಮ ಯೋಜನೆ.'],
			from: ['home.point-2']
		},
		{
			ask: ['Who are the teachers?', 'ಶಿಕ್ಷಕರು ಯಾರು?'],
			words: 'teacher|staff|principal|madam|miss|qualification|ಶಿಕ್ಷಕ|ಸಿಬ್ಬಂದಿ|ಟೀಚರ್|shikshaka',
			say: ['You can meet our staff on the Our Staff page. We introduce each person there before the school opens.', 'ನಮ್ಮ ಸಿಬ್ಬಂದಿ ಪುಟದಲ್ಲಿ ನೋಡಬಹುದು. ಶಾಲೆ ಆರಂಭವಾಗುವ ಮೊದಲು ಪ್ರತಿಯೊಬ್ಬರನ್ನೂ ಅಲ್ಲಿ ಪರಿಚಯಿಸುತ್ತೇವೆ.'],
			go: ['faculty.html', 'Meet our staff', 'ನಮ್ಮ ಸಿಬ್ಬಂದಿಯನ್ನು ನೋಡಿ']
		},
		{
			ask: ['How can I contact the school?', 'ಶಾಲೆಯನ್ನು ಸಂಪರ್ಕಿಸುವುದು ಹೇಗೆ?'],
			words: 'contact|phone|number|call|whatsapp|email|talk to|speak to someone|ಸಂಪರ್ಕ|ಫೋನ್|ನಂಬರ್|ಸಂಖ್ಯೆ|ಕರೆ|ವಾಟ್ಸ|samparka|nambar',
			say: ['Send the form on the Admissions page and we will call you.', 'ಪ್ರವೇಶ ಪುಟದ ಅರ್ಜಿಯನ್ನು ಕಳುಹಿಸಿ, ನಾವು ಕರೆ ಮಾಡುತ್ತೇವೆ.'],
			contact: true,
			go: ['apply.html', 'Open the form', 'ಅರ್ಜಿ ತೆರೆಯಿರಿ']
		},
		{
			ask: ['Are there jobs at the school?', 'ಶಾಲೆಯಲ್ಲಿ ಉದ್ಯೋಗ ಇದೆಯೇ?'],
			words: 'job|vacancy|career|teacher job|work with|salary|hiring|resume|ಉದ್ಯೋಗ|ಕೆಲಸ|ಹುದ್ದೆ|kelasa|udyoga',
			say: ['The Careers page shows the open positions. You can send your details there.', 'ಉದ್ಯೋಗ ಪುಟದಲ್ಲಿ ಖಾಲಿ ಇರುವ ಹುದ್ದೆಗಳಿವೆ. ಅಲ್ಲಿಂದಲೇ ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಕಳುಹಿಸಬಹುದು.'],
			go: ['careers.html', 'See the jobs', 'ಹುದ್ದೆಗಳನ್ನು ನೋಡಿ']
		},
		{
			ask: ['How do parents sign in to the app?', 'ಪೋಷಕರು ಆ್ಯಪ್‌ಗೆ ಸೈನ್ ಇನ್ ಆಗುವುದು ಹೇಗೆ?'],
			words: 'app|login|log in|sign in|password|homework|photos|ಆ್ಯಪ್|ಲಾಗಿನ್|ಪಾಸ್ವರ್ಡ್|ಸೈನ್ ಇನ್|ಮನೆಗೆಲಸ|ಫೋಟೋ',
			say: ['The free app shows your child\'s day once the school opens. The school gives you a login when your child joins. If you forget the password, ask the school for a new one.', 'ಶಾಲೆ ಆರಂಭವಾದ ನಂತರ ಉಚಿತ ಆ್ಯಪ್ ನಿಮ್ಮ ಮಗುವಿನ ದಿನವನ್ನು ತೋರಿಸುತ್ತದೆ. ಮಗು ಶಾಲೆಗೆ ಸೇರಿದಾಗ ಶಾಲೆ ನಿಮಗೆ ಲಾಗಿನ್ ಕೊಡುತ್ತದೆ. ಪಾಸ್‌ವರ್ಡ್ ಮರೆತರೆ ಹೊಸದನ್ನು ಶಾಲೆಯಿಂದ ಕೇಳಿ.'],
			go: ['app/', 'Open the app', 'ಆ್ಯಪ್ ತೆರೆಯಿರಿ']
		},
		{
			ask: ['Where can I see notices and holidays?', 'ಸೂಚನೆ ಮತ್ತು ರಜೆಗಳನ್ನು ಎಲ್ಲಿ ನೋಡಬಹುದು?'],
			words: 'notice|news|holiday|event|calendar|vacation|ಸೂಚನೆ|ಸುದ್ದಿ|ರಜೆ|ಕಾರ್ಯಕ್ರಮ|raje|suddi',
			say: ['The Notices page has the news, and the coming events and holidays once there are some.', 'ಸೂಚನಾ ಫಲಕದ ಪುಟದಲ್ಲಿ ಸುದ್ದಿ ಇರುತ್ತದೆ. ಮುಂದಿನ ಕಾರ್ಯಕ್ರಮ ಮತ್ತು ರಜೆಗಳು ನಿಗದಿಯಾದಾಗ ಅವೂ ಅಲ್ಲಿ ಕಾಣುತ್ತವೆ.'],
			go: ['noticeboard.html', 'See the notices', 'ಸೂಚನೆಗಳನ್ನು ನೋಡಿ']
		},
		{
			ask: ['Who runs the school?', 'ಶಾಲೆಯನ್ನು ಯಾರು ನಡೆಸುತ್ತಾರೆ?'],
			words: 'who run|who own|owner|society|trust|management|about school|elite mean|meaning|ಯಾರು ನಡೆಸ|ಸಂಸ್ಥೆ|ಮಾಲೀಕ|ಅರ್ಥ|samsthe',
			say: ['Shri Shankari Educational Society, Badami, runs the school. ELITE stands for: Every Little one Imagines, Tries and Explores.', 'ಬಾದಾಮಿಯ ಶ್ರೀ ಶಂಕರಿ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆ ಶಾಲೆಯನ್ನು ನಡೆಸುತ್ತಿದೆ. ELITE ಎಂದರೆ: ಪ್ರತಿ ಪುಟ್ಟ ಮಗುವೂ ಕಲ್ಪಿಸುತ್ತದೆ, ಪ್ರಯತ್ನಿಸುತ್ತದೆ ಮತ್ತು ಅನ್ವೇಷಿಸುತ್ತದೆ.'],
			go: ['about.html', 'About our school', 'ನಮ್ಮ ಶಾಲೆಯ ಬಗ್ಗೆ']
		},
		{
			ask: ['What happens to my details?', 'ನನ್ನ ವಿವರಗಳನ್ನು ಏನು ಮಾಡುತ್ತೀರಿ?'],
			words: 'privacy|private|my details|my data|personal|delete my|ಗೌಪ್ಯ|ವಿವರಗಳ',
			say: ['We use them only to answer you, to care for your child and to run the school. We do not sell them. You can ask us to show, correct or delete them.', 'ನಿಮಗೆ ಉತ್ತರಿಸಲು, ಮಗುವಿನ ಕಾಳಜಿ ವಹಿಸಲು ಮತ್ತು ಶಾಲೆ ನಡೆಸಲು ಮಾತ್ರ ಬಳಸುತ್ತೇವೆ. ನಾವು ಮಾರುವುದಿಲ್ಲ. ಅವುಗಳನ್ನು ತೋರಿಸಲು, ಸರಿಪಡಿಸಲು ಅಥವಾ ಅಳಿಸಲು ಕೇಳಬಹುದು.'],
			go: ['privacy.html', 'Read about your privacy', 'ನಿಮ್ಮ ಗೌಪ್ಯತೆಯ ಬಗ್ಗೆ ಓದಿ']
		},
		{
			// The website says nothing about these on purpose. The school explains them in person.
			ask: ['Something else about the school', 'ಶಾಲೆಯ ಬಗ್ಗೆ ಬೇರೆ ವಿಷಯ'],
			words: 'bus|van|auto|transport|pick up|drop|food|lunch|meal|uniform|cctv|camera|toilet|building|campus|playground|ಬಸ್|ವ್ಯಾನ್|ವಾಹನ|ಊಟ|ಸಮವಸ್ತ್ರ|ಕ್ಯಾಮೆರಾ|ಶೌಚಾಲಯ|ಕಟ್ಟಡ|oota|samavastra',
			say: ['We like to explain this in person. Send the form and we will call you, or ask us when you visit.', 'ಇದನ್ನು ನೇರವಾಗಿ ವಿವರಿಸಲು ಬಯಸುತ್ತೇವೆ. ಅರ್ಜಿ ಕಳುಹಿಸಿದರೆ ನಾವು ಕರೆ ಮಾಡುತ್ತೇವೆ, ಅಥವಾ ಭೇಟಿ ನೀಡಿದಾಗ ಕೇಳಿ.'],
			contact: true,
			go: ['apply.html', 'Open the form', 'ಅರ್ಜಿ ತೆರೆಯಿರಿ']
		},
		{
			ask: ['Are you a real person?', 'ನೀವು ನಿಜವಾದ ವ್ಯಕ್ತಿಯೇ?'],
			words: 'are you|real person|robot|human|chatbot|ನೀವು ಯಾರು|ರೋಬೋಟ್|nivu yaru|neevu yaaru',
			say: ['No. I am a simple helper that shows ready answers from the school. To talk to a person, send the form and we will call you.', 'ಅಲ್ಲ. ನಾನು ಶಾಲೆಯ ಸಿದ್ಧ ಉತ್ತರಗಳನ್ನು ತೋರಿಸುವ ಸರಳ ಸಹಾಯಕ. ವ್ಯಕ್ತಿಯೊಂದಿಗೆ ಮಾತನಾಡಲು ಅರ್ಜಿ ಕಳುಹಿಸಿ, ನಾವು ಕರೆ ಮಾಡುತ್ತೇವೆ.'],
			contact: true,
			go: ['apply.html', 'Open the form', 'ಅರ್ಜಿ ತೆರೆಯಿರಿ']
		},
		{
			ask: ['Thank you', 'ಧನ್ಯವಾದ'],
			weak: 'thanks|thank you|ok|okay|hello|hi|hey|namaste|namaskara|good morning|ಧನ್ಯವಾದ|ನಮಸ್ಕಾರ|ನಮಸ್ತೆ|ಸರಿ|dhanyavada',
			say: ['Namaste! What would you like to know about the school?', 'ನಮಸ್ಕಾರ! ಶಾಲೆಯ ಬಗ್ಗೆ ಏನು ತಿಳಿಯಬೇಕು?']
		}
	];

	const UNKNOWN = {
		ask: ['Something else', 'ಬೇರೆ ಪ್ರಶ್ನೆ'],
		say: ['I have no ready answer for that. Send the form on the Admissions page and we will call you, or try one of these questions.', 'ಇದಕ್ಕೆ ನನ್ನಲ್ಲಿ ಸಿದ್ಧ ಉತ್ತರ ಇಲ್ಲ. ಪ್ರವೇಶ ಪುಟದ ಅರ್ಜಿ ಕಳುಹಿಸಿ, ನಾವು ಕರೆ ಮಾಡುತ್ತೇವೆ. ಅಥವಾ ಈ ಪ್ರಶ್ನೆಗಳನ್ನು ನೋಡಿ.'],
		contact: true,
		go: ['apply.html', 'Open the form', 'ಅರ್ಜಿ ತೆರೆಯಿರಿ']
	};

	window.SchoolAnswers = { ANSWERS, UNKNOWN };
	SchoolHelper.show({ answers: ANSWERS, unknown: UNKNOWN, isKannada: document.documentElement.lang === 'kn' });
})();
