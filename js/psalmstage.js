// 卷二的東西和常用的景：鍍銀的鴿子、裂開的地、快手筆、有河流過的城、下雪、用光畫的翅膀、溝裡的水
import { C, E, P, PLUG, paint, rng } from './art.js';
import { Actor, G, P2, R, bg, later, lerp, onUpdate, play, tween } from './kit.js';
import { P as sparks } from './stagecraft.js';
import { way, zionAfar } from './psalmland.js';
import { farLights } from './battle.js';

const WOOD = ['#3c2418', '#64402a', '#906440', '#c09464'], PAPER = ['#a88050', '#d8b880', '#f0dcac', '#fff6dc'], SILVER = ['#5c6c80', '#94a8bc', '#ccdae6', '#ffffff'], GOLD = ['#7c4c10', '#b87c1c', '#e8b83c', '#fff0a4'], STONE = ['#6c5844', '#9c8464', '#c8ac84', '#ecd8b0'], flat = { noInk: 1 };
Object.assign(PLUG, {
  // 鴿子的翅膀鍍白銀，翎毛鍍黃金（詩 68:13）
  silverdove: () => { const parts = []; for (const side of [-1, 1]) { for (let i = 0; i < 7; i++) { const t = i / 6, x = 48 + side * (14 + t * 30), y = 26 - Math.sin(t * 2.4) * 15 + t * 8; parts.push(C(48 + side * 6, 27, x, y + 9, 3.6 - t * 1.4, 1.6, i > 4 ? GOLD : SILVER, flat)); } parts.push(C(48 + side * 5, 25, 48 + side * 40, 15, 3.4, 1.4, SILVER)); for (let i = 0; i < 4; i++) parts.push(C(48 + side * (24 + i * 5), 17 + i, 48 + side * (27 + i * 5.4), 31 - i * 2, 1.8, 0.9, GOLD, flat)); } parts.push(E(48, 29, 6.4, 9, SILVER), P([[43, 35], [53, 35], [57, 49], [48, 46], [39, 49]], GOLD), E(48, 18, 4.6, 4.4, SILVER), C(48, 20.6, 48, 23.4, 1.3, 0.6, GOLD, flat)); return paint(96, 52, parts); },
  // 地裂開的口子
  groundcrack: () => { const random = rng(23), points = [], under = []; for (let i = 0; i <= 14; i++) { const x = 4 + i * 12, middle = 14 + (random() - 0.5) * 8, half = Math.sin(i / 14 * Math.PI) * 7 + 0.6; points.push([x, middle - half]); under.unshift([x, middle + half]); } const edge = points.concat(under); return paint(176, 28, [P(edge.map(([x, y]) => [x, y + 1.6]), ['#8c6c4c', '#b8946c', '#d8b88c'], flat), P(edge, ['#0c0608', '#1c1014', '#2c1a1c'], flat)]); },
  // 寫字的矮桌：攤開的書卷、墨盒和蘆葦筆
  writingtable: () => paint(92, 50, [P([[6, 26], [86, 26], [90, 33], [2, 33]], WOOD), C(12, 33, 10, 48, 2.6, 2.2, WOOD), C(80, 33, 82, 48, 2.6, 2.2, WOOD), P([[18, 17], [68, 17], [72, 27], [14, 27]], PAPER), E(16, 22, 3, 5.4, PAPER), E(70, 22, 3, 5.4, PAPER), ...[0, 1, 2].map(i => C(24, 19.6 + i * 2.5, 50 + i * 4, 19.6 + i * 2.5, 0.6, 0.6, ['#4c3020', '#5c3c28'], flat)), E(80, 23, 4, 3.4, ['#241c1c', '#443838', '#6c5c58']), C(58, 23, 72, 3, 1, 1.6, ['#8c7430', '#bca04c', '#e8d480'])]),
  // 一叢長出來的青草
  meadowtuft: n => { const random = rng(60 + (+n || 1)), blades = []; for (let i = 0; i < 15; i++) { const x = 4 + i * 2.4 + random() * 1.4, high = 8 + random() * 12, lean = (random() - 0.5) * 7; blades.push(C(x, 23, x + lean, 23 - high, 1.1, 0.5, [['#24582c', '#3c8438', '#68b044', '#a4d868'], ['#2c6430', '#4c9440', '#80bc4c', '#b8e078']][i % 2], flat)); } return paint(44, 24, blades); },
  // 歪斜的牆
  leaningwall: () => { const parts = [], random = rng(11); for (let row = 0; row < 7; row++) for (let i = 0; i < 6; i++) { const lean = (6 - row) * 3.4, x = 6 + i * 13 + (row % 2) * 6 + lean, y = 66 - (6 - row) * 9; if (row === 0 && i > 3) continue; parts.push(P([[x, y], [x + 12, y - 0.6], [x + 11, y + 8], [x - 1, y + 8.4]], STONE, { ...flat, bias: (random() - 0.5) * 0.3 })); } parts.push(C(20, 74, 92, 74, 1, 1, STONE)); return paint(116, 78, parts); },
});

