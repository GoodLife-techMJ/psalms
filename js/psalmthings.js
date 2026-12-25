// 詩篇的東西和常用的動作：高磐石、抬起來的城門、網羅、床、月亮的圓缺；影子一樣的野獸和人、把人從坑裡拉上來、站在高處
import { C, E, P, PLUG, X, paint, rng } from './art.js';

import { Actor, G, P2, R, bg, glow, later, lerp, onUpdate, people, play, tween, tweenEnv, wait } from './kit.js';
import { P as sparks } from './stagecraft.js';
import { SKY } from './skies.js';
import { pluck } from './audio.js';
import { noteOf } from './psaltery.js';
import { riverside } from './citadel.js';
import { home } from './town.js';
import { lieDown } from './handy.js';

const flat = { noInk: 1 }, WOOD = ['#3c2418', '#64402a', '#906440', '#bc9060'], ROCK = ['#4c4650', '#78707a', '#a49a9c', '#d0c6bc'], STONE = ['#6c5c4c', '#988468', '#c4b08c', '#ecdcb4'], GOLD = ['#7c4c10', '#b87c1c', '#e8b83c', '#fff0a4'], DARK = ['#0c0a10', '#1a161c', '#2a242c'], CLOTH = ['#54301c', '#8c5430', '#bc7c48', '#e4b078'], MOON = ['#8c94b8', '#c0c8e0', '#ecf0fa', '#ffffff'], ROPE = ['#6c5430', '#9c7c48', '#ccac70'], MUD = ['#2c1c14', '#4a3020', '#6c4a30', '#90684a'], TREE = ['#1c3a2c', '#2c5a3c', '#44804c', '#74ac5c'];
Object.assign(PLUG, {
  // 矮矮的木床，鋪著被褥
  cot: () => paint(82, 36, [C(8, 20, 8, 34, 3, 2.6, WOOD), C(74, 20, 74, 34, 3, 2.6, WOOD), P([[3, 18], [79, 18], [79, 26], [3, 26]], WOOD), P([[5, 9], [77, 9], [79, 19], [3, 19]], ['#7c8cac', '#a8b8d0', '#d4e0ec', '#ffffff']), P([[26, 8], [78, 8], [80, 23], [26, 23]], ['#2c3c6c', '#44589c', '#6c84c4', '#a4b8e8']), E(14, 9, 10, 5, ['#b8a888', '#dcd0b0', '#f8f0d8', '#ffffff'])]),
  // 網羅：0 鋪在地上、1 掛在兩根木樁中間
  huntnet: n => { const up = +n, W = 104, H = up ? 62 : 30, parts = []; if (up) parts.push(C(5, 60, 5, 4, 2.6, 2.2, WOOD), C(99, 60, 99, 4, 2.6, 2.2, WOOD)); const at = (u, v) => up ? [6 + u * 92, 8 + v * 46 + Math.sin(u * Math.PI) * 9 * (1 - v)] : [8 + u * 88 + (v - 0.5) * 12, 5 + v * 21]; for (let i = 0; i <= 12; i++) for (let k = 0; k < 6; k++) { parts.push(C(...at(i / 12, k / 6), ...at(Math.min(1, (i + 1) / 12), (k + 1) / 6), 0.75, 0.75, ROPE, flat), C(...at(i / 12, k / 6), ...at(Math.max(0, (i - 1) / 12), (k + 1) / 6), 0.75, 0.75, ROPE, flat)); } for (let i = 0; i < 12; i++) parts.push(C(...at(i / 12, 0), ...at((i + 1) / 12, 0), 1.3, 1.3, ROPE, flat), C(...at(i / 12, 1), ...at((i + 1) / 12, 1), 1.3, 1.3, ROPE, flat)); return paint(W, H, parts); },
  // 高高的磐石：上面是平的，可以站人
  highrock: n => { const W = 176, H = 92, random = rng(60 + (+n || 1)), parts = [P([[2, H], [12, 58], [24, 22], [40, 7], [138, 5], [154, 20], [166, 54], [174, H]], ROCK), P([[28, 18], [41, 7], [138, 5], [150, 16], [136, 21], [92, 19], [60, 23]], ['#a49a9c', '#d0c6bc', '#ece4d8', '#ffffff'], { ...flat, bias: 0.08 })]; for (let i = 0; i < 40; i++) { const x = 14 + random() * 146, y = 30 + random() * 58, w = 8 + random() * 20; parts.push(P([[x, y], [x + w, y - 3], [x + w - 3, y + 6], [x + 3, y + 8]], ROCK, { ...flat, bias: (random() - 0.55) * 0.4 })); } for (let i = 0; i < 5; i++) { let x = 26 + i * 27 + random() * 10, y = 24 + random() * 14; for (let k = 0; k < 3; k++) { const nx = x + (random() - 0.5) * 9, ny = y + 7 + random() * 9; parts.push(C(x, y, nx, ny, 0.8, 0.6, ['#4c4650'], flat)); x = nx; y = ny; } } return paint(W, H, parts); },
  // 永久的門戶：石頭的大門框，中間空的；門扇另外一張，會往上抬
  greatgate: () => { const W = 264, H = 196, random = rng(33), parts = []; for (const [a, b] of [[0, 78], [186, 264]]) { parts.push(P([[a, H], [a, 30], [b, 30], [b, H]], STONE)); for (let row = 0; row < 14; row++) for (let k = 0; k < 4; k++) { const x = a + k * 21 + (row % 2) * 9, y = 34 + row * 11.6; if (x + 18 > b) continue; parts.push(P([[x, y], [x + 18, y], [x + 18, y + 9], [x, y + 9]], STONE, { ...flat, bias: (random() - 0.5) * 0.26 })); } for (let x = a; x < b - 6; x += 15) parts.push(P([[x, 31], [x, 17], [x + 9, 17], [x + 9, 31]], STONE)); } parts.push(P([[66, 62], [66, 28], [198, 28], [198, 62]], STONE), P([[62, 34], [202, 34], [202, 44], [62, 44]], GOLD), P([[62, 24], [202, 24], [202, 31], [62, 31]], GOLD)); for (let i = 0; i < 9; i++) parts.push(E(74 + i * 14.6, 53, 4.6, 4.6, GOLD, flat), E(74 + i * 14.6, 53, 2, 2, ['#7c1c2c', '#c83c4c', '#ff8c8c'], flat)); for (const x of [74, 190]) parts.push(C(x, H, x, 62, 7, 7, STONE), E(x, 64, 11, 6, GOLD)); return paint(W, H, parts); },
  gateleaves: () => { const W = 114, H = 140, parts = []; for (const a of [0, 57]) { parts.push(P([[a, 0], [a + 57, 0], [a + 57, H], [a, H]], WOOD)); for (let i = 1; i < 5; i++) parts.push(C(a + i * 11.4, 2, a + i * 11.4, H - 2, 0.7, 0.7, ['#3c2418'], flat)); for (const y of [16, 56, 96, 128]) parts.push(P([[a + 2, y], [a + 55, y], [a + 55, y + 7], [a + 2, y + 7]], GOLD, flat)); for (const y of [19, 59, 99, 131]) for (let i = 0; i < 5; i++) parts.push(E(a + 7 + i * 11, y + 0.5, 2, 2, ['#fff0a4', '#ffffff'], flat)); } parts.push(C(57, 0, 57, H, 1.2, 1.2, DARK, flat)); return paint(W, H, parts); },
  // 月亮的圓缺：0 新月 … 4 滿月 … 7
  moonphase: n => { const k = (+n || 0) % 8, S = 40, list = [], shade = []; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const dx = (x + 0.5 - S / 2) / 17, dy = (y + 0.5 - S / 2) / 17, r = Math.hypot(dx, dy); if (r > 1) continue; const edge = Math.sqrt(1 - dy * dy), turn = k / 8 * Math.PI * 2, limit = Math.cos(turn) * edge, lit = k <= 4 ? dx > limit : dx < -limit; (lit ? list : shade).push([x, y]); } const spots = list.filter(([x, y]) => Math.hypot(x - 15, y - 14) < 3.4 || Math.hypot(x - 24, y - 23) < 4.2 || Math.hypot(x - 13, y - 26) < 2.4); return paint(S, S, [X(shade, '#2c3664'), X(list, '#fff8dc'), X(spots, '#dcd4c0')], { outline: false }); },
  // 新郎的帳棚：太陽從裡面出來
  suncanopy: () => paint(150, 84, [C(8, 82, 8, 26, 2.6, 2.4, GOLD), C(142, 82, 142, 26, 2.6, 2.4, GOLD), P([[2, 28], [26, 12], [75, 3], [124, 12], [148, 28], [136, 34], [112, 26], [75, 30], [38, 26], [14, 34]], ['#7c1c34', '#b83850', '#e87078', '#ffc0b0']), ...[14, 38, 62, 88, 112, 136].map((x, i) => E(x, 33 - Math.abs(i - 2.5) * 0.6, 3, 4, GOLD)), P([[4, 32], [14, 34], [18, 82], [4, 82]], ['#b87c3c', '#e0ac60', '#fce0a0']), P([[136, 34], [146, 32], [146, 82], [132, 82]], ['#b87c3c', '#e0ac60', '#fce0a0'])]),
  // 生命的泉源：石頭砌的泉口
  wellspring: () => paint(112, 54, [E(56, 38, 54, 15, STONE), E(56, 34, 45, 11, ['#1c5c84', '#2f8bb0', '#62bfd0', '#b8ecea']), E(56, 32, 26, 6, ['#62bfd0', '#b8ecea', '#ffffff'], flat), ...Array.from({ length: 13 }, (_, i) => E(6 + i * 8.4, 41 + Math.sin(i / 12 * Math.PI) * 8, 5.4, 4.6, STONE)), E(56, 28, 9, 6, ROCK), E(56, 25, 5, 3, ['#b8ecea', '#ffffff'], flat)]),
  // 香柏樹：0 站著、1 被震斷
  // 落光了葉子的樹
  baretree: n => { const W = 104, H = 116, random = rng(40 + (+n || 1) * 7), parts = [C(52, 114, 50, 66, 6.4, 4.4, WOOD), C(48, 114, 38, 115, 4, 2, WOOD), C(56, 114, 67, 115, 4, 2, WOOD)]; const grow = (x, y, angle, long, thick, left) => { const tx = x + Math.cos(angle) * long, ty = y + Math.sin(angle) * long; parts.push(C(x, y, tx, ty, thick, thick * 0.62, WOOD)); if (left) for (let i = 0; i < 2 + (random() < 0.4 ? 1 : 0); i++) grow(tx, ty, angle + (i - 0.5) * (0.62 + random() * 0.34), long * (0.66 + random() * 0.14), thick * 0.6, left - 1); }; [-2.3, -1.6, -0.86].forEach(angle => grow(50, 68, angle, 21, 3.5, 3)); return paint(W, H, parts); },
  lebanoncedar: n => { const broken = +n, W = 190, H = 176, random = rng(19), parts = [C(95, 174, 95, broken ? 104 : 26, 12, broken ? 9 : 4, WOOD)]; if (broken) { parts.push(P([[86, 106], [89, 88], [93, 100], [96, 82], [100, 98], [104, 90], [104, 108]], ['#906440', '#bc9060', '#e8c490'])); parts.push(C(104, 158, 182, 164, 7, 3, WOOD)); for (let i = 0; i < 9; i++) parts.push(E(132 + i * 6, 156 + (i % 3) * 5, 15 - i * 0.7, 6, TREE, { rot: 0.15 })); return paint(W, H, parts); } for (let layer = 0; layer < 7; layer++) { const y = 24 + layer * 18, wide = 22 + layer * 11; parts.push(C(95, y + 5, 95 - wide * 0.8, y + 3, 2.6, 1, WOOD), C(95, y + 5, 95 + wide * 0.8, y + 3, 2.6, 1, WOOD)); for (let i = 0; i < 6 + layer * 2; i++) { const t = (i + 0.5) / (6 + layer * 2) * 2 - 1; parts.push(E(95 + t * wide, y + Math.abs(t) * 3 + (random() - 0.5) * 3, 9 + random() * 4, 5 + random() * 1.5, TREE, { cn: [95, 80, 90, 80] })); } } return paint(W, H, parts); },
  // 爛泥：黏黏的一灘
  mire: () => { const random = rng(5), parts = [E(90, 22, 88, 19, MUD)]; for (let i = 0; i < 26; i++) parts.push(E(16 + random() * 148, 10 + random() * 22, 5 + random() * 13, 1.6 + random() * 3, MUD, { ...flat, bias: (random() - 0.5) * 0.5 })); for (let i = 0; i < 7; i++) { const x = 26 + random() * 128, y = 14 + random() * 14; parts.push(E(x, y, 4, 3, MUD), E(x - 1, y - 1, 1.2, 0.9, ['#c8a888'], flat)); } return paint(180, 44, parts); },
  // 攤開的大書卷
  openscroll: () => { const W = 168, H = 62, parts = [P([[14, 8], [154, 8], [154, 54], [14, 54]], ['#c4a878', '#e4cc9c', '#f8e8c4', '#fffaea']), C(12, 4, 12, 58, 7, 7, WOOD), C(156, 4, 156, 58, 7, 7, WOOD), E(12, 3, 4, 3, GOLD), E(156, 3, 4, 3, GOLD), E(12, 59, 4, 3, GOLD), E(156, 59, 4, 3, GOLD)]; for (let row = 0; row < 6; row++) for (let i = 0; i < 16; i++) if ((i * 7 + row * 5) % 9) parts.push(P([[27 + i * 7.4, 14 + row * 6.4], [32 + i * 7.4, 14 + row * 6.4], [32 + i * 7.4, 16.6 + row * 6.4], [27 + i * 7.4, 16.6 + row * 6.4]], ['#4c3420', '#6c4c30'], flat)); return paint(W, H, parts); },
  // 給受欺壓的人的高臺
  strongtower: () => { const W = 112, H = 208, random = rng(12), parts = [P([[16, H], [20, 40], [92, 40], [96, H]], STONE)]; for (let row = 0; row < 15; row++) for (let k = 0; k < 4; k++) { const x = 22 + k * 18 + (row % 2) * 8, y = 46 + row * 10.6; if (x + 15 > 92) continue; parts.push(P([[x, y], [x + 15, y], [x + 15, y + 8], [x, y + 8]], STONE, { ...flat, bias: (random() - 0.5) * 0.24 })); } parts.push(P([[10, 42], [10, 28], [102, 28], [102, 42]], STONE)); for (let x = 10; x < 100; x += 16) parts.push(P([[x, 29], [x, 15], [x + 10, 15], [x + 10, 29]], STONE)); parts.push(P([[44, H], [44, 172], [50, 160], [62, 160], [68, 172], [68, H]], DARK, flat), P([[50, 78], [50, 66], [54, 61], [58, 61], [62, 66], [62, 78]], ['#e8a840', '#ffd070', '#fff0b0'], flat), P([[50, 118], [50, 106], [54, 101], [58, 101], [62, 106], [62, 118]], ['#e8a840', '#ffd070', '#fff0b0'], flat), C(56, 15, 56, 1, 1, 1, WOOD), P([[57, 1], [76, 5], [57, 10]], ['#6c1420', '#a82c34', '#e0584c'], flat)); return paint(W, H, parts); },
  // 衣服被蟲蛀了：0 好的、1 都是洞
  mothcoat: n => { const parts = [P([[18, 6], [34, 2], [50, 6], [64, 18], [56, 28], [50, 24], [51, 62], [17, 62], [18, 24], [12, 28], [4, 18]], CLOTH), P([[29, 3], [39, 3], [34, 10]], DARK, flat), P([[17, 52], [51, 52], [51, 56], [17, 56]], ['#6c1420', '#a82c34', '#e0584c'], flat)]; if (+n) for (const [x, y, r] of [[26, 20, 3.4], [42, 30, 4.6], [28, 40, 5], [44, 47, 2.6], [22, 56, 3], [38, 14, 2.2], [10, 19, 2.4], [57, 20, 2.6]]) parts.push(E(x, y, r, r * 0.9, DARK, flat)); return paint(68, 64, parts); },
});

