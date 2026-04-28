const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

// noovi API Credentials (aus config.js)
const CONFIG = eval(require('fs').readFileSync('./config.js', 'utf8') + '; CONFIG');
const NOOVI_CLIENT_ID = CONFIG.NOOVI_CLIENT_ID;
const NOOVI_API_KEY   = CONFIG.NOOVI_API_KEY;

const app = express();
const PORT = 3000;
const NOOVI_BASE     = 'https://verwaltung.noovi.ch';
const NOOVI_API_BASE = '/public/MH_Api';

// ── PROXY-ROUTES ──────────────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname)));

app.use('/api/noovi', async (req, res) => {
  try {
    const apiPath = req.path;
    const query   = req.url.includes('?') ? req.url.split('?').slice(1).join('?') : '';

    // Credentials server-seitig einsetzen (nie im Frontend exponieren)
    const params = new URLSearchParams(query);
    params.set('client_id', NOOVI_CLIENT_ID);
    params.set('client_password', NOOVI_API_KEY);

    const url = `${NOOVI_BASE}${NOOVI_API_BASE}${apiPath}?${params}`;

    if (req.method === 'GET') {
      console.log('[noovi] GET', url);
      const nooviRes = await fetch(url, {
        headers: { 'Accept': 'application/json' },
      });
      const body = await nooviRes.text();
      console.log('[noovi] Status:', nooviRes.status, '| Body:', body.slice(0, 200));
      res.status(nooviRes.status).set('Content-Type', 'application/json').send(body);

    } else if (req.method === 'POST') {
      let bodyData = '';
      req.on('data', chunk => bodyData += chunk);
      req.on('end', async () => {
        console.log('[noovi] POST', url);
        const nooviRes = await fetch(url, {
          method: 'POST',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          body: bodyData,
        });
        const body = await nooviRes.text();
        console.log('[noovi] Status:', nooviRes.status, '| Body:', body.slice(0, 200));
        res.status(nooviRes.status).set('Content-Type', 'application/json').send(body);
      });
    }
  } catch (err) {
    console.error('[proxy] Fehler:', err.message);
    res.status(502).json({ error: err.message });
  }
});

// ── START ─────────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Server läuft auf http://localhost:${PORT}`);
});
