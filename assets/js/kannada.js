// The school website in Kannada. The English line itself is the key, so a line without a translation, such as
// one that an admin has just changed, simply stays in English. A test checks that every line of the pages is here.
// The words between ** are bold, as in content.js.
window.SchoolKannada = (function () {
	const KANNADA = {
		// Menu and bottom of every page
		'Menu': 'ಮೆನು',
		'Home': 'ಮುಖಪುಟ',
		'About': 'ನಮ್ಮ ಬಗ್ಗೆ',
		'Academics': 'ಕಲಿಕೆ',
		'Our Staff': 'ನಮ್ಮ ಸಿಬ್ಬಂದಿ',
		'Notices': 'ಸೂಚನಾ ಫಲಕ',
		'Careers': 'ಉದ್ಯೋಗ',
		'Login': 'ಲಾಗಿನ್',
		'Apply Now': 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
		'Privacy': 'ಗೌಪ್ಯತೆ',
		'Terms of Use': 'ಬಳಕೆಯ ನಿಯಮಗಳು',
		'© Elite Pre-School, Badami. Run by Shri Shankari Educational Society.': '© Elite Pre-School, ಬಾದಾಮಿ. ಶ್ರೀ ಶಂಕರಿ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆ ನಡೆಸುತ್ತಿದೆ.',

		// Home
		'Run by Shri Shankari Educational Society': 'ಶ್ರೀ ಶಂಕರಿ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆ ನಡೆಸುವ ಶಾಲೆ',
		'English-medium Nursery, LKG and UKG, close to home in Badami, Bagalkot district.': 'ಇಂಗ್ಲಿಷ್ ಮಾಧ್ಯಮದ ನರ್ಸರಿ, ಎಲ್‌ಕೆಜಿ ಮತ್ತು ಯುಕೆಜಿ, ಮನೆಯ ಹತ್ತಿರ, ಬಾಗಲಕೋಟೆ ಜಿಲ್ಲೆಯ ಬಾದಾಮಿಯಲ್ಲಿ.',
		'Join the Waitlist': 'ಕಾಯುವ ಪಟ್ಟಿಗೆ ಸೇರಿ',
		'About Us': 'ನಮ್ಮ ಬಗ್ಗೆ',
		'A good start, right here in Badami': 'ಒಳ್ಳೆಯ ಆರಂಭ, ಇಲ್ಲೇ ಬಾದಾಮಿಯಲ್ಲಿ',
		'Every child deserves English-medium education without travelling hours to a city. We are opening a joyful pre-primary school for the children of rural Badami.': 'ಗಂಟೆಗಟ್ಟಲೆ ಪ್ರಯಾಣಿಸಿ ನಗರಕ್ಕೆ ಹೋಗದೆ ಪ್ರತಿ ಮಗುವಿಗೂ ಇಂಗ್ಲಿಷ್ ಮಾಧ್ಯಮದ ಶಿಕ್ಷಣ ಸಿಗಬೇಕು. ಬಾದಾಮಿ ಗ್ರಾಮೀಣ ಭಾಗದ ಮಕ್ಕಳಿಗಾಗಿ ನಾವು ಸಂತೋಷದ ಪೂರ್ವ ಪ್ರಾಥಮಿಕ ಶಾಲೆಯನ್ನು ತೆರೆಯುತ್ತಿದ್ದೇವೆ.',
		'**ELITE:** Every Little one Imagines, Tries and Explores.': '**ELITE:** ಪ್ರತಿ ಪುಟ್ಟ ಮಗುವೂ ಕಲ್ಪಿಸುತ್ತದೆ, ಪ್ರಯತ್ನಿಸುತ್ತದೆ ಮತ್ತು ಅನ್ವೇಷಿಸುತ್ತದೆ.',
		'Kannada comfort, English future': 'ಕನ್ನಡದ ಆತ್ಮೀಯತೆ, ಇಂಗ್ಲಿಷ್‌ನ ಭವಿಷ್ಯ',
		'Teachers will explain in Kannada, and teach letters, numbers and rhymes in English.': 'ಶಿಕ್ಷಕರು ಕನ್ನಡದಲ್ಲಿ ವಿವರಿಸುತ್ತಾರೆ, ಅಕ್ಷರ, ಸಂಖ್ಯೆ ಮತ್ತು ಶಿಶುಗೀತೆಗಳನ್ನು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕಲಿಸುತ್ತಾರೆ.',
		'20 children per class': 'ಪ್ರತಿ ತರಗತಿಗೆ 20 ಮಕ್ಕಳು',
		'We plan one trained teacher and one ayah for every class of 20.': '20 ಮಕ್ಕಳ ಪ್ರತಿ ತರಗತಿಗೆ ಒಬ್ಬ ತರಬೇತಿ ಪಡೆದ ಶಿಕ್ಷಕರು ಮತ್ತು ಒಬ್ಬ ಆಯಾ ಇರಬೇಕೆಂಬುದು ನಮ್ಮ ಯೋಜನೆ.',
		'Learning through play': 'ಆಟದ ಮೂಲಕ ಕಲಿಕೆ',
		'Sand, blocks, puzzles and stories. No heavy school bags.': 'ಮರಳು, ಬ್ಲಾಕ್‌ಗಳು, ಒಗಟುಗಳು ಮತ್ತು ಕಥೆಗಳು. ಭಾರವಾದ ಶಾಲಾ ಚೀಲ ಇಲ್ಲ.',
		'Half-day timings': 'ಅರ್ಧ ದಿನದ ಶಾಲೆ',
		'From 9:30 AM to 1:00 PM, with a healthy snack break.': 'ಬೆಳಿಗ್ಗೆ 9:30 ರಿಂದ ಮಧ್ಯಾಹ್ನ 1:00 ರವರೆಗೆ, ನಡುವೆ ಆರೋಗ್ಯಕರ ತಿಂಡಿಯ ವಿರಾಮ.',
		'See How Children Learn': 'ಮಕ್ಕಳು ಹೇಗೆ ಕಲಿಯುತ್ತಾರೆ ನೋಡಿ',
		'See your child\'s day on your phone': 'ನಿಮ್ಮ ಮಗುವಿನ ದಿನವನ್ನು ಫೋನ್‌ನಲ್ಲಿ ನೋಡಿ',
		'When school opens, our free app will show you what the class did today, with photos and homework, in Kannada and English. You can write to the teacher and follow your child\'s progress.': 'ಶಾಲೆ ಆರಂಭವಾದಾಗ, ತರಗತಿಯಲ್ಲಿ ಇಂದು ಏನು ಮಾಡಿದರು ಎಂಬುದನ್ನು ನಮ್ಮ ಉಚಿತ ಆ್ಯಪ್ ಫೋಟೋ ಮತ್ತು ಮನೆಗೆಲಸದೊಂದಿಗೆ ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ತೋರಿಸುತ್ತದೆ. ನೀವು ಶಿಕ್ಷಕರಿಗೆ ಬರೆಯಬಹುದು ಮತ್ತು ಮಗುವಿನ ಪ್ರಗತಿಯನ್ನು ನೋಡಬಹುದು.',
		'What parents say': 'ಪೋಷಕರು ಏನು ಹೇಳುತ್ತಾರೆ',
		'Ready to apply?': 'ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಸಿದ್ಧರೇ?',
		'Nursery is for age 3+, LKG for age 4+ and UKG for age 5+. Seats are limited to 20 children per class.': 'ನರ್ಸರಿ 3 ವರ್ಷ ಮೇಲ್ಪಟ್ಟವರಿಗೆ, ಎಲ್‌ಕೆಜಿ 4 ವರ್ಷ ಮೇಲ್ಪಟ್ಟವರಿಗೆ, ಯುಕೆಜಿ 5 ವರ್ಷ ಮೇಲ್ಪಟ್ಟವರಿಗೆ. ಪ್ರತಿ ತರಗತಿಯಲ್ಲಿ 20 ಮಕ್ಕಳಿಗೆ ಮಾತ್ರ ಸ್ಥಳವಿದೆ.',
		'Message Us': 'ಸಂದೇಶ ಕಳುಹಿಸಿ',

		// About
		'About Our School': 'ನಮ್ಮ ಶಾಲೆಯ ಬಗ್ಗೆ',
		'A joyful pre-primary school for the children of Badami.': 'ಬಾದಾಮಿಯ ಮಕ್ಕಳಿಗಾಗಿ ಸಂತೋಷದ ಪೂರ್ವ ಪ್ರಾಥಮಿಕ ಶಾಲೆ.',
		'Our Mission': 'ನಮ್ಮ ಉದ್ದೇಶ',
		'Every child deserves good English-medium education without travelling hours to a city. We want to offer it close to home, in a safe and happy place.': 'ಗಂಟೆಗಟ್ಟಲೆ ಪ್ರಯಾಣಿಸಿ ನಗರಕ್ಕೆ ಹೋಗದೆ ಪ್ರತಿ ಮಗುವಿಗೂ ಒಳ್ಳೆಯ ಇಂಗ್ಲಿಷ್ ಮಾಧ್ಯಮದ ಶಿಕ್ಷಣ ಸಿಗಬೇಕು. ಅದನ್ನು ಮನೆಯ ಹತ್ತಿರ, ಸುರಕ್ಷಿತ ಮತ್ತು ಸಂತೋಷದ ಸ್ಥಳದಲ್ಲಿ ಕೊಡುವುದು ನಮ್ಮ ಆಸೆ.',
		'Elite Pre-School is run by Shri Shankari Educational Society, Badami.': 'Elite Pre-School ಅನ್ನು ಬಾದಾಮಿಯ ಶ್ರೀ ಶಂಕರಿ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆ ನಡೆಸುತ್ತಿದೆ.',
		'What We Are Planning': 'ನಮ್ಮ ಯೋಜನೆಗಳು',
		'**Safe:** a secure campus made for young children.': '**ಸುರಕ್ಷಿತ:** ಪುಟ್ಟ ಮಕ್ಕಳಿಗಾಗಿಯೇ ರೂಪಿಸಿದ ಸುರಕ್ಷಿತ ಆವರಣ.',
		'**Clean:** child-sized washrooms, clean drinking water and good hygiene habits.': '**ಸ್ವಚ್ಛ:** ಮಕ್ಕಳ ಅಳತೆಯ ಶೌಚಾಲಯ, ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು ಮತ್ತು ಒಳ್ಳೆಯ ಸ್ವಚ್ಛತೆಯ ಅಭ್ಯಾಸಗಳು.',
		'**Caring:** trained teachers and support staff in every class.': '**ಕಾಳಜಿ:** ಪ್ರತಿ ತರಗತಿಯಲ್ಲೂ ತರಬೇತಿ ಪಡೆದ ಶಿಕ್ಷಕರು ಮತ್ತು ಸಹಾಯಕ ಸಿಬ್ಬಂದಿ.',
		'**Playful:** learning by doing, with no heavy school bags.': '**ಆಟದಿಂದ:** ಮಾಡುತ್ತಾ ಕಲಿಯುವುದು, ಭಾರವಾದ ಶಾಲಾ ಚೀಲ ಇಲ್ಲ.',
		'Meet Our Staff': 'ನಮ್ಮ ಸಿಬ್ಬಂದಿಯನ್ನು ನೋಡಿ',
		'Our School in Pictures': 'ಚಿತ್ರಗಳಲ್ಲಿ ನಮ್ಮ ಶಾಲೆ',

		// Academics
		'Learning through play, in Kannada and English.': 'ಆಟದ ಮೂಲಕ ಕಲಿಕೆ, ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ.',
		'How Children Will Learn': 'ಮಕ್ಕಳು ಹೇಗೆ ಕಲಿಯುತ್ತಾರೆ',
		'**Two languages:** teachers explain in Kannada, so your child feels at home, and teach letters, numbers and rhymes in English.': '**ಎರಡು ಭಾಷೆಗಳು:** ಮಗುವಿಗೆ ಮನೆಯಂತೆ ಅನಿಸಲು ಶಿಕ್ಷಕರು ಕನ್ನಡದಲ್ಲಿ ವಿವರಿಸುತ್ತಾರೆ, ಅಕ್ಷರ, ಸಂಖ್ಯೆ ಮತ್ತು ಶಿಶುಗೀತೆಗಳನ್ನು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕಲಿಸುತ್ತಾರೆ.',
		'**Play first:** stories, blocks, puzzles and outdoor play instead of heavy books.': '**ಮೊದಲು ಆಟ:** ಭಾರವಾದ ಪುಸ್ತಕಗಳ ಬದಲು ಕಥೆ, ಬ್ಲಾಕ್‌ಗಳು, ಒಗಟುಗಳು ಮತ್ತು ಹೊರಾಂಗಣ ಆಟ.',
		'**Small classes:** at most 20 children in each class.': '**ಚಿಕ್ಕ ತರಗತಿಗಳು:** ಪ್ರತಿ ತರಗತಿಯಲ್ಲಿ ಹೆಚ್ಚೆಂದರೆ 20 ಮಕ್ಕಳು.',
		'Badami Roots: Our Way of Learning': 'ಬಾದಾಮಿ ಬೇರುಗಳು: ನಮ್ಮ ಕಲಿಕೆಯ ವಿಧಾನ',
		'Children learn best from the place they know. We plan each week around one small idea from life in Badami.': 'ಮಕ್ಕಳು ತಮಗೆ ಗೊತ್ತಿರುವ ಊರಿನಿಂದಲೇ ಚೆನ್ನಾಗಿ ಕಲಿಯುತ್ತಾರೆ. ಬಾದಾಮಿಯ ಜೀವನದ ಒಂದು ಪುಟ್ಟ ವಿಷಯದ ಸುತ್ತ ನಾವು ಪ್ರತಿ ವಾರವನ್ನು ಯೋಜಿಸುತ್ತೇವೆ.',
		'**Our children\'s motto:** Explore, Learn, Imagine, Think, Express.': '**ನಮ್ಮ ಮಕ್ಕಳ ಧ್ಯೇಯವಾಕ್ಯ:** ಅನ್ವೇಷಿಸು, ಕಲಿ, ಕಲ್ಪಿಸು, ಯೋಚಿಸು, ವ್ಯಕ್ತಪಡಿಸು.',
		'**Explore:** look closely at seeds, stones, birds and rain.': '**ಅನ್ವೇಷಿಸು:** ಬೀಜ, ಕಲ್ಲು, ಹಕ್ಕಿ ಮತ್ತು ಮಳೆಯನ್ನು ಹತ್ತಿರದಿಂದ ನೋಡುವುದು.',
		'**Count:** sort and count things a child can hold before writing numbers.': '**ಎಣಿಸು:** ಸಂಖ್ಯೆ ಬರೆಯುವ ಮೊದಲು, ಕೈಯಲ್ಲಿ ಹಿಡಿಯಬಹುದಾದ ವಸ್ತುಗಳನ್ನು ವಿಂಗಡಿಸಿ ಎಣಿಸುವುದು.',
		'**Make:** clay, colours and patterns inspired by the carvings of our town.': '**ಮಾಡು:** ನಮ್ಮ ಊರಿನ ಕೆತ್ತನೆಗಳಿಂದ ಪ್ರೇರಿತವಾದ ಮಣ್ಣಿನ ಕೆಲಸ, ಬಣ್ಣ ಮತ್ತು ವಿನ್ಯಾಸಗಳು.',
		'**Belong:** local stories, songs and festivals, with grandparents as guests.': '**ನಮ್ಮದು:** ಸ್ಥಳೀಯ ಕಥೆ, ಹಾಡು ಮತ್ತು ಹಬ್ಬಗಳು, ಅಜ್ಜ ಅಜ್ಜಿಯರೇ ಅತಿಥಿಗಳು.',
		'**Take home:** one small thing to try with your family.': '**ಮನೆಗೆ:** ಕುಟುಂಬದೊಂದಿಗೆ ಮಾಡಿ ನೋಡಲು ಒಂದು ಪುಟ್ಟ ಚಟುವಟಿಕೆ.',
		'There are no exams and no marks. Each term, the teacher writes to you about what your child enjoys and what comes next.': 'ಪರೀಕ್ಷೆಗಳಿಲ್ಲ, ಅಂಕಗಳಿಲ್ಲ. ನಿಮ್ಮ ಮಗುವಿಗೆ ಏನು ಇಷ್ಟ ಮತ್ತು ಮುಂದೆ ಏನು ಎಂದು ಶಿಕ್ಷಕರು ಪ್ರತಿ ಅವಧಿಯಲ್ಲಿ ನಿಮಗೆ ಬರೆಯುತ್ತಾರೆ.',
		'A Day at School': 'ಶಾಲೆಯಲ್ಲಿ ಒಂದು ದಿನ',
		'9:30 AM': 'ಬೆಳಿಗ್ಗೆ 9:30',
		'10:00 AM': 'ಬೆಳಿಗ್ಗೆ 10:00',
		'10:45 AM': 'ಬೆಳಿಗ್ಗೆ 10:45',
		'11:15 AM': 'ಬೆಳಿಗ್ಗೆ 11:15',
		'12:00 PM': 'ಮಧ್ಯಾಹ್ನ 12:00',
		'12:45 PM': 'ಮಧ್ಯಾಹ್ನ 12:45',
		'1:00 PM': 'ಮಧ್ಯಾಹ್ನ 1:00',
		'Welcome and circle time': 'ಸ್ವಾಗತ ಮತ್ತು ವೃತ್ತದಲ್ಲಿ ಮಾತುಕತೆ',
		'Language and rhymes': 'ಭಾಷೆ ಮತ್ತು ಶಿಶುಗೀತೆಗಳು',
		'Snack break': 'ತಿಂಡಿಯ ವಿರಾಮ',
		'Numbers and puzzles': 'ಸಂಖ್ಯೆಗಳು ಮತ್ತು ಒಗಟುಗಳು',
		'Creative and outdoor play': 'ಸೃಜನಶೀಲ ಮತ್ತು ಹೊರಾಂಗಣ ಆಟ',
		'Story time': 'ಕಥೆಯ ಸಮಯ',
		'Home time': 'ಮನೆಗೆ ಹೋಗುವ ಸಮಯ',

		// Our Staff
		'The people who will teach and care for your child.': 'ನಿಮ್ಮ ಮಗುವಿಗೆ ಕಲಿಸುವ ಮತ್ತು ಕಾಳಜಿ ವಹಿಸುವ ಜನರು.',
		'We plan one trained teacher and one ayah (support staff) for every class of 20 children.': '20 ಮಕ್ಕಳ ಪ್ರತಿ ತರಗತಿಗೆ ಒಬ್ಬ ತರಬೇತಿ ಪಡೆದ ಶಿಕ್ಷಕರು ಮತ್ತು ಒಬ್ಬ ಆಯಾ (ಸಹಾಯಕ ಸಿಬ್ಬಂದಿ) ಇರಬೇಕೆಂಬುದು ನಮ್ಮ ಯೋಜನೆ.',
		'We will introduce each person here, with their photo and qualifications, before the school opens.': 'ಶಾಲೆ ಆರಂಭವಾಗುವ ಮೊದಲು ಪ್ರತಿಯೊಬ್ಬರನ್ನೂ ಅವರ ಫೋಟೋ ಮತ್ತು ವಿದ್ಯಾರ್ಹತೆಯೊಂದಿಗೆ ಇಲ್ಲಿ ಪರಿಚಯಿಸುತ್ತೇವೆ.',

		'Experience': 'ಅನುಭವ',

		// Notices
		'Notice Board': 'ಸೂಚನಾ ಫಲಕ',
		'News and events from the school.': 'ಶಾಲೆಯ ಸುದ್ದಿ ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು.',
		'Coming Up': 'ಮುಂದೆ ಬರುವವು',
		'March 15, 2026': '15 ಮಾರ್ಚ್ 2026',
		'Waitlist Open': 'ಕಾಯುವ ಪಟ್ಟಿ ತೆರೆದಿದೆ',
		'News': 'ಸುದ್ದಿ',
		'Event': 'ಕಾರ್ಯಕ್ರಮ',
		'Urgent': 'ತುರ್ತು',
		'holiday': 'ರಜೆ',
		'We are taking names for Nursery, LKG and UKG. Seats are limited to 20 children per class.': 'ನರ್ಸರಿ, ಎಲ್‌ಕೆಜಿ ಮತ್ತು ಯುಕೆಜಿಗೆ ಹೆಸರುಗಳನ್ನು ಬರೆದುಕೊಳ್ಳುತ್ತಿದ್ದೇವೆ. ಪ್ರತಿ ತರಗತಿಯಲ್ಲಿ 20 ಮಕ್ಕಳಿಗೆ ಮಾತ್ರ ಸ್ಥಳವಿದೆ.',
		'There are no notices right now.': 'ಈಗ ಯಾವುದೇ ಸೂಚನೆಗಳಿಲ್ಲ.',

		// Careers
		'Work with us in Badami.': 'ಬಾದಾಮಿಯಲ್ಲಿ ನಮ್ಮೊಂದಿಗೆ ಕೆಲಸ ಮಾಡಿ.',
		'Open Positions': 'ಖಾಲಿ ಇರುವ ಹುದ್ದೆಗಳು',
		'Teaching': 'ಬೋಧನೆ',
		'Support Staff': 'ಸಹಾಯಕ ಸಿಬ್ಬಂದಿ',
		'Nursery / LKG Teacher': 'ನರ್ಸರಿ / ಎಲ್‌ಕೆಜಿ ಶಿಕ್ಷಕರು',
		'NTT diploma or B.Ed. Fluent in Kannada and English.': 'NTT ಡಿಪ್ಲೊಮಾ ಅಥವಾ B.Ed. ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಚೆನ್ನಾಗಿ ಗೊತ್ತಿರಬೇಕು.',
		'Ayah (Classroom Helper)': 'ಆಯಾ (ತರಗತಿ ಸಹಾಯಕಿ)',
		'Lives nearby, responsible and caring.': 'ಹತ್ತಿರದಲ್ಲಿ ವಾಸ, ಜವಾಬ್ದಾರಿ ಮತ್ತು ಕಾಳಜಿ ಇರುವವರು.',
		'Driver': 'ಚಾಲಕರು',
		'Valid commercial license and a background check.': 'ಮಾನ್ಯ ವಾಣಿಜ್ಯ ಚಾಲನಾ ಪರವಾನಗಿ ಮತ್ತು ಹಿನ್ನೆಲೆ ಪರಿಶೀಲನೆ.',
		'Submit Your Application': 'ನಿಮ್ಮ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
		'Online applications will open here soon.': 'ಆನ್‌ಲೈನ್ ಅರ್ಜಿಗಳು ಶೀಘ್ರದಲ್ಲೇ ಇಲ್ಲಿ ತೆರೆಯುತ್ತವೆ.',
		'We will review your details and call you if there is a match.': 'ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನೋಡಿ, ಸೂಕ್ತವಾಗಿದ್ದರೆ ಕರೆ ಮಾಡುತ್ತೇವೆ.',
		'Your Full Name': 'ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು',
		'Phone/WhatsApp Number': 'ಫೋನ್ / ವಾಟ್ಸ್‌ಆ್ಯಪ್ ಸಂಖ್ಯೆ',
		'- Select the Role You Are Applying For -': '- ಯಾವ ಹುದ್ದೆಗೆ ಅರ್ಜಿ, ಆರಿಸಿ -',
		'Select the Role You Are Applying For': 'ಯಾವ ಹುದ್ದೆಗೆ ಅರ್ಜಿ, ಆರಿಸಿ',
		'Briefly describe your past experience and qualifications...': 'ನಿಮ್ಮ ಅನುಭವ ಮತ್ತು ವಿದ್ಯಾರ್ಹತೆಯನ್ನು ಚಿಕ್ಕದಾಗಿ ಬರೆಯಿರಿ...',
		'Send Application': 'ಅರ್ಜಿ ಕಳುಹಿಸಿ',
		'There are no open positions right now. You can still send us your details.': 'ಈಗ ಯಾವುದೇ ಹುದ್ದೆ ಖಾಲಿ ಇಲ್ಲ. ಆದರೂ ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಕಳುಹಿಸಬಹುದು.',
		'General application': 'ಸಾಮಾನ್ಯ ಅರ್ಜಿ',

		// Admissions
		'Admissions': 'ಪ್ರವೇಶ',
		'Add your child to the waitlist for Nursery, LKG or UKG.': 'ನರ್ಸರಿ, ಎಲ್‌ಕೆಜಿ ಅಥವಾ ಯುಕೆಜಿಯ ಕಾಯುವ ಪಟ್ಟಿಗೆ ನಿಮ್ಮ ಮಗುವನ್ನು ಸೇರಿಸಿ.',
		'Classes': 'ತರಗತಿಗಳು',
		'**Nursery:** Age 3+': '**ನರ್ಸರಿ:** 3 ವರ್ಷ ಮೇಲ್ಪಟ್ಟು',
		'**LKG (Lower Kindergarten):** Age 4+': '**ಎಲ್‌ಕೆಜಿ:** 4 ವರ್ಷ ಮೇಲ್ಪಟ್ಟು',
		'**UKG (Upper Kindergarten):** Age 5+': '**ಯುಕೆಜಿ:** 5 ವರ್ಷ ಮೇಲ್ಪಟ್ಟು',
		'How Admission Works': 'ಪ್ರವೇಶ ಹೇಗೆ',
		'**Send the form** below.': 'ಕೆಳಗಿನ **ಅರ್ಜಿಯನ್ನು ಕಳುಹಿಸಿ**.',
		'**We call you** to answer your questions and agree on a visit.': 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಲು ಮತ್ತು ಭೇಟಿಯ ದಿನ ನಿಗದಿಪಡಿಸಲು **ನಾವು ಕರೆ ಮಾಡುತ್ತೇವೆ**.',
		'**Meet us** and bring your child.': 'ಮಗುವಿನೊಂದಿಗೆ ಬಂದು **ನಮ್ಮನ್ನು ಭೇಟಿ ಮಾಡಿ**.',
		'**Confirm the seat.** We tell you which papers and fees are needed.': '**ಸೀಟು ಖಚಿತಪಡಿಸಿ.** ಯಾವ ದಾಖಲೆಗಳು ಮತ್ತು ಶುಲ್ಕ ಬೇಕು ಎಂದು ನಾವು ತಿಳಿಸುತ್ತೇವೆ.',
		'Our online admission form is coming soon. Please check back in a few days.': 'ನಮ್ಮ ಆನ್‌ಲೈನ್ ಪ್ರವೇಶ ಅರ್ಜಿ ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ. ಕೆಲವು ದಿನಗಳ ನಂತರ ನೋಡಿ.',
		'Fill out the form below to add your child to the waitlist. Seats are limited to 20 children per class. We use these details only to contact you about admission and fees.': 'ನಿಮ್ಮ ಮಗುವನ್ನು ಕಾಯುವ ಪಟ್ಟಿಗೆ ಸೇರಿಸಲು ಕೆಳಗಿನ ಅರ್ಜಿಯನ್ನು ತುಂಬಿ. ಪ್ರತಿ ತರಗತಿಯಲ್ಲಿ 20 ಮಕ್ಕಳಿಗೆ ಮಾತ್ರ ಸ್ಥಳವಿದೆ. ಪ್ರವೇಶ ಮತ್ತು ಶುಲ್ಕದ ಬಗ್ಗೆ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಲು ಮಾತ್ರ ಈ ವಿವರಗಳನ್ನು ಬಳಸುತ್ತೇವೆ.',
		'Parent\'s Name': 'ಪೋಷಕರ ಹೆಸರು',
		'WhatsApp Number': 'ವಾಟ್ಸ್‌ಆ್ಯಪ್ ಸಂಖ್ಯೆ',
		'7 to 20 digits': '7 ರಿಂದ 20 ಅಂಕಿಗಳು',
		'Child\'s Name': 'ಮಗುವಿನ ಹೆಸರು',
		'- Select Class -': '- ತರಗತಿ ಆರಿಸಿ -',
		'Select Class': 'ತರಗತಿ ಆರಿಸಿ',
		'Nursery (Age 3+)': 'ನರ್ಸರಿ (3 ವರ್ಷ ಮೇಲ್ಪಟ್ಟು)',
		'LKG (Age 4+)': 'ಎಲ್‌ಕೆಜಿ (4 ವರ್ಷ ಮೇಲ್ಪಟ್ಟು)',
		'UKG (Age 5+)': 'ಯುಕೆಜಿ (5 ವರ್ಷ ಮೇಲ್ಪಟ್ಟು)',
		'A day you would like to visit us (you can leave this empty)': 'ನೀವು ಭೇಟಿ ನೀಡಲು ಬಯಸುವ ದಿನ (ಖಾಲಿ ಬಿಡಬಹುದು)',
		'I am the child\'s parent or guardian, and the school may keep these details to contact me.': 'ನಾನು ಮಗುವಿನ ತಂದೆ, ತಾಯಿ ಅಥವಾ ಪಾಲಕ. ನನ್ನನ್ನು ಸಂಪರ್ಕಿಸಲು ಶಾಲೆ ಈ ವಿವರಗಳನ್ನು ಇಟ್ಟುಕೊಳ್ಳಬಹುದು.',
		'How we keep your details private': 'ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಹೇಗೆ ಗೌಪ್ಯವಾಗಿಡುತ್ತೇವೆ',
		'Submit Application': 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿ',
		'Or, if you prefer to message us directly:': 'ಅಥವಾ ನೇರವಾಗಿ ಸಂದೇಶ ಕಳುಹಿಸಲು:',
		'Apply via WhatsApp': 'ವಾಟ್ಸ್‌ಆ್ಯಪ್ ಮೂಲಕ ಅರ್ಜಿ',
		'Questions Parents Ask': 'ಪೋಷಕರು ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು',
		'**Does my child need to know English?** No. Teachers explain in Kannada first.': '**ನನ್ನ ಮಗುವಿಗೆ ಇಂಗ್ಲಿಷ್ ಗೊತ್ತಿರಬೇಕೇ?** ಇಲ್ಲ. ಶಿಕ್ಷಕರು ಮೊದಲು ಕನ್ನಡದಲ್ಲಿ ವಿವರಿಸುತ್ತಾರೆ.',
		'**What are the timings?** We plan to open from 9:30 AM to 1:00 PM.': '**ಶಾಲೆಯ ಸಮಯ ಯಾವುದು?** ಬೆಳಿಗ್ಗೆ 9:30 ರಿಂದ ಮಧ್ಯಾಹ್ನ 1:00 ರವರೆಗೆ ನಡೆಸುವ ಯೋಜನೆ ಇದೆ.',
		'**Is there an entrance test?** No. We only want to meet you and your child.': '**ಪ್ರವೇಶ ಪರೀಕ್ಷೆ ಇದೆಯೇ?** ಇಲ್ಲ. ನಿಮ್ಮನ್ನು ಮತ್ತು ನಿಮ್ಮ ಮಗುವನ್ನು ಭೇಟಿಯಾಗಲು ಮಾತ್ರ ಬಯಸುತ್ತೇವೆ.',
		'**How will I know about my child\'s day?** In the parents\' app, or by asking the teacher at home time.': '**ನನ್ನ ಮಗುವಿನ ದಿನದ ಬಗ್ಗೆ ಹೇಗೆ ತಿಳಿಯುವುದು?** ಪೋಷಕರ ಆ್ಯಪ್‌ನಲ್ಲಿ, ಅಥವಾ ಮನೆಗೆ ಹೋಗುವ ಸಮಯದಲ್ಲಿ ಶಿಕ್ಷಕರನ್ನು ಕೇಳಿ.',
		'**What are the fees?** We explain them when you visit.': '**ಶುಲ್ಕ ಎಷ್ಟು?** ನೀವು ಭೇಟಿ ನೀಡಿದಾಗ ವಿವರಿಸುತ್ತೇವೆ.',

		// After sending a form
		'Sending...': 'ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...',
		'Thank you! Your child is on the waitlist. We will contact you on the number you gave.': 'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಮಗು ಕಾಯುವ ಪಟ್ಟಿಯಲ್ಲಿದೆ. ನೀವು ಕೊಟ್ಟ ಸಂಖ್ಯೆಯಲ್ಲಿ ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.',
		'Thank you! We have your application and will call you about an interview.': 'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಅರ್ಜಿ ಬಂದಿದೆ. ಸಂದರ್ಶನದ ಬಗ್ಗೆ ಕರೆ ಮಾಡುತ್ತೇವೆ.',
		'Please check your answers, such as the phone number, and try again.': 'ಫೋನ್ ಸಂಖ್ಯೆಯಂತಹ ನಿಮ್ಮ ಉತ್ತರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ, ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
		'Too many forms were sent. Please try again tomorrow.': 'ಹೆಚ್ಚು ಅರ್ಜಿಗಳು ಬಂದಿವೆ. ದಯವಿಟ್ಟು ನಾಳೆ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
		'Could not reach the school database. Check your internet connection and try again.': 'ಶಾಲೆಯನ್ನು ತಲುಪಲು ಆಗಲಿಲ್ಲ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ, ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',

		// Privacy
		'Your Privacy': 'ನಿಮ್ಮ ಗೌಪ್ಯತೆ',
		'What we keep about you and your child, and what you can ask us.': 'ನಿಮ್ಮ ಮತ್ತು ನಿಮ್ಮ ಮಗುವಿನ ಬಗ್ಗೆ ನಾವು ಏನು ಇಟ್ಟುಕೊಳ್ಳುತ್ತೇವೆ ಮತ್ತು ನೀವು ನಮ್ಮನ್ನು ಏನು ಕೇಳಬಹುದು.',
		'This page is from Elite Pre-School, Badami, run by Shri Shankari Educational Society. It is about this website and our app.': 'ಈ ಪುಟ ಬಾದಾಮಿಯ Elite Pre-School ನದು. ಶಾಲೆಯನ್ನು ಶ್ರೀ ಶಂಕರಿ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆ ನಡೆಸುತ್ತಿದೆ. ಇದು ಈ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ನಮ್ಮ ಆ್ಯಪ್ ಬಗ್ಗೆ ಇದೆ.',
		'What We Keep': 'ನಾವು ಏನು ಇಟ್ಟುಕೊಳ್ಳುತ್ತೇವೆ',
		'**When you send the admission form:** your name, your phone number, your child\'s name, the class and the day you want to visit.': '**ಪ್ರವೇಶ ಅರ್ಜಿ ಕಳುಹಿಸಿದಾಗ:** ನಿಮ್ಮ ಹೆಸರು, ಫೋನ್ ಸಂಖ್ಯೆ, ಮಗುವಿನ ಹೆಸರು, ತರಗತಿ ಮತ್ತು ಭೇಟಿಯ ದಿನ.',
		'**When you apply for a job:** your name, your phone number, the job and what you write about your experience.': '**ಉದ್ಯೋಗಕ್ಕೆ ಅರ್ಜಿ ಹಾಕಿದಾಗ:** ನಿಮ್ಮ ಹೆಸರು, ಫೋನ್ ಸಂಖ್ಯೆ, ಹುದ್ದೆ ಮತ್ತು ಅನುಭವದ ಬಗ್ಗೆ ನೀವು ಬರೆದದ್ದು.',
		'**When your child joins:** birthday, class, health notes, who to call, who may take the child home, attendance, fees, progress reports, and messages with the school.': '**ಮಗು ಶಾಲೆಗೆ ಸೇರಿದಾಗ:** ಹುಟ್ಟಿದ ದಿನ, ತರಗತಿ, ಆರೋಗ್ಯದ ಟಿಪ್ಪಣಿ, ಯಾರಿಗೆ ಕರೆ ಮಾಡಬೇಕು, ಯಾರು ಮಗುವನ್ನು ಕರೆದೊಯ್ಯಬಹುದು, ಹಾಜರಾತಿ, ಶುಲ್ಕ, ಪ್ರಗತಿ ವರದಿ ಮತ್ತು ಶಾಲೆಯೊಂದಿಗಿನ ಸಂದೇಶಗಳು.',
		'**When you use the app:** your name, your phone number and what you write to us. Your password is stored so that nobody can read it, not even the school.': '**ಆ್ಯಪ್ ಬಳಸಿದಾಗ:** ನಿಮ್ಮ ಹೆಸರು, ಫೋನ್ ಸಂಖ್ಯೆ ಮತ್ತು ನೀವು ನಮಗೆ ಬರೆದದ್ದು. ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಯಾರೂ, ಶಾಲೆಯವರೂ ಓದಲಾಗದಂತೆ ಇಡಲಾಗುತ್ತದೆ.',
		'**When you turn on alerts:** an address for your phone, which we use only to send them. An alert has no names or details in it.': '**ಸೂಚನೆಗಳನ್ನು ಆನ್ ಮಾಡಿದಾಗ:** ನಿಮ್ಮ ಫೋನ್‌ನ ಒಂದು ವಿಳಾಸ. ಸೂಚನೆ ಕಳುಹಿಸಲು ಮಾತ್ರ ಅದನ್ನು ಬಳಸುತ್ತೇವೆ. ಸೂಚನೆಯಲ್ಲಿ ಹೆಸರು ಅಥವಾ ವಿವರ ಇರುವುದಿಲ್ಲ.',
		'**When you visit the school:** your name, your phone number, the reason, and when you came and left.': '**ಶಾಲೆಗೆ ಭೇಟಿ ನೀಡಿದಾಗ:** ನಿಮ್ಮ ಹೆಸರು, ಫೋನ್ ಸಂಖ್ಯೆ, ಕಾರಣ, ಮತ್ತು ಬಂದು ಹೋದ ಸಮಯ.',
		'**When you work with us:** your name, your phone number and your work here. Your profile is on this website only if you agree.': '**ನಮ್ಮೊಂದಿಗೆ ಕೆಲಸ ಮಾಡಿದಾಗ:** ನಿಮ್ಮ ಹೆಸರು, ಫೋನ್ ಸಂಖ್ಯೆ ಮತ್ತು ಇಲ್ಲಿನ ನಿಮ್ಮ ಕೆಲಸ. ನೀವು ಒಪ್ಪಿದರೆ ಮಾತ್ರ ನಿಮ್ಮ ಪರಿಚಯ ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿರುತ್ತದೆ.',
		'**Photos of your child:** only if you agree. You can change your mind at any time.': '**ಮಗುವಿನ ಫೋಟೋಗಳು:** ನೀವು ಒಪ್ಪಿದರೆ ಮಾತ್ರ. ಯಾವಾಗ ಬೇಕಾದರೂ ನಿಮ್ಮ ನಿರ್ಧಾರ ಬದಲಿಸಬಹುದು.',
		'How We Use It': 'ಅದನ್ನು ಹೇಗೆ ಬಳಸುತ್ತೇವೆ',
		'We use it only to answer you, to care for your child and to run the school. We do not sell it, and there are no advertisements.': 'ನಿಮಗೆ ಉತ್ತರಿಸಲು, ನಿಮ್ಮ ಮಗುವಿನ ಕಾಳಜಿ ವಹಿಸಲು ಮತ್ತು ಶಾಲೆ ನಡೆಸಲು ಮಾತ್ರ ಬಳಸುತ್ತೇವೆ. ನಾವು ಅದನ್ನು ಮಾರುವುದಿಲ್ಲ, ಜಾಹೀರಾತುಗಳೂ ಇಲ್ಲ.',
		'We write down attendance and progress only for your child\'s learning and safety.': 'ಹಾಜರಾತಿ ಮತ್ತು ಪ್ರಗತಿಯನ್ನು ನಿಮ್ಮ ಮಗುವಿನ ಕಲಿಕೆ ಮತ್ತು ಸುರಕ್ಷತೆಗಾಗಿ ಮಾತ್ರ ಬರೆದಿಡುತ್ತೇವೆ.',
		'Before we keep a child\'s school records, we ask a parent or guardian to sign that they agree.': 'ಮಗುವಿನ ಶಾಲಾ ದಾಖಲೆಗಳನ್ನು ಇಟ್ಟುಕೊಳ್ಳುವ ಮೊದಲು, ತಂದೆ, ತಾಯಿ ಅಥವಾ ಪಾಲಕರಿಂದ ಒಪ್ಪಿಗೆಯ ಸಹಿ ಪಡೆಯುತ್ತೇವೆ.',
		'Who Can See It': 'ಯಾರು ನೋಡಬಹುದು',
		'School staff see what their work needs. A parent who signs in sees only their own child, and the photos and news shared with the child\'s class.': 'ಸಿಬ್ಬಂದಿಗೆ ತಮ್ಮ ಕೆಲಸಕ್ಕೆ ಬೇಕಾದಷ್ಟು ಮಾತ್ರ ಕಾಣುತ್ತದೆ. ಸೈನ್ ಇನ್ ಆದ ಪೋಷಕರಿಗೆ ತಮ್ಮ ಮಗುವಿನ ವಿವರ ಮತ್ತು ಮಗುವಿನ ತರಗತಿಯೊಂದಿಗೆ ಹಂಚಿಕೊಂಡ ಫೋಟೋ ಹಾಗೂ ಸುದ್ದಿ ಮಾತ್ರ ಕಾಣುತ್ತದೆ.',
		'The records are kept in a database in Mumbai, run for us by a company called Supabase. The school may also keep backup copies, for example in its private Google Drive.': 'ದಾಖಲೆಗಳು ಮುಂಬೈನಲ್ಲಿರುವ ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿವೆ. ಅದನ್ನು Supabase ಎಂಬ ಕಂಪನಿ ನಮಗಾಗಿ ನಡೆಸುತ್ತದೆ. ಶಾಲೆಯು ಬ್ಯಾಕಪ್ ಪ್ರತಿಗಳನ್ನೂ ಇಟ್ಟುಕೊಳ್ಳಬಹುದು, ಉದಾಹರಣೆಗೆ ತನ್ನ ಖಾಸಗಿ Google Drive ನಲ್ಲಿ.',
		'This website and the app are run on GitHub, which sees your internet address, as every website does. We do not follow what you do online. Your phone remembers your language and your sign-in. When a photo loads, Supabase may set a security cookie that ends within an hour.': 'ಈ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಆ್ಯಪ್ GitHub ನಲ್ಲಿವೆ. ಎಲ್ಲ ವೆಬ್‌ಸೈಟ್‌ಗಳಂತೆ ಅದಕ್ಕೆ ನಿಮ್ಮ ಇಂಟರ್ನೆಟ್ ವಿಳಾಸ ಕಾಣುತ್ತದೆ. ನೀವು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಮಾಡುವುದನ್ನು ನಾವು ಗಮನಿಸುವುದಿಲ್ಲ. ನಿಮ್ಮ ಭಾಷೆ ಮತ್ತು ಸೈನ್ ಇನ್ ಅನ್ನು ನಿಮ್ಮ ಫೋನ್ ನೆನಪಿಟ್ಟುಕೊಳ್ಳುತ್ತದೆ. ಫೋಟೋ ತೆರೆದಾಗ Supabase ಒಂದು ಸುರಕ್ಷತಾ ಕುಕೀ ಇಡಬಹುದು. ಅದು ಒಂದು ಗಂಟೆಯೊಳಗೆ ಮುಗಿಯುತ್ತದೆ.',
		'How Long We Keep It': 'ಎಷ್ಟು ಕಾಲ ಇಟ್ಟುಕೊಳ್ಳುತ್ತೇವೆ',
		'We keep a child\'s records while the child is at our school, and after that only as long as the school needs them or the law asks for them. We delete forms when we no longer need them.': 'ಮಗು ನಮ್ಮ ಶಾಲೆಯಲ್ಲಿರುವವರೆಗೆ ದಾಖಲೆಗಳನ್ನು ಇಟ್ಟುಕೊಳ್ಳುತ್ತೇವೆ. ನಂತರ ಶಾಲೆಗೆ ಬೇಕಾದಷ್ಟು ಅಥವಾ ಕಾನೂನು ಹೇಳಿದಷ್ಟು ಕಾಲ ಮಾತ್ರ. ಅರ್ಜಿಗಳು ಬೇಡವಾದಾಗ ಅಳಿಸುತ್ತೇವೆ.',
		'Backup copies are kept longer, so that we can repair the records if they are lost. Most of them are deleted within about seven months, but one from each quarter can stay for years. A deleted record stays in those older copies until they are deleted too. We do not use it there, and if we ever have to put a copy back, we delete that record again.': 'ದಾಖಲೆಗಳು ಕಳೆದುಹೋದರೆ ಸರಿಪಡಿಸಲು ಬ್ಯಾಕಪ್ ಪ್ರತಿಗಳನ್ನು ಹೆಚ್ಚು ಕಾಲ ಇಟ್ಟುಕೊಳ್ಳುತ್ತೇವೆ. ಹೆಚ್ಚಿನ ಪ್ರತಿಗಳನ್ನು ಸುಮಾರು ಏಳು ತಿಂಗಳೊಳಗೆ ಅಳಿಸುತ್ತೇವೆ, ಆದರೆ ಪ್ರತಿ ಮೂರು ತಿಂಗಳಿಗೆ ಒಂದು ಪ್ರತಿ ವರ್ಷಗಳ ಕಾಲ ಉಳಿಯಬಹುದು. ಅಳಿಸಿದ ದಾಖಲೆ ಆ ಹಳೆಯ ಪ್ರತಿಗಳಲ್ಲಿ ಅವುಗಳನ್ನು ಅಳಿಸುವವರೆಗೆ ಇರುತ್ತದೆ. ಅಲ್ಲಿರುವ ಅದನ್ನು ನಾವು ಬಳಸುವುದಿಲ್ಲ. ಪ್ರತಿಯನ್ನು ಮತ್ತೆ ಬಳಸಬೇಕಾಗಿ ಬಂದರೆ, ಆ ದಾಖಲೆಯನ್ನು ಮತ್ತೆ ಅಳಿಸುತ್ತೇವೆ.',
		'If someone sees your details who should not, we will tell you without delay what happened and what you can do.': 'ನೋಡಬಾರದವರು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನೋಡಿದರೆ, ಏನಾಯಿತು ಮತ್ತು ನೀವು ಏನು ಮಾಡಬಹುದು ಎಂದು ತಡಮಾಡದೆ ತಿಳಿಸುತ್ತೇವೆ.',
		'What You Can Ask': 'ನೀವು ಏನು ಕೇಳಬಹುದು',
		'You can ask the school to show you what we keep, to correct it, or to delete it. We delete it unless the law tells us to keep it.': 'ನಾವು ಏನು ಇಟ್ಟುಕೊಂಡಿದ್ದೇವೆ ಎಂದು ತೋರಿಸಲು, ಸರಿಪಡಿಸಲು ಅಥವಾ ಅಳಿಸಲು ಶಾಲೆಯನ್ನು ಕೇಳಬಹುದು. ಕಾನೂನು ಇಟ್ಟುಕೊಳ್ಳಲು ಹೇಳದಿದ್ದರೆ ನಾವು ಅಳಿಸುತ್ತೇವೆ.',
		'You can take back your consent at any time. We then stop using the details that needed it. You can also name someone who may ask for you if you no longer can.': 'ನಿಮ್ಮ ಒಪ್ಪಿಗೆಯನ್ನು ಯಾವಾಗ ಬೇಕಾದರೂ ಹಿಂಪಡೆಯಬಹುದು. ಆಗ ಆ ಒಪ್ಪಿಗೆ ಬೇಕಾಗಿದ್ದ ವಿವರಗಳ ಬಳಕೆಯನ್ನು ನಿಲ್ಲಿಸುತ್ತೇವೆ. ನಿಮಗೆ ಕೇಳಲು ಆಗದಿದ್ದರೆ ನಿಮ್ಮ ಪರವಾಗಿ ಕೇಳುವವರನ್ನೂ ನೀವು ಹೆಸರಿಸಬಹುದು.',
		'Write to us under Messages in the app, or ask at the school. If the school\'s phone number is at the bottom of this page, you can call too. We answer as soon as we can, and always within 90 days.': 'ಆ್ಯಪ್‌ನ "ಸಂದೇಶಗಳು" ಮೂಲಕ ನಮಗೆ ಬರೆಯಿರಿ, ಅಥವಾ ಶಾಲೆಯಲ್ಲಿ ಕೇಳಿ. ಈ ಪುಟದ ಕೆಳಗೆ ಶಾಲೆಯ ಫೋನ್ ಸಂಖ್ಯೆ ಇದ್ದರೆ ಕರೆಯನ್ನೂ ಮಾಡಬಹುದು. ಸಾಧ್ಯವಾದಷ್ಟು ಬೇಗ, ಯಾವಾಗಲೂ 90 ದಿನಗಳೊಳಗೆ ಉತ್ತರಿಸುತ್ತೇವೆ.',
		'If our answer does not help, you can complain to the Data Protection Board of India once that part of the law starts, planned for May 2027.': 'ನಮ್ಮ ಉತ್ತರದಿಂದ ಸಮಾಧಾನವಾಗದಿದ್ದರೆ, ಕಾನೂನಿನ ಆ ಭಾಗ ಜಾರಿಗೆ ಬಂದ ನಂತರ ಭಾರತದ ಡೇಟಾ ಸಂರಕ್ಷಣಾ ಮಂಡಳಿಗೆ (Data Protection Board of India) ದೂರು ನೀಡಬಹುದು. ಅದು ಮೇ 2027 ರಲ್ಲಿ ಜಾರಿಗೆ ಬರಲಿದೆ.',
		'Last changed on 28 December 2026.': 'ಕೊನೆಯ ಬದಲಾವಣೆ: 28 ಡಿಸೆಂಬರ್ 2026.',
		'Last changed on 1 January 2027.': 'ಕೊನೆಯ ಬದಲಾವಣೆ: 1 ಜನವರಿ 2027.',

		// Terms of use
		'Simple rules for our website and our app.': 'ನಮ್ಮ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಆ್ಯಪ್‌ಗೆ ಸರಳ ನಿಯಮಗಳು.',
		'Elite Pre-School, Badami, is run by Shri Shankari Educational Society. When you use this website or our app, you agree to these rules.': 'ಬಾದಾಮಿಯ Elite Pre-School ಅನ್ನು ಶ್ರೀ ಶಂಕರಿ ಶಿಕ್ಷಣ ಸಂಸ್ಥೆ ನಡೆಸುತ್ತಿದೆ. ಈ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ನಮ್ಮ ಆ್ಯಪ್ ಬಳಸಿದಾಗ ನೀವು ಈ ನಿಯಮಗಳನ್ನು ಒಪ್ಪುತ್ತೀರಿ.',
		'This Website': 'ಈ ವೆಬ್‌ಸೈಟ್',
		'We are still preparing the school. What we call a plan can change.': 'ನಾವು ಇನ್ನೂ ಶಾಲೆಯನ್ನು ಸಿದ್ಧಪಡಿಸುತ್ತಿದ್ದೇವೆ. ಯೋಜನೆ ಎಂದು ಹೇಳಿದ್ದು ಬದಲಾಗಬಹುದು.',
		'The admission form puts your child on the waitlist. It does not promise a seat.': 'ಪ್ರವೇಶ ಅರ್ಜಿಯಿಂದ ನಿಮ್ಮ ಮಗು ಕಾಯುವ ಪಟ್ಟಿಗೆ ಸೇರುತ್ತದೆ. ಅದು ಸೀಟು ಸಿಗುವ ಭರವಸೆ ಅಲ್ಲ.',
		'Please write true details, and send the form only for your own child or a child in your care.': 'ದಯವಿಟ್ಟು ನಿಜವಾದ ವಿವರಗಳನ್ನು ಬರೆಯಿರಿ. ನಿಮ್ಮ ಮಗು ಅಥವಾ ನಿಮ್ಮ ಪಾಲನೆಯಲ್ಲಿರುವ ಮಗುವಿಗಾಗಿ ಮಾತ್ರ ಅರ್ಜಿ ಕಳುಹಿಸಿ.',
		'Please do not copy photos of children or staff from this website.': 'ಈ ವೆಬ್‌ಸೈಟ್‌ನಿಂದ ಮಕ್ಕಳ ಅಥವಾ ಸಿಬ್ಬಂದಿಯ ಫೋಟೋಗಳನ್ನು ದಯವಿಟ್ಟು ನಕಲು ಮಾಡಬೇಡಿ.',
		'The App': 'ಆ್ಯಪ್',
		'The app is for people who got a login from the school. Keep your password to yourself.': 'ಶಾಲೆಯಿಂದ ಲಾಗಿನ್ ಪಡೆದವರಿಗೆ ಮಾತ್ರ ಈ ಆ್ಯಪ್. ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ.',
		'Sign out on a phone that others use. Tell us at once if you lose your phone or if someone knows your password.': 'ಬೇರೆಯವರೂ ಬಳಸುವ ಫೋನ್‌ನಲ್ಲಿ ಸೈನ್ ಔಟ್ ಮಾಡಿ. ಫೋನ್ ಕಳೆದುಹೋದರೆ ಅಥವಾ ಬೇರೆಯವರಿಗೆ ಪಾಸ್‌ವರ್ಡ್ ತಿಳಿದರೆ ತಕ್ಷಣ ನಮಗೆ ತಿಳಿಸಿ.',
		'Photos can show other children too. Do not post them in public or send them on.': 'ಫೋಟೋಗಳಲ್ಲಿ ಬೇರೆ ಮಕ್ಕಳೂ ಇರಬಹುದು. ಅವುಗಳನ್ನು ಸಾರ್ವಜನಿಕವಾಗಿ ಹಾಕಬೇಡಿ, ಬೇರೆಯವರಿಗೆ ಕಳುಹಿಸಬೇಡಿ.',
		'Write politely, as you would speak to a teacher.': 'ಶಿಕ್ಷಕರೊಂದಿಗೆ ಮಾತನಾಡುವಂತೆ ಗೌರವದಿಂದ ಬರೆಯಿರಿ.',
		'**In an emergency, call the school.** Do not wait for an answer in the app.': '**ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ಶಾಲೆಗೆ ಕರೆ ಮಾಡಿ.** ಆ್ಯಪ್‌ನಲ್ಲಿ ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯಬೇಡಿ.',
		'We can stop a login when a child leaves the school or when someone breaks these rules.': 'ಮಗು ಶಾಲೆ ಬಿಟ್ಟಾಗ ಅಥವಾ ಯಾರಾದರೂ ಈ ನಿಯಮಗಳನ್ನು ಮುರಿದಾಗ ನಾವು ಲಾಗಿನ್ ನಿಲ್ಲಿಸಬಹುದು.',
		'For School Staff': 'ಶಾಲೆಯ ಸಿಬ್ಬಂದಿಗಾಗಿ',
		'Use the details of families only for your work at the school. Do not copy them for yourself, share them with others or type them into AI tools. This stays so after you leave the school.': 'ಕುಟುಂಬಗಳ ವಿವರಗಳನ್ನು ಶಾಲೆಯ ಕೆಲಸಕ್ಕಾಗಿ ಮಾತ್ರ ಬಳಸಿ. ಅವುಗಳನ್ನು ನಿಮಗಾಗಿ ನಕಲು ಮಾಡಬೇಡಿ, ಬೇರೆಯವರೊಂದಿಗೆ ಹಂಚಬೇಡಿ, AI ಸಾಧನಗಳಲ್ಲಿ ಬರೆಯಬೇಡಿ. ನೀವು ಶಾಲೆ ಬಿಟ್ಟ ನಂತರವೂ ಈ ನಿಯಮ ಇರುತ್ತದೆ.',
		'If Something Is Wrong': 'ಏನಾದರೂ ತಪ್ಪಾಗಿದ್ದರೆ',
		'We try to keep the website and the app correct and working, but they can have a mistake or stop for a while. If something looks wrong, please ask the school.': 'ವೆಬ್‌ಸೈಟ್ ಮತ್ತು ಆ್ಯಪ್ ಸರಿಯಾಗಿ ಇರಲು ನಾವು ಪ್ರಯತ್ನಿಸುತ್ತೇವೆ. ಆದರೂ ತಪ್ಪುಗಳಿರಬಹುದು ಅಥವಾ ಅವು ಸ್ವಲ್ಪ ಕಾಲ ನಿಲ್ಲಬಹುದು. ಏನಾದರೂ ತಪ್ಪಾಗಿ ಕಂಡರೆ ದಯವಿಟ್ಟು ಶಾಲೆಯನ್ನು ಕೇಳಿ.',
		'We can change these rules, and the date below shows when we last did. The laws of India apply, and nothing here takes away the rights they give you.': 'ನಾವು ಈ ನಿಯಮಗಳನ್ನು ಬದಲಿಸಬಹುದು. ಕೊನೆಯ ಬದಲಾವಣೆಯ ದಿನ ಕೆಳಗಿದೆ. ಭಾರತದ ಕಾನೂನುಗಳು ಅನ್ವಯಿಸುತ್ತವೆ. ಅವು ನಿಮಗೆ ಕೊಟ್ಟ ಹಕ್ಕುಗಳನ್ನು ಇಲ್ಲಿರುವ ಯಾವುದೂ ಕಡಿಮೆ ಮಾಡುವುದಿಲ್ಲ.',

		// A wrong address
		'Page Not Found': 'ಈ ಪುಟ ಸಿಗಲಿಲ್ಲ',
		'This page is not here. It may have moved, or the address has a small mistake.': 'ಈ ಪುಟ ಇಲ್ಲಿಲ್ಲ. ಅದು ಬೇರೆಡೆಗೆ ಹೋಗಿರಬಹುದು, ಅಥವಾ ವಿಳಾಸದಲ್ಲಿ ಸಣ್ಣ ತಪ್ಪಿರಬಹುದು.',
		'Go to the Home Page': 'ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ',
		'Open the App': 'ಆ್ಯಪ್ ತೆರೆಯಿರಿ'
	};
	const REMEMBERED = 'school-language'; // The app uses the same name, so it opens in the same language.

	let isKannada = false;
	try { isKannada = localStorage.getItem(REMEMBERED) === 'kn'; } catch { /* Storage can be turned off. */ }

	const t = (text) => (isKannada && KANNADA[text]) || text;
	const longDate = (day) => isKannada ? new Date(day).toLocaleDateString('kn-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : SchoolModel.longDate(day);

	// Translates each text by itself. What the staff wrote, such as a notice, is not in the list and stays as it is.
	function show(place = document.body) {
		if (!isKannada) return;
		for (const element of place.querySelectorAll('[data-edit]')) {
			if (SchoolContent.kindOf(element) === 'photo') continue;
			const value = SchoolContent.read(element);
			const changed = value.split('\n').map((line) => line.split(' | ').map(t).join(' | ')).join('\n');
			if (changed !== value) SchoolContent.write(element, changed);
		}
		const texts = document.createTreeWalker(place, NodeFilter.SHOW_TEXT);
		while (texts.nextNode()) {
			const node = texts.currentNode;
			const text = node.data.replace(/\s+/g, ' ').trim();
			if (text && t(text) !== text) node.data = node.data.replace(/\S[^]*\S|\S/, () => t(text));
		}
		for (const name of ['placeholder', 'aria-label', 'title']) {
			place.querySelectorAll(`[${name}]`).forEach((element) => element.setAttribute(name, t(element.getAttribute(name))));
		}
		place.querySelectorAll('input[type="submit"]').forEach((element) => { element.value = t(element.value); });
	}

	function addButton(place) {
		const button = document.createElement('button');
		button.type = 'button';
		button.className = 'language-button';
		button.lang = isKannada ? 'en' : 'kn';
		button.textContent = isKannada ? 'English' : 'ಕನ್ನಡ';
		button.addEventListener('click', () => {
			try { localStorage.setItem(REMEMBERED, isKannada ? 'en' : 'kn'); } catch { /* See above. */ }
			location.reload();
		});
		place.append(button);
	}

	if (isKannada) document.documentElement.lang = 'kn';
	show();
	addButton(document.body);

	return { t, show, longDate, KANNADA };
})();