// ═════ 天色和小動作 ═════
export const skyTo = (name, seconds = 3, more = {}) => bg(tweenEnv({ ...SKY[name], ...more }, seconds));
export const poses = (group, pose, faceLeft = () => false) => group.forEach((person, index) => person.face(pose, faceLeft(index)));
// 走過來站成一排：以 centre 為中間
export const lineUp = (group, centre, spacing = 1.4, { z, then = 'up', left = false } = {}) => Promise.all(group.map((person, index) => { person.rest = [then, left]; return person.go(centre + (index - (group.length - 1) / 2) * spacing, z ?? person.p.z); }));
export const leaveTo = (group, distance, speed = 2.6) => group.forEach((person, index) => later(index * 0.1, () => { person.sp = speed; person.rest = ['side', distance < 0]; bg(person.go(person.p.x + distance, person.p.z)); }));
// 自己彈的一小段琴
export const tune = (notes = [0, 2, 4, 5, 7, 5, 4], gap = 0.24, loud = 0.8) => notes.forEach((note, index) => pluck(noteOf(note, 10, 57, 9), { after: index * gap, loud }));

// ═════ 影子一樣的惡人和野獸 ═════
const SHADE = '#6c6880';
export function shades(list, { colour = SHADE, hidden = false } = {}) { const group = people(list.map(([kind, x, z, garb = 'dim', scale = 1]) => [kind, x, z, garb, scale]), hidden ? { birth: 0.001 } : {}); group.forEach(person => person.a.mat.color.set(colour)); group.appear = (seconds = 1) => group.forEach((person, index) => later(index * 0.15, () => bg(person.a.birth(seconds)))); return group; }
export function shadeBeasts(kind, spots, { colour = '#1c1830', scale = 1, prowl = 0.5 } = {}) {
  const pack = spots.map(([x, z = -2.4], index) => { const beast = new Actor('beast:' + kind, x, z, { scale, shadow: false, fps: 6 }); beast.mat.color.set(colour); beast.home = x; beast.gone = false; beast.phase = index * 1.9; return beast; }), state = { near: 0, centre: spots.reduce((sum, [x]) => sum + x, 0) / spots.length };
  onUpdate(dt => pack.forEach(beast => { if (beast.gone) return; const side = beast.home < state.centre ? -1 : 1, x = lerp(beast.home, state.centre + side * 1.5, state.near) + Math.sin(G.time * 0.9 + beast.phase) * prowl; beast.anim = true; beast.flip = side > 0; beast.p.x = x; beast.frame(dt); }));
  pack.closeIn = (value = 0.6, seconds = 3) => { const from = state.near; return bg(tween(seconds, t => { state.near = lerp(from, value, t); })); };
  pack.flee = (distance = 9, seconds = 2) => { play('wind'); pack.forEach(beast => { beast.gone = true; const from = beast.p.x, side = from < state.centre ? -1 : 1; beast.flip = side < 0; bg(tween(seconds, t => { beast.p.x = from + side * distance * t * t; beast.u.uBirth.value = Math.max(0.001, 1 - Math.max(0, t - 0.55) * 2.2); beast.anim = true; beast.frame(1 / 60); }).then(() => { beast.mesh.visible = false; })); }); }; return pack;
}

