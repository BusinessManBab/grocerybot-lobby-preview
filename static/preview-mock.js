// Preview only: answers the lobby page's API calls with a sample ranked match.
(() => {
  const now = Date.now();
  const colors = ['oat', 'lemon', 'milk', 'red', 'red', 'milk', 'leaf', 'leaf', 'carrot', 'plum', 'ink'];
  const eyes = ['happy', 'wink', 'happy', 'dots', 'visor', 'dots', 'dots', 'happy', 'happy', 'sleepy'];
  const shapes = ['bean', 'round', 'box', 'tall', 'dome'];
  const names = ['Cart Wheeler', 'Milk Run', 'Aisle Pilot', 'Basket Case', 'Oat Express', 'Shelf Life', 'Fresh Route',
    'Last Mile', 'Barcode', 'Turbo Trolley', 'Lemon Drop', 'Night Shift', 'Rush Hour', 'Bread Winner', 'Cold Chain',
    'Quick Pick', 'Fjord Freight', 'Pantry Pal', 'Dairy Dash', 'Crate Mate', 'Loop Line', 'Hill Climber'];
  const lobbies = [
    { code: 'AD117389CC291EA8F', town: { id: 'kongsberg', name: 'Kongsberg' }, players: 9 },
    { code: '7F2C04B19E83D5A6C', town: { id: 'bergen', name: 'Bergen' }, players: 7 },
    { code: 'C93E6A0D215B7F48E', town: { id: 'tromso', name: 'Tromsø' }, players: 6 },
  ].map(l => ({ ...l, status: 'running', wave: 1, watchUrl: null }));
  let n = 0;
  const participants = lobbies.flatMap(l => Array.from({ length: l.players }, () => {
    const i = n++;
    return { accountId: 100 + i, name: i % 4 === 1 ? `team${i}` : names[i % names.length], lobbyCode: l.code,
      look: { name: names[i % names.length], color: colors[i % colors.length], eyes: eyes[i % eyes.length], shape: shapes[i % shapes.length],
        carriage: 'box', head: 'flat', visor: 'none', decal: 'stripe' } };
  }));
  const slot = { id: 'preview', startsAt: now - 120000, checkinOpensAt: now - 1020000, status: 'running', kind: 'scheduled',
    checkedIn: participants.length, waves: [{ number: 1, startsAt: now - 60000, status: 'running' }], lobbies, participants };
  const me = { signedIn: true, loginEnabled: false, accountId: 1, name: 'You', email: '', checkedIn: null };
  const routes = {
    '/api/me': me,
    '/api/ranked': { enabled: true, now, checkinMinutes: 15, minMatches: 5, times: ['12:00', '20:00'], timezone: 'Europe/Oslo',
      season: null, next: { id: 'preview', startsAt: slot.startsAt, checkinOpensAt: slot.checkinOpensAt, status: 'running', kind: 'scheduled' }, recent: [] },
    '/api/ranked/slots/preview': slot,
  };
  const real = window.fetch.bind(window);
  window.fetch = (input, init) => {
    const url = new URL(typeof input === 'string' ? input : input.url, location.href);
    const at = url.pathname.indexOf('/api/');
    if (at < 0) return real(input, init);
    const body = routes[url.pathname.slice(at)];
    return Promise.resolve(new Response(JSON.stringify(body ?? { error: 'preview' }),
      { status: body ? 200 : 404, headers: { 'content-type': 'application/json' } }));
  };
  try { localStorage.setItem('gb-me', JSON.stringify({ state: 'in', name: 'You' })); } catch {}
})();
