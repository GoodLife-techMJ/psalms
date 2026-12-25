// 詩篇第八十六篇：求你側耳應允我；求你向我顯出恩待我的憑據
import { Actor, P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { way } from './psalmland.js';
import { pitWith, poses, shades, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';

const CENTRE = 10.4;

async function inclineYourEar() {
  // 夜裡，一個困苦的人在路旁禱告；光慢慢彎下來，靠近他
  openGround({ ...SKY.night, stars: 0.8, place: 'adullam' }, { mood: 'strings', hill: 1, grass: 360, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const man = cast('逃難的大衛', CENTRE, { z: -0.7 }), light = heaven(CENTRE, { z: -2.4, rest: 0.001, width: 0.6 }); new Actor('rock:2', CENTRE + (P2() ? 1.8 : 2.4), -1.4, { scale: 0.8 }); const pack = new Actor('bundle', CENTRE - 1.2, -0.5, { scale: 0.7 }); pack.u.uLit.value = 0.05; man.face('pray'); await arrive(CENTRE, '走到禱告的人旁邊');
  await tell(1, 2, { '（大衛的祈禱': 'harp', '求你側耳應允我': () => { bg(light.to(0.36, 2)); play('chime'); }, '困苦窮乏的': () => { man.face('glum'); play('low'); }, '保存我的性命': () => { man.face('pray'); play('heart'); }, '倚靠你的僕人': 'breath' });
  await tell(3, 5, { '終日求告你': () => { skyTo('dusk', 1.4); later(1.6, () => skyTo('night', 1.6, { stars: 0.8 })); play('harp'); }, '心裡歡喜': () => { man.face('up'); bg(light.to(0.6, 2)); play('light'); }, '本為良善': 'flute', '豐盛的慈愛': () => { bg(light.to(0.9, 2)); glint(CENTRE, 2.4, -0.5, '#ffe2a0', 30); tune([0, 2, 4]); } }, { hold: 1 });
  await tell(6, 7, { '留心聽我的禱告': () => { man.face('pray'); play('breath'); }, '在患難之日': 'low', '你必應允我': () => { man.face('up'); bg(light.to(1.1, 1.6)); play('chime'); play('horn'); } }, { hold: 1.6, endHold: 1 }); await close();
}

async function allNationsShallWorship() {
  // 湖邊的山上，各地的人從兩頭走來敬拜；一條直的路；從深處拉上來的人
  openGround({ ...SKY.morning, place: 'lakes' }, { mood: 'psalm', hill: 1.1, grass: 620, flowers: 0.7, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']] }); const man = cast('大衛', CENTRE, { z: -0.7 }), light = heaven(CENTRE, { z: -4.6, rest: 0.4, width: 1.4 }), nations = people((P2() ? [-3, -1.6, 1.6, 3] : [-5.8, -4.2, -2.6, 2.4, 4, 5.6]).map((dx, index) => [['egyptw', 'merchant', 'cushite', 'sheba', 'hiram', 'philistine'][index], CENTRE + dx + (dx < 0 ? -11 : 11), -1.2 - index % 2 * 0.4, ['linen', 'plum', 'saffron', 'lilac', 'azure', 'crimson'][index]]), { sp: 3 }); man.face('harp'); await arrive(CENTRE, '走到湖邊彈琴的人旁邊');
  await tell(8, 10, { '沒有可比你的': 'horn', '你所造的萬民': () => { nations.forEach(person => bg(walkTo(person, person.p.x + (person.p.x < CENTRE ? 11 : -11), person.p.z).then(() => person.face('up')))); play('step'); play('drum'); }, '敬拜你': () => { poses(nations, 'bow'); bg(light.to(0.9, 2)); play('light'); }, '榮耀你的名': () => { poses(nations, 'up'); tune([0, 2, 4, 5, 7]); }, '惟獨你是': 'chime' }, { hold: 1 });
  await tell(11, 12, { '你的道指教我': () => { man.face('up'); const road = way(t => [CENTRE - 14 + t * 28, 0.3 + Math.sin(t * 5) * 0.2], { wide: 1.2, shown: 0 }); bg(road.unroll(1, 3)); play('chime'); }, '專心': () => { glint(CENTRE, 1.4, -0.4, '#ffd0a0', 24); play('heart'); }, '一心稱讚你': () => { man.face('harp'); tune([0, 2, 4, 7, 9]); } }, { hold: 1 });
  const rescue = await changeScene(() => { openGround({ ...SKY.ember, stars: 0.2, place: 'zoar' }, { mood: 'hold', hill: 1, grass: 60, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); const sunk = cast('大衛', CENTRE + 0.4), hole = pitWith(CENTRE + 0.4, sunk, { deep: 1.2 }), glow = heaven(CENTRE + 0.4, { z: -2, rest: 0.001, width: 0.7 }); sunk.face('up'); standBy(CENTRE); return { sunk, hole, glow }; });
  await tell(13, 13, { '慈愛是大的': () => { bg(rescue.glow.to(1, 1.6)); play('light'); }, '救了我的靈魂': () => { bg(rescue.hole.lift(2.4)); play('rise'); skyTo('dawn', 4); }, '極深的陰間': () => { tune([0, 4, 7]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function aSignOfYourGoodness() {
  // 峽谷裡一群強橫的人圍上來；一顆星從天上落到他手邊，他們就退了
  openGround({ ...SKY.bronze, place: 'wadi' }, { mood: 'war', hill: 1.2, grass: 120, trees: [[-10, -6, 'rock:1'], [29, -6, 'broomtree']], sun: null }); const man = cast('逃難的大衛', CENTRE, { z: -0.7 }), gang = shades((P2() ? [-3.4, -2.3, 2.4, 3.5] : [-6.4, -5, -3.6, 3.8, 5.2, 6.6]).map((dx, index) => [['scoundrel', 'soldier', 'officer'][index % 3], CENTRE + dx, -1.2 - index % 2 * 0.5, ['crimson', 'iron', 'plum'][index % 3]])); gang.forEach(person => { holding(person, 'bat', { dx: 0.4, dy: 0.7, scale: 0.6 }); person.face('side', person.p.x > CENTRE); }); man.face('side'); await arrive(CENTRE, '走到峽谷裡的人旁邊');
  await tell(14, 14, { '起來攻擊我': () => { tremble(gang, 0.1); play('drum'); play('roar'); }, '尋索我的命': () => { gang.forEach(person => bg(walkTo(person, person.p.x + (person.p.x < CENTRE ? 0.7 : -0.7), person.p.z))); play('step'); man.face('glum'); }, '放在眼中': 'low' }, { hold: 1 });
  const token = orbOfLight(CENTRE, P2() ? 8.4 : 7, -0.9, { colour: 'blue', size: 0.6 });
  await tell(15, 16, { '有憐憫': () => { man.face('up'); skyTo('dusk', 4, { stars: 0.4 }); play('harp'); }, '不輕易發怒': 'breath', '慈愛和誠實': () => { bg(token.show(1)); play('star'); }, '向我轉臉': () => { bg(token.go(CENTRE, P2() ? 5.6 : 4.8, 2)); play('chime'); }, '力量賜給僕人': () => { man.face('pray'); play('heart'); } }, { hold: 1 });
  await tell(17, 17, { '恩待我的憑據': () => { bg(token.go(CENTRE + 0.9, 1.5, 2).then(() => { token.burst(60); man.face('up'); const light = heaven(CENTRE, { z: -2.6, rest: 0.001, width: 1 }); bg(light.to(0.9, 1.4)); play('light'); })); }, '看見便羞愧': () => { poses(gang, 'glum'); gang.forEach((person, index) => later(0.6 + index * 0.1, () => bg(walkTo(person, person.p.x + (person.p.x < CENTRE ? -13 : 13), person.p.z)))); play('step'); skyTo('dawn', 4); }, '安慰我': () => { flock('dove', 5, { y: 8, z: -8 }); petals(20, CENTRE, 14); tune([0, 2, 4, 5, 7]); } }, { hold: 2.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [inclineYourEar, allNationsShallWorship, aSignOfYourGoodness];
