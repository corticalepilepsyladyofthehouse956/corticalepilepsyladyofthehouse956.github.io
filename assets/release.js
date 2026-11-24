(() => {
  fetch('/release.json', {cache:'no-cache'}).then(r => {if (!r.ok) throw Error('Release metadata unavailable');return r.json();}).then(r => {
    const origin = 'https://aonx.nekoweb.org';
    const safe = value => {const u = new URL(value, origin);if (u.origin !== origin || !u.pathname.startsWith('/downloads/')) throw Error('Invalid release URL');return u.href;};
    if (!/^\d{4}\.\d{2}\.\d{2}\.[1-9]\d*$/.test(r.version) || !/^[a-f0-9]{128}$/.test(r.sha512) || !Number.isSafeInteger(r.size)) throw Error('Invalid release metadata');
    const exe = safe(r.exe), manifest = safe(r.manifest), root = safe(r.root);
    document.querySelectorAll('[data-download]').forEach(a => {a.href = exe;});
    document.querySelectorAll('[data-release]').forEach(el => {el.textContent = 'Version ' + r.version + ' · Windows 64-bit · ' + (r.size / 1048576).toFixed(1) + ' MB';});
    document.querySelectorAll('[data-manifest]').forEach(a => a.href = manifest);
    document.querySelectorAll('[data-root]').forEach(a => a.href = root);
    document.querySelectorAll('[data-checksum]').forEach(el => el.textContent = r.sha512);
  }).catch(() => {document.querySelectorAll('[data-release]').forEach(el => {el.textContent = 'Windows 64-bit · See download page for the latest release';});});
})();
