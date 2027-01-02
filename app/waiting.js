if (new URLSearchParams(location.search).get('mine')) { document.getElementById('title').textContent = 'Starting FRIENDMEET…'; document.getElementById('text').textContent = 'This can take a few seconds the first time.'; }
document.getElementById('settings').addEventListener('click', () => window.friendmeetApp.openSettings());