// ═════ 高處、坑裡 ═════
// 讓一個人站在指定的高度；.to(高度, 幾秒) 可以升上去、降下來
export function heightOf(person, height) { const state = { y: height }; onUpdate(() => { person.p.y = state.y; }); state.to = (value, seconds = 2) => { const from = state.y; return bg(tween(seconds, t => { state.y = lerp(from, value, t * t * (3 - 2 * t)); })); }; return state; }
export function highRock(x, z = -2.6, { scale = 0.8, kind = 1 } = {}) { const rock = new Actor('highrock:' + kind, x, z, { scale, sink: 0.12 }); rock.top = rock.p.y + (92 - 12) / 16 * scale - 0.1; return rock; }
// 坑和坑裡的人：person 一開始只露出上半身。.lift() 把他拉上來
export function pitWith(x, person, { z = -0.8, scale = 1.16, art = 'pit', deep = 1.15 } = {}) { const pit = new Actor(art, x, z, { scale, shadow: false, y: 0.62 }), height = heightOf(person, 0.75 - deep); person.p.x = x; person.p.z = z - 0.12; return { pit, height, async lift(seconds = 2.4, away = 2.4) { play('light'); height.to(1.5, seconds * 0.7); await wait(seconds * 0.7); person.p.z = z + 0.5; const from = person.p.x; bg(tween(seconds * 0.3, t => { person.p.x = from + away * t; })); await height.to(0.75, seconds * 0.3); } }; }

