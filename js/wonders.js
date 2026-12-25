// 約伯記的景象：天上的光、懸空的大地邊上、礦穴、雪庫、海邊；言語說到哪裡，畫面就到哪裡
import { Actor, DARK, G, P2, R, bg, glow, later, makeTerrain, onUpdate, play, setMood, tween, tweenEnv } from './kit.js';
import { SKY } from './skies.js';
import { P as sparkOf, begin } from './stagecraft.js';
import { farLights, lightAt } from './battle.js';
import { heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { riverside } from './citadel.js';
import { insideTheCave } from './wild.js';

// 天上：夜空裡許多的光聚攏來；一團暗的影子在邊上，不畫樣子
export function gatheringLights({ centre = 10.4, storm = false, count = 13 } = {}) {
  openGround({ ...(storm ? SKY.storm : SKY.deepnight), stars: storm ? 0.4 : 1.6, place: 'upland' }, { mood: 'still', grass: 120, hill: 0.7, trees: [[-7, -5.8, 'olive'], [27, -5.8, 'olive']] });
  const lights = Array.from({ length: P2() ? Math.min(7, count) : count }, (_, index) => { const n = P2() ? Math.min(7, count) : count, t = n > 1 ? index / (n - 1) : 0.5, x = centre + (t - 0.5) * (P2() ? 8.4 : 17), light = heaven(x + (R() - 0.5) * 0.5, { z: -7 - Math.sin(t * Math.PI) * 3, width: 0.34 + Math.sin(t * Math.PI) * 0.26, rest: 0.001, lamp: 5 }); return light; });
  const shade = { k: 0, x: centre + (P2() ? 4.4 : 7.6) }; onUpdate(dt => { for (let n = dt * 46 * shade.k; n > R(); n--) { const up = R() * R(); sparkOf().emit({ x: shade.x + (R() + R() - 1) * (1.25 - up * 0.7), y: 0.9 + up * 3.4, z: -3.4 + (R() - 0.5), vx: (R() - 0.5) * 0.6, vy: 0.5 + R() * 0.7, life: 1.2, size: 0.1 + R() * 0.17 * (1.2 - up), color: R() < 0.7 ? '#0c0a14' : '#2a2034', bright: 0.6, solid: 0.72, sw: 0.7 }); } });
  const change = (item, key, value, seconds) => { const from = item[key]; return bg(tween(seconds, t => { item[key] = from + (value - from) * t; })); };
  return { lights, arrive(level = 0.45, seconds = 3) { lights.forEach((light, index) => { const wait = Math.abs(index - (lights.length - 1) / 2) * 0.16; later(wait, () => bg(light.to(level, seconds))); }); play('light'); play('star'); }, brighten(level = 0.8) { lights.forEach(light => bg(light.to(level, 1).then(() => light.to(0.4, 2.4)))); }, shadow: (value, seconds = 2) => change(shade, 'k', value, seconds), away(distance = 14, seconds = 3) { change(shade, 'x', shade.x + distance, seconds); } };
}

// 站在大地的邊上：腳下一道石頭，前面全是星星；大地懸在虛空
export function edgeOfTheWorld({ centre = 10.4, earth = true, mood = 'still', stars = 1.7 } = {}) {
  begin({ ...DARK, top: '#020310', mid: '#060a22', bot: '#101840', fog: '#0a1030', hemi: '#a8b8f0', ground: '#2c2c44', key: '#d8e0ff', hemiI: 0.9, keyI: 1.1, stars, refl: 0, spark: 0.2, fogN: 60, fogF: 300, vig: 0.6, dof: 0.12, bloom: 0.5 }, { pitch: 7, up: 2.7, half: 5.4 }, true); setMood(mood); makeTerrain({ x0: centre - 40, w: 84, z0: -2.6, d: 14, h: (x, z) => z < -1.8 ? 0.75 - Math.abs(Math.sin(x * 1.7)) * 0.5 : 0.75, green: 0, sandTo: 2 });
  let globe = null; if (earth) { globe = new Actor('hangingearth:0', centre + (P2() ? 0 : 1.6), -9, { y: P2() ? 3 : 1.6, scale: P2() ? 0.8 : 0.86, sink: 0, shadow: false }); let turn = 0, frame = 0; onUpdate(dt => { turn += dt * 1.6; globe.p.y = (P2() ? 3 : 1.6) + Math.sin(G.time * 0.6) * 0.18; if (Math.floor(turn) % 26 !== frame) { frame = Math.floor(turn) % 26; globe.setArt('hangingearth:' + frame); } }); }
  const dust = farLights(400); for (let i = 0; i < 90; i++) { const a = R() * 6.28, r = (P2() ? 5.6 : 6.6) + R() * 1.6; lightAt(dust, centre + (P2() ? 0 : 1.6) + Math.cos(a) * r, -10, { colour: i % 3 ? '#8ca4ff' : '#ffe0a8', size: 0.14 + R() * 0.12, lift: (P2() ? 6.6 : 5.4) + Math.sin(a) * r * 0.34, delay: 1 + i * 0.02 }); } return { globe };
}

// 礦穴：木架撐著，石頭裡有發亮的東西
export function theMine({ start = -4, end = 44, mood = 'hold', seams = [] } = {}) {
  insideTheCave({ mouth: start + 1, x1: end, mood, light: 1 }); for (let x = start + 3; x < end; x += 7.6) new Actor('oretimber', x, -3.4, { scale: P2() ? 0.86 : 0.8, sink: 0.05, shadow: false });
  return seams.map(([kind, x, z = -1.8, scale = 0.7]) => { const seam = new Actor('oreseam:' + kind, x, z, { scale }); seam.kind = kind; return seam; });
}

// 雪庫和雹倉：冰的山洞
export function snowStore({ mood = 'still', centre = 10.4 } = {}) {
  insideTheCave({ mouth: centre - 14, x1: centre + 22, mood, light: 1.3 }); bg(tweenEnv({ hemi: '#a8d4fc', ground: '#4c7ca8', key: '#d8f0ff', fog: '#1c3c5c', bot: '#1c3c5c', bloom: 0.5 }, 0.05)); [[-7.4, -3.4, 0.9], [-2.6, -4, 0.7], [4.4, -3.8, 0.86], [9, -3.2, 1]].forEach(([dx, z, scale]) => new Actor('snowheap', centre + dx, z, { scale })); [[-5, -2.6, 1, 0.8], [2, -3, 2, 1], [6.8, -2.4, 3, 0.86], [-10, -2.8, 2, 1]].forEach(([dx, z, kind, scale]) => new Actor('icecrystal:' + kind, centre + dx, z, { scale })); const hail = [[-0.6, -2.4, 0.8], [11, -2, 0.9]].map(([dx, z, scale]) => new Actor('hailheap', centre + dx, z, { scale })); glow(centre + 2, 4, -1, () => 0.9 + Math.sin(G.time * 1.3) * 0.1, { c: '#b0e0ff', dist: 17, k: 24 }); return { hail };
}

// 海邊，大浪一層一層；.rise 浪高起來，.stop 停住
export function greatSea(sky = SKY.storm, { centre = 10.4, mood = 'flood', near = 1.4 } = {}) {
  riverside({ ...sky, place: 'opensea' }, { mood, wide: 400, near, place: 'opensea', reeds: 0, grass: 40 }); const waves = [[-13, 1.3, 1], [-10, 1.15, 2], [-7.4, 1, 3]].map(([z, scale, kind], row) => [-1, 0, 1].map(side => { const wave = new Actor('wavecrest:' + kind, centre + side * 19.6 * scale, z, { y: -5, scale, sink: 0, shadow: false }); wave.row = row; wave.middle = wave.p.x; return wave; })).flat(), sea = { k: 0, on: 1 }; onUpdate(() => waves.forEach(wave => { wave.p.y = -6.6 + sea.k * (4.8 - wave.row * 0.7) + Math.sin(G.time * 1.1 * sea.on + wave.row * 1.7) * 0.4 * sea.on; wave.p.x = wave.middle + Math.sin(G.time * 0.5 + wave.row) * 0.8 * sea.on; }));
  const move = (key, value, seconds) => { const from = sea[key]; return bg(tween(seconds, t => { sea[key] = from + (value - from) * t; })); }; return { waves, rise: (value = 1, seconds = 2.6) => { play('splash'); play('rumble'); return move('k', value, seconds); }, calm: (seconds = 2) => { move('on', 0.3, seconds); return move('k', 0.18, seconds); } };
}
// 海的兩扇門從兩邊關起來，閂落下來
export function shutTheSea(centre = 10.4, { z = -5.6 } = {}) { const scale = P2() ? 0.92 : 0.96, wide = 86 / 16 * scale, leaves = [-1, 1].map(side => new Actor('seadoor', centre + side * 13, z, { y: 0.4, scale, sink: 0, shadow: false, flip: side > 0 })), bar = new Actor('seabar', centre, z + 0.1, { y: 12, scale, sink: 0, shadow: false }); return { async close(seconds = 2) { play('rumble'); await tween(seconds, t => { leaves.forEach((leaf, index) => { leaf.p.x = centre + (index ? 1 : -1) * (13 + (wide / 2 - 13) * t); }); }); play('thud'); await tween(0.6, t => { bar.p.y = 12 - (12 - 5) * t * t; }); play('clang'); } }; }

// 一條光畫出來的線（準繩、尺度、路）
export function lineOfLight(points, { z = -3.6, seconds = 2, colour = '#ffe08a', size = 0.13, step = 0.14, lamps = farLights(900) } = {}) { const lengths = points.slice(1).map((point, index) => Math.hypot(point[0] - points[index][0], point[1] - points[index][1])), total = lengths.reduce((sum, value) => sum + value, 0); let gone = 0; points.slice(1).forEach((point, index) => { const from = points[index], count = Math.max(1, Math.round(lengths[index] / step)); for (let i = 0; i <= count; i++) { const t = i / count; lamps.add(from[0] + (point[0] - from[0]) * t, from[1] + (point[1] - from[1]) * t, z, colour, G.time + (gone + lengths[index] * t) / total * seconds, size); } gone += lengths[index]; }); return lamps; }
