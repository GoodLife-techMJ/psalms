// 詩篇第二十三篇：青草地、安歇的水邊、死蔭的幽谷、筵席、耶和華的殿
import { Actor, Beast, G, P, P2, R, bg, flocks, glint, later, onUpdate, petals, play, ripple, tween, tweenEnv } from './kit.js';
import { gorge, shieldOfLight } from './psalmland.js';
import { gush, poses, shadeBeasts, shades, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { lampFor, riverside } from './citadel.js';
import { farLights, lightAt } from './battle.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function greenPastures() {
  riverside({ ...SKY.morning, place: 'pasture' }, { mood: 'psalm', wide: 6, near: 3, place: 'pasture', reeds: 14, grass: 700 }); const shepherd = cast('牧童大衛', CENTRE - 0.6, { z: -0.7, scale: 1.04, label: '牧者' }), staff = holding(shepherd, 'staff', { dx: 0.46, dy: 0, scale: 0.88 }), flockOf = flocks(P2() ? 6 : 10, CENTRE + 2.6, 0, P2() ? 5 : 8, { d: 1.6, kinds: ['sheep'] }); void staff; shepherd.face('side'); await arrive(CENTRE, '走到青草地上', { pitch: 14, up: [4, 3.2] });
  await tell(1, 1, { '我的牧者': () => { shepherd.named(2.6); shepherd.face('down'); play('flute'); }, '不致缺乏': 'sheep' }, { hold: 1.6 });
  await tell(2, 3, { '青草地上': () => { play('harp'); flockOf.l.forEach(sheep => { sheep.to = null; sheep.t = 999; bg(tween(1, t => { sheep.a.mesh.scale.y = 1 - t * 0.24; })); }); petals(18, CENTRE, 14); }, '安歇的水邊': () => { [0, 0.8, 1.6].forEach((after, index) => later(after, () => ripple(CENTRE - 3 + index * 3, -5))); play('splash'); }, '靈魂甦醒': () => { flockOf.l.forEach(sheep => bg(tween(1, t => { sheep.a.mesh.scale.y = 0.76 + t * 0.24; }))); play('light'); }, '走義路': () => { shepherd.sp = 1.4; bg(walkTo(shepherd, CENTRE + 5.4, -0.4)); flockOf.l.forEach((sheep, index) => { sheep.t = 999; bg(sheep.go(CENTRE + 2.4 - index % 5 * 1.1, sheep.p.z, false)); }); play('flute'); } }, { hold: 1.8, endHold: 4 }); await close();
}

async function valleyOfTheShadow() {
  openGround({ ...SKY.night, stars: 0.2, place: 'wadi', hemiI: 0.5, keyI: 0.46 }, { mood: 'grief', hill: 1.4, grass: 60, flowers: 0, trees: [], sun: null }); gorge(CENTRE, { gap: P2() ? 3.6 : 7 }); const shepherd = cast('牧童大衛', CENTRE + 0.6, { z: -0.7, scale: 1.04, label: '牧者' }), staff = holding(shepherd, 'staff', { dx: 0.46, dy: 0, scale: 0.88 }), lamp = lampFor(shepherd, { dx: -0.42 }), sheep = [0, 1, 2, 3].map(index => new Beast('sheep', CENTRE - 0.9 - index * (P2() ? 0.8 : 1.1), -0.5 + index % 2 * 0.5, { s: 0.86, sp: 1.2 })), prowlers = shadeBeasts('wolf', [[CENTRE - (P2() ? 2.6 : 5), -3.4], [CENTRE + (P2() ? 2.8 : 5.2), -3.6]], { colour: '#0c0a18' }), eyes = farLights(12), ring = shieldOfLight(shepherd, { size: 5, rings: 2 }); void staff; void lamp; prowlers.forEach(beast => [-0.1, 0.1].forEach(dx => lightAt(eyes, beast.p.x + dx, -3.2, { colour: '#ff5a3c', size: 0.13, lift: 0.86 }))); shepherd.face('side'); await arrive(CENTRE, '走進死蔭的幽谷', { mark: CENTRE - (P2() ? 3 : 4.7) });
  await tell(4, 4, { '死蔭的幽谷': () => { sheep.forEach(one => bg(one.go(one.p.x + 0.7, one.p.z, false))); bg(walkTo(shepherd, CENTRE + 1.2)); play('low'); }, '也不怕遭害': () => { play('heart'); prowlers.closeIn(0.3, 2); }, '你與我同在': () => { ring.to(0.8, 1.8); bg(tweenEnv({ hemiI: 0.78, keyI: 0.74 }, 2)); play('light'); }, '你的杖': () => { shepherd.face('pray'); play('thud'); prowlers.flee(); eyes.u.k.value = 0; }, '都安慰我': () => { shepherd.face('down'); play('harp'); ring.glance(); } }, { hold: 1.6, endHold: 5.4 }); await close();
}

