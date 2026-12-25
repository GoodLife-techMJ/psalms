// 詩篇第一百四十篇（大衛的詩）：在爭戰的日子，你遮蔽了我的頭
import { Actor, P2, bg, fire, flock, later, people, petals, play, tween } from './kit.js';
import { cord, shieldOfLight, sunrise } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { lightsAround } from './psalmseasons.js';
import { selah } from './psaltery.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { lineOfLight } from './wonders.js';

const CENTRE = 10.4;

async function trapsHiddenByTheWayside() {
  // 路邊的影子在小聲商量；草叢裡有蛇一樣彎彎的影子；地上鋪著網，拉著繩子；他停下來，沒有踩下去
  openGround({ ...SKY.dusk, stars: 0.2, place: 'siddim' }, { mood: 'war', hill: 0.9, grass: 200, trees: [[-10, -6, 'rock:2'], [29, -6, 'broomtree']], sun: null }); const david = cast('大衛', CENTRE - (P2() ? 1.8 : 2.2), { z: -0.6 }), foes = shades((P2() ? [1.6, 2.7, 3.8] : [2.6, 3.8, 5, 6.2]).map((dx, index) => [['scoundrel', 'soldier', 'counsellor', 'man'][index], CENTRE + dx, -1.4 - index % 2 * 0.3, ['dim', 'iron', 'crimson', 'ash'][index]])); david.face('side'); foes.forEach((person, index) => person.face('side', index % 2 === 0)); await arrive(CENTRE, '走到傍晚的小路上');
  await tell(1, 3, { '（大衛的': 'harp', '求你拯救我': () => { david.face('pray'); play('breath'); }, '聚集要爭戰': () => { play('drum'); play('clang'); }, '尖利如蛇': () => { foes.forEach((person, index) => later(index * 0.2, () => { play('say' + (2 + index)); const hiss = lineOfLight(Array.from({ length: 16 }, (_, i) => [person.p.x - 0.4 - i * 0.12, 1.5 + Math.sin(i * 0.9) * 0.16]), { z: -0.9, seconds: 0.7, colour: '#90e060', size: 0.08 }); later(2.6, () => bg(tween(1, t => { hiss.u.k.value = 1 - t; }))); })); play('low'); }, '細拉': () => selah() }, { hold: 0.8 });
  const net = new Actor('huntnet:1', CENTRE + (P2() ? 0.9 : 1.2), -0.7, { y: 0.7, scale: P2() ? 0.42 : 0.54, birth: 0.001 }), rope = cord(() => [CENTRE - (P2() ? 0.2 : 0.4), 1, -0.5], () => [CENTRE + (P2() ? 2.6 : 3.8), 1.3, -1], { slack: 0.5 });
  await tell(4, 5, { '推我跌倒': () => { play('thud'); tremble([david], 0.05); }, '暗設網羅': () => { bg(net.birth(1)); play('creak'); }, '鋪下網': () => { rope.pull?.(); david.face('glum'); play('low'); }, '細拉': () => { selah(); david.face('up'); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function youHaveCoveredMyHead() {
  // 打仗的那一天，一頂光的頭盔遮住他的頭；影子站不住，一個一個不見；窮人被扶起來，住在光裡
  openGround({ ...SKY.storm, place: 'philistia' }, { mood: 'war', hill: 0.8, grass: 260, trees: [[-10, -6, 'rock:1'], [29, -6, 'rock:2']], sun: null }); const david = cast('大衛', CENTRE - (P2() ? 0.6 : 0.8), { z: -0.6 }), foes = shades((P2() ? [2.2, 3.3] : [-6.2, 3.4, 4.8, 6.2]).map((dx, index) => [['soldier', 'soldier', 'prince', 'soldier'][index], CENTRE + dx, -1, ['iron', 'ash', 'crimson', 'iron'][index]])), helmet = lightsAround(david, { count: 12, wide: 0.62, up: 1.9, size: 0.18 }), shield = shieldOfLight(david, { size: 3.4 }); foes.forEach(person => person.face('side', person.p.x > CENTRE)); await arrive(CENTRE, '走到要打仗的平原');
  await tell(6, 7, { '我曾對耶和華說': () => { david.face('pray'); play('breath'); }, '我救恩的力量': () => { bg(shield.to(0.8, 1.6)); play('light'); }, '遮蔽了我的頭': () => { helmet.show(1.2); david.face('up'); play('chime'); tune([0, 4, 7]); } }, { hold: 1 });
  await tell(8, 11, { '惡人的心願': () => { play('drum'); shield.glance(); }, '細拉': () => selah(), '昂首圍困我': () => { foes.forEach(person => person.face('up')); play('say4'); }, '願火炭落在': () => { skyTo('ember', 2.4); (P2() ? [-3.4, 3.6] : [-8, 5, 10]).forEach((dx, index) => later(index * 0.4, () => { const coals = fire(CENTRE + dx, -7, 1.2, 0.8, 0); bg(tween(1, t => { coals.k = t * 0.7; })); play('fire'); })); }, '堅立不住': () => { foes.forEach((person, index) => later(index * 0.3, () => { play('thud'); bg(walkTo(person, person.p.x > CENTRE ? CENTRE + 17 : CENTRE - 17, -1)); })); } }, { hold: 1.4 });
  const village = await changeScene(() => { openGround({ ...SKY.dawn, place: 'ephrath' }, { mood: 'psalm', hill: 1, grass: 640, flowers: 0.8, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const poor = people((P2() ? [-1.8, -0.8, 0.4, 1.5] : [-2.4, -1.2, 0, 1.3, 2.5]).map((dx, index) => [['widow', 'boy', 'elder', 'maid', 'cushite'][index], CENTRE + dx, -0.6, ['sack', 'dim', 'camelhair', 'rose', 'wool'][index], index === 1 ? 0.74 : 1])), beam = heaven(CENTRE, { z: -3, rest: 0.001, width: 2 }); poses(poor, 'glum'); standBy(CENTRE); return { poor, beam }; });
  await tell(12, 13, { '困苦人伸冤': () => { bg(village.beam.to(0.8, 2)); play('light'); poses(village.poor, 'up'); }, '窮乏人辨屈': 'heart', '稱讚你的名': () => { cheer(village.poor, CENTRE); play('horn'); }, '住在你面前': () => { sunrise(3); petals(24, CENTRE, 18); flock('dove', 6, { y: 8, z: -8 }); poses(village.poor, 'sit'); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [trapsHiddenByTheWayside, youHaveCoveredMyHead];
