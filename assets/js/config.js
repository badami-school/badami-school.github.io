// The database that both websites use. Leave both empty to run without one: the school website
// then shows its built-in text, and its forms stay hidden.
// The key is the "publishable" one. It is meant to be public, because the database's own access
// rules decide what each person can see. Never put a "secret" or "service_role" key here.
window.SCHOOL_DATABASE = {
	url: 'https://yagscjgflummyxyuvhqc.supabase.co',
	key: 'sb_publishable_k6ehhWg2hA-A86_DBYBXbQ_29BJ2PJt'
};

// Lets parents sign in with a code from WhatsApp. Set it to true only after the set-up in docs/database.md is done.
window.SCHOOL_WHATSAPP_CODES = false;

// The address of the school website, one folder above the app. The app's page editor reads the pages from here.
window.SCHOOL_WEBSITE = new URL('../', location.href).href;
