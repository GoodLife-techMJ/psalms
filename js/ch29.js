// 詩篇第二十九篇：七次「耶和華的聲音」，從大海、黎巴嫩響到曠野；最後是平安
import { Actor, Beast, G, P2, bg, flock, later, onUpdate, people, petals, play, setMood, tween, tweenEnv } from './kit.js';
import { stirDust } from './psalmland.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { lebanon } from './temple.js';
import { gatheringLights, greatSea } from './wonders.js';
import { quake } from './battle.js';
import { rainbow } from './world.js';

const CENTRE = 10.4;

async function ascribeToTheLord() {
  const host = gatheringLights({ centre: CENTRE }); const glory = heaven(CENTRE, { z: -6, rest: 0.6, width: 1.1 }); await arrive(CENTRE, '走到聚集的光前面', { up: [4.4, 3.6] });
  await tell(1, 2, { '榮耀、能力': () => { host.arrive(0.42, 2); glory.pulse(1.3); play('horn'); }, '名所當得的': 'chime', '以聖潔的': () => { petals(30, CENTRE, 16); play('light'); }, '敬拜耶和華': () => { host.brighten(0.7); bg(glory.to(1.2, 2)); tune([0, 4, 7, 9]); } }, { hold: 1, endHold: 3 }); await close();
}

async function overManyWaters() {
  const sea = greatSea({ ...SKY.storm }, { mood: 'flood', near: -1.2, centre: CENTRE }); sea.rise(0.8, 2); await arrive(CENTRE, '走到大海邊', { lane: 2.1, up: [4.6, 3.8], pitch: 12 });
  const thunder = (dx, z = -12) => { bolt(CENTRE + dx * (P2() ? 0.5 : 1), { z }); quake(0.26, 1.6); play('thunder'); };
  await tell(3, 3, { '聲音發在水上': () => { thunder(-5); }, '神打雷': () => { thunder(6, -14); }, '在大水之上': () => { sea.rise(1.1, 2.4); thunder(0, -11); } }, { hold: 1.2 });
  await tell(4, 4, { '大有能力': () => { sea.rise(1.3, 1.6); thunder(-7); play('bigsplash'); }, '滿有威嚴': () => { thunder(5, -10); bg(tweenEnv({ hemiI: 0.6, keyI: 0.6 }, 1.6)); } }, { hold: 1.6, endHold: 3 }); await close();
}

async function cedarsOfLebanon() {
  // 香柏樹斷了；山好像小牛一樣跳
  lebanon({ ...SKY.storm }, { mood: 'war' }); const trees = (P2() ? [-2.4, 1.2, 4] : [-4.4, 0.6, 5, 9]).map((dx, index) => new Actor('lebanoncedar:0', CENTRE + dx, -2.8 - index % 2 * 1, { scale: P2() ? 0.72 : 0.8 })), calves = [0, 1, 2].map(index => new Beast('ox', CENTRE - 2.6 + index * (P2() ? 2 : 3), -0.5 - index % 2 * 0.4, { s: 0.54 })); calves.forEach((calf, index) => { calf.a.mesh.visible = false; calf.t = 999; calf.rest = index % 2 === 1; }); const snap = index => { const tree = trees[index]; if (!tree) return; tree.setArt('lebanoncedar:1'); stirDust(tree.p.x, 26, 3); play('crack'); play('crash'); }; await arrive(CENTRE, '走進黎巴嫩的香柏林', { up: [4.4, 3.6] });
  await tell(5, 5, { '震破香柏樹': () => { bolt(CENTRE + 0.6, { z: -5 }); play('thunder'); quake(0.3, 1.8); snap(1); }, '黎巴嫩的香柏樹': () => { bolt(CENTRE + 5, { z: -6 }); quake(0.3, 1.8); snap(0); later(0.6, () => snap(2)); } }, { hold: 1.4 });
  await tell(6, 7, { '跳躍如牛犢': () => { calves.forEach((calf, index) => { calf.a.mesh.visible = true; onUpdate(() => { calf.y = 0.75 + Math.abs(Math.sin(G.time * 5 + index * 1.1)) * 0.9; }); }); play('drum'); quake(0.16, 3); }, '黎巴嫩和西連': () => { quake(0.2, 2.6); play('rumble'); }, '使火焰分岔': () => { [-1, 0, 1].forEach((side, index) => later(index * 0.12, () => bolt(CENTRE + side * (P2() ? 2.6 : 5), { z: -7 }))); play('fire'); } }, { hold: 1.6, endHold: 3 }); await close();
}