// ═════ 會抬起來的城門 ═════
export function risingGate(centre, { z = -4, scale = P2() ? 0.62 : 0.72 } = {}) {
  const gate = new Actor('greatgate', centre, z, { scale }), leaves = new Actor('gateleaves', centre, z - 0.14, { scale: scale * 0.98, shadow: false }), home = leaves.p.y, tall = 134 / 16 * scale; return { gate, leaves, lift(share = 1, seconds = 3) { const from = leaves.p.y; play('rumble'); play('creak'); return bg(tween(seconds, t => { leaves.p.y = lerp(from, home + tall * share, t); })); } };
}

// ═════ 一片水：床、人、船都可以浮在上面 ═════
export const wideWater = (sky = SKY.night, options = {}) => riverside({ ...sky, place: 'opensea', refl: 0.7 }, { mood: 'still', wide: 80, near: -2.5, place: 'opensea', reeds: 0, grass: 40, ...options });
export function afloat(thing, { y = 0, rock = 0.05 } = {}) { const state = { y, on: 1 }; onUpdate(() => { thing.p.y = state.y + Math.sin(G.time * 1.1 + thing.p.x) * 0.07 * state.on; if (thing.mesh) thing.mesh.rotation.z = Math.sin(G.time * 0.9 + thing.p.x) * rock * state.on; }); return state; }

