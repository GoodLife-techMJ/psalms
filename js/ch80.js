// 詩篇第八十篇：你從埃及挪出一棵葡萄樹；求你使你的臉發光，我們便要得救
import { Actor, P2, bg, fire, flock, flocks, glint, later, people, petals, play, tween, wait } from './kit.js';
import { backAway, stirDust, sunrise, way } from './psalmland.js';
import { poses, shadeBeasts, shades, skyTo, tears, tune } from './psalmthings.js';
import { growingVine } from './psalmstories.js';
import { tremble } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { standards } from './names.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function shineForth() {
  // 夜裡的牧場；三個支派的旗；兩個金基路伯中間發出光來
  openGround({ ...SKY.deepnight, stars: 0.6, place: 'gilead' }, { mood: 'still', hill: 1, grass: 520, trees: [[-10, -6, 'oak'], [29, -6, 'cypress']] }); flocks(P2() ? 5 : 9, CENTRE + (P2() ? 1.4 : 2.6), -1.6, P2() ? 2.4 : 4, { d: 1.2 }); const shepherd = people([['elder', CENTRE - (P2() ? 1 : 1.4), -0.7, 'wool']])[0], high = P2() ? 6.4 : 5, cherubs = [-1, 1].map(side => { const cherub = new Actor('goldcherub', CENTRE + side * (P2() ? 1.7 : 2.4), -6, { y: high, scale: P2() ? 0.36 : 0.44, sink: 0, shadow: false, birth: 0.001 }); cherub.u.uLit.value = 0.7; return cherub; }), light = heaven(CENTRE, { z: -5.4, rest: 0.001, width: 1.2 }); holding(shepherd, 'staff', { dx: 0.46, dy: 0, scale: 0.88 }); shepherd.face('side'); await arrive(CENTRE, '走到夜裡的羊群旁邊', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(1, 1, { '（亞薩的詩': 'harp', '如領羊群之': 'sheep', '留心聽': () => { shepherd.face('up'); play('breath'); }, '二基路伯': () => { cherubs.forEach(cherub => bg(cherub.birth(1.6))); play('chime'); }, '發出光來': () => { bg(light.to(0.8, 2)); play('light'); glint(CENTRE, high + 1.6, -5, '#fff0c0', 50); } }, { hold: 1.2 });
  await tell(2, 2, { '在以法蓮': () => { standards(['以法蓮', '便雅憫', '瑪拿西'], CENTRE, { z: -2.6, spacing: P2() ? 2.6 : 4, rows: 1 }); play('drum'); play('wind'); }, '施展你的大能': () => { play('horn'); } });
  await tell(3, 3, { '使我們回轉': () => { shepherd.face('pray'); play('harp'); }, '使你的臉發光': () => { bg(light.to(1.2, 2)); skyTo('dawn', 4); sunrise(3); play('light'); }, '便要得救': () => { shepherd.face('up'); tune([0, 2, 4, 7]); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function breadOfTears() {
  // 傍晚的飯桌：餅還沒有動，眼淚滴在碗裡；鄰邦的人隔著牆爭鬧
  openGround({ ...SKY.dusk, stars: 0.2, place: 'ephraimhills' }, { mood: 'grief', hill: 1, grass: 420, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); new Actor('tent:2', CENTRE - (P2() ? 2.6 : 4.4), -3.2, { scale: 0.8 }); new Actor('spread', CENTRE, 0, { scale: 0.7, shadow: false }); const bowl = new Actor('cup', CENTRE + 0.5, 0.1, { scale: 0.8, shadow: false }), family = people([['father', CENTRE - 1.5, -0.7, 'ochre'], ['mother', CENTRE - 0.5, -0.9, 'teal'], ['elder', CENTRE + 0.7, -0.9, 'wool'], ['boy', CENTRE + 1.6, -0.6, 'clay', 0.72]]), neighbours = shades((P2() ? [3.2, 4.2] : [5, 6.2, 7.4]).map((dx, index) => [['merchant', 'officer', 'philistine'][index], CENTRE + dx, -2.2, ['plum', 'iron', 'crimson'][index]]), { colour: '#8c849c' }); poses(family, 'sit'); await arrive(CENTRE, '走到吃飯的一家人旁邊');
  await tell(4, 5, { '禱告發怒': () => { family[0].face('pray'); play('low'); }, '要到幾時呢': 'breath', '眼淚當食物': () => { poses(family, 'glum'); family.forEach((person, index) => later(index * 0.4, () => tears(person, 7, 7))); play('splash'); play('harp'); }, '量出眼淚': () => { glint(bowl.p.x, 1, 0.2, '#a8d8ff', 18); play('splash'); } }, { hold: 1.4 });
  await tell(6, 7, { '因我們紛爭': () => { tremble(neighbours, 0.1); play('say4'); play('clang'); }, '彼此戲笑': () => { poses(neighbours, 'up'); play('say5'); }, '使我們回轉': () => { poses(family, 'pray'); play('harp'); }, '使你的臉發光': () => { const light = heaven(CENTRE, { z: -2.4, rest: 0.001, width: 1 }); bg(light.to(0.8, 2)); play('light'); }, '便要得救': () => { poses(family, 'up'); tune([0, 2, 4, 7]); } }, { hold: 1.6, endHold: 1 }); await close();
}

async function aVineOutOfEgypt() {
  // 栽下一棵苗，看它扎根、伸枝，一直爬到海邊和大河
  openGround({ ...SKY.morning, place: 'goodland' }, { mood: 'psalm', hill: 0.9, grass: 720, flowers: 0.6, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const vine = growingVine(CENTRE + (P2() ? 0.2 : 0.6), -2.6), farmer = people([['father', CENTRE - (P2() ? 1.8 : 2.6), -0.8, 'ochre']])[0], water = [-1, 1].map(side => way(t => [CENTRE + side * (P2() ? 3 + t * 5 : 6 + t * 9), -4.6 + Math.sin(t * 5) * 0.4 + t * 2.4], { wide: 1.8, shown: 0, colour: '#3478a8', gold: '#b8ecff' })); farmer.face('dig'); await arrive(CENTRE, '走到剛栽下的葡萄樹旁邊', { up: [4.4, 3.6] });
  await tell(8, 8, { '從埃及': 'step', '一棵葡萄樹': () => { play('dig'); bg(vine.grow(1, 1)); }, '趕出外邦人': 'horn', '把這樹栽上': () => { farmer.face('dig'); play('dig'); stirDust(vine.p.x, 16, 1.6); } }, { hold: 1 });
  await tell(9, 10, { '預備了地方': () => { farmer.face('up'); play('chime'); }, '深深扎根': () => { quake(0.06, 1); play('rumble'); bg(vine.grow(2, 1)); }, '爬滿了地': () => { bg(vine.grow(3, 1)); }, '遮滿了山': () => { bg(vine.grow(4, 1)); play('wind'); }, '佳美的香柏樹': () => { glint(vine.p.x, 4, -2.2, '#c8f0a0', 30); } }, { hold: 1 });
  await tell(11, 11, { '長到大海': () => { bg(water[0].unroll(1, 2)); play('splash'); }, '延到大河': () => { bg(water[1].unroll(1, 2)); play('splash'); bg(vine.grow(5, 1)); later(1.4, () => { petals(22, CENTRE, 18, ['#c8f0a0', '#a0d870', '#e8ffc0']); tune([0, 2, 4, 5, 7]); flock('dove', 5, { y: 8, z: -8 }); }); } }, { hold: 3, endHold: 1 }); await close();
}

async function whyHaveYouBrokenItsWalls() {
  // 籬笆倒了；過路的人摘取，野豬從林中出來；樹燒過了
  openGround({ ...SKY.bronze, place: 'highland' }, { mood: 'war', hill: 1, grass: 460, trees: [[-10, -6, 'oak'], [29, -6, 'oak']], sun: null }); const vine = growingVine(CENTRE + (P2() ? 0.2 : 0.6), -2.8, { stage: 5 }), fence = (P2() ? [-2.6, 2.8] : [-5.6, 0.6, 6.8]).map(dx => new Actor('palisade', CENTRE + dx, -1.5, { scale: P2() ? 0.84 : 1 })), pickers = shades((P2() ? [-1.2, 1.4] : [-2.2, 1.6, 3.4]).map((dx, index) => [['merchant', 'youth', 'woman'][index], CENTRE + dx, -0.9, ['plum', 'moss', 'rose'][index]]), { colour: '#b0a4a8', hidden: true }); await arrive(CENTRE, '走到葡萄樹的籬笆邊', { up: [4.4, 3.6] });
  await tell(12, 12, { '這樹的籬笆': () => { play('crack'); quake(0.1, 1); fence.forEach((panel, index) => later(index * 0.4, () => { play('crash'); stirDust(panel.p.x, 20, 3); bg(tween(0.8, t => { panel.mesh.scale.y *= 1 - 0.06 * t; panel.p.y -= 0.035; panel.mesh.rotation.z = (index % 2 ? -1 : 1) * t * 0.14; }).then(() => { panel.mesh.visible = false; [-1.4, 0.2, 1.6].forEach((shift, bit) => { const plank = new Actor(bit === 1 ? 'branch' : 'planks', panel.p.x + shift, -1.4 + bit * 0.3, { scale: 0.44, shadow: false }); plank.mesh.rotation.z = (bit - 1) * 0.3; }); })); })); }, '過路的人摘取': () => { bg(pickers.appear(0.8)); later(0.8, () => { poses(pickers, 'up'); pickers.forEach(person => holding(person, 'cluster', { dx: 0.36, dy: 0.8, scale: 0.5 })); }); play('step'); } }, { hold: 1.4 });
  await tell(13, 13, { '林中出來的野豬': () => { backAway(pickers, CENTRE - 20, 10, 4); const boars = (P2() ? [0, 2.4] : [0, 2.6, 5]).map((lag, index) => new Actor('wildboar', CENTRE - 11 - lag, -0.7 - index * 0.4, { scale: 0.84 })); boars.forEach((boar, index) => { boar.u.uLit.value = 0.25; const from = boar.p.x, to = CENTRE + (P2() ? [1.6, -1.6] : [2.4, -1.6, 5])[index]; bg(tween(3, t => { boar.p.x = from + (to - from) * t; boar.p.y = 0.72 + Math.abs(Math.sin(t * 30)) * 0.12; }).then(async () => { for (let i = 0; i < 6; i++) { boar.mesh.rotation.z = -0.1; play('dig'); await wait(0.3); boar.mesh.rotation.z = 0; await wait(0.4); } })); }); play('rumble'); }, '把它糟踏': () => { stirDust(CENTRE, 40, 7); play('crack'); vine.setArt('greatvine:3'); }, '野地的走獸': () => { shadeBeasts('fox', P2() ? [[CENTRE + 3.4, -1.8]] : [[CENTRE - 5.6, -1.8], [CENTRE + 7, -1.8]], { scale: 0.8 }); play('low'); } }, { hold: 1.6 });
  await tell(14, 16, { '求你回轉': 'horn', '從天上垂看': () => { const light = heaven(vine.p.x, { z: -3.4, rest: 0.001, width: 1 }); bg(light.to(0.5, 2)); play('light'); }, '你為自己所堅固': 'heart', '已經被火焚燒': () => { const flames = [-1.6, 0, 1.6].map(dx => fire(vine.p.x + dx * (P2() ? 0.8 : 1), -2.5, 1.2, 1.6, 0)); flames.forEach(flame => { bg(tween(0.8, t => { flame.k = t; })); later(3.4, () => bg(tween(2, t => { flame.k = 1 - t; }))); }); later(1, () => bg(vine.burn())); skyTo('ash', 3); }, '被刀砍伐': 'crack', '就滅亡了': 'low' }, { hold: 2.2, endHold: 3 }); await close();
}

async function reviveUs() {
  // 燒過的樹旁，眾人禱告；根上又發出嫩芽，一枝一枝長回來
  openGround({ ...SKY.mist, place: 'canaan' }, { mood: 'still', hill: 0.9, grass: 420, flowers: 0.4, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const vine = growingVine(CENTRE + (P2() ? 0.2 : 0.4), -2.8, { stage: 'burnt' }), folk = people((P2() ? [-2.2, -1.1, 1.2, 2.3] : [-3.6, -2.4, -1.2, 1.4, 2.6, 3.8]).map((dx, index) => [['elder', 'mother', 'father', 'youth', 'widow', 'boy'][index], CENTRE + dx, -0.8, ['wool', 'teal', 'ochre', 'moss', 'sack', 'clay'][index], index === 5 ? 0.72 : 1])), light = heaven(vine.p.x, { z: -3.4, rest: 0.001, width: 1.1 }); vine.stage = 0; poses(folk, 'glum'); await arrive(CENTRE, '走到燒過的樹旁邊', { up: [4.4, 3.6] });
  await tell(17, 18, { '你的手': 'harp', '所堅固的人子': () => { bg(light.to(0.5, 2)); play('light'); }, '不退後離開你': () => { poses(folk, 'bow'); play('heart'); }, '救活我們': () => { bg(light.to(0.9, 2)); bg(vine.revive(2)); play('chime'); }, '求告你的名': () => poses(folk, 'pray') }, { hold: 1.2 });
  await tell(19, 19, { '使我們回轉': () => { bg(vine.grow(4, 0.8)); skyTo('dawn', 3); }, '使你的臉發光': () => { bg(light.to(1.1, 2)); sunrise(3); play('light'); play('horn'); }, '便要得救': () => { bg(vine.grow(5, 0.8)); cheer(folk, CENTRE); petals(30, CENTRE, 18, ['#c8f0a0', '#ffe8a8', '#e8ffc0']); flock('dove', 6, { y: 8, z: -8 }); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [shineForth, breadOfTears, aVineOutOfEgypt, whyHaveYouBrokenItsWalls, reviveUs];
