// 詩篇第五篇：早晨的詩。天亮以前就起來禱告；走進敬拜的院子；求上帝把路修直，用恩惠四面圍住
import { Actor, P, P2, R, bg, later, onUpdate, people, petals, play, tweenEnv, vanish } from './kit.js';
import { backAway, shieldOfLight, stirDust, streamTree, sunrise, way } from './psalmland.js';
import { israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { openGround } from './kingdom.js';
import { dance } from './choir.js';
import { rejoice, sanctuary } from './sanctuary.js';

const CENTRE = 10.4, shine = (light, peak) => { play('light'); bg(light.to(peak, 0.9).then(() => light.to(0.7, 1.8))); };

async function inTheMorningYouHear() {
  // 山坡上，天還沒有亮
  openGround({ ...SKY.night, stars: 0.9, place: 'moriah' }, { mood: 'pipe', hill: 1, grass: 460, flowers: 0.24, trees: [[-7, -5.8, 'olive'], [23, -5.6, 'fig']] }); const david = cast('大衛', CENTRE, { z: -0.6, scale: 1.05 }); david.face('down'); await arrive(CENTRE, '走上天亮以前的山坡', { up: [4.2, 3.4] });
  await tell(1, 1, { '用吹的樂器': () => { glimpse('reedpipe', CENTRE, pictureHeight() + 0.5, { size: 2.2, seconds: 2.8, cloud: P2() ? 3.4 : 3.8 }); play('flute'); }, '求你留心': () => { david.named(2.4); david.face('pray'); }, '顧念我的心思': 'breath' });
  await tell(2, 2, { '我的王': () => { david.face('bow'); play('low'); }, '我呼求的聲音': () => { david.face('pray'); play('flute'); }, '因為我向你祈禱': () => { bg(tweenEnv({ stars: 0.3, top: '#1c2a5c', mid: '#5c5c8c', bot: '#c8948c' }, 3)); } });
  await tell(3, 3, { '早晨你必聽': () => { bg(tweenEnv({ ...SKY.dawn, stars: 0, rays: 0.2 }, 3.4)); sunrise(5); play('light'); }, '我的聲音': () => { david.face('up'); play('bird'); }, '早晨我必向你': () => { play('flute'); bg(tweenEnv({ ...SKY.gold, rays: 0.14 }, 5)); }, '陳明我的心意': () => { david.face('pray'); petals(20, CENTRE, 14); }, '並要警醒': () => { david.face('up'); play('bird'); later(0.8, () => play('bird')); } }, { endHold: 4 }); await close();
}

async function intoYourHouse() {
  // 帳幕的院子：光亮起來，影子就站不住
  const yard = sanctuary({ ...SKY.dawn, place: 'salem' }, { centre: CENTRE, altarX: CENTRE - (P2() ? 3.4 : 4.6), priests: 1, mood: 'pipe' }), shades = people([['scoundrel', CENTRE - 3.4, 0.2, 'dim'], ['prince', CENTRE - 1.6, -0.1, 'dim'], ['counsellor', CENTRE + 2.6, 0, 'dim'], ['officer', CENTRE + 4.2, 0.3, 'dim']]), david = cast('大衛', CENTRE - 9, { z: -0.2, speed: 1.8 }); shades.forEach((person, index) => { person.a.mat.color.set('#6c6880'); person.face('side', index > 1); }); if (P2()) yard.priest?.face('down'); await arrive(CENTRE, '走到帳幕的院子');
  await tell(4, 4, { '喜悅惡事的': 'low', '不能': () => { shine(yard.glory, 1.2); backAway(shades, CENTRE, 1, 1); } });
  await tell(5, 6, { '狂傲人': () => { shades[1].face('up'); play('say3'); }, '不能站在你眼前': () => { shine(yard.glory, 1.4); backAway(shades, CENTRE, 1.4, 1.2); }, '你所恨惡的': 'low', '說謊言的': 'say2', '你必滅絕': () => { play('thunder'); }, '好流人血': 'low', '所憎惡': () => { backAway(shades, CENTRE, 9, 2.4); play('wind'); bg(tweenEnv({ ...SKY.morning }, 3)); } });
  await tell(7, 7, { '至於我': () => { bg(walkTo(david, CENTRE - 0.8, -0.6)); }, '豐盛的慈愛': 'harp', '進入你的居所': () => { bg(yard.glory.to(0.9, 2)); play('light'); }, '敬畏你的心': () => { david.face('up'); }, '向你的聖殿下拜': () => { bg(walkTo(david, CENTRE + 0.4, -1.4).then(() => david.face('bow'))); play('flute'); } }, { endHold: 4 }); await close();
}

async function makeYourWayStraight() {
  // 山坡上一條彎來彎去的路；求告的時候，路在眼前變直
  openGround({ ...SKY.morning, place: 'highland' }, { mood: 'pipe', hill: 0.2, grass: 220, flowers: 0.4, trees: [[2, -8, 'oak'], [19, -8, 'olive']] }); const road = way((t, bend) => [CENTRE + Math.sin(t * 23) * (P2() ? 2.4 : 4.6) * bend * (1 - t * 0.45), 9 - t * (P2() ? 44 : 32)], { colour: '#a8845c', wide: 1.5 }), david = cast('大衛', CENTRE - 0.2, { z: 1.2 }), foes = people([['scoundrel', CENTRE - (P2() ? 3.6 : 7), -3, 'dim'], ['officer', CENTRE + (P2() ? 3.8 : 7.4), -2.6, 'dim'], ['scoundrel', CENTRE + (P2() ? 3 : 5.8), -5, 'ash']]); david.face('up'); foes.forEach((person, index) => person.face('side', index > 0)); await arrive(CENTRE, '走到彎彎的路口', { pitch: 26, up: [2.3, 0.7], reach: [6, 10, 8.4], lane: 0.9 });
  await tell(8, 8, { '因我的仇敵': () => { foes.forEach(person => person.face('down')); play('low'); }, '憑你的公義': () => { david.face('pray'); play('flute'); }, '引領我': () => { road.lit(0.8, 1.6); play('light'); }, '使你的道路': () => { road.straighten(0, 2.4); play('harp'); }, '在我面前正直': () => { david.face('up'); foes.forEach(person => bg(vanish(person, 1.4))); road.lit(1, 1); bg(david.go(CENTRE, -3.4)); } }, { endHold: 2.6 });
  // 話說得好聽，喉嚨卻是敞開的墳墓
  const cave = await changeScene(() => { openGround({ ...SKY.ash, hemiI: 1.05, keyI: 1.05, place: 'judea' }, { mood: 'grief', hill: 1, grass: 120, trees: [[-1, -6, 'olive'], [22, -6, 'olive']], sun: null }); const tomb = new Actor('opentomb', CENTRE, -3.2, { scale: 0.86 }), talkers = people([['counsellor', CENTRE - 3.2, -0.6, 'rose'], ['prince', CENTRE - 1.7, -0.9, 'teal'], ['treasurer', CENTRE + 1.8, -0.9, 'saffron'], ['prince', CENTRE + 3.3, -0.6, 'lilac']]), dark = { k: 0 }; talkers.forEach((person, index) => person.face('side', index > 1)); onUpdate(dt => { if (R() < dt * 20 * dark.k) P().emit({ x: CENTRE - 0.7 + (R() - 0.5), y: 1 + R() * 1.4, z: -2.6, vx: (R() - 0.5) * 0.7, vy: 0.3 + R() * 0.4, life: 2.6, size: 0.18 + R() * 0.12, color: R() < 0.7 ? '#141018' : '#30283c', bright: 0.4, solid: 0.7 }); }); standBy(CENTRE); return { tomb, talkers, dark }; });
  await tell(9, 9, { '沒有誠實': () => { play('say2'); cave.talkers.forEach((person, index) => person.face('down', index > 1)); }, '滿有邪惡': 'low', '敞開的墳墓': () => { cave.dark.k = 1; play('wind'); bg(tweenEnv({ hemiI: 0.8, keyI: 0.8 }, 1.6)); }, '諂媚人': () => { cave.talkers.forEach(person => { person.face('bow'); sparkle(person, '#ffc8e0', 10, 1.8); }); play('say1'); } });
  await tell(10, 10, { '求你定他們的罪': () => { play('thunder'); cave.talkers.forEach(person => person.face('up')); }, '自己的計謀跌倒': () => { tremble(cave.talkers, 0.16); stirDust(CENTRE, 36, 8); later(0.8, () => { cave.talkers.forEach(person => person.face('bow')); play('thud'); }); }, '許多的過犯中': 'low', '把他們逐出': () => { cave.talkers.forEach((person, index) => { person.sp = 3; person.rest = ['side', index < 2]; bg(person.go(person.p.x + (index < 2 ? -13 : 13), person.p.z)); }); play('wind'); }, '背叛了你': () => { cave.dark.k = 0; bg(tweenEnv({ ...SKY.mist }, 3)); play('harp'); } }, { endHold: 2.6 }); await close();
}

async function likeAShield() {
  // 早晨的草地：大家聚在一起唱歌，光的盾牌把每一個人都圍在裡面
  openGround({ ...SKY.morning, place: 'goodland' }, { mood: 'pipe', hill: 0.6, grass: 760, flowers: 0.5, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); streamTree(CENTRE + (P2() ? 3.4 : 7), -4.4, { stage: 4, scale: P2() ? 0.46 : 0.54 }); const david = cast('大衛', CENTRE, { z: -1, scale: 1.08 }), folk = israelites(P2() ? 6 : 10, CENTRE - (P2() ? 3.9 : 6.6), { spacing: P2() ? 1.55 : 1.46, z: -0.2 }), centre = { x: CENTRE, y: 0.75, z: -1.6 }, ring = shieldOfLight(centre, { size: P2() ? 7 : 10, up: P2() ? 2.4 : 2.2, front: 0, daylight: true }), light = heaven(CENTRE, { z: -5, rest: 0.2, width: 0.7 }); holding(david, 'lyre', { dx: 0.42, dy: 0.62, scale: 0.6 }); david.face('down'); folk.forEach((person, index) => person.face('side', index >= folk.length / 2));
  await arrive(CENTRE, '走進早晨的草地');
  await tell(11, 11, { '凡投靠你的': () => { play('harp'); folk.forEach(person => person.face('up')); }, '願他們喜樂': () => { rejoice(folk, { centre: CENTRE }); }, '時常歡呼': () => { dance(folk, 0.14); play('drum'); play('horn'); }, '因為你護庇他們': () => { ring.to(0.5, 2); }, '愛你名的人': 'chime', '都靠你歡欣': () => { petals(30, CENTRE, 16); play('flute'); } });
  await tell(12, 12, { '必賜福': () => { bg(light.to(0.9, 2)); play('light'); }, '與義人': 'chime', '你必用恩惠': () => { ring.to(1, 1.6); bg(tweenEnv({ ...SKY.glory }, 3)); }, '如同盾牌': () => { ring.glance(); play('horn'); }, '四面護衛他': () => { ring.grow(P2() ? 9.4 : 14, 3); ring.glance(); play('harp'); petals(40, CENTRE, 18); } }, { endHold: 6 }); await close(1.8);
}

export const SCENES = [inTheMorningYouHear, intoYourHouse, makeYourWayStraight, likeAShield];
