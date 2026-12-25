// 詩篇第一百一十六篇：我愛耶和華，因為他聽了我的聲音；我要舉起救恩的杯
import { Actor, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { cord, way } from './psalmland.js';
import { poses, skyTo, tears, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { templeCourt } from './temple.js';

const CENTRE = 10.4;

async function heHeardMyVoice() {
  // 現在的他抬頭說「我愛」；從前的他被繩索纏住，呼求的時候，繩子一條一條斷了
  openGround({ ...SKY.dawn, place: 'beer' }, { mood: 'strings', hill: 0.9, grass: 460, flowers: 0.4, trees: [[-10, -6, 'olive'], [29, -6, 'tamarisk']] }); const man = people([['father', CENTRE, -0.7, 'coat']])[0], light = heaven(CENTRE, { z: -2.4, rest: 0.001, width: 0.8 }); man.face('up'); await arrive(CENTRE, '走到一個抬著頭的人旁邊');
  await tell(1, 2, { '我愛耶和華': () => { play('heart'); glint(CENTRE, 1.8, -0.4, '#ffd0c0', 30); }, '他聽了我的聲音': () => { bg(light.to(0.6, 2)); play('light'); }, '一生要求告': () => { man.face('pray'); tune([0, 2, 4]); } }, { hold: 0.8 });
  const past = await changeScene(() => { openGround({ ...SKY.deepnight, stars: 0.1, place: 'sulphur' }, { mood: 'grief', hill: 0.6, grass: 0, trees: [], sun: null }); const bound = people([['father', CENTRE, -0.7, 'sack']])[0], ropes = [[-1, 3.4, 1.2], [1, 3.2, 1.5], [-1, 0.6, 0.9], [1, 0.7, 1.1]].map(([side, y, low]) => cord(() => [CENTRE + side * (P2() ? 4.6 : 7), y, -1], () => [CENTRE + side * 0.2, low, -0.4], { slack: 0.3 })), beam = heaven(CENTRE, { z: -1.6, rest: 0.001, width: 1 }); bound.face('glum'); standBy(CENTRE); return { bound, ropes, beam }; });
  await tell(3, 4, { '死亡的繩索': () => { play('creak'); tremble([past.bound], 0.05); }, '陰間的痛苦': 'low', '患難愁苦': () => { past.bound.face('sit'); tears(past.bound, 4, 5); play('breath'); }, '便求告耶和華': () => { past.bound.face('pray'); play('heart'); }, '求你救我': () => { bg(past.beam.to(0.6, 2)); play('light'); } }, { hold: 0.8 });
  await tell(5, 6, { '以憐憫為懷': 'harp', '保護愚人': () => { bg(past.beam.to(1, 2)); play('chime'); }, '他救了我': () => { past.ropes.forEach((rope, index) => later(index * 0.3, () => { play('crack'); rope.fall(); })); later(1.2, () => { past.bound.face('up'); skyTo('dawn', 3); play('horn'); tune([0, 4, 7, 12]); }); } }, { hold: 2.6, endHold: 1 }); await close();
}

async function returnToYourRest() {
  // 樹蔭下，眼淚停了；他站起來，走在發亮的路上，腳沒有滑倒
  openGround({ ...SKY.morning, place: 'elim' }, { mood: 'rest', hill: 0.9, grass: 620, flowers: 0.8, trees: [[-10, -6, 'palm'], [29, -6, 'palm']] }); new Actor('tree:oak:3', CENTRE - (P2() ? 0.4 : 1), -2.8, { scale: P2() ? 0.9 : 1.1, sway: 0.02 }); const man = people([['father', CENTRE - (P2() ? 0.4 : 1), -0.8, 'coat']], { sp: 1.6 })[0], road = way(t => [CENTRE - 1 + t * (P2() ? 8 : 15), 0.3 + Math.sin(t * 3) * 0.4], { wide: 1.2, shown: 0, gold: '#fff0b0' }); man.face('sit'); await arrive(CENTRE, '走到大樹底下');
  await tell(7, 8, { '歸安樂': () => { play('breath'); play('harp'); }, '用厚恩待你': () => { petals(18, CENTRE, 14); play('chime'); }, '免了死亡': () => { man.face('up'); play('heart'); glint(man.p.x, 1.6, -0.4, '#ffe2a0', 24); }, '免了流淚': () => { play('light'); }, '免了跌倒': () => { bg(road.unroll(1, 2)); bg(road.lit(1, 2)); play('rise'); } }, { hold: 0.8 });
  await tell(9, 11, { '行活人之路': () => { bg(walkTo(man, CENTRE + (P2() ? 1.8 : 3.4), 0).then(() => man.face('up'))); play('step'); tune([0, 2, 4, 5, 7]); }, '我因信': 'horn', '極大的困苦': () => { play('low'); }, '都是說謊的': () => { man.face('glum'); play('say5'); later(1.6, () => { man.face('up'); play('light'); }); } }, { hold: 2.6, endHold: 1 }); await close();
}

async function theCupOfSalvation() {
  // 殿的院子裡，他把杯舉起來；鬆開的繩子放在地上；眾民在四圍，一起唱
  templeCourt({ ...SKY.gold }, { stage: 4, centre: CENTRE + 0.4, altar: CENTRE + (P2() ? 3 : 6.4), mood: 'psalm' }); const man = people([['father', CENTRE, -0.5, 'coat']])[0], crowd = people((P2() ? [-2.2, -1.2, 1.4] : [-3.4, -2.3, -1.2, 1.5, 2.7, 3.9]).map((dx, index) => [['mother', 'elder', 'youth', 'widow', 'father', 'maid'][index], CENTRE + dx, -1, ['teal', 'wool', 'moss', 'sack', 'ochre', 'saffron'][index]])), light = heaven(CENTRE, { z: -2.6, rest: 0.001, width: 1 }), cup = new Actor('greatcup', CENTRE, -0.4, { y: 2.6, scale: P2() ? 0.24 : 0.28, sink: 0, shadow: false, birth: 0.001 }); poses(crowd, 'down'); man.face('down'); await arrive(CENTRE, '走進殿的院子');
  await tell(12, 14, { '拿甚麼報答': () => { man.face('up'); play('harp'); }, '救恩的杯': () => { bg(cup.birth(0.6)); bg(tween(2, t => { cup.p.y = 2.2 + t * 0.8; })); bg(light.to(0.9, 2)); play('light'); play('chime'); tune([0, 4, 7]); }, '在他眾民面前': () => { poses(crowd, 'up'); play('horn'); } }, { hold: 1 });
  await tell(15, 16, { '看聖民之死': () => { skyTo('dusk', 2.4, { stars: 0.6 }); play('low'); glint(CENTRE, 7, -4, '#ffffff', 40); play('star'); }, '真是你的僕人': () => { man.face('pray'); play('heart'); }, '解開我的綁索': () => { const rope = new Actor('fetters', CENTRE + 0.6, 0.1, { scale: 0.6, shadow: false }); play('clang'); bg(tween(1.2, t => { rope.p.x = CENTRE + 0.6 + t * 1.6; rope.mesh.rotation.z = -t; })); skyTo('gold', 2.4); } }, { hold: 1 });
  await tell(17, 19, { '感謝為祭': () => { man.face('up'); play('flute'); }, '殿的院內': () => { petals(20, CENTRE, 18); play('drum'); }, '你們要讚美': () => { cheer([man, ...crowd], CENTRE); bg(light.to(1.1, 2)); flock('dove', 7, { y: 9, z: -8 }); play('horn'); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [heHeardMyVoice, returnToYourRest, theCupOfSalvation];
