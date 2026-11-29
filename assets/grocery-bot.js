(() => {
  'use strict';

  const INK = '#171412';
  const SHAPES = {
    bean: { d: 'M-11.5 -6C-11.5 -15 -6.8 -19.5 0 -19.5S11.5 -15 11.5 -6C11.5 -2 9.4 0 5.2 0H-5.2C-9.4 0 -11.5 -2 -11.5 -6Z', eyes: -9, top: -19 },
    round: { d: 'M0 -21A10.5 10.5 0 1 1 0 0A10.5 10.5 0 1 1 0 -21Z', eyes: -10, top: -20.5 },
    box: { d: 'M-11 -13Q-11 -18.5 -5.5 -18.5H5.5Q11 -18.5 11 -13V-5Q11 0 5.5 0H-5.5Q-11 0 -11 -5Z', eyes: -9, top: -18 },
    tall: { d: 'M-8.5 -15.5C-8.5 -20.5 -4.7 -24.5 0 -24.5S8.5 -20.5 8.5 -15.5V-4.5C8.5 -1.5 6.5 0 3.5 0H-3.5C-6.5 0 -8.5 -1.5 -8.5 -4.5Z', eyes: -12.5, top: -24 },
    dome: { d: 'M-12.5 -4.5C-12.5 -12.5 -7 -16.5 0 -16.5S12.5 -12.5 12.5 -4.5C12.5 -1.5 10.8 0 7.8 0H-7.8C-10.8 0 -12.5 -1.5 -12.5 -4.5Z', eyes: -8, top: -16 }
  };
  const COLORS = {
    red: '#c8102e', ink: '#2b2522', leaf: '#3f8f4f', milk: '#3b77b8', carrot: '#e8772e', plum: '#7a4a93', lemon: '#f1c232', oat: '#e9dfcc'
  };

  const GOODS = {
    milk: '#5d8fbf', butter: '#e5c14b', yogurt: '#d08aa2', cheese: '#eea43c', cream: '#9fb9d2', eggs: '#c39a73',
    bread: '#a4642f', pasta: '#dfb95c', rice: '#c9bea4', cereal: '#d7792c', flour: '#b3a994', oats: '#98804f',
    apples: '#74a13a', bananas: '#e9cd4c', tomatoes: '#d4473a', onions: '#ae7a4f', carrots: '#e37c33',
    peppers: '#3c8a47', lettuce: '#8aba5a', juice: '#ee982f', sugar: '#d4ccbf'
  };

  function light(hex) {
    const n = parseInt(hex.slice(1), 16);
    return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 > 0.62;
  }

  const COSTUMES = {
    bean: t => `<g transform="translate(-6.5 2.5) rotate(-34 0 ${t})"><path d="M-7 ${t + 0.6}L1 ${t - 15}Q2.6 ${t - 18.4} 4.6 ${t - 14}L8 ${t + 0.6}Z" fill="#1d1128"/><path d="M-6.2 ${t - 2.6}Q0.5 ${t - 1.2} 7.3 ${t - 2.8}L8 ${t + 0.6}H-7Z" fill="#7b3fe4"/><rect x="-0.8" y="${t - 3.2}" width="3.8" height="4" rx=".7" fill="none" stroke="#ff8a2b" stroke-width="1"/><path d="M3.4 ${t - 9.4}l.6 1.4 1.5.1-1.2.9.4 1.5-1.3-.8-1.3.8.4-1.5-1.2-.9 1.5-.1Z" fill="#ffd166"/><ellipse cx="0.5" cy="${t + 0.8}" rx="13.5" ry="2.9" fill="#1d1128"/><ellipse cx="0.5" cy="${t + 0.2}" rx="12" ry="1.6" fill="#33204d" opacity=".6"/></g>`,
    round: t => `<path d="M-3.5 -18Q-7.8 -10.5 -3.5 -2M3.5 -18Q7.8 -10.5 3.5 -2" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="1.2" stroke-linecap="round"/><path d="M-8 -17Q-11.5 -10 -8 -3M8 -17Q11.5 -10 8 -3" fill="none" stroke="rgba(0,0,0,.14)" stroke-width="1.1" stroke-linecap="round"/><path d="M-6 -5.4L-4 -2.6L-2 -5.4L0 -2.6L2 -5.4L4 -2.6L6 -5.4V-4.4L4 -1.6L2 -4.4L0 -1.6L-2 -4.4L-4 -1.6L-6 -4.4Z" fill="#1d1128"/><g transform="translate(7 ${t + 3.5}) rotate(24)"><path d="M-1.4 1V-5Q-1.4 -6.8 0.2 -6.8T1.8 -5V1Z" fill="#3f7d32"/><path d="M1.8 -3Q6 -8 9.6 -3.6Q5.5 -1.4 1.8 -3Z" fill="#5aa84a"/><path d="M3 -3.4Q5.8 -5 8.2 -3.8" fill="none" stroke="#3f7d32" stroke-width=".6"/></g>`,
    box: t => `<path d="M-10.8 ${t + 0.6}Q-10.8 ${t - 1.8} -6 ${t - 1.8}H6Q10.8 ${t - 1.8} 10.8 ${t + 0.6}V${t + 4.6}L7 ${t + 2.8}L3.5 ${t + 5}L0 ${t + 2.8}L-3.5 ${t + 5}L-7 ${t + 2.8}L-10.8 ${t + 4.6}Z" fill="#1d1128"/><path d="M-4.6 -3.6H4.6" stroke="#1d1128" stroke-width="1.1" stroke-linecap="round"/><path d="M-3.4 -4.8V-2.4M-1.1 -4.8V-2.4M1.1 -4.8V-2.4M3.4 -4.8V-2.4" stroke="#1d1128" stroke-width=".9" stroke-linecap="round"/><path d="M6.4 ${t + 7}L9.2 ${t + 9}M9.2 ${t + 7}L6.4 ${t + 9}" stroke="#1d1128" stroke-width="1" stroke-linecap="round"/><rect x="-14.6" y="-11.4" width="4" height="3" rx=".9" fill="#aab2b7"/><rect x="-12" y="-12.6" width="1.3" height="5.4" rx=".6" fill="#8c959a"/><rect x="10.6" y="-11.4" width="4" height="3" rx=".9" fill="#aab2b7"/><rect x="10.7" y="-12.6" width="1.3" height="5.4" rx=".6" fill="#8c959a"/>`,
    tall: t => `<path d="M-9 ${t + 7}L-8.6 ${t - 6.2}L-1.4 ${t + 1.2}Z" fill="#1d1128"/><path d="M9 ${t + 7}L8.6 ${t - 6.2}L1.4 ${t + 1.2}Z" fill="#1d1128"/><path d="M-7.6 ${t + 3.4}L-7.5 ${t - 2.6}L-3.6 ${t + 1.4}Z" fill="#ff9ec4"/><path d="M7.6 ${t + 3.4}L7.5 ${t - 2.6}L3.6 ${t + 1.4}Z" fill="#ff9ec4"/><path d="M-1.8 -6.8H1.8L0 -4.8Z" fill="#ff9ec4"/><path d="M0 -4.8V-3.4M-2.6 -3Q-1 -2.2 0 -3.4Q1 -2.2 2.6 -3" fill="none" stroke="#1d1128" stroke-width=".8" stroke-linecap="round"/><path d="M-9 -8.4L-15.5 -10.4M-9 -6L-15.5 -6M-9 -3.6L-15 -2M9 -8.4L15.5 -10.4M9 -6L15.5 -6M9 -3.6L15 -2" stroke="#1d1128" stroke-width=".9" stroke-linecap="round"/>`,
    dome: () => `<clipPath id="gb-wrap"><path d="${SHAPES.dome.d}"/></clipPath><g clip-path="url(#gb-wrap)" fill="none" stroke="#f3ead8" stroke-width="2.3" stroke-linecap="round" opacity=".94"><path d="M-14 -14L14 -11M-14 -1.5L14 -3.4M-14 2L14 0M-14 -17.5L8 -16"/><path d="M-14 -9.6L-8 -10.6M8 -10.6L14 -9.6" stroke="#e6d9bf" stroke-width="1.6"/></g><path d="M7 -1L12.5 3.2Q14 4.4 12.2 5.2L9 4.4" fill="none" stroke="#f3ead8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
  };
  const dress = (shape, top, carried) => {
    if (!spooky() || !COSTUMES[shape]) return carried;
    return shape === 'bean' || shape === 'tall' ? carried + COSTUMES[shape](top) : COSTUMES[shape](top) + carried;
  };
  const spooky = () => document.documentElement.dataset.theme === 'halloween';

  function eyes({ mood = 'calm', gaze = 0, color = COLORS.red, y }) {
    const fill = light(color) ? INK : '#fff';
    const x = gaze * 2.4;
    if (mood === 'happy') {
      return `<path d="M${x - 6.5} ${y + 1.2}q2.3 -3.6 4.6 0M${x + 1.9} ${y + 1.2}q2.3 -3.6 4.6 0" fill="none" stroke="${fill}" stroke-width="1.9" stroke-linecap="round"/>`;
    }
    const ry = mood === 'blink' ? 0.5 : 3.5;
    return `<ellipse cx="${x - 4.2}" cy="${y}" rx="2.5" ry="${ry}" fill="${fill}"/><ellipse cx="${x + 4.2}" cy="${y}" rx="2.5" ry="${ry}" fill="${fill}"/>`;
  }

  function basket(top, items = [], palette = {}) {
    const goods = items.map((type, i) => {
      const cx = (i - (items.length - 1) / 2) * 4.8;
      return `<rect x="${cx - 2.4}" y="${top - 9.6}" width="4.8" height="5.4" rx="1.1" fill="${palette[type] || '#b3a994'}"/>`;
    }).join('');
    return `<g class="gb-basket">${goods}<path d="M-5.6 ${top - 5}C-5.6 ${top - 12.5} 5.6 ${top - 12.5} 5.6 ${top - 5}" fill="none" stroke="#cfc7c1" stroke-width="2.6"/><path d="M-5.6 ${top - 5}C-5.6 ${top - 12.5} 5.6 ${top - 12.5} 5.6 ${top - 5}" fill="none" stroke="#fff" stroke-width="1.4"/><path d="M-8.2 ${top - 5.6}H8.2L6.6 ${top + 0.9}H-6.6Z" fill="#fff" stroke="#cfc7c1" stroke-width=".7" stroke-linejoin="round"/><path d="M-2.7 ${top - 4.4}V${top - 0.2}M2.7 ${top - 4.4}V${top - 0.2}" stroke="#ddd6d0" stroke-width=".9"/></g>`;
  }

  function markup({ shape = 'bean', color = COLORS.red, mood = 'calm', gaze = 0, back = false, items = [], palette = {} } = {}) {
    const s = SHAPES[shape] || SHAPES.bean;
    const face = back ? '' : eyes({ mood, gaze, color, y: s.eyes });
    return `<path d="${s.d}" fill="${color}"/><ellipse cx="-6" cy="${s.top + 5}" rx="1.8" ry="2.9" transform="rotate(34 -6 ${s.top + 5})" fill="#fff" opacity=".28"/>${face}${dress(shape, s.top, basket(s.top, items, palette))}`;
  }

  function avatar(opts = {}, size = 32) {
    const pad = spooky() ? 6 : 0;
    return `<svg class="gb-avatar" viewBox="${-14 - pad} -38 ${28 + pad * 2} 40" width="${Math.round(size * (28 + pad * 2) / 28)}" height="${Math.round(size * 40 / 28)}" aria-hidden="true">${markup(opts)}</svg>`;
  }

  const bot = (x, y, opts, scale = 1, rotate = 0) =>
    `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})">${markup({ palette: GOODS, ...opts })}</g>`;
  const ground = (x, w) => `<ellipse cx="${x}" cy="0" rx="${w}" ry="${w * .28}" fill="rgba(23,20,18,.1)"/>`;
  const POSES = {
    see: ['-26 -44 76 48', ground(0, 13) + bot(0, 0, { gaze: 1 }, 1.25) +
      '<g transform="translate(18 -40)"><rect width="30" height="21" rx="4" fill="#fff" stroke="#e1dcd8"/><path d="M6 7h13M6 11h18M6 15h9" stroke="#c9c1bb" stroke-width="1.6" stroke-linecap="round"/></g>'],
    move: ['-34 -40 100 44', ground(-14, 11) + ground(14, 11) + ground(42, 11) +
      '<path d="M-33 -12h7M-31 -7h5" stroke="#d6cfc9" stroke-width="1.6" stroke-linecap="round"/>' +
      bot(-14, 0, { gaze: 1, items: ['milk'] }, 1, 6) + bot(14, 0, { gaze: 1, items: ['bread', 'eggs'] }, 1, 6) + bot(42, 0, { gaze: 1 }, 1, 6)],
    deliver: ['-24 -50 64 54', ground(0, 13) + bot(0, -4, { mood: 'happy', items: ['tomatoes', 'cheese', 'milk'] }, 1.25) +
      '<text x="19" y="-38" font-family="Mulish, Arial, sans-serif" font-weight="900" font-size="13" fill="#c8102e">+5</text>']
  };
  function pose(kind) {
    const [view, art] = POSES[kind] || [];
    return view ? `<svg viewBox="${view}" aria-hidden="true">${art}</svg>` : '';
  }

  window.GroceryBot = { SHAPES, COLORS, GOODS, markup, avatar, pose, light };
})();
