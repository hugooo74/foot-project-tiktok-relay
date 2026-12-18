'use strict';
const http = require('node:http');
function handle(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (!req.url || req.url.length > 8192 || !req.url.startsWith('/') || req.url.startsWith('//')) { res.writeHead(400); return res.end(); }
  let url;
  try { url = new URL(req.url, 'http://localhost'); } catch { res.writeHead(400); return res.end(); }
  if (req.method === 'GET' && url.pathname === '/tiktokuNOlJTFmmPorkKF2RVRTjyJEeGxcYKIU.txt') { res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('tiktok-developers-site-verification=uNOlJTFmmPorkKF2RVRTjyJEeGxcYKIU\n'); }
  if (req.method === 'GET' && url.pathname === '/healthz') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('ok'); }
  if (req.method !== 'GET' || url.pathname !== '/integrations/social/tiktok') { res.writeHead(404); return res.end(); }
  const codes = url.searchParams.getAll('code');
  const states = url.searchParams.getAll('state');
  if (codes.length !== 1 || states.length !== 1 || !codes[0] || codes[0].length > 2048 || !/^[A-Za-z0-9_-]{16,128}$/.test(states[0]) || url.searchParams.has('error')) { res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Autorisation absente ou invalide. Recommencez depuis Postiz.'); }
  const target = new URL('http://localhost:4007/integrations/social/tiktok');
  target.searchParams.set('code', codes[0]);
  target.searchParams.set('state', states[0]);
  res.writeHead(303, { Location: target.toString() });
  return res.end();
}
if (require.main === module) http.createServer(handle).listen(Number(process.env.PORT || 8080), '0.0.0.0');
module.exports = { handle };