// 月亮一個月一個月地圓了又缺
export function moonPhases(x, y, { z = -12, scale = P2() ? 1.5 : 1.3 } = {}) { const moon = new Actor('moonphase:4', x, z, { y, scale, sink: 0, shadow: false }); moon.u.uLit.value = 0.7; moon.pass = async (rounds = 2, each = 0.34) => { for (let i = 1; i <= rounds * 8; i++) { moon.setArt('moonphase:' + (4 + i) % 8); play(i % 8 === 0 ? 'star' : 'step'); await wait(each); } }; return moon; }

// 射箭：一支一支飛過去
export function volley(from, to, count = 3, { gap = 0.3, seconds = 0.8, high = 1.4 } = {}) { for (let i = 0; i < count; i++) later(i * gap, () => { const arrow = new Actor('arrow', from[0], from[2], { y: from[1], scale: 0.5, sink: 0, shadow: false, flip: to[0] < from[0] }); arrow.u.uFlip.value = to[0] < from[0] ? 1 : 0; play('wind'); let x = from[0], y = from[1]; bg(tween(seconds, t => { const nx = lerp(from[0], to[0], t), ny = lerp(from[1], to[1], t) + Math.sin(t * Math.PI) * high; arrow.mesh.rotation.z = Math.atan2(ny - y, nx - x) + (to[0] < from[0] ? Math.PI : 0); arrow.p.set(nx, ny, lerp(from[2], to[2], t)); x = nx; y = ny; }, t => t).then(() => { play('thud'); later(1.6, () => arrow.remove()); })); }); }
// 一隻鳥飛過去
export function birdFlight(from, to, { kind = 'dove', seconds = 4, scale = 1, high = 1 } = {}) { const bird = new Actor('sky:' + kind, from[0], from[2], { y: from[1], scale, anim: true, fps: 10, sink: 0, shadow: false, flip: to[0] < from[0] }); onUpdate(dt => bird.frame(dt)); bird.done = bg(tween(seconds, t => { bird.p.set(lerp(from[0], to[0], t), lerp(from[1], to[1], t) + Math.sin(t * Math.PI) * high, lerp(from[2], to[2], t)); }, t => t)); return bird; }
// 水從泉口湧出來
export function gush(x, z = -1.4, { y = 1.9, strength = 1 } = {}) { const spring = { k: 0 }; onUpdate(dt => { for (let n = 60 * strength * spring.k * dt; n > 0; n--) if (R() < n) sparks().emit({ x: x + (R() - 0.5) * 0.3, y, z: z + 0.2, vx: (R() - 0.5) * 1.8, vy: 2.6 + R() * 1.6, g: 5.4, life: 1.2, size: 0.07 + R() * 0.05, color: ['#b8ecff', '#7cd0f0', '#ffffff'][R() * 3 | 0], bright: 1.2 }); }); spring.open = (value = 1, seconds = 1.5) => { play('splash'); const from = spring.k; return bg(tween(seconds, t => { spring.k = lerp(from, value, t); })); }; return spring; }
// 眼淚、灰塵慢慢往下掉
export const tears = (person, seconds = 5, rate = 9) => { let left = seconds; onUpdate(dt => { left -= dt; if (left < 0 || R() > dt * rate) return; sparks().emit({ x: person.p.x + (R() - 0.5) * 0.5, y: person.p.y + 1.35, z: person.p.z + 0.35, vy: -0.4, g: 1.4, life: 1.5, size: 0.06, color: '#a8d8ff', bright: 1.4 }); }); };