// 有城牆、有河的城：水從山上流下來，分成幾條（詩 46:4）
export function cityWithRiver(x, z = -9, { scale = P2() ? 0.62 : 0.84, river = true } = {}) {
  const hill = zionAfar(x, z, { y: 0.4, scale }), streams = river ? [[0, 0], [-1, 1], [1, 1]].map(([side, order]) => way(t => [x + side * (Math.max(0, t - 0.28) * (P2() ? 5.4 : 9)) + Math.sin(t * 9 + side) * 0.24, z + 0.8 + t * (-z + 0.4)], { wide: order ? 0.9 : 1.3, colour: '#2c74b0', gold: '#c8f4ff', shown: 0, y: 0.03 + order * 0.01 })) : [];
  return { hill, streams, flow(seconds = 3) { play('splash'); streams.forEach((stream, index) => later(index * 0.5, () => { bg(stream.unroll(1, seconds)); bg(stream.lit(0.55, seconds)); })); } };
}
// 雪：一片一片慢慢飄。.fall(多大)
export function snowfall({ width = 26, centre = 10.4, high = P2() ? 19 : 11 } = {}) {
  const snow = { k: 0 }; onUpdate(dt => { for (let n = (P2() ? 110 : 100) * snow.k * dt; n > R(); n--) sparks().emit({ x: centre + (R() - 0.5) * width, y: high, z: -9 + R() * 10, vx: 0.5 + R() * 0.5, vy: -1.7 - R() * 0.8, life: P2() ? 11 : 6.4, size: 0.07 + R() * 0.07, color: '#ffffff', bright: 1, solid: 0.9, sw: 0.8 }); });
  snow.fall = (value, seconds = 2) => { const from = snow.k; return bg(tween(seconds, t => { snow.k = lerp(from, value, t); })); }; return snow;
}
// 「在你翅膀的蔭下」：只用一道一道的光弧從上面罩下來，不畫鳥也不畫上帝
export function wingsOfLight(x, z = -1.2, { wide = P2() ? 3.6 : 5, high = 4.4, seconds = 2, colour = '#ffe6b0' } = {}) {
  const lamps = farLights(900), feathers = 9, stroke = (points, late, size) => { for (let i = 0; i <= points.length - 1; i++) lamps.add(points[i][0], points[i][1], z, colour, G.time + late + i * 0.012, size * (1 - i / points.length * 0.4)); };
  for (const side of [-1, 1]) { const edge = t => [x + side * (0.3 + t * wide), high + Math.sin(t * Math.PI * 0.8) * 0.9 - t * t * 1.5]; stroke(Array.from({ length: 40 }, (_, i) => edge(i / 39)), 0, 0.17); // 上面那一道邊，再從邊上垂下一根一根的羽
    for (let n = 0; n < feathers; n++) { const t = (n + 0.6) / feathers, [fx, fy] = edge(t), long = (fy - 1) * (0.72 + 0.28 * t), lean = side * (0.12 + t * 0.5); stroke(Array.from({ length: 26 }, (_, i) => { const q = i / 25; return [fx + lean * q * q * 1.2, fy - long * q]; }), 0.4 + t * seconds * 0.6, 0.13); } }
  const wings = { lamps, dim: (value, time = 1) => { const from = lamps.u.k.value; return bg(tween(time, t => { lamps.u.k.value = lerp(from, value, t); })); } }; play('wind'); return wings;
}
// 地裂開：.open() 口子張開，.heal() 合起來
export function crackInGround(x, z = 0.1, { scale = P2() ? 0.62 : 0.9 } = {}) {
  const crack = new Actor('groundcrack', x, z, { y: 0.62, scale, shadow: false, birth: 1 }); crack.mesh.scale.y = 0.01; crack.mesh.visible = false;
  const move = (to, seconds) => { const from = crack.mesh.scale.y; crack.mesh.visible = true; return bg(tween(seconds, t => { crack.mesh.scale.y = Math.max(0.01, lerp(from, to, t)); }).then(() => { crack.mesh.visible = to > 0.05; })); };
  return { crack, open: (seconds = 1.4) => { play('crack'); play('rumble'); return move(0.72, seconds); }, heal: (seconds = 2) => { play('light'); return move(0.01, seconds); } };
}
// 犁溝：一條一條的溝，.fill() 有水亮起來
export function furrows(centre, { rows = 5, wide = P2() ? 9 : 18, z0 = -4.4, gap = 0.85 } = {}) {
  const lines = Array.from({ length: rows }, (_, row) => way(t => [centre - wide / 2 + wide * t, z0 + row * gap + Math.sin(t * 7 + row) * 0.05], { wide: 0.36, colour: '#5c3c24', gold: '#7cc4e8', y: 0.03 })); return { lines, fill: (value = 0.8, seconds = 2) => lines.forEach((line, index) => later(index * 0.24, () => bg(line.lit(value, seconds)))) };
}
