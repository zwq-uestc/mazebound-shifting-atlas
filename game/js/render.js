/* MAZEBOUND — all artwork is procedural vector/canvas: 2.5D maze walls,
   world materials, mechanism glyphs, character/enemy/NPC figures, fog and
   light, minimap, and the interactive Atlas lobby. No image assets. */
'use strict';
MB.IconPaths = {
  atlas:'M12 3v18M3 12h18M12 3l4 9-4 9-4-9z', spiral:'M12 12a2 2 0 1 1 2 2a4 4 0 1 1-4-4a7 7 0 1 1 7 7',
  hourglass:'M6 3h12M6 21h12M7 3c0 6 10 6 10 9S7 15 7 21M17 3c0 6-10 6-10 9s10 3 10 9',
  sun:'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2',
  rune:'M12 3v18M12 7l6-4M12 13l6-4', flame:'M12 3c2 4 6 6 6 11a6 6 0 1 1-12 0c0-3 2-5 3-7 1 2 2 3 3 3 0-3 0-5 0-7z',
  compass:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15 9l-2 6-4-2 2-6z', eye:'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  map:'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14', marker:'M12 21s-7-6-7-11a7 7 0 1 1 14 0c0 5-7 11-7 11zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  scan:'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M3 12h18', echo:'M12 12h.01M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M6 6a9 9 0 0 0 0 12M18 6a9 9 0 0 1 0 12',
  fork:'M6 3v6a4 4 0 0 0 4 4h8M18 9l-3-3M18 9l-3 3M6 21v-4', trail:'M4 19c6 0 4-6 8-6s4-6 8-6M17 4l3 3-3 3',
  heart:'M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z', shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  bloom:'M12 21v-8M12 13c-4 0-7-3-7-7 4 0 7 3 7 7zM12 13c4 0 7-3 7-7-4 0-7 3-7 7z', belt:'M3 9h18v6H3zM10 9h4v6h-4z',
  nerve:'M4 12h4l3-7 4 14 3-7h2', bell:'M6 16v-5a6 6 0 1 1 12 0v5l2 3H4zM10 21a2 2 0 0 0 4 0',
  wind:'M3 8h10a3 3 0 1 0-3-3M2 13h14a3 3 0 1 1-3 3M4 18h6', stone:'M5 20l-2-9 6-6h7l5 6-3 9z',
  book:'M5 3h13v18H5zM5 3v18M9 7h6M9 11h6', gem:'M7 3h10l4 6-9 12L3 9zM3 9h18M12 21L8 9l3-6M12 21l4-12-3-6',
  crack:'M13 2L7 10l5 3-6 9M7 10H3M12 13l5 2', pocket:'M5 4h14l-2 16H7zM5 4l2 5h10l2-5',
  coin:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v10M15 9.5c-.6-1-1.7-1.5-3-1.5-1.8 0-3 1-3 2.2 0 3 6 1.6 6 4 0 1.3-1.3 2.3-3 2.3-1.4 0-2.6-.6-3.2-1.7',
  hammer:'M14 4l6 6-3 3-6-6zM11 9L3 17l4 4 8-8', ledger:'M6 3h14v18H6zM6 3v18M10 8h6M10 12h6M10 16h4',
  crown:'M3 18l-1-9 6 4 4-8 4 8 6-4-1 9zM4 21h16', leaf:'M5 19C5 10 12 4 20 4c0 9-5 15-13 15M5 19c3-6 7-10 12-12',
  gear:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2',
  star:'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8z',
  door:'M5 21V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v17M3 21h18M15 12h.01', key:'M14 10a5 5 0 1 0-5 5c.5 0 1-.1 1.4-.3L21 21M17 17l3-3M14.5 14.5l2.5-2.5',
  gate:'M4 21V8M20 21V8M4 8h16M8 21V8M12 21V8M16 21V8M2 8l10-5 10 5', portal:'M12 21a7 9 0 1 0 0-18 7 9 0 0 0 0 18zM12 17a3.5 5 0 1 0 0-10 3.5 5 0 0 0 0 10z',
  phase:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3v18a9 9 0 0 1 0-18z', steps:'M6 20v-5h5v-5h5V5h4',
  secret:'M4 21V5h16v16M4 12h16M12 5v16M9 9h.01', talent:'M12 21V11M12 11L6 5M12 11l6-6M6 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM18 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM12 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  lantern:'M9 2h6M10 5h4l2 4v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V9zM12 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  chalk:'M5 19l2-7L18 4l2 2L9 17zM5 19l4-1-3-3z', repair:'M12 4v16M4 12h16M6 6l12 12M18 6L6 18',
  battery:'M4 8h14v8H4zM21 11v2M7 11v2M11 11v2', anchor:'M12 3v14M7 8h10M5 14a7 7 0 0 0 14 0M5 14l-2 1M5 14l1-2M19 14l2 1M19 14l-1-2M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  recall:'M4 10a8 8 0 1 1-1 6M4 4v6h6', lens:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5M8 11h6M11 8v6',
  spark:'M12 2l2 7 7 3-7 3-2 7-2-7-7-3 7-3z', chest:'M3 9h18v10H3zM3 9a9 5 0 0 1 18 0M12 13v3M10 13h4v4h-4z',
  trophy:'M7 4h10v6a5 5 0 0 1-10 0zM7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4M12 15v3M8 21h8M10 18h4l1 3H9z',
  settings:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z',
  play:'M7 4l13 8-13 8z', pause:'M7 4h4v16H7zM13 4h4v16h-4z', home:'M3 11l9-8 9 8M6 10v10h12V10',
  chart:'M4 20V10M10 20V4M16 20v-8M21 20H3', list:'M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01',
  user:'M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM4 21c1-4 4-6 8-6s7 2 8 6',
  bag:'M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2', music:'M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  bell2:'M6 16v-5a6 6 0 1 1 12 0v5l2 3H4z', fullscreen:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  lock:'M6 11V8a6 6 0 1 1 12 0v3M5 11h14v10H5zM12 16h.01', check:'M4 12.5l5 5L20 6.5',
  x:'M5 5l14 14M19 5L5 19', plus:'M12 4v16M4 12h16', minus:'M4 12h16',
  search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5', filter:'M3 5h18l-7 8v6l-4-2v-4z',
  download:'M12 3v12M6 10l6 6 6-6M4 21h16', upload:'M12 15V3M6 8l6-6 6 6M4 21h16',
  refresh:'M20 12a8 8 0 1 1-2.3-5.6M20 3v5h-5', zap:'M13 2L4 14h6l-1 8 9-12h-6z',
  droplet:'M12 3s6 7 6 12a6 6 0 1 1-12 0c0-5 6-12 6-12z', moon:'M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z',
  feather:'M20 4c-8 0-14 6-15 15l-1 1M20 4c1 8-5 14-13 14M5 19c3-6 7-10 12-12',
  plate:'M12 20a8 4 0 1 0 0-8 8 4 0 0 0 0 8zM12 16.5a4 2 0 1 0 0-4 4 2 0 0 0 0 4zM12 4v4',
  hint:'M9 18h6M10 21h4M12 3a6 6 0 0 1 4 10c-.7.6-1 1.2-1 2h-6c0-.8-.3-1.4-1-2a6 6 0 0 1 4-10z',
  trap:'M3 20h18M5 20l2-8 2 8M11 20l2-11 2 11M17 20l2-8 2 8',
  snow:'M12 2v20M4 6l16 12M20 6L4 18M12 2l-3 3M12 2l3 3M12 22l-3-3M12 22l3-3',
  wave:'M2 8c3-3 6-3 10 0s7 3 10 0M2 14c3-3 6-3 10 0s7 3 10 0M2 20c3-3 6-3 10 0s7 3 10 0',
  block:'M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8',
  rotate:'M20 12a8 8 0 1 1-2.3-5.6M20 3v5h-5M12 8v4l3 2'
};
MB.Icon = function (name, color, size) {
  const path = MB.IconPaths[name] || MB.IconPaths.star;
  return '<svg class="ic" width="' + (size || 18) + '" height="' + (size || 18) +
    '" viewBox="0 0 24 24" fill="none" stroke="' + (color || 'currentColor') +
    '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
};
/* Distinct framed glyph for collection items: motif + rarity frame + sigil. */
MB.ItemGlyph = function (icon, rarity, seed) {
  const r = MB.rarityOf(rarity || 0);
  const frames = ['M12 2l8 5v10l-8 5-8-5V7z','M12 2l9 10-9 10L3 12z','M5 3h14v18H5z','M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z'];
  const frame = frames[Math.abs(seed || 0) % frames.length];
  return '<svg class="glyph" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<path d="' + frame + '" stroke="' + r.color + '" stroke-width="1.2" fill="' + r.glow + '"/>' +
    '<g transform="translate(5.2 5.2) scale(0.57)"><path d="' + (MB.IconPaths[icon] || MB.IconPaths.gem) +
    '" stroke="' + r.color + '" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g></svg>';
};

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
MB.roundRect = rr;
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
  r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}
MB.shade = shade;