// ═════ 夜裡的房間：一張床、一盞燈 ═════
export function nightRoom(centre, { mood = 'strings', bed = 1.4, lamp = -1.5, dim = 1, bright = 20, extras = true } = {}) {
  home({ hemiI: 0.74 * dim, keyI: 0.62 * dim }, { centre, table: false, family: false, mood, door: 22, lamps: [] }); const cot = bed === null ? null : new Actor('cot', centre + bed, -1.9, { scale: 0.8 }), flame = { k: 1 }; new Actor('lampstool', centre + lamp, -1.8, { scale: 0.62 }); glow(centre + lamp, 2.4, -0.3, () => flame.k, { c: '#ffbe70', dist: 12, k: bright });
  if (extras) { new Actor('waterjars', centre + 5, -2.8, { scale: 0.7 }); new Actor('woodchest', centre - 4, -2.8, { scale: 0.7 }); } flame.to = (value, seconds = 2) => { const from = flame.k; return bg(tween(seconds, t => { flame.k = lerp(from, value, t); })); }; return { cot, flame };
}
// 躺在床上、坐在床邊
export function layOn(person, cot, { headLeft = true } = {}) { lieDown(person, { headLeft }); const spot = () => person.bed?.p.set(cot.p.x - 0.1, cot.p.y + 0.62, cot.p.z + 0.1); spot(); onUpdate(spot); return person; }
export function sitOn(person, cot) { person.wake?.('sit'); person.p.x = cot.p.x; person.p.z = cot.p.z + 0.12; person.face('sit'); const state = { on: true }; onUpdate(() => { if (state.on) person.p.y = cot.p.y + 0.62; }); return state; }
