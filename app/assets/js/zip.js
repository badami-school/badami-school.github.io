// Puts files together in one zip file. The photos are compressed already, so they are stored as they are.
window.SchoolZip = (function () {
	const CRC = Uint32Array.from({ length: 256 }, (_, byte) => {
		for (let bit = 0; bit < 8; bit++) byte = byte & 1 ? (byte >>> 1) ^ 0xEDB88320 : byte >>> 1;
		return byte;
	});

	function checksum(bytes) {
		let crc = 0xFFFFFFFF;
		for (const byte of bytes) crc = CRC[(crc ^ byte) & 0xFF] ^ (crc >>> 8);
		return (crc ^ 0xFFFFFFFF) >>> 0;
	}

	// Each part is [size in bytes, value], written in the order that the zip format asks for.
	function record(...parts) {
		const view = new DataView(new ArrayBuffer(parts.reduce((sum, [size]) => sum + size, 0)));
		let at = 0;
		for (const [size, value] of parts) {
			if (size === 2) view.setUint16(at, value, true);
			else view.setUint32(at, value, true);
			at += size;
		}
		return view.buffer;
	}

	const UTF8_NAMES = 0x0800;
	const FIRST_DAY = 0x21; // 1 January 1980, because the format needs a date.

	// files is a list of { name, blob }.
	async function make(files) {
		const content = [];
		const list = [];
		let at = 0;
		let listSize = 0;
		for (const { name, blob } of files) {
			const title = new TextEncoder().encode(name);
			const crc = checksum(new Uint8Array(await blob.arrayBuffer()));
			const about = [[2, UTF8_NAMES], [2, 0], [2, 0], [2, FIRST_DAY], [4, crc], [4, blob.size], [4, blob.size], [2, title.length], [2, 0]];
			const start = record([4, 0x04034B50], [2, 20], ...about);
			const entry = record([4, 0x02014B50], [2, 20], [2, 20], ...about, [2, 0], [2, 0], [2, 0], [4, 0], [4, at]);
			content.push(start, title, blob);
			list.push(entry, title);
			at += start.byteLength + title.length + blob.size;
			listSize += entry.byteLength + title.length;
		}
		const end = record([4, 0x06054B50], [2, 0], [2, 0], [2, files.length], [2, files.length], [4, listSize], [4, at], [2, 0]);
		return new Blob([...content, ...list, end], { type: 'application/zip' });
	}

	return { make };
})();
