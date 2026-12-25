// 詩篇第一百二十七篇（所羅門上行之詩）：若不是耶和華建造房屋；兒女是耶和華所賜的產業
import { Actor, P2, bg, glint, later, people, petals, play, room, tween } from './kit.js';
import { layOn, nightRoom, poses, shades, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate } from './town.js';
import { openGround } from './kingdom.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function unlessTheLordBuildsTheHouse() {
  // 工人堆石頭，堆了又倒；光照下來，牆就站住了；夜裡守城的人打瞌睡，城上的光還亮著；屋裡的人安心睡著
  openGround({ ...SKY.dawn, place: 'dothan' }, { mood: 'city', hill: 0.9, grass: 420, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const size = P2() ? 0.32 : 0.38, wide = P2() ? 1.24 : 1.48, tall = P2() ? 0.86 : 1.02, wall = [0, 1, 2].flatMap(row => [0, 1, 2].map(i => { const x = CENTRE + (P2() ? 0.8 : 1.4) + (i - 1 + row % 2 * 0.2) * wide, block = new Actor('hallstone', x, -2.6, { y: 0.75 + row * tall, scale: size, sink: 0, shadow: false }); block.home = [x, 0.75 + row * tall]; block.row = row; return block; })), builders = people((P2() ? [-1.8, 3.6] : [-2.4, 5.2]).map((dx, index) => [['mason', 'mason'][index], CENTRE + dx, -0.9, ['clay', 'moss'][index]])), light = heaven(CENTRE + (P2() ? 0.8 : 1.4), { z: -3, rest: 0.001, width: 1.3 }); builders.forEach((person, index) => { person.face('dig'); person.a.flip = index === 1; }); await arrive(CENTRE, '走到正在蓋的房子旁邊');
  await tell(1, 1, { '（所羅門': 'harp', '枉然勞力': () => { play('crash'); quake(0.14, 1); wall.filter(block => block.row > 0).forEach((block, index) => { const [x, y] = block.home; bg(tween(0.9, t => { block.p.x = x + (index - 2.5) * 0.7 * t; block.p.y = y + (0.75 - y) * t * t; block.p.z = -2.6 + t * 1.2; block.mesh.rotation.z = (index - 2) * 0.3 * t; })); }); poses(builders, 'glum'); }, '看守城池': () => { bg(light.to(0.9, 2)); play('light'); wall.forEach((block, index) => later(index * 0.12, () => { const from = [block.p.x, block.p.y, block.p.z], turn = block.mesh.rotation.z; bg(tween(1, t => { block.p.set(from[0] + (block.home[0] - from[0]) * t, from[1] + (block.home[1] - from[1]) * t, from[2] + (-2.6 - from[2]) * t); block.mesh.rotation.z = turn * (1 - t); })); })); poses(builders, 'up'); play('rise'); }, '枉然警醒': 'chime' }, { hold: 1.4 });
  const night = await changeScene(() => { const room = nightRoom(CENTRE, { mood: 'rest', bright: 7 }), sleeper = people([['father', CENTRE, -0.8, 'ochre']])[0], light2 = heaven(CENTRE + 1.4, { z: -1.6, rest: 0.001, width: 0.9 }); sleeper.face('sit'); standBy(CENTRE); return { room, sleeper, light2 }; });
  await tell(2, 2, { '清晨早起': () => { night.sleeper.face('glum'); play('step'); }, '勞碌得來的飯': 'low', '安然睡覺': () => { layOn(night.sleeper, night.room.cot); night.room.flame.to(0.3, 2); bg(night.light2.to(0.6, 2.4)); play('light'); tune([4, 2, 0]); } }, { hold: 3, endHold: 1 }); await close();
}

async function likeArrowsInTheHandOfAWarrior() {
  // 箭袋裡一枝一枝的箭，變成一個一個跑出來的孩子；長大了，和父親一起站在城門口
  openGround({ ...SKY.morning, place: 'gilead' }, { mood: 'pipe', hill: 0.9, grass: 640, flowers: 0.9, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const father = people([['father', CENTRE - (P2() ? 1.4 : 2), -0.7, 'ochre']])[0], quiver = new Actor('quiver', CENTRE - (P2() ? 0.5 : 0.8), -1.1, { scale: 0.62 }), children = people((P2() ? [0.6, 1.5, 2.4, 3.3] : [0.8, 1.9, 3, 4.1, 5.2]).map((dx, index) => [['boy', 'girl', 'youth', 'boy', 'maid'][index], CENTRE + dx, -0.6, ['clay', 'rose', 'moss', 'azure', 'saffron'][index], [0.7, 0.66, 0.9, 0.78, 0.9][index]])); children.forEach(child => { child.a.mesh.visible = false; }); father.face('side'); await arrive(CENTRE, '走到拿著箭袋的父親旁邊');
  await tell(3, 4, { '所賜的產業': () => { father.face('up'); play('light'); play('heart'); }, '所給的賞賜': () => { glint(quiver.p.x, 1.4, -0.8, '#ffe2a0', 24); play('chime'); }, '少年時': () => { father.face('side'); children.forEach((child, index) => later(index * 0.4, () => { child.a.mesh.visible = true; child.face('up'); glint(child.p.x, 1.1, -0.3, '#ffe2a0', 14); play('pop'); tune([index * 2]); })); } }, { hold: 2.2 });
  const gate = await changeScene(() => { cityGate({ ...SKY.gold, place: 'jezreel' }, { centre: CENTRE + (P2() ? 1 : 1.6), elders: P2() ? 0 : 2, mood: 'city', extras: false }); const old = people([['elder', CENTRE - (P2() ? 2.2 : 3), -0.7, 'ochre']])[0], grown = people((P2() ? [-1.1, 0, 1.1] : [-1.8, -0.6, 0.6, 1.8]).map((dx, index) => [['man', 'youth', 'father', 'man'][index], CENTRE + dx, -0.8, ['clay', 'moss', 'azure', 'wool'][index]])), foe = shades([['prince', CENTRE + (P2() ? 3.3 : 5), -0.9, 'crimson']])[0]; [old, ...grown].forEach(person => person.face('side')); foe.face('side', true); standBy(CENTRE); return { old, grown, foe }; });
  await tell(5, 5, { '便為有福': () => { play('horn'); gate.old.face('up'); }, '和仇敵說話': () => { play('say3'); play('step'); }, '不至於羞愧': () => { bg(walkTo(gate.foe, CENTRE + 16, -0.9)); [gate.old, ...gate.grown].forEach(person => person.face('up')); play('heart'); petals(20, CENTRE, 16); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [unlessTheLordBuildsTheHouse, likeArrowsInTheHandOfAWarrior];
