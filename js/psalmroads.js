// 卷五的東西和景：希伯來文的二十二個字母、走上耶路撒冷的一家人、一盞一盞亮起來的燈、基達的黑帳棚、睡在母親懷裡的孩子、香爐、掛在柳樹上的琴
import { C, E, P, PLUG, paint } from './art.js';
import { Actor, G, P2, bg, glint, later, onUpdate, people, play, tween } from './kit.js';
import { holding } from './actors.js';
import { loadedDonkey } from './handy.js';
import { strings } from './psaltery.js';

const flat = { noInk: 1 }, GOLD = ['#9c6414', '#d89c2c', '#ffd868', '#fff4b8'], HAIR = ['#14100e', '#28201c', '#40342c', '#5c4c40'], SKIN = ['#8c5434', '#c08050', '#e0a878'], BRONZE = ['#5c3414', '#9c6424', '#d0943c', '#f0c878'], CLOTH = ['#a88c68', '#d0b890', '#ece0c0', '#fffae8'];
// 二十二個字母的點陣，照詩篇第一百一十九篇的順序（從 א 到 ת）
const LETTERS = [
  '........./........./........./###...###/####..###/.###..###/..###.##./.#######./#######../###.###../###..###./###..####/........./........./........./.........',
  '........./........./........./######.../#######../....###../.....##../.....##../.....##../.....##../#########/#########/........./........./........./.........',
  '....../....../....../####../#####./..###./...##./...##./..###./..###./######/##.###/....../....../....../......',
  '......../......../......../########/########/....###./....###./....###./....###./....###./....###./....###./......../......../......../........',
  '......../......../......../######../########/.....###/.#...###/##...###/##...###/##...###/##...###/##...###/......../......../......../........',
  '../../../##/##/##/##/##/##/##/##/##/../../../..',
  '...../...../...../#####/#####/.###./.##../.##../.##../.##../.##../.##../...../...../...../.....',
  '......../......../......../######../########/##...###/##...###/##...###/##...###/##...###/##...###/##...###/......../......../......../........',
  '........./........./........./##..###../##..####./##...###./##....###/##....###/##....###/###..###./########./.######../........./........./........./.........',
  '.../.../.../###/###/###/###/###/##./.../.../.../.../.../.../...',
  '......../......../......../#####.../#######./....###./.....###/.....###/.....###/....###./#######./#####.../......../......../......../........',
  '###...../###...../###...../########/########/.....##./....###./....###./...###../...###../..###.../..###.../......../......../......../........',
  '........../........../........../###.####../.########./.####..###/.###...###/.###...###/.###...###/.###...###/.###.#####/.##..#####/........../........../........../..........',
  '...../...../...../####./#####/..###/..###/..###/..###/..###/#####/#####/...../...../...../.....',
  '........./........./........./#######../########./##...###./##....###/##....###/##....###/###..###./########./..#####../........./........./........./.........',
  '........./........./........./###...###/###...###/###...###/.###..###/.###..###/.###.###./..######./.#####.../####...../##......./........./........./.........',
  '......../......../......../######../#######./##...###/##...###/###..###/###..###/.....###/#######./######../......../......../......../........',
  '........./........./........./###...###/.###..###/.###..###/..######./...#####./...####../....###../########./########./........./........./........./.........',
  '........./........./........./#########/#########/......###/.#....##./##...###./##...###./##..###../##..###../##..###../##......./##......./##......./##.......',
  '......../......../......../######../#######./....###./.....###/.....###/.....###/.....###/.....###/.....###/......../......../......../........',
  '............./............./............./###..###..###/###..###..###/.###.###.###./.######..###./.#####...###./.###....###../.###...####../.#########.../.#######...../............./............./............./.............',
  '........../........../........../########../#########./..###..###/..###..###/..###..###/..###..###/..###..###/####...###/####...###/........../........../........../..........',
];
const CELL = 3; // 一點畫成 3×3 個像素
const blocks = (rows, left, top) => rows.flatMap((row, y) => [...row.matchAll(/#+/g)].map(run => { const x0 = left + run.index * CELL, x1 = x0 + run[0].length * CELL, y0 = top + y * CELL; return P([[x0, y0], [x1, y0], [x1, y0 + CELL], [x0, y0 + CELL]], y < 6 ? GOLD.slice(2) : GOLD.slice(1), flat); }));
Object.assign(PLUG, {
  // 深藍色的牌子上一個金色的字，白天、夜裡、屋裡都看得清楚
  letter: index => { const rows = LETTERS[+index || 0].split('/'), plate = 58, left = Math.round((plate - rows[0].length * CELL) / 2); return paint(plate, plate, [P([[6, 1], [52, 1], [57, 6], [57, 52], [52, 57], [6, 57], [1, 52], [1, 6]], GOLD), P([[7, 4], [51, 4], [54, 7], [54, 51], [51, 54], [7, 54], [4, 51], [4, 7]], ['#141838', '#1c2450', '#28346c'], flat), ...blocks(rows, left, +index === 18 ? 3 : 6)]); },
  // 還沒亮的燈（0）和亮著的燈（1）
  skylamp: lit => { const on = lit === '1', glass = on ? ['#e89838', '#ffd068', '#fff4b8'] : ['#2c2c48', '#404064', '#585880']; return paint(14, 20, [C(7, 0, 7, 4, 0.7, 0.7, BRONZE, flat), P([[4, 4], [10, 4], [12, 7], [2, 7]], BRONZE), E(7, 11.4, 4.6, 5, glass), ...(on ? [E(7, 11.6, 2, 2.8, ['#ffffff', '#ffffff'], flat)] : []), P([[4, 16], [10, 16], [9, 19], [5, 19]], BRONZE)]); },
  // 基達的黑帳棚（詩 120:5）：黑山羊毛織的，很低、很寬
  goattent: () => paint(116, 52, [P([[4, 50], [14, 26], [34, 14], [58, 8], [82, 14], [102, 26], [112, 50]], HAIR), P([[46, 50], [52, 22], [64, 22], [70, 50]], ['#080606', '#100c0a', '#1c1614'], flat), ...[14, 34, 58, 82, 102].map((x, i) => C(x, [26, 14, 8, 14, 26][i], x, [22, 9, 2, 9, 22][i], 0.9, 0.7, ['#64402a', '#906440'], flat)), ...[22, 30, 86, 94].map(x => C(x, 48, x + (x < 58 ? 5 : -5), 26, 0.6, 0.6, ['#5c4c40', '#74604e'], flat)), C(4, 50, -6, 52, 0.6, 0.6, ['#906440', '#b88c5c'], flat)]),
  // 斷過奶的孩子，靠在母親懷裡睡著了（詩 131:2）
  sleepingchild: () => paint(24, 16, [E(13, 10, 9, 5, CLOTH), E(5.4, 7, 4.4, 4.2, SKIN), P([[1, 6], [3, 2], [8, 2], [9, 6], [5, 4.4]], ['#2c1c14', '#4c3424', '#64462e'], flat), C(3.4, 7.6, 5.4, 8, 0.4, 0.4, ['#4c2818', '#5c3420'], flat), C(10, 8, 19, 7, 0.6, 0.6, [CLOTH[0], CLOTH[1]], flat)]),
  // 香爐（詩 141:2）
  censer: () => paint(26, 30, [C(13, 1, 5, 14, 0.5, 0.5, GOLD, flat), C(13, 1, 21, 14, 0.5, 0.5, GOLD, flat), C(13, 1, 13, 9, 0.5, 0.5, GOLD, flat), P([[5, 14], [9, 9], [17, 9], [21, 14]], GOLD), E(13, 18, 8.6, 6, GOLD), E(13, 15.4, 6.4, 1.7, ['#c83c1c', '#ff8c3c', '#ffd070'], flat), P([[9, 23], [17, 23], [19, 28], [7, 28]], GOLD)]),
});

// 固定的亂數：同一個號碼永遠得到同一個 0～1 的數，排星星和燈的時候不會排成一條一條
export const dice = n => { const value = Math.sin(n * 12.9898) * 43758.5453; return value - Math.floor(value); };

// 天上亮起一個字母：.show() 出現，.fade() 隱去
export function letterInTheSky(index, { x = 10.4, y = P2() ? 8 : 5.2, z = -7, scale = P2() ? 0.62 : 0.72 } = {}) {
  const letter = new Actor('letter:' + index, x, z, { y, scale, sink: 0, shadow: false, birth: 0.001 }); letter.u.uLit.value = 0.42; onUpdate(() => { letter.p.y = y + Math.sin(G.time * 0.9) * 0.08; });
  return { letter, show(seconds = 1.4) { play('star'); play('chime'); for (let i = 0; i < 5; i++) later(i * seconds / 5, () => glint(x + (i - 2) * 0.4, y + 1.2, z + 0.2, '#ffe2a0', 12)); return bg(letter.birth(seconds)); }, fade: (seconds = 1) => bg(tween(seconds, t => { letter.u.uBirth.value = Math.max(0.001, 1 - t); })) };
}

// 走上耶路撒冷過節的一家人（詩 120–134）：祖父、父親、母親、兒子、女兒，還有一頭馱東西的驢
export function household(x, { spacing = P2() ? 1.02 : 1.2, z = -0.7, donkey = !P2(), speed = 2.6, facing = 'side' } = {}) {
  const family = people([['elder', 'wool', 1], ['father', 'ochre', 1], ['mother', 'teal', 1], ['boy', 'clay', 0.74], ['girl', 'rose', 0.7]].map(([kind, garb, scale], index) => [kind, x + index * spacing, z - index % 2 * 0.16, garb, scale]), { sp: speed }), [grandfather, father, mother, son, daughter] = family;
  family.forEach(person => person.face(facing)); holding(grandfather, 'staff', { dx: 0.46, dy: 0, scale: 0.88 }); Object.assign(family, { grandfather, father, mother, son, daughter, donkey: donkey ? loadedDonkey(x - spacing * 1.7, z - 0.6, { speed }) : null }); return family;
}

// 一串燈，先亮 lit 盞；每叫一次 .next() 就多亮一盞（詩 136 有二十六節）
export function lampString(lit = 0, { total = 26, centre = 10.4, z = -5, rows = P2() ? 2 : 1, wide = P2() ? 8.6 : 17.4, top = P2() ? 9.2 : 7, scale = P2() ? 0.62 : 0.66 } = {}) {
  const each = Math.ceil(total / rows), lamps = Array.from({ length: total }, (_, index) => { const row = Math.floor(index / each), t = (index % each) / (each - 1), sag = Math.sin(t * Math.PI) * 0.7, lamp = new Actor('skylamp:' + (index < lit ? 1 : 0), centre - wide / 2 + t * wide, z + row * 0.1, { y: top - row * 1.3 - sag, scale, sink: 0, shadow: false }); lamp.u.uLit.value = index < lit ? 1 : 0.2; return lamp; });
  let count = lit; return { lamps, get count() { return count; }, next() { const lamp = lamps[count]; if (!lamp) return; count += 1; lamp.setArt('skylamp:1'); lamp.u.uLit.value = 1; glint(lamp.p.x, lamp.p.y + 0.4, z + 0.2, '#ffe2a0', 16); play('chime'); } };
}

// 掛在柳樹上的琴，風吹的時候輕輕晃（詩 137:2）
export function harpOnTheWillow(x, y, { z = -2.6, scale = 0.8 } = {}) { const harp = new Actor('lyre', x, z, { y, scale, sink: 0, shadow: false }), own = x * 1.7; onUpdate(() => { harp.mesh.rotation.z = Math.sin(G.time * 1.1 + own) * 0.07; }); return harp; }

// 一群人從四面走來（詩 107:3）：東、西、南、北
export function fromEveryWind(centre, count, { spacing = P2() ? 1 : 1.1, z = -0.8, speed = 3 } = {}) {
  const kinds = [['father', 'ochre'], ['mother', 'teal'], ['elder', 'wool'], ['youth', 'moss'], ['widow', 'sack'], ['cushite', 'saffron'], ['maid', 'rose'], ['egyptw', 'linen'], ['boy', 'clay']], group = people(Array.from({ length: count }, (_, index) => { const goal = centre + (index - (count - 1) / 2) * spacing, side = index % 4, [kind, garb] = kinds[index % kinds.length], from = side === 0 ? [goal - 15, z] : side === 1 ? [goal + 15, z] : side === 2 ? [goal, -12] : [goal + 13, z + 1.4]; return [kind, from[0], from[1], garb, kind === 'boy' ? 0.74 : 1]; }), { sp: speed });
  group.come = () => Promise.all(group.map((person, index) => { person.rest = ['up', false]; return person.go(centre + (index - (count - 1) / 2) * spacing, z - index % 2 * 0.2); })); return group;
}

// 詩篇五卷：每一卷一排琴弦，一篇一條，41＋31＋17＋17＋44，加起來剛好一百五十條
const BOOKS = [41, 31, 17, 17, 44];
export function fiveBooksOfStrings(centre, { shown = 1, z = -10, wide = P2() ? 11.6 : 25, top = P2() ? 15.4 : 11.6, tall = P2() ? 2.1 : 1.6, gap = P2() ? 0.36 : 0.28 } = {}) {
  const rows = BOOKS.map((count, book) => { const high = top - book * (tall + gap); return strings({ count, centre, wide, low: high - tall, high, z, thick: P2() ? 0.09 : 0.075, fine: 0.7, swing: 0.1, dim: '#d8b078', bright: '#ffe0a0', power: 1.5, shown }); });
  const each = act => Promise.all(rows.map(act));
  return { rows, count: 150, show: (value, seconds = 1) => each(row => row.show(value, seconds)), sweepAll: (seconds = 2) => each((row, book) => new Promise(done => later(book * 0.3, () => row.sweepAll(seconds).then(done)))), pluck(item, strength = 1) { let left = item; for (const row of rows) { if (left < row.count) return row.pluck(left, strength); left -= row.count; } } };
}