async function wildernessOfKadesh() {
  openGround({ ...SKY.storm, place: 'paran' }, { mood: 'war', hill: 1.2, grass: 60, flowers: 0, trees: [], sun: null }); const trees = (P2() ? [-2.6, 3.4] : [-6, -1.4, 5, 9]).map((dx, index) => { const tree = new Actor('veg:oak:' + (1 + index % 3), CENTRE + dx, -4.2 - index % 2, { scale: 0.86 }); tree.bare = new Actor('baretree:' + (1 + index), CENTRE + dx, -4.1 - index % 2, { scale: 0.9, birth: 0.001 }); return tree; }), does = [0, 1, 2].map(index => new Beast('doe', CENTRE - (P2() ? 1.6 : 2) + index * 2.2, -1 - index % 2 * 0.6, { s: 0.82, sp: 5 })); does.forEach(doe => { doe.t = 999; }); await arrive(CENTRE, '走到曠野');
  await tell(8, 8, { '震動曠野': () => { quake(0.36, 3); stirDust(CENTRE, 60, 18); play('thunder'); }, '加低斯的曠野': () => { quake(0.36, 2.4); play('rumble'); stirDust(CENTRE, 50, 18); } }, { hold: 1 });
  await tell(9, 9, { '驚動母鹿': () => { bolt(CENTRE - 5, { z: -8 }); play('thunder'); does.forEach((doe, index) => bg(doe.go(CENTRE + 15 + index * 1.4, doe.p.z, false))); }, '脫落淨光': () => { trees.forEach(tree => { bg(tween(1.6, t => { tree.u.uBirth.value = Math.max(0.001, 1 - t); })); later(0.4, () => bg(tree.bare.birth(1.2))); }); petals(50, CENTRE, 20, ['#6c8c3c', '#a0a048', '#8c7434']); play('wind'); }, '凡在他殿中的': () => { const glory = heaven(CENTRE, { z: -5, rest: 0.001, width: 0.9 }); bg(glory.to(1.2, 2)); play('horn'); }, '他的榮耀': () => { skyTo('glory', 3); play('light'); tune([0, 4, 7, 9]); } }, { hold: 1.2, endHold: 3.4 }); await close();
}

async function theBlessingOfPeace() {
  const sea = greatSea({ ...SKY.storm }, { mood: 'flood', near: -1.2, centre: CENTRE }), glory = heaven(CENTRE + (P2() ? 1 : 2), { z: -14, rest: 0.4, width: 1.4 }), folk = people([['father', CENTRE - (P2() ? 1.6 : 1.8), 1.7, 'ochre'], ['mother', CENTRE - (P2() ? 0.6 : 0.6), 1.5, 'teal'], ['girl', CENTRE + (P2() ? 0.5 : 0.8), 1.7, 'rose', 0.72], ['elder', CENTRE + (P2() ? 1.7 : 2.2), 1.5, 'wool'], ['youth', CENTRE + (P2() ? 2.9 : 3.8), 1.7, 'sky']]); sea.rise(1, 1); poses(folk, 'up'); await arrive(CENTRE, '走到大水邊', { lane: 2.1, up: [4.4, 3.6], pitch: 12 });
  await tell(10, 10, { '洪水泛濫': () => { sea.rise(1.2, 2); play('thunder'); }, '坐著為王': () => { bg(glory.to(1.4, 2.4)); play('horn'); }, '直到永遠': () => { sea.calm(3.4); skyTo('dawn', 4); play('light'); } }, { hold: 1.4 });
  await tell(11, 11, { '賜力量給他的百姓': () => { setMood('psalm'); poses(folk, 'pray'); play('harp'); }, '賜平安的福': () => { const bow = P2() ? rainbow(CENTRE - 1, 2.6, -46, 13, { w: 3.4, px: 0.2 }) : rainbow(CENTRE, -11, -46, 24, { w: 4, px: 0.2 }); bow.u.k.value = 0.7; bg(bow.form(3)); skyTo('morning', 4); flock('dove', 6, { y: 7, z: -7 }); play('bird'); petals(24, CENTRE, 15); tune([0, 2, 4, 7]); } }, { endHold: 6 }); await close(2);
}

export const SCENES = [ascribeToTheLord, overManyWaters, cedarsOfLebanon, wildernessOfKadesh, theBlessingOfPeace];
