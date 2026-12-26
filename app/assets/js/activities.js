// Short activities that a teacher can share under Daily Updates > To do at home. Each takes about two
// minutes and needs only things that every home has. The teacher can change the words before sharing.
window.SchoolActivities = [
	['Count while cooking', 'ಅಡುಗೆ ಮಾಡುವಾಗ 10 ಆಲೂಗಡ್ಡೆ ಅಥವಾ ಈರುಳ್ಳಿಗಳನ್ನು ಮಗುವಿನ ಜೊತೆ ಎಣಿಸಿ.', 'While cooking, count 10 potatoes or onions with your child.'],
	['Big and small', 'ಮನೆಯ ಚಮಚಗಳನ್ನು ಚಿಕ್ಕದರಿಂದ ದೊಡ್ಡದರವರೆಗೆ ಸಾಲಾಗಿ ಇಡಲು ಮಗುವಿಗೆ ಹೇಳಿ.', 'Ask your child to put the spoons in a line, from small to big.'],
	['Find a color', 'ಮನೆಯಲ್ಲಿರುವ ಐದು ಕೆಂಪು ವಸ್ತುಗಳನ್ನು ಮಗುವಿನ ಜೊತೆ ಹುಡುಕಿ. ನಾಳೆ ಬೇರೆ ಬಣ್ಣ ಆರಿಸಿ.', 'Find five red things at home together. Choose another color tomorrow.'],
	['Letters in flour', 'ತಟ್ಟೆಯಲ್ಲಿ ಸ್ವಲ್ಪ ಹಿಟ್ಟು ಹರಡಿ. ಮಗು ಬೆರಳಿನಿಂದ ಒಂದು ಅಕ್ಷರ ಬರೆಯಲಿ.', 'Spread a little flour on a plate. Let your child write one letter with a finger.'],
	['A story at bedtime', 'ಮಲಗುವ ಮುನ್ನ ಒಂದು ಚಿಕ್ಕ ಕಥೆ ಹೇಳಿ. ಕೊನೆಯಲ್ಲಿ ಏನಾಯಿತು ಎಂದು ಮಗುವನ್ನು ಕೇಳಿ.', 'Tell a short story at bedtime. Ask your child what happened at the end.'],
	['Which sound?', 'ಒಂದು ನಿಮಿಷ ಕಣ್ಣು ಮುಚ್ಚಿ ಕುಳಿತುಕೊಳ್ಳಿ. ಯಾವ ಯಾವ ಶಬ್ದ ಕೇಳಿಸಿತು ಎಂದು ಮಾತನಾಡಿ.', 'Sit with your eyes closed for one minute. Talk about the sounds you heard.'],
	['Jump and count', 'ಮಗು ಹತ್ತು ಬಾರಿ ಜಿಗಿಯಲಿ. ಇಬ್ಬರೂ ಜೋರಾಗಿ ಎಣಿಸಿ.', 'Let your child jump ten times. Count aloud together.'],
	['Three leaves', 'ಮನೆಯ ಹೊರಗೆ ಮೂರು ಬೇರೆ ಬೇರೆ ಎಲೆಗಳನ್ನು ಹುಡುಕಿ. ಅವು ಹೇಗೆ ಬೇರೆ ಎಂದು ಮಾತನಾಡಿ.', 'Find three different leaves outside. Talk about how they differ.'],
	['How do you feel?', 'ಇಂದು ಯಾವುದು ಖುಷಿ ಕೊಟ್ಟಿತು ಎಂದು ಮಗುವನ್ನು ಕೇಳಿ. ನಿಮಗೆ ಖುಷಿ ಕೊಟ್ಟದ್ದನ್ನೂ ಹೇಳಿ.', 'Ask your child what made them happy today. Tell them what made you happy too.'],
	['I can do it', 'ಇಂದು ಮಗು ತನ್ನ ತಟ್ಟೆಯನ್ನು ತಾನೇ ತೆಗೆದಿಡಲಿ. ಮಾಡಿದ ಮೇಲೆ ಮೆಚ್ಚಿ ಮಾತನಾಡಿ.', 'Let your child put away their own plate today. Praise them afterward.']
].map(([title, kannada, english]) => ({ title, text: `${kannada}\n\n${english}` }));
