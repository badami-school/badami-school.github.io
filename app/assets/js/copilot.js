// AI Co-Pilot: calls Gemini with a key the user types in. The site has no server to hold
// a key, so none may be written in this repository: anyone who opens the page could read it.
window.startCoPilot = function (person) {
	const MODEL = 'gemini-3.8-flash';
	const URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
	const TIMEOUT_MS = 30000;
	const KEY_NAME = `gemini-api-key-${person}`; // Another person who signs in on this device does not get it.

	const byId = (id) => document.getElementById(id);
	const keyInput = byId('ai-key');
	const container = byId('ai-output-container');
	const output = byId('ai-output');
	const buttons = ['btn-neg', 'btn-int', 'btn-leg'].map(byId);

	const keyState = byId('ai-key-state');
	const saveButton = byId('ai-key-save');
	const removeButton = byId('ai-key-remove');

	// The key stays on this device only. It is never sent to the school's database.
	function savedKey() {
		try { return localStorage.getItem(KEY_NAME) || ''; } catch { return ''; } // Storage can be turned off.
	}

	function showKeyState(problem = '') {
		const saved = savedKey();
		const typed = keyInput.value.trim();
		removeButton.hidden = !saved;
		saveButton.hidden = Boolean(saved) && typed === saved;
		if (problem) keyState.textContent = problem;
		else if (saved && typed === saved) keyState.textContent = `✓ Your key is saved on this device. It ends in ${saved.slice(-4)}.`;
		else if (typed) keyState.textContent = 'Not saved yet. Tap Save Key.';
		else keyState.textContent = saved ? 'The box is empty, but your old key is still saved.' : 'No key is saved yet.';
	}

	keyInput.value = savedKey();
	showKeyState();
	keyInput.addEventListener('input', () => showKeyState());

	saveButton.addEventListener('click', () => {
		const key = keyInput.value.trim();
		if (!key) {
			showKeyState('Paste your key in the box first.');
			keyInput.focus();
			return;
		}
		try {
			localStorage.setItem(KEY_NAME, key);
		} catch {
			showKeyState('This browser does not allow saving. The key works until you leave this page.');
			return;
		}
		keyInput.value = key;
		showKeyState();
	});

	removeButton.addEventListener('click', () => {
		localStorage.removeItem(KEY_NAME);
		keyInput.value = '';
		showKeyState('The key is removed from this device.');
	});

	function errorForStatus(status) {
		if (status === 400 || status === 401 || status === 403) return 'Google did not accept the request. Check that the API key is correct.';
		if (status === 429) return 'The free limit for this key has been reached. Wait a minute and try again.';
		return 'The AI service is not available right now. Please try again later.';
	}

	async function fetchGemini(prompt, systemInstruction, key) {
		let response, data;
		try {
			response = await fetch(URL, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
				body: JSON.stringify({
					contents: [{ parts: [{ text: prompt }] }],
					systemInstruction: { parts: [{ text: systemInstruction }] }
				}),
				signal: AbortSignal.timeout(TIMEOUT_MS)
			});
			if (response.ok) data = await response.json();
		} catch (error) {
			throw new Error(error.name === 'TimeoutError'
				? 'The AI took too long to answer. Please try again.'
				: 'Could not reach the AI service. Check your internet connection.');
		}
		if (!response.ok) throw new Error(errorForStatus(response.status));

		const parts = data.candidates?.[0]?.content?.parts || [];
		const text = parts.map((part) => part.text || '').join('');
		if (!text) throw new Error('The AI returned an empty answer. Try wording the question differently.');
		return text;
	}

	function reveal() {
		container.classList.remove('hidden');
		container.scrollIntoView({ behavior: 'smooth', block: 'center' });
	}

	function showMessage(message) {
		output.textContent = message;
		reveal();
	}

	function showSkeleton() {
		output.innerHTML = '<div class="skeleton-line"></div>'.repeat(4);
		reveal();
	}

	async function run(prompt, systemInstruction) {
		const key = keyInput.value.trim();
		if (!key) {
			showMessage('Enter your Gemini API key at the top of this page first.');
			return;
		}

		buttons.forEach((button) => { button.disabled = true; });
		output.setAttribute('aria-busy', 'true');
		showSkeleton();
		try {
			const text = await fetchGemini(prompt, systemInstruction, key);
			// The answer is untrusted text, so clean the HTML before it goes on the page.
			output.innerHTML = DOMPurify.sanitize(marked.parse(text));
			reveal();
		} catch (error) {
			showMessage(error.message);
		} finally {
			output.removeAttribute('aria-busy');
			buttons.forEach((button) => { button.disabled = false; });
		}
	}

	byId('btn-neg').addEventListener('click', () => {
		const vendor = byId('ai-vendor-type').value;
		const qty = byId('ai-qty').value || '50';
		run(
			`Write a short, professional WhatsApp message/script to a ${vendor} to negotiate a bulk rate for a new school opening in Badami, Bagalkot district, Karnataka. Quantity needed: ${qty}. Tone: Professional, emphasizing long-term partnership over a one-time purchase.`,
			'You are a shrewd but polite business negotiator helping an investor open a school in a rural area. Generate concise scripts.'
		);
	});

	byId('btn-int').addEventListener('click', () => {
		const role = byId('ai-role').value;
		run(
			`Provide 4 highly practical interview questions to ask a candidate applying for the role of '${role}' at a rural preschool in Badami, Bagalkot district, Karnataka. Focus on situational awareness, handling rural parents, and basic foundational skills. Keep it brief.`,
			'You are an HR expert specializing in rural Indian education hiring.'
		);
	});

	byId('btn-leg').addEventListener('click', () => {
		const query = byId('ai-legal-query').value.trim();
		if (!query) {
			showMessage('Type your legal question in the box first.');
			return;
		}
		run(
			`User query regarding setting up a school in Badami, Bagalkot district: "${query}". Provide a direct, practical, and brief answer.`,
			'You are a legal consultant for educational institutions in Karnataka. Answer accurately based on DSEL rules for standalone pre-primary schools.'
		);
	});

	byId('btn-clear').addEventListener('click', () => {
		container.classList.add('hidden');
		output.textContent = '';
	});
};
