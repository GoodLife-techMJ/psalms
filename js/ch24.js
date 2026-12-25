// 詩篇第二十四篇：大地從水上升起來；眾城門抬起頭，榮耀的王要進來
import { Actor, P2, bg, flock, glint, later, lerp, people, petals, play, tween } from './kit.js';
import { poses, risingGate, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { arkBearers } from './shiloh.js';
import { openGround } from './kingdom.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function foundedOnTheSeas() {
  // 一片大海，陸地從水裡升起來，長出樹，有了燈火
  const sea = greatSea({ ...SKY.dawn }, { mood: 'sea', near: -1.2, centre: CENTRE }), land = new Actor('hillrock', CENTRE + (P2() ? 1 : 2), -5.4, { scale: P2() ? 0.92 : 1.12, sink: 0, shadow: false, y: P2() ? -9 : -11 }), top = 1.5, trees = [[-2.4, 'tree:olive'], [2.2, 'veg:oak:1'], [0, 'tree:fig']].map(([dx, kind]) => new Actor(kind, CENTRE + (P2() ? 1 : 2) + dx * (P2() ? 0.7 : 1.1), -5.1, { y: top - Math.abs(dx) * 0.35, scale: 0.4, birth: 0.001, shadow: false, sink: 0 })); sea.rise(0.5, 1); await arrive(CENTRE, '走到大海邊', { lane: 2.1, up: [4.4, 3.6], pitch: 12 });
  await tell(1, 1, { '其中所充滿的': () => { flock('dove', 6, { y: 7, z: -8 }); play('bird'); }, '住在其間的': 'chime', '都屬耶和華': () => { skyTo('morning', 4); play('horn'); } }, { hold: 0.6 });
  await tell(2, 2, { '建立在海上': () => { const from = land.p.y; bg(tween(3, t => { land.p.y = lerp(from, 0.1, t); })); play('rumble'); quake(0.16, 2.6); sea.calm(3); }, '安定在大水': () => { trees.forEach((tree, index) => later(index * 0.4, () => { bg(tree.birth(1)); play('chime'); })); play('light'); } }, { hold: 2, endHold: 3.4 }); await close();
}

async function whoMayAscend() {
  openGround({ ...SKY.morning, place: 'moriah' }, { mood: 'psalm', hill: 1.4, grass: 520, flowers: 0.3, trees: [[-10, -5.8, 'olive'], [29, -5.8, 'olive']] }); const hill = new Actor('hillrock', CENTRE + (P2() ? 2.4 : 5), -4.6, { scale: P2() ? 0.86 : 0.98, sink: 0.2 }), summit = heaven(hill.p.x, { z: -5.2, rest: 0.4, width: 0.5 }), basin = new Actor('basin', CENTRE - (P2() ? 1.4 : 2), -2.2, { scale: 0.8 }), climbers = people([['elder', CENTRE - (P2() ? 3.2 : 4.4), -0.8, 'wool'], ['widow', CENTRE - (P2() ? 2.3 : 3.2), -1.1, 'dim'], ['youth', CENTRE - (P2() ? 0.4 : 0.6), -0.7, 'sky'], ['mother', CENTRE + (P2() ? 0.6 : 0.8), -1, 'teal']], { sp: 1.6 }); poses(climbers, 'side'); await arrive(CENTRE, '走到山腳下');
  await tell(3, 4, { '誰能登': () => { poses(climbers, 'up'); summit.pulse(1.1); play('horn'); }, '站在他的聖所': 'chime', '手潔心清': () => { bg(walkTo(climbers[2], basin.p.x + 0.8, -1.8, true)); later(1.2, () => { play('splash'); glint(basin.p.x, 1.9, -2, '#c0e8ff', 24); }); }, '不懷詭詐': () => { poses(climbers, 'pray'); play('light'); } }, { hold: 1.4 });
  await tell(5, 6, { '蒙耶和華賜福': () => { petals(24, CENTRE, 14); play('harp'); }, '使他成義': () => { bg(summit.to(0.9, 2)); play('light'); }, '尋求耶和華': () => { climbers.forEach((person, index) => bg(walkTo(person, hill.p.x - 1.6 + index * 0.9, -2.2 - index % 2 * 0.4).then(() => person.face('up')))); play('step'); }, '尋求你面的': 'chime' }, { endHold: 3 }); await close();
}

async function liftUpYourHeads() {
  // 第一次問，門抬起一半；第二次，整個舉起來，約櫃進城
  openGround({ ...SKY.dawn, place: 'salem' }, { mood: 'light', hill: 0.5, grass: 260, flowers: 0.1, trees: [], path: 0.7 }); const gate = risingGate(CENTRE + (P2() ? 0.6 : 1.4)), middle = gate.gate.p.x, glory = heaven(middle, { z: -6, rest: 0.001, width: 1 }), ark = arkBearers(CENTRE - (P2() ? 10 : 15), -1.1, { speed: 1.7 }), crowd = people([['levite', CENTRE + (P2() ? 3.2 : 5.4), -0.8, 'linen'], ['singer', CENTRE + (P2() ? 4.2 : 6.6), -1.1, 'purple'], ['singerb', CENTRE + 7.8, -0.8, 'azure']].slice(0, P2() ? 2 : 3)), keepers = [-1, 1].map(side => new Actor('citywall:x', middle + side * (P2() ? 8 : 9.6), -4.3, { scale: P2() ? 0.62 : 0.72 })); void keepers; poses(crowd, 'side', () => true); await arrive(CENTRE, '走到古老的城門前', { up: [4.4, 3.6], reach: [6.2, 10.6, 8.8] });
  await tell(7, 8, { '抬起頭來': () => { quake(0.1, 1.6); gate.lift(0.25, 1.6); play('horn'); }, '你們要被舉起': () => { gate.lift(0.5, 1.8); }, '將要進來': () => { bg(walkTo(ark, CENTRE - (P2() ? 1.4 : 2.4), -1.1)); play('step'); bg(glory.to(0.5, 2)); }, '是誰呢': () => { poses(crowd, 'up'); play('say3'); }, '有力有能的': () => { play('drum'); glory.pulse(1); }, '在戰場上': 'horn' }, { hold: 1 });
  await tell(9, 10, { '抬起頭來': () => { gate.lift(0.75, 1.4); play('horn'); }, '你們要把頭抬起': () => { gate.lift(1, 2.2); quake(0.14, 2); }, '將要進來': () => { bg(walkTo(ark, middle, -2.6)); play('step'); }, '是誰呢': 'say6', '萬軍之耶和華': () => { bg(glory.to(1.5, 2)); skyTo('glory', 3); play('horn'); }, '他是榮耀的王': () => { poses(crowd, 'bow'); ark.bearers.forEach(bearer => bearer.face('up')); petals(40, CENTRE, 18); play('light'); } }, { hold: 1.4, endHold: 2.4 }); await close(2);
}

export const SCENES = [foundedOnTheSeas, whoMayAscend, liftUpYourHeads];