/* Character figure: hooded explorer with cloak, compass, backpack, hat variants. */
MB.drawFigure = function (ctx, x, y, s, look, dir, walk, time) {
  const bob = Math.sin((walk || 0) * 10) * s * 0.04;
  const flip = dir && dir[0] < 0 ? -1 : 1;
  ctx.save(); ctx.translate(x, y + bob); ctx.scale(flip, 1);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,.42)';
  ctx.beginPath(); ctx.ellipse(0, s * 0.46, s * 0.34, s * 0.11, 0, 0, Math.PI * 2); ctx.fill();
  // cloak
  const sway = Math.sin((walk || 0) * 10 + 1) * s * 0.05;
  ctx.fillStyle = look.cape;
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.52);
  ctx.quadraticCurveTo(s * 0.42, -s * 0.3, s * 0.34 + sway, s * 0.42);
  ctx.quadraticCurveTo(0, s * 0.3, -s * 0.34 + sway, s * 0.42);
  ctx.quadraticCurveTo(-s * 0.42, -s * 0.3, 0, -s * 0.52);
  ctx.fill();
  ctx.strokeStyle = look.trim; ctx.lineWidth = Math.max(1, s * 0.045);
  ctx.beginPath();
  ctx.moveTo(-s * 0.3 + sway, s * 0.4); ctx.quadraticCurveTo(0, s * 0.28, s * 0.3 + sway, s * 0.4); ctx.stroke();
  // body tunic
  ctx.fillStyle = shade(look.cape.startsWith('#') ? look.cape : '#2E6E6A', 26);
  rr(ctx, -s * 0.17, -s * 0.3, s * 0.34, s * 0.52, s * 0.1); ctx.fill();
  // belt + compass
  ctx.fillStyle = '#3A2C1A'; ctx.fillRect(-s * 0.18, s * 0.08, s * 0.36, s * 0.09);
  ctx.fillStyle = '#E8C98A'; ctx.beginPath(); ctx.arc(s * 0.1, s * 0.12, s * 0.07, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#58D6D0'; ctx.beginPath(); ctx.arc(s * 0.1, s * 0.12, s * 0.032, 0, Math.PI * 2); ctx.fill();
  // arms
  ctx.strokeStyle = look.cape; ctx.lineWidth = s * 0.13; ctx.lineCap = 'round';
  const armSwing = Math.sin((walk || 0) * 10) * s * 0.1;
  ctx.beginPath(); ctx.moveTo(-s * 0.2, -s * 0.22); ctx.lineTo(-s * 0.34, s * 0.08 + armSwing); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(s * 0.2, -s * 0.22); ctx.lineTo(s * 0.34, s * 0.08 - armSwing); ctx.stroke();
  // lantern in hand
  const lx = s * 0.38, ly = s * 0.16 - armSwing;
  const glow = ctx.createRadialGradient(lx, ly, 1, lx, ly, s * 0.55);
  glow.addColorStop(0, 'rgba(255,214,140,.5)'); glow.addColorStop(1, 'rgba(255,214,140,0)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(lx, ly, s * 0.55, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2A2118'; rr(ctx, lx - s * 0.07, ly - s * 0.1, s * 0.14, s * 0.2, s * 0.03); ctx.fill();
  ctx.fillStyle = '#FFD68C'; ctx.beginPath(); ctx.arc(lx, ly, s * 0.045, 0, Math.PI * 2); ctx.fill();
  // head + hood/hat
  ctx.fillStyle = '#E8C39A'; ctx.beginPath(); ctx.arc(0, -s * 0.42, s * 0.17, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = look.hood || look.cape;
  ctx.beginPath(); ctx.arc(0, -s * 0.46, s * 0.21, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-s * 0.21, -s * 0.46); ctx.quadraticCurveTo(0, -s * 0.78, s * 0.21, -s * 0.46);
  ctx.quadraticCurveTo(0, -s * 0.58, -s * 0.21, -s * 0.46); ctx.fill();
  if (look.hat === 'goggles') {
    ctx.strokeStyle = '#E0A458'; ctx.lineWidth = s * 0.05;
    ctx.beginPath(); ctx.arc(-s * 0.08, -s * 0.52, s * 0.06, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(s * 0.08, -s * 0.52, s * 0.06, 0, Math.PI * 2); ctx.stroke();
  } else if (look.hat === 'leaf') {
    ctx.fillStyle = '#7BC47F';
    ctx.beginPath(); ctx.ellipse(s * 0.14, -s * 0.62, s * 0.14, s * 0.06, -0.6, 0, Math.PI * 2); ctx.fill();
  } else if (look.hat === 'crown' || look.hat === 'star') {
    ctx.fillStyle = '#E8C98A';
    ctx.beginPath();
    ctx.moveTo(-s * 0.14, -s * 0.6); ctx.lineTo(-s * 0.14, -s * 0.74); ctx.lineTo(-s * 0.05, -s * 0.64);
    ctx.lineTo(0, -s * 0.8); ctx.lineTo(s * 0.05, -s * 0.64); ctx.lineTo(s * 0.14, -s * 0.74);
    ctx.lineTo(s * 0.14, -s * 0.6); ctx.closePath(); ctx.fill();
  } else if (look.hat === 'fur') {
    ctx.strokeStyle = '#E5F2FA'; ctx.lineWidth = s * 0.09;
    ctx.beginPath(); ctx.arc(0, -s * 0.46, s * 0.2, Math.PI, Math.PI * 2); ctx.stroke();
  } else if (look.hat === 'sprite') {
    ctx.fillStyle = '#BFF3EE'; ctx.beginPath(); ctx.arc(0, -s * 0.66, s * 0.07, 0, Math.PI * 2); ctx.fill();
  }
  // eyes (direction aware)
  const ex = dir ? dir[0] * s * 0.04 : 0, ey = dir ? dir[1] * s * 0.02 : 0;
  ctx.fillStyle = '#1A2433';
  ctx.beginPath(); ctx.arc(-s * 0.06 + ex, -s * 0.42 + ey, s * 0.022, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(s * 0.06 + ex, -s * 0.42 + ey, s * 0.022, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
};

MB.drawEnemyFigure = function (ctx, x, y, s, def, state, time, phase) {
  const hover = Math.sin(time * 2.4 + x) * s * 0.04;
  ctx.save(); ctx.translate(x, y + hover);
  ctx.fillStyle = 'rgba(0,0,0,.4)';
  ctx.beginPath(); ctx.ellipse(0, s * 0.44, s * 0.32, s * 0.1, 0, 0, Math.PI * 2); ctx.fill();
  const c = def.color;
  if (def.shape === 'eye') {
    const g = ctx.createRadialGradient(0, -s * 0.1, 2, 0, -s * 0.1, s * 0.5);
    g.addColorStop(0, 'rgba(255,255,255,.85)'); g.addColorStop(0.35, c); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -s * 0.1, s * 0.42, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#14101F'; ctx.beginPath(); ctx.arc(0, -s * 0.1, s * 0.13, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = c; ctx.lineWidth = s * 0.05;
    for (let i = 0; i < 5; i++) {
      const a = time * 1.5 + i * (Math.PI * 2 / 5);
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * s * 0.3, -s * 0.1 + Math.sin(a) * s * 0.3);
      ctx.lineTo(Math.cos(a) * s * 0.46, -s * 0.1 + Math.sin(a) * s * 0.46); ctx.stroke();
    }
  } else if (def.shape === 'hound' || def.shape === 'crawler') {
    ctx.fillStyle = c;
    rr(ctx, -s * 0.36, -s * 0.18, s * 0.72, s * 0.36, s * 0.14); ctx.fill();
    ctx.beginPath(); ctx.arc(s * 0.38, -s * 0.22, s * 0.19, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = shade(c, -36);
    [-0.26, -0.08, 0.14, 0.3].forEach(function (lx, i) {
      const sw = Math.sin(time * 9 + i * 1.7) * s * 0.06;
      ctx.fillRect(s * lx, s * 0.14, s * 0.09, s * 0.3 + sw);
    });
    ctx.strokeStyle = c; ctx.lineWidth = s * 0.07; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-s * 0.36, -s * 0.12);
    ctx.quadraticCurveTo(-s * 0.58, -s * 0.3, -s * 0.5, -s * 0.44); ctx.stroke();
    ctx.fillStyle = '#FFD68C'; ctx.beginPath(); ctx.arc(s * 0.44, -s * 0.26, s * 0.04, 0, Math.PI * 2); ctx.fill();
    if (def.shape === 'hound') {
      ctx.strokeStyle = '#E8C98A'; ctx.lineWidth = s * 0.045;
      ctx.beginPath(); ctx.arc(-s * 0.05, 0, s * 0.17, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(-s * 0.05, 0, s * 0.08, 0, Math.PI * 2); ctx.stroke();
    }
  } else if (def.shape === 'wraith' || def.shape === 'mimic') {
    ctx.globalAlpha = def.id === 'ink-wraith' && phase === 0 ? 0.35 : 0.94;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.55);
    ctx.quadraticCurveTo(s * 0.4, -s * 0.4, s * 0.34, s * 0.1);
    for (let i = 0; i < 4; i++) {
      const wx = s * 0.34 - i * s * 0.17;
      ctx.quadraticCurveTo(wx - s * 0.08, s * 0.42 + Math.sin(time * 6 + i) * s * 0.05, wx - s * 0.17, s * 0.12);
    }
    ctx.quadraticCurveTo(-s * 0.4, -s * 0.4, 0, -s * 0.55);
    ctx.fill();
    ctx.fillStyle = '#0E0A1A';
    ctx.beginPath(); ctx.ellipse(0, -s * 0.3, s * 0.17, s * 0.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = def.shape === 'mimic' ? '#FFD68C' : '#C9B8FF';
    ctx.beginPath(); ctx.arc(-s * 0.07, -s * 0.32, s * 0.035, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(s * 0.07, -s * 0.32, s * 0.035, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  } else { // golem / sentry / sweeper
    ctx.fillStyle = c;
    rr(ctx, -s * 0.3, -s * 0.34, s * 0.6, s * 0.68, s * 0.12); ctx.fill();
    ctx.fillStyle = shade(c, 30);
    rr(ctx, -s * 0.3, -s * 0.34, s * 0.6, s * 0.2, s * 0.1); ctx.fill();
    ctx.fillStyle = shade(c, -40);
    ctx.fillRect(-s * 0.42, -s * 0.2, s * 0.13, s * 0.5);
    ctx.fillRect(s * 0.29, -s * 0.2, s * 0.13, s * 0.5);
    ctx.fillStyle = '#141C28'; rr(ctx, -s * 0.18, -s * 0.24, s * 0.36, s * 0.16, s * 0.05); ctx.fill();
    ctx.fillStyle = state === 'chase' ? '#FF6B5E' : '#FFD68C';
    ctx.beginPath(); ctx.arc(-s * 0.08, -s * 0.16, s * 0.04, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(s * 0.08, -s * 0.16, s * 0.04, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = shade(c, 46); ctx.lineWidth = s * 0.04;
    ctx.beginPath(); ctx.moveTo(-s * 0.2, s * 0.05); ctx.lineTo(s * 0.2, s * 0.05); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, s * 0.18, s * 0.09, 0, Math.PI * 2); ctx.stroke();
    if (def.shape === 'sweeper') {
      ctx.strokeStyle = '#C9D4DE'; ctx.lineWidth = s * 0.05;
      const a = time * 3;
      ctx.beginPath(); ctx.moveTo(Math.cos(a) * s * 0.44, s * 0.3 + Math.sin(a) * s * 0.1);
      ctx.lineTo(-Math.cos(a) * s * 0.44, s * 0.3 - Math.sin(a) * s * 0.1); ctx.stroke();
    }
  }
  // state badge
  const badges = { observe:'?', alert:'!', chase:'!', search:'?', stunned:'✦', return:'↩' };
  if (badges[state]) {
    ctx.fillStyle = state === 'chase' || state === 'alert' ? '#E56B65' : '#E8C98A';
    ctx.font = 'bold ' + Math.round(s * 0.42) + 'px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(badges[state], 0, -s * 0.72 + Math.sin(time * 5) * s * 0.04);
  }
  ctx.restore();
};

MB.drawCritter = function (ctx, x, y, s, def, time) {
  ctx.save(); ctx.translate(x, y + Math.sin(time * 3 + x * 2) * s * 0.1);
  ctx.fillStyle = def.color; ctx.strokeStyle = def.color;
  if (def.shape === 'firefly' || def.shape === 'mite') {
    const g = ctx.createRadialGradient(0, 0, 1, 0, 0, s * 0.5);
    g.addColorStop(0, def.color); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, s * 0.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF6D8'; ctx.beginPath(); ctx.arc(0, 0, s * 0.09, 0, Math.PI * 2); ctx.fill();
  } else if (def.shape === 'butterfly' || def.shape === 'bird') {
    const flap = Math.sin(time * 14) * 0.7;
    ctx.beginPath(); ctx.ellipse(-s * 0.2, -s * 0.1, s * 0.24, s * 0.13, -flap, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(s * 0.2, -s * 0.1, s * 0.24, s * 0.13, flap, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2A2118'; ctx.fillRect(-s * 0.04, -s * 0.22, s * 0.08, s * 0.4);
  } else if (def.shape === 'planet') {
    ctx.beginPath(); ctx.arc(0, 0, s * 0.24, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#E8C98A'; ctx.lineWidth = s * 0.06;
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.42, s * 0.13, -0.4, 0, Math.PI * 2); ctx.stroke();
  } else if (def.shape === 'page') {
    ctx.rotate(Math.sin(time * 2) * 0.4);
    ctx.fillStyle = '#EDE6D6'; ctx.fillRect(-s * 0.2, -s * 0.28, s * 0.4, s * 0.56);
    ctx.strokeStyle = '#9C7CFF'; ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-s * 0.13, -s * 0.14 + i * s * 0.14); ctx.lineTo(s * 0.13, -s * 0.14 + i * s * 0.14); ctx.stroke(); }
  } else if (def.shape === 'fish') {
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.34, s * 0.16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-s * 0.3, 0); ctx.lineTo(-s * 0.52, -s * 0.18); ctx.lineTo(-s * 0.52, s * 0.18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#0B1220'; ctx.beginPath(); ctx.arc(s * 0.18, -s * 0.04, s * 0.04, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.beginPath(); ctx.ellipse(0, 0, s * 0.3, s * 0.18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = s * 0.05;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath(); ctx.moveTo(-s * 0.15 + i * s * 0.15, s * 0.12); ctx.lineTo(-s * 0.25 + i * s * 0.15, s * 0.34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-s * 0.15 + i * s * 0.15, -s * 0.12); ctx.lineTo(-s * 0.25 + i * s * 0.15, -s * 0.34); ctx.stroke();
    }
    ctx.fillStyle = '#FFF6D8'; ctx.beginPath(); ctx.arc(s * 0.24, -s * 0.05, s * 0.05, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
};

/* ---------------- Maze scene ---------------- */
MB.Particles = {
  list: [],
  spawn: function (x, y, n, color, speed, life, size) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, v = (0.3 + Math.random() * 0.7) * (speed || 1.4);
      this.list.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.5,
        life: 0, max: (life || 0.9) * (0.6 + Math.random() * 0.7),
        color: color, size: (size || 3) * (0.6 + Math.random() * 0.8) });
    }
    if (this.list.length > 700) this.list.splice(0, this.list.length - 700);
  },
  update: function (dt) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const p = this.list[i]; p.life += dt;
      if (p.life >= p.max) { this.list.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 1.6 * dt; p.vx *= 0.985;
    }
  },
  draw: function (ctx, camX, camY, tile) {
    this.list.forEach(function (p) {
      ctx.globalAlpha = Math.max(0, 1 - p.life / p.max);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc((p.x - camX) * tile, (p.y - camY) * tile, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }
};

function drawFloorTile(ctx, sx, sy, tile, world, x, y, echo) {
  const h = MB.tileHash(x, y, 7);
  ctx.fillStyle = shade(h < 0.5 ? world.floor : world.floorAlt, 46);
  if (echo) ctx.fillStyle = shade(world.floor, 26);
  ctx.fillRect(sx, sy, tile + 1, tile + 1);
  // warm centre glow marks walkable ground
  const fg = ctx.createRadialGradient(sx + tile / 2, sy + tile / 2, 2,
    sx + tile / 2, sy + tile / 2, tile * 0.72);
  fg.addColorStop(0, 'rgba(255,240,200,.20)');
  fg.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = fg; ctx.fillRect(sx, sy, tile + 1, tile + 1);
  ctx.strokeStyle = 'rgba(255,246,216,.38)'; ctx.lineWidth = 1.4;
  ctx.strokeRect(sx + 0.7, sy + 0.7, tile - 1.4, tile - 1.4);
  // stone seams / variant marks
  ctx.strokeStyle = 'rgba(255,255,255,.05)';
  ctx.beginPath();
  if (h < 0.33) { ctx.moveTo(sx + tile * 0.2, sy + tile * 0.8); ctx.lineTo(sx + tile * 0.55, sy + tile * 0.45); ctx.lineTo(sx + tile * 0.8, sy + tile * 0.6); }
  else if (h < 0.66) { ctx.arc(sx + tile / 2, sy + tile / 2, tile * 0.28, 0, Math.PI * 2); }
  else { ctx.moveTo(sx + 4, sy + tile / 2); ctx.lineTo(sx + tile - 4, sy + tile / 2); }
  ctx.stroke();
  // scattered decor (deterministic, world-flavoured)
  const dh = MB.tileHash(x, y, 31);
  // colourful inlay gems sprinkled on many tiles
  if (dh > 0.55 && dh < 0.8) {
    const gemCols = ['#FF8FA3', '#58D6D0', '#E8C98A', '#9C7CFF', '#7BC47F', '#FF9A5C'];
    ctx.fillStyle = gemCols[Math.floor(dh * 40) % gemCols.length];
    ctx.globalAlpha = 0.5;
    const gx = sx + tile * (0.18 + (dh * 7) % 0.64), gy = sy + tile * (0.2 + (dh * 13) % 0.6);
    ctx.beginPath();
    ctx.moveTo(gx, gy - 3.4); ctx.lineTo(gx + 2.6, gy); ctx.lineTo(gx, gy + 3.4); ctx.lineTo(gx - 2.6, gy);
    ctx.closePath(); ctx.fill();
    ctx.globalAlpha = 1;
  }
  if (dh < 0.42) {
    const cx = sx + tile * (0.25 + dh * 3 % 0.5), cy = sy + tile * 0.72;
    ctx.save(); ctx.translate(cx, cy);
    if (world.id === 'verdant') {
      ctx.strokeStyle = '#5A8A4A'; ctx.lineWidth = 1.6;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(i * tile * 0.08, -tile * 0.16, i * tile * 0.14, -tile * 0.26); ctx.stroke();
      }
      ctx.fillStyle = '#B8E986'; ctx.beginPath(); ctx.arc(0, -tile * 0.28, 2.2, 0, Math.PI * 2); ctx.fill();
    } else if (world.id === 'clockwork') {
      ctx.strokeStyle = '#8A6A3A'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, -tile * 0.1, tile * 0.13, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * tile * 0.13, -tile * 0.1 + Math.sin(a) * tile * 0.13);
        ctx.lineTo(Math.cos(a) * tile * 0.19, -tile * 0.1 + Math.sin(a) * tile * 0.19); ctx.stroke();
      }
    } else if (world.id === 'shadow') {
      ctx.fillStyle = '#4A3A7A'; ctx.fillRect(-tile * 0.12, -tile * 0.3, tile * 0.24, tile * 0.3);
      ctx.fillStyle = '#EDE6D6'; ctx.fillRect(-tile * 0.09, -tile * 0.27, tile * 0.18, tile * 0.05);
      ctx.fillStyle = '#9C7CFF'; ctx.beginPath(); ctx.arc(0, -tile * 0.38, 2, 0, Math.PI * 2); ctx.fill();
    } else if (world.id === 'frost') {
      ctx.fillStyle = '#DFF4FF';
      ctx.beginPath(); ctx.moveTo(-tile * 0.16, 0); ctx.lineTo(0, -tile * 0.4);
      ctx.lineTo(tile * 0.16, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#8FD0F0';
      ctx.beginPath(); ctx.moveTo(tile * 0.1, 0); ctx.lineTo(tile * 0.22, -tile * 0.26);
      ctx.lineTo(tile * 0.3, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(-tile * 0.2, -tile * 0.3, 2, 0, Math.PI * 2); ctx.fill();
    } else if (world.id === 'ember') {
      ctx.fillStyle = '#FF9A3C';
      ctx.beginPath(); ctx.moveTo(0, -tile * 0.42);
      ctx.quadraticCurveTo(tile * 0.2, -tile * 0.12, tile * 0.12, 0);
      ctx.quadraticCurveTo(0, tile * 0.08, -tile * 0.12, 0);
      ctx.quadraticCurveTo(-tile * 0.2, -tile * 0.12, 0, -tile * 0.42); ctx.fill();
      ctx.fillStyle = '#FFE9B0';
      ctx.beginPath(); ctx.moveTo(0, -tile * 0.22);
      ctx.quadraticCurveTo(tile * 0.1, -tile * 0.04, 0, tile * 0.02);
      ctx.quadraticCurveTo(-tile * 0.1, -tile * 0.04, 0, -tile * 0.22); ctx.fill();
      ctx.fillStyle = '#E56B65'; ctx.beginPath(); ctx.arc(tile * 0.24, -tile * 0.3, 2.2, 0, Math.PI * 2); ctx.fill();
    } else if (world.id === 'astral') {
      ctx.strokeStyle = '#B8A2FF'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, -tile * 0.18, tile * 0.16, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -tile * 0.18, tile * 0.3, tile * 0.1, -0.3, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#FFE9B0'; ctx.beginPath(); ctx.arc(0, -tile * 0.18, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FF8FA3'; ctx.beginPath(); ctx.arc(tile * 0.26, -tile * 0.34, 2, 0, Math.PI * 2); ctx.fill();
    } else if (world.id === 'abyssal') {
      ctx.strokeStyle = '#3EC6B8'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath(); ctx.moveTo(i * tile * 0.13, 0);
        ctx.quadraticCurveTo(i * tile * 0.13 + 4, -tile * 0.18, i * tile * 0.1, -tile * 0.34); ctx.stroke();
      }
      ctx.fillStyle = '#FF8FA3';
      for (let i = 0; i < 5; i++) {
        const a = i * Math.PI * 2 / 5;
        ctx.beginPath(); ctx.arc(Math.cos(a) * tile * 0.09, -tile * 0.4 + Math.sin(a) * tile * 0.09, 2.6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#FFE9B0'; ctx.beginPath(); ctx.arc(0, -tile * 0.4, 2.2, 0, Math.PI * 2); ctx.fill();
    } else if (world.id === 'verdant' && dh > 0.3) {
      // colourful mushroom + flower cluster
      ctx.fillStyle = '#EDE6D6'; ctx.fillRect(-2, -tile * 0.16, 4, tile * 0.16);
      ctx.fillStyle = ['#E56B65', '#FF8FA3', '#9C7CFF'][Math.floor(dh * 30) % 3];
      ctx.beginPath(); ctx.arc(0, -tile * 0.16, tile * 0.15, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#FFF6D8';
      ctx.beginPath(); ctx.arc(-tile * 0.06, -tile * 0.24, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(tile * 0.07, -tile * 0.2, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFD166'; ctx.beginPath(); ctx.arc(tile * 0.24, -tile * 0.1, 2.6, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#E8C98A';
      ctx.beginPath();
      ctx.moveTo(0, -tile * 0.36); ctx.lineTo(tile * 0.06, -tile * 0.16); ctx.lineTo(tile * 0.24, -tile * 0.14);
      ctx.lineTo(tile * 0.09, -tile * 0.04); ctx.lineTo(tile * 0.14, tile * 0.1); ctx.lineTo(0, 0);
      ctx.lineTo(-tile * 0.14, tile * 0.1); ctx.lineTo(-tile * 0.09, -tile * 0.04); ctx.lineTo(-tile * 0.24, -tile * 0.14);
      ctx.lineTo(-tile * 0.06, -tile * 0.16); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
}

function drawWallTile(ctx, sx, sy, tile, world, x, y, belowOpen, echo, ghost) {
  const lift = tile * 0.34;
  const h = MB.tileHash(x, y, 13);
  ctx.save();
  if (ghost) ctx.globalAlpha = 0.32;
  // front face — walls are far darker than walkable floor, unmistakably solid
  ctx.fillStyle = shade(world.wallFace, echo ? -34 : -46);
  ctx.fillRect(sx, sy + tile - lift, tile + 1, lift + 1);
  // top face
  const topGrad = ctx.createLinearGradient(sx, sy - lift, sx, sy + tile - lift);
  topGrad.addColorStop(0, shade(world.wallTop, -16 + h * 12));
  topGrad.addColorStop(1, shade(world.wallTop, -38));
  ctx.fillStyle = topGrad;
  ctx.fillRect(sx, sy - lift + tile * 0.34, tile + 1, tile - tile * 0.34 + 1);
  // diagonal hatch on the top face: blocked, do not walk
  ctx.save();
  ctx.beginPath();
  ctx.rect(sx, sy - lift + tile * 0.34, tile, tile - tile * 0.34);
  ctx.clip();
  ctx.strokeStyle = 'rgba(0,0,0,.34)'; ctx.lineWidth = 2.2;
  for (let d = -1; d < 3; d++) {
    ctx.beginPath();
    ctx.moveTo(sx + d * tile * 0.5, sy + tile - lift);
    ctx.lineTo(sx + d * tile * 0.5 + tile * 0.66, sy - lift + tile * 0.34);
    ctx.stroke();
  }
  ctx.restore();
  // heavy dark outline separates wall from floor at a glance
  ctx.strokeStyle = 'rgba(2,5,10,.85)'; ctx.lineWidth = 2.6;
  ctx.strokeRect(sx + 1.3, sy - lift + tile * 0.34 + 1.3, tile - 2.6, tile - tile * 0.34 - 2.6);
  // block seams
  ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = 1;
  ctx.strokeRect(sx + 0.5, sy - lift + tile * 0.34 + 0.5, tile - 1, tile - tile * 0.34 - 1);
  ctx.beginPath();
  ctx.moveTo(sx + tile * (0.3 + h * 0.4), sy - lift + tile * 0.34);
  ctx.lineTo(sx + tile * (0.3 + h * 0.4), sy + tile - lift);
  ctx.stroke();
  // edge highlight
  ctx.strokeStyle = echo ? 'rgba(156,124,255,.55)' : 'rgba(232,201,138,.4)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(sx, sy - lift + tile * 0.34); ctx.lineTo(sx + tile, sy - lift + tile * 0.34); ctx.stroke();
  if (belowOpen) {
    ctx.strokeStyle = 'rgba(0,0,0,.5)';
    ctx.beginPath(); ctx.moveTo(sx, sy + tile); ctx.lineTo(sx + tile, sy + tile); ctx.stroke();
    // front-face texture: world motif
    ctx.save(); ctx.translate(sx + tile / 2, sy + tile - lift / 2);
    if (world.id === 'verdant' && h < 0.6) {
      ctx.strokeStyle = '#4A6B3A'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-tile * 0.3, -lift * 0.4);
      ctx.quadraticCurveTo(0, lift * 0.2, tile * 0.28, -lift * 0.3); ctx.stroke();
      ctx.fillStyle = '#7BC47F';
      ctx.beginPath(); ctx.ellipse(-tile * 0.12, -lift * 0.05, 4, 2.4, 0.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(tile * 0.14, -lift * 0.12, 4, 2.4, -0.6, 0, Math.PI * 2); ctx.fill();
    } else if (world.id === 'clockwork' && h < 0.6) {
      ctx.strokeStyle = '#A87F45'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, lift * 0.3, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 0, lift * 0.13, 0, Math.PI * 2); ctx.stroke();
    } else if (world.id === 'shadow' && h < 0.7) {
      const cols = ['#5C4A8A', '#3A5A7A', '#7A3A4A', '#4A6B5A'];
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = cols[(i + Math.floor(h * 10)) % 4];
        ctx.fillRect(-tile * 0.36 + i * tile * 0.19, -lift * 0.42, tile * 0.15, lift * 0.84);
      }
    } else if (world.id === 'frost' && h < 0.7) {
      ctx.fillStyle = '#DFF4FF';
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath(); ctx.moveTo(i * tile * 0.24 - 3, -lift * 0.42);
        ctx.lineTo(i * tile * 0.24, lift * 0.3); ctx.lineTo(i * tile * 0.24 + 3, -lift * 0.42);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#8FD0F0'; ctx.beginPath(); ctx.arc(0, -lift * 0.2, 2.4, 0, Math.PI * 2); ctx.fill();
    } else if (world.id === 'ember' && h < 0.7) {
      ctx.strokeStyle = '#FF9A3C'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-tile * 0.36, lift * 0.3);
      ctx.quadraticCurveTo(-tile * 0.1, -lift * 0.34, tile * 0.08, lift * 0.1);
      ctx.quadraticCurveTo(tile * 0.2, lift * 0.4, tile * 0.36, -lift * 0.2); ctx.stroke();
      ctx.fillStyle = '#FFE9B0'; ctx.beginPath(); ctx.arc(tile * 0.08, lift * 0.1, 2.6, 0, Math.PI * 2); ctx.fill();
    } else if (world.id === 'astral' && h < 0.7) {
      const cols = ['#FFE9B0', '#FF8FA3', '#58D6D0', '#B8A2FF'];
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = cols[i];
        const px = -tile * 0.3 + i * tile * 0.2, py = (i % 2 ? -1 : 1) * lift * 0.18;
        ctx.beginPath(); ctx.arc(px, py, 2.4, 0, Math.PI * 2); ctx.fill();
        if (i) { ctx.strokeStyle = 'rgba(184,162,255,.6)'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(px - tile * 0.2, -py); ctx.lineTo(px, py); ctx.stroke(); }
      }
    } else if (world.id === 'abyssal' && h < 0.7) {
      ctx.fillStyle = '#FF8FA3';
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath(); ctx.arc(i * tile * 0.26, 0, tile * 0.09, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3EC6B8';
        ctx.beginPath(); ctx.arc(i * tile * 0.26, 0, tile * 0.045, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FF8FA3';
      }
    } else if (world.id === 'nexus' && h < 0.6) {
      ctx.strokeStyle = 'rgba(232,201,138,.75)'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(0, 0, lift * 0.32, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#FF8FA3'; ctx.beginPath(); ctx.arc(lift * 0.32, 0, 2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  ctx.restore();
}

function drawMechanism(ctx, sx, sy, tile, run, x, y, time) {
  const T = MB.TILE, maze = run.maze, meta = maze.meta[x + ',' + y] || {};
  const t = maze.grid[y][x];
  const cx = sx + tile / 2, cy = sy + tile / 2;
  const world = run.world;
  ctx.save(); ctx.translate(cx, cy);
  const pulse = 0.75 + Math.sin(time * 3 + x + y) * 0.25;
  switch (t) {
    case T.DOOR: {
      const open = run.doorsOpen.has(x + ',' + y);
      const col = MB.SIGIL_COLORS[meta.sigil] || '#CDA66B';
      if (!open) {
        ctx.fillStyle = '#241C30'; rr(ctx, -tile * 0.42, -tile * 0.48, tile * 0.84, tile * 0.96, tile * 0.3); ctx.fill();
        ctx.strokeStyle = col; ctx.lineWidth = 2.4;
        rr(ctx, -tile * 0.42, -tile * 0.48, tile * 0.84, tile * 0.96, tile * 0.3); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, -tile * 0.48); ctx.lineTo(0, tile * 0.48); ctx.stroke();
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, tile * 0.13, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#14101F'; ctx.beginPath(); ctx.arc(0, -tile * 0.03, tile * 0.05, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(-tile * 0.025, -tile * 0.03, tile * 0.05, tile * 0.12);
      } else {
        ctx.strokeStyle = col; ctx.globalAlpha = 0.5; ctx.lineWidth = 2;
        rr(ctx, -tile * 0.42, -tile * 0.48, tile * 0.84, tile * 0.96, tile * 0.3); ctx.stroke();
        ctx.globalAlpha = 1;
      }
      break;
    }
    case T.GATE: {
      const open = run.gatesOpen.has(meta.link);
      ctx.strokeStyle = open ? 'rgba(101,200,160,.6)' : '#E0A458'; ctx.lineWidth = 3;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath(); ctx.moveTo(i * tile * 0.26, -tile * 0.46);
        ctx.lineTo(i * tile * 0.26, open ? -tile * 0.2 : tile * 0.46); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(-tile * 0.44, -tile * 0.46); ctx.lineTo(tile * 0.44, -tile * 0.46); ctx.stroke();
      break;
    }
    case T.PLATE: {
      const lit = run.platesLit.has(x + ',' + y);
      ctx.fillStyle = lit ? '#65C8A0' : '#8A6A3A';
      ctx.beginPath(); ctx.ellipse(0, tile * 0.12, tile * 0.36, tile * 0.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = lit ? '#B8F0D8' : '#CDA66B'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0, tile * 0.12, tile * 0.26, tile * 0.13, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = lit ? '#0E2A1E' : '#FFE9B0';
      ctx.font = 'bold ' + Math.round(tile * 0.3) + 'px Georgia,serif'; ctx.textAlign = 'center';
      ctx.fillText('◆', 0, tile * 0.22);
      break;
    }
    case T.LEVER: {
      const on = run.gatesOpen.has(meta.link) || run.bridgesOn.has(meta.link) || (meta.water && run.waterHigh);
      ctx.fillStyle = '#3A2C1A'; rr(ctx, -tile * 0.2, tile * 0.14, tile * 0.4, tile * 0.24, 3); ctx.fill();
      ctx.strokeStyle = '#C9A227'; ctx.lineWidth = tile * 0.09; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, tile * 0.16);
      ctx.lineTo((on ? 1 : -1) * tile * 0.26, -tile * 0.3); ctx.stroke();
      ctx.fillStyle = on ? '#65C8A0' : '#E56B65';
      ctx.beginPath(); ctx.arc((on ? 1 : -1) * tile * 0.28, -tile * 0.34, tile * 0.11, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case T.RUNE: {
      const lit = run.runesLit.has(x + ',' + y);
      const col = lit ? '#58D6D0' : '#9C7CFF';
      ctx.strokeStyle = col; ctx.lineWidth = 2.2;
      ctx.globalAlpha = lit ? 1 : 0.55 + pulse * 0.3;
      ctx.beginPath(); ctx.arc(0, 0, tile * 0.34, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + i * (Math.PI * 4 / 5) + (lit ? time * 0.6 : 0);
        const px = Math.cos(a) * tile * 0.26, py = Math.sin(a) * tile * 0.26;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.stroke();
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, tile * 0.07, 0, Math.PI * 2); ctx.fill();
      if (maze.runeOrder) {
        ctx.fillStyle = '#E5E9F0'; ctx.font = 'bold ' + Math.round(tile * 0.3) + 'px Georgia,serif';
        ctx.textAlign = 'center'; ctx.fillText(String((meta.order || 0) + 1), 0, -tile * 0.42);
      }
      ctx.globalAlpha = 1;
      break;
    }
    case T.PORTAL: {
      const cols = ['#58D6D0', '#9C7CFF', '#E0A458', '#FF8FA3'];
      const col = cols[(meta.pairId || 0) % cols.length];
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = col; ctx.globalAlpha = 0.85 - i * 0.22; ctx.lineWidth = 2.6 - i * 0.6;
        ctx.beginPath();
        ctx.ellipse(0, 0, tile * (0.36 - i * 0.09), tile * (0.46 - i * 0.11),
          Math.sin(time * 2 + i) * 0.24, time * (1.4 + i * 0.5), time * (1.4 + i * 0.5) + Math.PI * 1.55);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, tile * 0.06, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case T.EXIT: {
      const open = run.exitOpen();
      const g = ctx.createRadialGradient(0, 0, 2, 0, 0, tile * 0.62);
      g.addColorStop(0, open ? 'rgba(255,233,176,.95)' : 'rgba(120,130,150,.5)');
      g.addColorStop(0.55, open ? 'rgba(232,201,138,.45)' : 'rgba(90,100,120,.22)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, tile * 0.62, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = open ? '#E8C98A' : '#7A8698'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-tile * 0.3, tile * 0.46); ctx.lineTo(-tile * 0.3, -tile * 0.18);
      ctx.quadraticCurveTo(0, -tile * 0.52, tile * 0.3, -tile * 0.18); ctx.lineTo(tile * 0.3, tile * 0.46); ctx.stroke();
      ctx.strokeStyle = open ? '#FFF6D8' : '#5A6577'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, -tile * 0.05, tile * (0.17 + pulse * 0.03), time * 1.8, time * 1.8 + Math.PI * 1.6); ctx.stroke();
      if (!open) {
        ctx.fillStyle = '#E5E9F0'; ctx.font = Math.round(tile * 0.34) + 'px Georgia,serif';
        ctx.textAlign = 'center'; ctx.fillText('🔒'.length ? '✦' : '', 0, tile * 0.08);
      }
      break;
    }
    case T.CHEST: {
      const open = run.chestsOpen.has(x + ',' + y);
      ctx.fillStyle = 'rgba(0,0,0,.4)';
      ctx.beginPath(); ctx.ellipse(0, tile * 0.34, tile * 0.34, tile * 0.1, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6B4A26'; rr(ctx, -tile * 0.34, -tile * 0.02, tile * 0.68, tile * 0.36, 4); ctx.fill();
      ctx.fillStyle = open ? '#8A6A3A' : '#7A5630';
      ctx.beginPath();
      ctx.moveTo(-tile * 0.34, -tile * 0.02);
      ctx.quadraticCurveTo(0, -tile * (open ? 0.52 : 0.34), tile * 0.34, -tile * 0.02);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#E8C98A'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-tile * 0.34, -tile * 0.02); ctx.lineTo(tile * 0.34, -tile * 0.02); ctx.stroke();
      if (!open) {
        ctx.fillStyle = '#E8C98A'; rr(ctx, -tile * 0.08, -tile * 0.1, tile * 0.16, tile * 0.2, 3); ctx.fill();
        ctx.fillStyle = '#3A2C1A'; ctx.beginPath(); ctx.arc(0, 0, tile * 0.04, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = '#FFE9B0';
        for (let i = 0; i < 5; i++) {
          ctx.beginPath();
          ctx.arc((i - 2) * tile * 0.12, -tile * 0.14 - Math.abs(i - 2) * -tile * 0.02, tile * 0.055, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }
    case T.ALTAR: {
      const taken = run.altarsTaken.has(x + ',' + y);
      ctx.fillStyle = '#3A4258'; rr(ctx, -tile * 0.34, tile * 0.08, tile * 0.68, tile * 0.3, 4); ctx.fill();
      ctx.fillStyle = '#4A5470'; rr(ctx, -tile * 0.24, -tile * 0.08, tile * 0.48, tile * 0.18, 4); ctx.fill();
      if (!taken) {
        const bob = Math.sin(time * 2.6) * tile * 0.05;
        const g = ctx.createRadialGradient(0, -tile * 0.3 + bob, 1, 0, -tile * 0.3 + bob, tile * 0.5);
        g.addColorStop(0, 'rgba(255,233,176,.8)'); g.addColorStop(1, 'rgba(255,233,176,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -tile * 0.3 + bob, tile * 0.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#E8C98A';
        ctx.beginPath();
        ctx.moveTo(0, -tile * 0.52 + bob); ctx.lineTo(tile * 0.15, -tile * 0.3 + bob);
        ctx.lineTo(0, -tile * 0.1 + bob); ctx.lineTo(-tile * 0.15, -tile * 0.3 + bob);
        ctx.closePath(); ctx.fill();
      }
      break;
    }
    case T.CHECKPOINT: case T.RESTORE: {
      const col = t === T.RESTORE ? '#65C8A0' : '#58D6D0';
      ctx.fillStyle = '#2E3A4D'; rr(ctx, -tile * 0.26, -tile * 0.34, tile * 0.52, tile * 0.72, tile * 0.2); ctx.fill();
      ctx.strokeStyle = col; ctx.lineWidth = 2;
      rr(ctx, -tile * 0.26, -tile * 0.34, tile * 0.52, tile * 0.72, tile * 0.2); ctx.stroke();
      ctx.fillStyle = col; ctx.globalAlpha = 0.65 + pulse * 0.35;
      ctx.beginPath(); ctx.arc(0, -tile * 0.08, tile * 0.11, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = col;
      ctx.beginPath(); ctx.moveTo(0, tile * 0.04); ctx.lineTo(0, tile * 0.26); ctx.stroke();
      break;
    }
    case T.TABLET: {
      ctx.fillStyle = '#4A5470'; rr(ctx, -tile * 0.24, -tile * 0.4, tile * 0.48, tile * 0.78, tile * 0.16); ctx.fill();
      ctx.strokeStyle = '#E8C98A'; ctx.lineWidth = 1.6;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(-tile * 0.14, -tile * 0.2 + i * tile * 0.18);
        ctx.lineTo(tile * 0.14, -tile * 0.2 + i * tile * 0.18); ctx.stroke();
      }
      break;
    }
    case T.TRAP: {
      const cyc = run.trapPhase(meta);
      ctx.fillStyle = cyc === 2 ? '#5C2320' : cyc === 1 ? '#5C4A1E' : '#33302A';
      rr(ctx, -tile * 0.42, -tile * 0.42, tile * 0.84, tile * 0.84, 5); ctx.fill();
      ctx.strokeStyle = cyc === 2 ? '#E56B65' : cyc === 1 ? '#E8C98A' : '#6A6558'; ctx.lineWidth = 2;
      rr(ctx, -tile * 0.42, -tile * 0.42, tile * 0.84, tile * 0.84, 5); ctx.stroke();
      ctx.fillStyle = cyc === 2 ? '#E5E9F0' : '#8A94A4';
      const spikeH = cyc === 2 ? tile * 0.34 : cyc === 1 ? tile * 0.14 : tile * 0.05;
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
        ctx.beginPath();
        ctx.moveTo(i * tile * 0.26 - tile * 0.07, j * tile * 0.26 + tile * 0.08);
        ctx.lineTo(i * tile * 0.26, j * tile * 0.26 + tile * 0.08 - spikeH);
        ctx.lineTo(i * tile * 0.26 + tile * 0.07, j * tile * 0.26 + tile * 0.08);
        ctx.closePath(); ctx.fill();
      }
      break;
    }
    case T.FRAGILE: {
      const broken = run.broken.has(x + ',' + y);
      ctx.fillStyle = broken ? '#0A0E16' : 'rgba(170,220,235,.28)';
      rr(ctx, -tile * 0.44, -tile * 0.44, tile * 0.88, tile * 0.88, 4); ctx.fill();
      ctx.strokeStyle = broken ? '#2A3448' : 'rgba(210,240,250,.8)'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-tile * 0.4, -tile * 0.1); ctx.lineTo(-tile * 0.1, 0); ctx.lineTo(-tile * 0.22, tile * 0.3);
      ctx.moveTo(-tile * 0.1, 0); ctx.lineTo(tile * 0.2, -tile * 0.18); ctx.lineTo(tile * 0.4, -tile * 0.05);
      ctx.moveTo(-tile * 0.1, 0); ctx.lineTo(tile * 0.12, tile * 0.34);
      ctx.stroke();
      break;
    }
    case T.BRIDGE: {
      const on = run.bridgesOn.has(meta.link);
      ctx.fillStyle = '#0A0E16'; ctx.fillRect(-tile / 2, -tile / 2, tile, tile);
      if (on) {
        ctx.strokeStyle = 'rgba(88,214,208,.9)'; ctx.lineWidth = 2.4;
        for (let i = -1; i <= 1; i++) {
          ctx.beginPath(); ctx.moveTo(-tile * 0.46, i * tile * 0.26);
          ctx.lineTo(tile * 0.46, i * tile * 0.26); ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(232,201,138,.8)';
        ctx.beginPath(); ctx.moveTo(-tile * 0.46, -tile * 0.4); ctx.lineTo(tile * 0.46, -tile * 0.4); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-tile * 0.46, tile * 0.4); ctx.lineTo(tile * 0.46, tile * 0.4); ctx.stroke();
      } else {
        ctx.strokeStyle = 'rgba(88,214,208,.3)'; ctx.setLineDash([4, 5]); ctx.lineWidth = 1.6;
        ctx.strokeRect(-tile * 0.44, -tile * 0.4, tile * 0.88, tile * 0.8);
        ctx.setLineDash([]);
      }
      break;
    }
    case T.ONEWAY: {
      ctx.strokeStyle = '#E8C98A'; ctx.lineWidth = tile * 0.09; ctx.lineCap = 'round';
      const d = meta.dir || [1, 0];
      ctx.beginPath(); ctx.moveTo(-d[0] * tile * 0.3, -d[1] * tile * 0.3);
      ctx.lineTo(d[0] * tile * 0.3, d[1] * tile * 0.3); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(d[0] * tile * 0.38, d[1] * tile * 0.38);
      ctx.lineTo(d[0] * tile * 0.12 - d[1] * tile * 0.16, d[1] * tile * 0.12 + d[0] * tile * 0.16);
      ctx.lineTo(d[0] * tile * 0.12 + d[1] * tile * 0.16, d[1] * tile * 0.12 - d[0] * tile * 0.16);
      ctx.closePath(); ctx.fillStyle = '#E8C98A'; ctx.fill();
      break;
    }
    case T.ICE: {
      ctx.fillStyle = 'rgba(168,216,240,.5)';
      rr(ctx, -tile * 0.47, -tile * 0.47, tile * 0.94, tile * 0.94, 5); ctx.fill();
      ctx.strokeStyle = 'rgba(230,248,255,.85)'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-tile * 0.38, tile * 0.2); ctx.lineTo(-tile * 0.05, -tile * 0.12);
      ctx.lineTo(tile * 0.3, -tile * 0.34);
      ctx.moveTo(-tile * 0.05, -tile * 0.12); ctx.lineTo(tile * 0.16, tile * 0.3);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      ctx.font = Math.round(tile * 0.3) + 'px Georgia,serif'; ctx.textAlign = 'center';
      ctx.fillText('❄', tile * 0.24, tile * 0.36);
      break;
    }
    case T.PUSH: {
      ctx.fillStyle = 'rgba(0,0,0,.45)';
      ctx.beginPath(); ctx.ellipse(0, tile * 0.4, tile * 0.38, tile * 0.1, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#5A6E46'; rr(ctx, -tile * 0.38, -tile * 0.34, tile * 0.76, tile * 0.72, 6); ctx.fill();
      ctx.fillStyle = '#6E8558'; rr(ctx, -tile * 0.38, -tile * 0.34, tile * 0.76, tile * 0.2, 6); ctx.fill();
      ctx.strokeStyle = '#CDA66B'; ctx.lineWidth = 2;
      rr(ctx, -tile * 0.3, -tile * 0.26, tile * 0.6, tile * 0.56, 5); ctx.stroke();
      ctx.fillStyle = '#FFE9B0'; ctx.font = Math.round(tile * 0.36) + 'px Georgia,serif';
      ctx.textAlign = 'center'; ctx.fillText('✿', 0, tile * 0.16);
      break;
    }
    case T.WATER: {
      const deep = ((meta.level || 0) ^ (run.waterHigh ? 1 : 0)) === 1;
      ctx.fillStyle = deep ? 'rgba(24,80,140,.88)' : 'rgba(70,150,190,.55)';
      rr(ctx, -tile * 0.47, -tile * 0.47, tile * 0.94, tile * 0.94, 5); ctx.fill();
      ctx.strokeStyle = deep ? 'rgba(140,210,255,.9)' : 'rgba(210,245,255,.8)';
      ctx.lineWidth = 1.8;
      for (let i = 0; i < 3; i++) {
        const yy = -tile * 0.24 + i * tile * 0.24 + Math.sin(time * 2.4 + x + i) * 2;
        ctx.beginPath();
        ctx.moveTo(-tile * 0.36, yy);
        ctx.quadraticCurveTo(-tile * 0.12, yy - tile * 0.09, tile * 0.12, yy);
        ctx.quadraticCurveTo(tile * 0.28, yy + tile * 0.07, tile * 0.38, yy);
        ctx.stroke();
      }
      if (deep) {
        ctx.fillStyle = '#DFF4FF'; ctx.font = Math.round(tile * 0.26) + 'px Georgia,serif';
        ctx.textAlign = 'center'; ctx.fillText('≋', 0, -tile * 0.3);
      }
      break;
    }
    case T.ROTATE: {
      const cyc = ((run.steps + (meta.offset || 0)) % (meta.period || 8)) / (meta.period || 8);
      const open = cyc < 0.5;
      ctx.save(); ctx.rotate(time * 0.7 + (meta.offset || 0));
      ctx.strokeStyle = open ? 'rgba(101,200,160,.85)' : '#B8A2FF'; ctx.lineWidth = 3;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        ctx.arc(0, 0, tile * 0.36, i * Math.PI / 2, i * Math.PI / 2 + Math.PI * 0.38);
        ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = open ? '#65C8A0' : '#9C7CFF';
      ctx.beginPath(); ctx.arc(0, 0, tile * 0.09, 0, Math.PI * 2); ctx.fill();
      break;
    }
    case T.TIMED: {
      const open = run.timedOpen(meta);
      ctx.strokeStyle = open ? 'rgba(101,200,160,.75)' : '#E0A458'; ctx.lineWidth = 3;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath(); ctx.moveTo(i * tile * 0.26, -tile * 0.46);
        ctx.lineTo(i * tile * 0.26, open ? -tile * 0.24 : tile * 0.46); ctx.stroke();
      }
      ctx.strokeStyle = '#E8C98A'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, -tile * 0.34, tile * 0.13, -Math.PI / 2,
        -Math.PI / 2 + Math.PI * 2 * run.timedFraction(meta)); ctx.stroke();
      break;
    }
    case T.SUPPLY: {
      ctx.fillStyle = '#65C8A0';
      ctx.beginPath(); ctx.arc(0, 0, tile * 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#0E2A1E';
      ctx.fillRect(-tile * 0.04, -tile * 0.13, tile * 0.08, tile * 0.26);
      ctx.fillRect(-tile * 0.13, -tile * 0.04, tile * 0.26, tile * 0.08);
      break;
    }
    case T.FRAGMENT: {
      ctx.fillStyle = '#EDE6D6';
      ctx.beginPath();
      ctx.moveTo(-tile * 0.26, -tile * 0.3); ctx.lineTo(tile * 0.3, -tile * 0.18);
      ctx.lineTo(tile * 0.2, tile * 0.3); ctx.lineTo(-tile * 0.3, tile * 0.18);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#9C7CFF'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-tile * 0.16, 0); ctx.lineTo(0, -tile * 0.12); ctx.lineTo(tile * 0.14, tile * 0.08); ctx.stroke();
      break;
    }
    case T.START: {
      ctx.strokeStyle = 'rgba(232,201,138,.7)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, tile * 0.36, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#E8C98A'; ctx.font = Math.round(tile * 0.3) + 'px Georgia,serif';
      ctx.textAlign = 'center'; ctx.fillText('✦', 0, tile * 0.11);
      break;
    }
    default: break;
  }
  // key pickup floating above floor tiles
  if (meta.pickupKey && !run.keysTaken.has(x + ',' + y)) {
    const col = MB.SIGIL_COLORS[meta.pickupKey];
    const bob = Math.sin(time * 3 + x) * tile * 0.05;
    ctx.save(); ctx.translate(0, bob - tile * 0.08); ctx.rotate(-0.6);
    ctx.strokeStyle = col; ctx.lineWidth = tile * 0.08; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(-tile * 0.14, 0, tile * 0.13, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-tile * 0.02, 0); ctx.lineTo(tile * 0.34, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tile * 0.24, 0); ctx.lineTo(tile * 0.24, tile * 0.14); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tile * 0.34, 0); ctx.lineTo(tile * 0.34, tile * 0.18); ctx.stroke();
    ctx.restore();
    const g = ctx.createRadialGradient(0, -tile * 0.08, 1, 0, -tile * 0.08, tile * 0.45);
    g.addColorStop(0, col + '55'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -tile * 0.08, tile * 0.45, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

MB.RenderMaze = function (canvas, run, time) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const world = run.world, maze = run.maze, T = MB.TILE;
  const tile = run.tileSize;
  const camX = run.cam.x, camY = run.cam.y;
  const echo = run.phase === 1;
  // backdrop
  const bg = ctx.createRadialGradient(W / 2, H / 2, 60, W / 2, H / 2, Math.max(W, H) * 0.75);
  bg.addColorStop(0, echo ? '#17102B' : shade(world.fog, 16));
  bg.addColorStop(1, echo ? '#07040F' : world.fog);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  // ambient stars / motes behind maze
  if (run.quality !== 'low') {
    for (let i = 0; i < 70; i++) {
      const sx = MB.tileHash(i, 3, 99) * W, sy = MB.tileHash(i, 7, 99) * H;
      ctx.globalAlpha = 0.14 + 0.2 * Math.abs(Math.sin(time * 0.7 + i));
      ctx.fillStyle = echo ? '#C9B8FF' : '#E8C98A';
      ctx.fillRect(sx, sy, 2, 2);
    }
    ctx.globalAlpha = 1;
  }
  const x0 = Math.max(0, Math.floor(camX) - 1), x1 = Math.min(maze.w - 1, Math.ceil(camX + W / tile) + 1);
  const y0 = Math.max(0, Math.floor(camY) - 1), y1 = Math.min(maze.h - 1, Math.ceil(camY + H / tile) + 1);
  const explored = run.explored[run.phase];
  const exploredOther = run.explored[1 - run.phase];
  const toScreen = function (x, y) { return [(x - camX) * tile, (y - camY) * tile]; };
  // floor layer
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const k = x + ',' + y;
    const seen = explored.has(k) || run.revealAll;
    const [sx, sy] = toScreen(x, y);
    if (!seen) {
      // unknown ground is patterned, never blank: cartographer's hatch,
      // world-tinted mist, colourful motes and faint landmark silhouettes
      const uh = MB.tileHash(x, y, 55);
      ctx.fillStyle = echo ? '#120B26' : shade(world.fog, 10 + Math.floor(uh * 14));
      ctx.fillRect(sx, sy, tile + 1, tile + 1);
      ctx.strokeStyle = 'rgba(132,150,170,.14)'; ctx.lineWidth = 1;
      ctx.strokeRect(sx + 0.5, sy + 0.5, tile - 1, tile - 1);
      ctx.strokeStyle = 'rgba(205,166,107,.10)';
      ctx.beginPath();
      ctx.moveTo(sx + 3, sy + tile - 3); ctx.lineTo(sx + tile - 3, sy + 3);
      ctx.stroke();
      const moteCols = ['#58D6D0', '#FF8FA3', '#E8C98A', '#9C7CFF', '#7BC47F', '#FF9A5C'];
      ctx.fillStyle = moteCols[Math.floor(uh * 60) % moteCols.length];
      ctx.globalAlpha = 0.28 + 0.3 * Math.abs(Math.sin(time * 1.3 + x * 1.7 + y));
      ctx.beginPath();
      ctx.arc(sx + tile * (0.2 + (uh * 7) % 0.6), sy + tile * (0.22 + (uh * 13) % 0.56),
        1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      if (uh < 0.3) {
        ctx.fillStyle = 'rgba(201,184,255,.30)';
        ctx.font = Math.round(tile * 0.42) + 'px Georgia,serif'; ctx.textAlign = 'center';
        ctx.fillText(['✦', '◆', '✿', '☾', '✧'][Math.floor(uh * 40) % 5],
          sx + tile / 2, sy + tile * 0.68);
      }
      continue;
    }
    const t = maze.grid[y][x];
    if (t === T.WALL || t === T.SECRET) {
      drawFloorTile(ctx, sx, sy, tile, world, x, y, echo);
    } else if (t === T.PHASE_WALL) {
      drawFloorTile(ctx, sx, sy, tile, world, x, y, echo);
      if (run.phase !== 1) { /* solid here: drawn in wall pass as ghost */ }
      else {
        ctx.fillStyle = 'rgba(156,124,255,.16)'; ctx.fillRect(sx, sy, tile, tile);
        ctx.strokeStyle = 'rgba(156,124,255,.7)'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
        ctx.strokeRect(sx + 3, sy + 3, tile - 6, tile - 6); ctx.setLineDash([]);
      }
    } else if (t === T.PHASE_ROAD) {
      if (run.phase === 0) {
        drawFloorTile(ctx, sx, sy, tile, world, x, y, echo);
        ctx.fillStyle = 'rgba(88,214,208,.13)'; ctx.fillRect(sx, sy, tile, tile);
        ctx.strokeStyle = 'rgba(88,214,208,.65)'; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
        ctx.strokeRect(sx + 3, sy + 3, tile - 6, tile - 6); ctx.setLineDash([]);
      } else {
        ctx.fillStyle = '#0D0820'; ctx.fillRect(sx, sy, tile + 1, tile + 1);
        ctx.strokeStyle = 'rgba(156,124,255,.4)'; ctx.setLineDash([4, 5]);
        ctx.strokeRect(sx + 4, sy + 4, tile - 8, tile - 8); ctx.setLineDash([]);
      }
    } else if (t === T.VOID || t === T.BRIDGE) {
      ctx.fillStyle = '#070B14'; ctx.fillRect(sx, sy, tile + 1, tile + 1);
    } else {
      drawFloorTile(ctx, sx, sy, tile, world, x, y, echo);
    }
    // survival instability warning
    if (run.unstable && run.unstable.has(k)) {
      ctx.fillStyle = 'rgba(229,107,101,' + (0.18 + 0.14 * Math.sin(time * 6)) + ')';
      ctx.fillRect(sx, sy, tile, tile);
    }
    if (run.collapsed && run.collapsed.has(k)) {
      ctx.fillStyle = 'rgba(20,8,8,.72)'; ctx.fillRect(sx, sy, tile, tile);
    }
  }
  // coins
  maze.coins.forEach(function (c) {
    const k = c[0] + ',' + c[1];
    if (run.coinsTaken.has(k) || !explored.has(k)) return;
    const [sx, sy] = toScreen(c[0], c[1]);
    if (sx < -tile || sy < -tile || sx > W + tile || sy > H + tile) return;
    const sq = Math.abs(Math.cos(time * 3.4 + c[0] * 2 + c[1]));
    ctx.fillStyle = '#E8C98A';
    ctx.beginPath(); ctx.ellipse(sx + tile / 2, sy + tile / 2, tile * 0.13 * sq + 1.5, tile * 0.16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#A87F45'; ctx.lineWidth = 1.4; ctx.stroke();
  });
  // hint route
  if (run.hintPath && run.hintPath.length > 1) {
    ctx.strokeStyle = 'rgba(88,214,208,.85)'; ctx.lineWidth = 3; ctx.setLineDash([7, 6]);
    ctx.lineDashOffset = -time * 26;
    ctx.beginPath();
    run.hintPath.forEach(function (p, i) {
      const [sx, sy] = toScreen(p[0] + 0.5, p[1] + 0.5);
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    });
    ctx.stroke(); ctx.setLineDash([]);
  }
  if (run.ghostPath && run.ghostPath.length > 1) {
    ctx.strokeStyle = 'rgba(232,201,138,.4)'; ctx.lineWidth = 2.4; ctx.setLineDash([3, 7]);
    ctx.beginPath();
    run.ghostPath.forEach(function (p, i) {
      const [sx, sy] = toScreen(p[0] + 0.5, p[1] + 0.5);
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    });
    ctx.stroke(); ctx.setLineDash([]);
  }
  // mechanisms + walls in row order for 2.5D overlap
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const k = x + ',' + y;
      if (!explored.has(k) && !run.revealAll) continue;
      const [sx, sy] = toScreen(x, y);
      const t = maze.grid[y][x];
      const belowOpen = y + 1 < maze.h && maze.grid[y + 1][x] !== T.WALL;
      if (t === T.WALL) drawWallTile(ctx, sx, sy, tile, world, x, y, belowOpen, echo, false);
      else if (t === T.SECRET) {
        if (run.secretsOpen.has(k)) {
          ctx.strokeStyle = 'rgba(232,201,138,.6)'; ctx.setLineDash([4, 4]);
          ctx.strokeRect(sx + 3, sy + 3, tile - 6, tile - 6); ctx.setLineDash([]);
        } else {
          drawWallTile(ctx, sx, sy, tile, world, x, y, belowOpen, echo, false);
          const near = Math.abs(x - run.player.x) + Math.abs(y - run.player.y) <= 2;
          if (near || run.scanUntil > time || run.talentCrack) {
            ctx.strokeStyle = 'rgba(255,233,176,.9)'; ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(sx + tile * 0.3, sy + tile * 0.16);
            ctx.lineTo(sx + tile * 0.48, sy + tile * 0.44);
            ctx.lineTo(sx + tile * 0.38, sy + tile * 0.72);
            ctx.moveTo(sx + tile * 0.48, sy + tile * 0.44);
            ctx.lineTo(sx + tile * 0.68, sy + tile * 0.56);
            ctx.stroke();
          }
        }
      } else if (t === T.PHASE_WALL && run.phase === 0) {
        drawWallTile(ctx, sx, sy, tile, world, x, y, belowOpen, echo, false);
        ctx.strokeStyle = 'rgba(156,124,255,.85)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(sx + tile / 2, sy + tile / 2, tile * 0.2, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#C9B8FF'; ctx.font = Math.round(tile * 0.3) + 'px Georgia,serif';
        ctx.textAlign = 'center'; ctx.fillText('◐', sx + tile / 2, sy + tile * 0.62);
      } else if (t === T.DYNAMIC || t === T.PLANT) {
        const meta = maze.meta[k] || {};
        const cyc = ((run.steps + (meta.offset || 0)) % (meta.period || 6)) / (meta.period || 6);
        const open = cyc < 0.5;
        const warn = cyc > 0.38 && cyc < 0.5 || cyc > 0.88;
        if (!open) {
          drawWallTile(ctx, sx, sy, tile, world, x, y, belowOpen, echo, false);
          ctx.fillStyle = t === T.PLANT ? '#7BC47F' : '#E0A458';
          ctx.font = Math.round(tile * 0.34) + 'px Georgia,serif'; ctx.textAlign = 'center';
          ctx.fillText(t === T.PLANT ? '❧' : '⚙', sx + tile / 2, sy + tile * 0.64);
        } else {
          ctx.strokeStyle = warn ? 'rgba(229,107,101,.9)' : 'rgba(101,200,160,.55)';
          ctx.setLineDash([4, 4]); ctx.lineWidth = 1.8;
          ctx.strokeRect(sx + 4, sy + 4, tile - 8, tile - 8); ctx.setLineDash([]);
        }
      } else {
        drawMechanism(ctx, sx, sy, tile, run, x, y, time);
      }
    }
    // entities on this row
    run.critters.forEach(function (c) {
      if (Math.round(c.y) !== y) return;
      const k = Math.round(c.x) + ',' + Math.round(c.y);
      if (!explored.has(k)) return;
      const [sx, sy] = toScreen(c.x + 0.5, c.y + 0.5);
      MB.drawCritter(ctx, sx, sy, tile * 0.62, c.def, time);
    });
    run.enemies.forEach(function (e) {
      if (Math.round(e.y) !== y) return;
      const k = Math.round(e.x) + ',' + Math.round(e.y);
      if (!explored.has(k) && !run.revealAll) return;
      const [sx, sy] = toScreen(e.x + 0.5, e.y + 0.5);
      if (e.def.role === 'mimic' && e.state === 'idle' && !e.revealed) {
        drawMechanism(ctx, sx - tile / 2, sy - tile / 2, tile,
          Object.assign(Object.create(run), {}), Math.round(e.x), Math.round(e.y), time);
        // draw a chest disguise directly
        ctx.save(); ctx.translate(sx, sy);
        ctx.fillStyle = '#6B4A26'; rr(ctx, -tile * 0.34, -tile * 0.02, tile * 0.68, tile * 0.36, 4); ctx.fill();
        ctx.fillStyle = '#7A5630';
        ctx.beginPath(); ctx.moveTo(-tile * 0.34, -tile * 0.02);
        ctx.quadraticCurveTo(0, -tile * 0.34, tile * 0.34, -tile * 0.02); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#E8C98A'; rr(ctx, -tile * 0.08, -tile * 0.1, tile * 0.16, tile * 0.2, 3); ctx.fill();
        ctx.restore();
      } else {
        MB.drawEnemyFigure(ctx, sx, sy, tile * 0.92, e.def, e.state, time, run.phase);
      }
      if (e.state === 'chase' || e.state === 'alert') {
        ctx.strokeStyle = 'rgba(229,107,101,.55)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(sx, sy, tile * 0.46, 0, Math.PI * 2); ctx.stroke();
      }
    });
    if (Math.round(run.player.y) === y) {
      const [sx, sy] = toScreen(run.player.px + 0.5, run.player.py + 0.5);
      if (run.phaseAnim > 0) {
        const p = 1 - run.phaseAnim;
        ctx.strokeStyle = echo ? 'rgba(156,124,255,' + (1 - p) + ')' : 'rgba(88,214,208,' + (1 - p) + ')';
        ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.arc(sx, sy, tile * (0.4 + p * 2.6), 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(sx, sy, tile * (0.25 + p * 1.7), 0, Math.PI * 2); ctx.stroke();
      }
      if (run.shieldOn) {
        ctx.strokeStyle = 'rgba(88,214,208,.8)'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(sx, sy - tile * 0.06, tile * 0.52, 0, Math.PI * 2); ctx.stroke();
      }
      if (run.invuln > 0 && Math.floor(time * 14) % 2 === 0) ctx.globalAlpha = 0.45;
      MB.drawFigure(ctx, sx, sy, tile * 0.98, run.skin, run.player.dir, run.player.walk, time);
      ctx.globalAlpha = 1;
      // objective compass shimmer
      if (run.compassUntil > time && run.objectivePos) {
        const a = Math.atan2(run.objectivePos[1] - run.player.y, run.objectivePos[0] - run.player.x);
        ctx.save(); ctx.translate(sx, sy - tile * 0.78); ctx.rotate(a);
        ctx.fillStyle = '#58D6D0';
        ctx.beginPath(); ctx.moveTo(tile * 0.2, 0); ctx.lineTo(-tile * 0.1, -tile * 0.09);
        ctx.lineTo(-tile * 0.1, tile * 0.09); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    }
  }
  // markers
  run.markers.forEach(function (m) {
    const [sx, sy] = toScreen(m.x + 0.5, m.y + 0.5);
    ctx.fillStyle = m.color || '#E8C98A';
    ctx.beginPath();
    ctx.moveTo(sx, sy - tile * 0.34); ctx.lineTo(sx + tile * 0.16, sy - tile * 0.08);
    ctx.lineTo(sx, sy + tile * 0.18); ctx.lineTo(sx - tile * 0.16, sy - tile * 0.08);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#14101F'; ctx.font = 'bold ' + Math.round(tile * 0.26) + 'px Georgia,serif';
    ctx.textAlign = 'center'; ctx.fillText(m.label || '◆', sx, sy + tile * 0.02);
  });
  MB.Particles.draw(ctx, camX, camY, tile);
  // fog dimming: explored but not currently visible
  if (!run.revealAll) {
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const k = x + ',' + y;
      if (!explored.has(k) || run.visible.has(k)) continue;
      const [sx, sy] = toScreen(x, y);
      ctx.fillStyle = 'rgba(4,7,14,.17)';
      ctx.fillRect(sx, sy - tile * 0.34, tile + 1, tile * 1.34 + 1);
    }
  }
  // player light
  const [plx, ply] = toScreen(run.player.px + 0.5, run.player.py + 0.5);
  const lightR = tile * (run.viewRadius + 2.6);
  const lg = ctx.createRadialGradient(plx, ply, tile * 0.4, plx, ply, lightR);
  lg.addColorStop(0, echo ? 'rgba(156,124,255,.18)' : 'rgba(255,214,140,.22)');
  lg.addColorStop(0.7, 'rgba(0,0,0,0)');
  lg.addColorStop(1, 'rgba(2,4,10,.28)');
  ctx.fillStyle = lg; ctx.fillRect(0, 0, W, H);
  if (echo) { ctx.fillStyle = 'rgba(90,60,180,.09)'; ctx.fillRect(0, 0, W, H); }
  // scan ring
  if (run.scanUntil > time) {
    const p = 1 - (run.scanUntil - time) / 1.1;
    ctx.strokeStyle = 'rgba(88,214,208,' + (0.8 * (1 - p)) + ')'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(plx, ply, tile * (0.6 + p * run.scanRadius), 0, Math.PI * 2); ctx.stroke();
  }
  // vignette + danger pulse
  const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.42, W / 2, H / 2, Math.max(W, H) * 0.78);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.25)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if (run.dangerPulse > 0) {
    ctx.fillStyle = 'rgba(229,60,50,' + run.dangerPulse * 0.16 + ')';
    ctx.fillRect(0, 0, W, H);
  }
};

MB.RenderMinimap = function (canvas, run, layer, zoom, pan) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height, maze = run.maze, T = MB.TILE;
  ctx.fillStyle = '#0A0F18'; ctx.fillRect(0, 0, W, H);
  const base = Math.min(W / maze.w, H / maze.h) * (zoom || 1);
  const ox = (W - base * maze.w) / 2 + (pan ? pan.x : 0);
  const oy = (H - base * maze.h) / 2 + (pan ? pan.y : 0);
  const explored = run.explored[layer == null ? run.phase : layer];
  const world = run.world;
  for (let y = 0; y < maze.h; y++) for (let x = 0; x < maze.w; x++) {
    const k = x + ',' + y;
    if (!explored.has(k) && !run.revealAll) continue;
    const t = maze.grid[y][x];
    let col = null;
    if (t === T.WALL || t === T.SECRET) col = shade(world.wallTop, -52);
    else if (t === T.EXIT) col = '#FFE9B0';
    else if (t === T.DOOR) col = MB.SIGIL_COLORS[(maze.meta[k] || {}).sigil] || '#E0A458';
    else if (t === T.RUNE) col = run.runesLit.has(k) ? '#58D6D0' : '#9C7CFF';
    else if (t === T.PORTAL) col = '#58D6D0';
    else if (t === T.CHEST) col = run.chestsOpen.has(k) ? '#6A6558' : '#E8C98A';
    else if (t === T.ALTAR) col = '#FF8FA3';
    else if (t === T.TRAP) col = '#E56B65';
    else if (t === T.PHASE_WALL || t === T.PHASE_ROAD) col = '#9C7CFF';
    else if (t === T.ICE) col = '#BFE6FF';
    else if (t === T.WATER) col = '#3E8FC9';
    else if (t === T.PUSH) col = '#9BC47F';
    else if (t === T.ROTATE) col = '#B8A2FF';
    else col = shade(world.floor, 62);
    ctx.fillStyle = col;
    ctx.fillRect(ox + x * base, oy + y * base, Math.max(1, base - 0.4), Math.max(1, base - 0.4));
  }
  run.markers.forEach(function (m) {
    ctx.fillStyle = m.color || '#E8C98A';
    ctx.beginPath();
    ctx.arc(ox + (m.x + 0.5) * base, oy + (m.y + 0.5) * base, Math.max(2.4, base * 0.42), 0, Math.PI * 2);
    ctx.fill();
  });
  // exit marker if discovered
  const ek = maze.exit[0] + ',' + maze.exit[1];
  if (explored.has(ek)) {
    ctx.strokeStyle = '#FFE9B0'; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(ox + (maze.exit[0] + 0.5) * base, oy + (maze.exit[1] + 0.5) * base, Math.max(4, base * 0.8), 0, Math.PI * 2);
    ctx.stroke();
  }
  // player arrow
  const px = ox + (run.player.px + 0.5) * base, py = oy + (run.player.py + 0.5) * base;
  const a = Math.atan2(run.player.dir[1], run.player.dir[0]);
  ctx.save(); ctx.translate(px, py); ctx.rotate(a);
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath(); ctx.moveTo(base * 0.85, 0); ctx.lineTo(-base * 0.55, -base * 0.5);
  ctx.lineTo(-base * 0.3, 0); ctx.lineTo(-base * 0.55, base * 0.5); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#58D6D0'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = 'rgba(205,166,107,.5)'; ctx.lineWidth = 1;
  ctx.strokeRect(0.5, 0.5, W - 1, H - 1);
};

/* Lobby Atlas: rotating rings, eight world nodes, the Eternal Door. */
MB.RenderAtlas = function (canvas, save, hoverId, time, mouse) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const cx = W / 2, cy = H / 2 - 6;
  const R = Math.min(W, H) * 0.36;
  ctx.clearRect(0, 0, W, H);
  const par = mouse ? [(mouse.x / W - 0.5) * 14, (mouse.y / H - 0.5) * 10] : [0, 0];
  // starfield + nebula
  for (let i = 0; i < 130; i++) {
    const sx = MB.tileHash(i, 11, 77) * W + par[0] * (0.3 + MB.tileHash(i, 1, 77));
    const sy = MB.tileHash(i, 17, 77) * H + par[1] * (0.3 + MB.tileHash(i, 2, 77));
    ctx.globalAlpha = 0.16 + 0.5 * Math.abs(Math.sin(time * 0.8 + i * 1.7));
    ctx.fillStyle = i % 5 === 0 ? '#E8C98A' : '#BFD4EA';
    ctx.fillRect(sx, sy, i % 7 === 0 ? 2.4 : 1.5, i % 7 === 0 ? 2.4 : 1.5);
  }
  ctx.globalAlpha = 1;
  // rings
  [1.18, 1.0, 0.78, 0.52].forEach(function (rr2, ri) {
    ctx.strokeStyle = ri === 1 ? 'rgba(205,166,107,.65)' : 'rgba(120,150,190,.3)';
    ctx.lineWidth = ri === 1 ? 2 : 1.2;
    ctx.beginPath(); ctx.arc(cx + par[0] * 0.4, cy + par[1] * 0.4, R * rr2, 0, Math.PI * 2); ctx.stroke();
    // tick marks / runes on ring
    const ticks = 36 - ri * 6;
    for (let i = 0; i < ticks; i++) {
      const a = i / ticks * Math.PI * 2 + time * (ri % 2 ? -0.03 : 0.045) * (ri + 1);
      const r1 = R * rr2 - (i % 3 === 0 ? 7 : 3.5), r2 = R * rr2 + (i % 3 === 0 ? 7 : 3.5);
      ctx.strokeStyle = 'rgba(205,166,107,.5)';
      ctx.beginPath();
      ctx.moveTo(cx + par[0] * 0.4 + Math.cos(a) * r1, cy + par[1] * 0.4 + Math.sin(a) * r1);
      ctx.lineTo(cx + par[0] * 0.4 + Math.cos(a) * r2, cy + par[1] * 0.4 + Math.sin(a) * r2);
      ctx.stroke();
    }
  });
  const nodes = [];
  MB.WORLDS.forEach(function (w, i) {
    const a = -Math.PI / 2 + i * (Math.PI * 2 / MB.WORLDS.length) + Math.sin(time * 0.24 + i) * 0.012;
    const nx = cx + Math.cos(a) * R + par[0] * 0.7;
    const ny = cy + Math.sin(a) * R * 0.92 + par[1] * 0.7;
    nodes.push({ id: w.id, x: nx, y: ny, r: Math.min(W, H) * (MB.WORLDS.length > 4 ? 0.082 : 0.105), angle: a });
  });
  // connection lines
  nodes.forEach(function (n, i) {
    const w = MB.WORLDS[i];
    const grad = ctx.createLinearGradient(cx, cy, n.x, n.y);
    grad.addColorStop(0, 'rgba(232,201,138,.75)');
    grad.addColorStop(1, w.accent);
    ctx.strokeStyle = grad; ctx.lineWidth = 1.8; ctx.globalAlpha = 0.65;
    ctx.setLineDash([5, 6]); ctx.lineDashOffset = -time * 18;
    ctx.beginPath(); ctx.moveTo(cx + par[0] * 0.4, cy + par[1] * 0.4); ctx.lineTo(n.x, n.y); ctx.stroke();
    ctx.setLineDash([]); ctx.globalAlpha = 1;
    const next = nodes[(i + 1) % nodes.length];
    ctx.strokeStyle = 'rgba(120,150,190,.28)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(n.x, n.y);
    ctx.quadraticCurveTo(cx + par[0] * 0.4, cy + par[1] * 0.4, next.x, next.y); ctx.stroke();
  });
  // world nodes: miniature scene medallions
  nodes.forEach(function (n, i) {
    const w = MB.WORLDS[i];
    const unlocked = MB.worldUnlocked(save, w.id);
    const done = MB.LEVELS.filter(l => l.world === w.id && save.levels[l.id] && save.levels[l.id].stars > 0).length;
    const hover = hoverId === w.id;
    const r = n.r * (hover ? 1.12 : 1);
    ctx.save(); ctx.translate(n.x, n.y);
    const halo = ctx.createRadialGradient(0, 0, r * 0.4, 0, 0, r * 1.7);
    halo.addColorStop(0, w.accent + '66'); halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(0, 0, r * 1.7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.clip();
    const sky = ctx.createLinearGradient(0, -r, 0, r);
    sky.addColorStop(0, shade(w.floor, 26)); sky.addColorStop(1, w.fog);
    ctx.fillStyle = sky; ctx.fillRect(-r, -r, r * 2, r * 2);
    // mini maze silhouette
    ctx.fillStyle = w.wallTop;
    const cell = r * 0.24;
    for (let gy = 0; gy < 5; gy++) for (let gx = 0; gx < 5; gx++) {
      if (MB.tileHash(gx + i * 9, gy, 41) < 0.52)
        ctx.fillRect(-r * 0.62 + gx * cell, r * 0.08 + gy * cell * 0.62, cell - 2, cell * 0.62 - 2);
    }
    // landmark per world
    ctx.fillStyle = w.accent; ctx.strokeStyle = w.accent;
    if (w.id === 'verdant') {
      ctx.fillRect(-3, -r * 0.52, 6, r * 0.6);
      ctx.beginPath(); ctx.arc(0, -r * 0.6, r * 0.34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#B8E986'; ctx.beginPath(); ctx.arc(-r * 0.3, -r * 0.34, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(r * 0.36, -r * 0.2, 2.4, 0, Math.PI * 2); ctx.fill();
    } else if (w.id === 'clockwork') {
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, -r * 0.34, r * 0.3, 0, Math.PI * 2); ctx.stroke();
      for (let k = 0; k < 8; k++) {
        const a = k * Math.PI / 4 + time * 0.4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r * 0.3, -r * 0.34 + Math.sin(a) * r * 0.3);
        ctx.lineTo(Math.cos(a) * r * 0.42, -r * 0.34 + Math.sin(a) * r * 0.42); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(0, -r * 0.34); ctx.lineTo(0, -r * 0.56); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -r * 0.34); ctx.lineTo(r * 0.16, -r * 0.26); ctx.stroke();
    } else if (w.id === 'shadow') {
      for (let k = 0; k < 5; k++) {
        ctx.fillStyle = ['#5C4A8A', '#3A5A7A', '#7A3A4A', '#4A6B5A', '#6A5AC9'][k];
        ctx.fillRect(-r * 0.5 + k * r * 0.21, -r * 0.72, r * 0.17, r * 0.8);
      }
      ctx.fillStyle = '#EDE6D6';
      ctx.save(); ctx.rotate(Math.sin(time * 1.6) * 0.3);
      ctx.fillRect(r * 0.18, -r * 0.5, r * 0.2, r * 0.28); ctx.restore();
    } else if (w.id === 'frost') {
      ctx.fillStyle = '#DFF4FF';
      ctx.beginPath(); ctx.moveTo(-r * 0.5, r * 0.1); ctx.lineTo(-r * 0.16, -r * 0.66);
      ctx.lineTo(r * 0.12, -r * 0.2); ctx.lineTo(r * 0.3, -r * 0.52); ctx.lineTo(r * 0.52, r * 0.1);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#FFFFFF'; ctx.font = Math.round(r * 0.5) + 'px Georgia,serif';
      ctx.textAlign = 'center'; ctx.fillText('❄', r * 0.34, -r * 0.52);
    } else if (w.id === 'ember') {
      ctx.fillStyle = '#FF9A3C';
      ctx.beginPath(); ctx.moveTo(0, -r * 0.78);
      ctx.quadraticCurveTo(r * 0.42, -r * 0.2, r * 0.3, r * 0.08);
      ctx.quadraticCurveTo(0, r * 0.3, -r * 0.3, r * 0.08);
      ctx.quadraticCurveTo(-r * 0.42, -r * 0.2, 0, -r * 0.78); ctx.fill();
      ctx.fillStyle = '#FFE9B0';
      ctx.beginPath(); ctx.moveTo(0, -r * 0.36);
      ctx.quadraticCurveTo(r * 0.2, -r * 0.02, 0, r * 0.14);
      ctx.quadraticCurveTo(-r * 0.2, -r * 0.02, 0, -r * 0.36); ctx.fill();
    } else if (w.id === 'astral') {
      ctx.strokeStyle = '#B8A2FF'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, -r * 0.36, r * 0.34, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -r * 0.36, r * 0.56, r * 0.18, -0.3, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#FFE9B0';
      [[-0.44,-0.7],[0.4,-0.78],[0.52,-0.2],[-0.52,-0.26]].forEach(function (p) {
        ctx.beginPath(); ctx.arc(p[0] * r, p[1] * r, 3, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = '#9C7CFF'; ctx.beginPath(); ctx.arc(0, -r * 0.36, r * 0.13, 0, Math.PI * 2); ctx.fill();
    } else if (w.id === 'abyssal') {
      ctx.strokeStyle = '#3EC6B8'; ctx.lineWidth = 3;
      for (let k = -1; k <= 1; k++) {
        ctx.beginPath(); ctx.moveTo(k * r * 0.3, r * 0.12);
        ctx.quadraticCurveTo(k * r * 0.3 + Math.sin(time * 2 + k) * 6, -r * 0.3, k * r * 0.22, -r * 0.62);
        ctx.stroke();
      }
      ctx.fillStyle = '#FF8FA3';
      for (let k = 0; k < 6; k++) {
        const a2 = k * Math.PI / 3 + time * 0.5;
        ctx.beginPath(); ctx.arc(Math.cos(a2) * r * 0.2, -r * 0.52 + Math.sin(a2) * r * 0.2, r * 0.11, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#FFE9B0'; ctx.beginPath(); ctx.arc(0, -r * 0.52, r * 0.1, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(0, -r * 0.34, r * 0.52, r * 0.2, -0.35, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -r * 0.34, r * 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FF8FA3'; ctx.beginPath(); ctx.arc(r * 0.44, -r * 0.52, 4, 0, Math.PI * 2); ctx.fill();
    }
    if (!unlocked) { ctx.fillStyle = 'rgba(5,8,14,.62)'; ctx.fillRect(-r, -r, r * 2, r * 2); }
    ctx.restore();
    // frame + progress arc
    ctx.strokeStyle = hover ? '#FFE9B0' : '#CDA66B'; ctx.lineWidth = hover ? 3 : 2.2;
    ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(205,166,107,.35)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(n.x, n.y, r + 6, 0, Math.PI * 2); ctx.stroke();
    if (done > 0) {
      ctx.strokeStyle = w.accent; ctx.lineWidth = 4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(n.x, n.y, r + 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * done / 6); ctx.stroke();
    }
    const lx = n.x + Math.cos(n.angle) * (r + 20);
    const ly = Math.sin(n.angle) < -0.7 ? n.y + r + 16 : n.y + Math.sin(n.angle) * (r + 20);
    ctx.fillStyle = unlocked ? '#E5E9F0' : '#8496AA';
    ctx.font = '600 ' + Math.max(11, r * 0.3) + 'px Georgia,serif'; ctx.textAlign = 'center';
    ctx.fillText(w.name.replace('The ', ''), lx, ly + 4);
    ctx.fillStyle = w.accent; ctx.font = Math.max(10, r * 0.26) + 'px Georgia,serif';
    ctx.fillText(unlocked ? done + ' / 6 · ' + '★'.repeat(Math.min(3, done)) : '✦ Locked', lx, ly + 20);
    n.r = r;
  });
  // central Eternal Door
  ctx.save(); ctx.translate(cx + par[0] * 0.4, cy + par[1] * 0.4);
  const doorR = Math.min(W, H) * 0.115;
  const dg = ctx.createRadialGradient(0, 0, 2, 0, 0, doorR * 1.9);
  dg.addColorStop(0, 'rgba(255,233,176,.5)'); dg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = dg; ctx.beginPath(); ctx.arc(0, 0, doorR * 1.9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#141B2A';
  ctx.beginPath();
  ctx.moveTo(-doorR * 0.62, doorR); ctx.lineTo(-doorR * 0.62, -doorR * 0.3);
  ctx.quadraticCurveTo(0, -doorR * 1.25, doorR * 0.62, -doorR * 0.3);
  ctx.lineTo(doorR * 0.62, doorR); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#E8C98A'; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = 'rgba(232,201,138,.55)'; ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-doorR * 0.44, doorR); ctx.lineTo(-doorR * 0.44, -doorR * 0.26);
  ctx.quadraticCurveTo(0, -doorR * 1.02, doorR * 0.44, -doorR * 0.26);
  ctx.lineTo(doorR * 0.44, doorR); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -doorR * 0.92); ctx.lineTo(0, doorR); ctx.stroke();
  const shards = save.resources.shards || 0;
  for (let i = 0; i < MB.WORLDS.length; i++) {
    const a = -Math.PI / 2 + i * (Math.PI * 2 / MB.WORLDS.length) + time * 0.35;
    ctx.fillStyle = i < shards ? '#FFE9B0' : 'rgba(132,150,170,.5)';
    ctx.save(); ctx.translate(Math.cos(a) * doorR * 1.28, Math.sin(a) * doorR * 1.28); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(5, 0); ctx.lineTo(0, 8); ctx.lineTo(-5, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#FFE9B0'; ctx.font = '600 ' + Math.max(11, doorR * 0.32) + 'px Georgia,serif';
  ctx.textAlign = 'center'; ctx.fillText('THE ETERNAL DOOR', 0, doorR + 24);
  ctx.restore();
  MB._atlasNodes = nodes;
  return nodes;
};

MB.RenderPortrait = function (canvas, look, time) {
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, H * 0.42, 8, W / 2, H * 0.42, W * 0.62);
  g.addColorStop(0, (look.trim || '#CDA66B') + '33'); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(205,166,107,.5)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(W / 2, H * 0.46, W * 0.38, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([4, 6]); ctx.lineDashOffset = -(time || 0) * 12;
  ctx.beginPath(); ctx.arc(W / 2, H * 0.46, W * 0.44, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  MB.drawFigure(ctx, W / 2, H * 0.52, W * 0.78, look, [1, 0], (time || 0) * 0.35, time || 0);
};
