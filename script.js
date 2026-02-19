
// Space for Client ID
const CLIENT_ID = "1468203489867071626"; 

async function fetchBots() {
    if (!CLIENT_ID) {
        document.getElementById('bot-grid').innerHTML = '<p style="text-align:center; grid-column: 1/-1; color: #ef4444;">Please configure CLIENT_ID in script.js to view online bots.</p>';
        return;
    }
    try {
        const r = await fetch('/api/bots');
        const bots = await r.json();
        const g = document.getElementById('bot-grid');
        g.innerHTML = bots.length ? '' : '<p style="text-align:center; grid-column: 1/-1;">No bots online yet.</p>';
        bots.forEach(b => {
            const c = document.createElement('div');
            c.className = 'bot-card';
            c.innerHTML = `<img src="${b.avatar}" class="bot-avatar"><div><h3>${b.tag}</h3><p>Owner: ${b.owner}</p><span style="color:#22c55e;font-size:0.8rem;">● ONLINE</span></div>`;
            g.appendChild(c);
        });
    } catch (e) { console.error(e); }
}
fetchBots();
setInterval(fetchBots, 30000);