async function aTableBeforeMe() {
  // 敵人在遠處看著，桌子卻擺好了
  openGround({ ...SKY.ember, stars: 0.2, place: 'judea' }, { mood: 'psalm', hill: 1.1, grass: 200, trees: [[-9, -5.8, 'olive'], [28, -5.8, 'olive']], sun: [-0.12, 0.06] }); const table = new Actor('longtable', CENTRE + 0.4, -1.8, { scale: P2() ? 0.66 : 0.8, birth: 0.001 }), man = cast('大衛', CENTRE + 0.4, { z: -0.7 }), watchers = shades([['officer', CENTRE - (P2() ? 4 : 7), -3.8], ['officer', CENTRE - (P2() ? 3 : 5.6), -4.2], ['officer', CENTRE + (P2() ? 3.6 : 6.4), -4.2], ['officer', CENTRE + (P2() ? 4.6 : 7.8), -3.8]]), giver = heaven(CENTRE + 0.4, { z: -2.4, rest: 0.2, width: 0.5 }); watchers.forEach((person, index) => person.face('side', index > 1)); await arrive(CENTRE, '走到曠野的筵席旁');
  await tell(5, 5, { '在我敵人面前': () => { play('low'); }, '擺設筵席': () => { bg(table.birth(1.4)); play('chime'); glint(table.p.x, 2.2, -1.6, '#ffe2a0', 30); }, '用油膏了我的頭': () => { const horn = new Actor('oilhorn', man.p.x + 0.3, -0.5, { y: 3.4, scale: 0.5, sink: 0, shadow: false }); man.face('bow'); bg(tween(2.6, () => { if (R() < 0.7) glint(man.p.x, 2.4, -0.4, '#ffd060', 1); }).then(() => horn.remove())); play('harp'); }, '福杯滿溢': () => { man.face('down'); holding(man, 'silvercup', { dx: 0.36, dy: 0.86, scale: 0.6 }); const spill = gush(man.p.x + 0.36, -0.7, { y: 2.1, strength: 0.5 }); spill.open(0.7, 0.8); bg(giver.to(0.8, 2)); play('light'); poses(watchers, 'glum'); } }, { endHold: 6 }); await close();
}

async function theHouseOfTheLord() {
  // 兩點光一路跟著他走，走到殿前
  const yard = sanctuary({ ...SKY.dusk, stars: 0.4, place: 'salem' }, { centre: CENTRE + 1, altarX: CENTRE + (P2() ? 4.6 : 6.6), priests: 1, mood: 'psalm' }), man = cast('大衛', CENTRE - (P2() ? 3.6 : 6), { z: -0.4, speed: 1.1 }), trail = { on: true }; let next = 0; onUpdate(dt => { next -= dt; if (next > 0 || !trail.on) return; next = 0.22; [-1, -1.9].forEach((dx, index) => { P().emit({ x: man.p.x + dx + Math.sin(G.time * 2 + index * 2) * 0.16, y: 1.7 + Math.sin(G.time * 2.4 + index * 1.7) * 0.34, z: -0.2, vy: 0.1, life: 1.2, size: 0.12, color: index ? '#ffc0a0' : '#ffe08a', bright: 1.1 }); }); }); man.face('side'); await arrive(CENTRE, '走到大衛身邊');
  await tell(6, 6, { '我一生一世': () => { bg(walkTo(man, CENTRE + 0.4, -0.8)); play('harp'); }, '恩惠慈愛': 'chime', '隨著我': 'chime', '耶和華的殿中': () => { bg(yard.glory.to(1, 2.4)); play('light'); skyTo('gold', 4); }, '直到永遠': () => { man.face('up'); tune([0, 2, 4, 5, 7, 9]); petals(30, CENTRE, 14); } }, { endHold: 7 }); await close(2.2);
}

export const SCENES = [greenPastures, valleyOfTheShadow, aTableBeforeMe, theHouseOfTheLord];
