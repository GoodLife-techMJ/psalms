// 詩篇第八十四篇：你的居所何等可愛；在你的院宇住一日，勝似在別處住千日
import { Actor, P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { shieldOfLight, sunrise, way, zionAfar } from './psalmland.js';
import { gush, leaveTo, lineUp, poses, skyTo, tears, tune } from './psalmthings.js';
import { birdSettles } from './psalmstories.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, holding } from './actors.js';
import { cityGate } from './town.js';
import { cheer, openGround, rainfall } from './kingdom.js';
import { templeCourt } from './temple.js';
import { pilgrims } from './sanctuary.js';

const CENTRE = 10.4;

async function theSparrowFindsAHome() {
  // 聖殿的院子；麻雀落在柱子邊，燕子銜著草飛到窩上
  templeCourt({ ...SKY.morning }, { centre: CENTRE, stage: 4, altar: CENTRE + (P2() ? 3 : 5.6), mood: 'psalm' }); const man = people([['levite', CENTRE - 0.4, -0.7, 'linen']])[0], perch = new Actor('hallstone', CENTRE - (P2() ? 2.4 : 4.4), -2, { scale: 0.7 }), brood = new Actor('nestlings', perch.p.x, -1.9, { y: 1.5, scale: P2() ? 0.4 : 0.5, sink: 0, shadow: false, birth: 0.001 }); man.face('up'); await arrive(CENTRE, '走到聖殿的院子', { up: [4.4, 3.6] });
  await tell(1, 2, { '（可拉後裔的詩': 'harp', '何等可愛': () => { play('light'); play('chime'); glint(CENTRE, 4, -4.6, '#ffe2a0', 30); }, '羨慕渴想': () => { man.face('pray'); play('heart'); }, '永生　神呼籲': () => { man.face('up'); tune([0, 2, 4, 7]); } });
  await tell(3, 3, { '在你祭壇那裡': 'fire', '麻雀為自己': () => { const wide = P2() ? 7 : 11; bg(birdSettles('sparrow', [CENTRE + wide, 6.4, -1.6], [CENTRE + (P2() ? 1.2 : 1.8), 0.8, -0.9], { seconds: 2.4, scale: 0.8 })); bg(birdSettles('sparrow', [CENTRE + wide + 1, 7, -1.6], [CENTRE + (P2() ? 1.9 : 2.7), 0.8, -1.1], { seconds: 2.9, scale: 0.7 })); play('bird'); man.face('side'); }, '燕子為自己': () => { bg(birdSettles('swallow', [CENTRE - 9, 7, -1.8], [perch.p.x + 0.8, 1.9, -1.8], { seconds: 2.2, scale: 0.8 })); play('bird'); later(1.8, () => bg(brood.birth(0.5))); }, '菢雛之窩': () => { play('chime'); later(0.6, () => brood.setArt('nestlings:open')); } }, { hold: 2.6 });
  const choir = people((P2() ? [1.4, 2.6] : [1.6, 2.8, 4]).map((dx, index) => [['singer', 'maid', 'singer'][index], CENTRE + dx + 12, -0.5, ['linen', 'teal', 'sky'][index]]), { sp: 4 });
  await tell(4, 4, { '住在你殿中': () => { choir.forEach(person => bg(walkTo(person, person.p.x - 12, person.p.z).then(() => person.face('up')))); play('step'); }, '仍要讚美你': () => { tune([0, 2, 4, 5, 7]); play('drum'); petals(18, CENTRE, 16); } }, { hold: 1.4, endHold: 1 }); await close();
}

async function throughTheValleyOfTears() {
  // 乾谷裡走著一隊人；他們走過的地方湧出泉水，下起秋雨
  openGround({ ...SKY.scorch, place: 'aramdry' }, { mood: 'strings', hill: 1.2, grass: 60, flowers: 0.001, trees: [[-10, -6, 'broomtree'], [29, -6, 'rock:1']] }); const zion = zionAfar(CENTRE + (P2() ? 2.2 : 6.4), -16, { y: 1.2, scale: P2() ? 0.42 : 0.56 }), line = pilgrims(P2() ? 4 : 7, CENTRE - 12, { z: -0.9, spacing: 1.2, speed: 2.4 }), rain = rainfall(), springs = (P2() ? [-3, 0.4, 3.4] : [-6.6, -3, 0.6, 4.2, 7.4]).map((dx, index) => ({ jet: gush(CENTRE + dx, -2.4, { y: 0.8, strength: 0.36 }), pool: new Actor('puddle', CENTRE + dx, -2.1, { scale: 1, shadow: false, birth: 0.001 }), x: CENTRE + dx, index })); await arrive(CENTRE, '走到乾谷裡');
  await tell(5, 5, { '靠你有力量': () => { lineUp(line, CENTRE - 0.2, P2() ? 1.1 : 1.2, { then: 'side' }); play('step'); }, '錫安大道': () => { const road = way(t => [CENTRE - 14 + t * 28, -0.6 + Math.sin(t * 5) * 0.2], { wide: 1.4, shown: 0 }); bg(road.unroll(1, 3)); play('chime'); }, '便為有福': 'harp' }, { hold: 1 });
  await tell(6, 6, { '經過流淚谷': () => { poses(line, 'glum'); line.slice(0, 3).forEach(person => tears(person, 4, 6)); play('low'); }, '變為泉源之地': () => { springs.forEach(({ jet, pool, x, index }) => later(index * 0.4, () => { jet.open(1, 1); bg(pool.birth(0.6)); play('splash'); for (let i = 0; i < 3; i++) new Actor('meadowtuft:' + (1 + (i + index) % 4), x + (i - 1) * 0.8, -1.7 + i % 2 * 0.3, { scale: 0.7, sway: 0.03 }); })); poses(line, 'up'); }, '秋雨之福': () => { bg(rain.fall(0.5, 1.6)); play('rain'); skyTo('mist', 2.4); } }, { hold: 2.4 });
  await tell(7, 7, { '力上加力': () => { bg(rain.fall(0, 2)); leaveTo(line, 7, 2); play('step'); play('drum'); skyTo('gold', 3); }, '到錫安朝見': () => { zion.shine(2); play('horn'); tune([0, 2, 4, 7]); } }, { hold: 2, endHold: 1 }); await close();
}

async function oneDayInYourCourts() {
  // 守門的人站在殿門口；日影走過一天；日頭和盾牌的光
  cityGate({ ...SKY.dawn, place: 'salem' }, { centre: CENTRE, elders: 0, extras: false, bench: 99, mood: 'psalm' }); const keeper = cast('守門的', CENTRE + 1.6, { z: -2 }), folk = people((P2() ? [-1.8, -0.7] : [-3.4, -2.2, -1]).map((dx, index) => [['mother', 'boy', 'elder'][index], CENTRE + dx, -0.7, ['teal', 'clay', 'wool'][index], index === 1 ? 0.72 : 1])); holding(keeper, 'oillamp', { dx: 0.42, dy: 0.5, scale: 0.6 }); keeper.face('down'); poses(folk, 'up'); await arrive(CENTRE, '走到守門的人旁邊', { up: [4.2, 3.4] });
  await tell(8, 9, { '聽我的禱告': () => { poses(folk, 'pray'); play('harp'); }, '是我們的盾牌': () => { const ring = shieldOfLight(folk[0], { size: 3 }); ring.to(1, 1.4); later(5, () => ring.to(0, 1.6)); }, '受膏者的面': 'horn' }, { hold: 1 });
  await tell(10, 10, { '院宇住一日': () => { skyTo('noon', 1.6); later(1.8, () => skyTo('gold', 1.6)); later(3.6, () => skyTo('dusk', 1.8)); play('chime'); }, '殿中看門': () => { keeper.face('up'); play('heart'); }, '惡人的帳棚': () => { play('low'); play('wind'); } }, { hold: 2 });
  await tell(11, 12, { '是日頭': () => { skyTo('glory', 1.6); sunrise(2); play('horn'); play('light'); }, '恩惠和榮耀': () => { petals(24, CENTRE, 18); play('chime'); }, '行動正直': () => { poses(folk, 'up'); play('heart'); }, '便為有福': () => { cheer(folk, CENTRE); flock('dove', 6, { y: 8, z: -8 }); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2, endHold: 5 }); await close(1.8);
}

export const SCENES = [theSparrowFindsAHome, throughTheValleyOfTears, oneDayInYourCourts];
