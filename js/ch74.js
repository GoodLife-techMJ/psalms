// 詩篇第七十四篇：求你舉步去看那日久荒涼之地；白晝屬你，黑夜也屬你
import { Actor, P2, bg, fire, flocks, glint, later, people, petals, play, tween, vanish } from './kit.js';
import { stirDust, sunrise, way, zionAfar } from './psalmland.js';
import { gush, highRock, moonPhases, poses, shadeBeasts, shades, skyTo, tune } from './psalmthings.js';
import { snowfall } from './psalmstage.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { greatSea } from './wonders.js';
import { quake, smokeColumn } from './battle.js';

const CENTRE = 10.4;

async function sheepOfYourPasture() {
  // 煙從遠處的山上冒出來，草場上的羊擠在一起
  openGround({ ...SKY.ash, place: 'pasture' }, { mood: 'grief', hill: 0.9, grass: 420, trees: [[-10, -6, 'olive'], [29, -6, 'olive']], sun: null }); zionAfar(CENTRE + (P2() ? 1.4 : 4.6), -15, { y: 1, scale: P2() ? 0.52 : 0.72 }); flocks(P2() ? 5 : 9, CENTRE + (P2() ? 1 : 1.6), -1.6, P2() ? 2.4 : 4, { d: 1.2 }); const smoke = [0, 1, 2].map(index => smokeColumn(CENTRE + (P2() ? 1.4 : 4.6) + (index - 1) * (P2() ? 1.2 : 2), -14, { y: P2() ? 6 : 8, rate: 20, height: 1.6, size: 0.26, strength: 0.001 })), man = cast('亞薩', CENTRE - (P2() ? 1.6 : 2.6), { z: -0.7 }); man.face('glum'); await arrive(CENTRE, '走到草場的羊旁邊', { up: [4.6, 3.7] });
  await tell(1, 1, { '（亞薩的訓誨詩': 'harp', '永遠丟棄我們': () => { man.face('pray'); play('low'); }, '草場的羊發怒': () => { play('sheep'); }, '如煙冒出': () => { smoke.forEach(plume => bg(tween(2, t => { plume.k = t; }))); play('fire'); play('wind'); } }, { hold: 1.2 });
  await tell(2, 3, { '古時所得來的': 'harp', '所居住的錫安山': () => { man.face('side'); play('chime'); }, '舉步去看': () => { bg(walkTo(man, CENTRE + (P2() ? 0.6 : 1), -0.7).then(() => man.face('up'))); play('step'); }, '一切惡事': 'thunder' }, { hold: 1, endHold: 3.2 }); await close();
}

async function axesAndHammers() {
  // 聖所原來的樣子；斧子、錘子、火；最後剩下燒黑的牆
  openGround({ ...SKY.bronze, place: 'moriah' }, { mood: 'war', hill: 0.8, grass: 200, trees: [[-10, -6, 'olive'], [29, -6, 'olive']], sun: null }); const house = new Actor('templefront', CENTRE, -5, { scale: P2() ? 0.62 : 0.86, sink: 0.1 }), wreckers = shades((P2() ? [-3, -1.6, 1.6, 3] : [-6, -4, -2, 2, 4, 6]).map((dx, index) => [['soldier', 'officer'][index % 2], CENTRE + dx, -2.2 - index % 2 * 0.4, 'iron']), { colour: '#6c647c' }), flags = (P2() ? [-3.8, 3.8] : [-7.4, 7.4]).map(dx => new Actor('banner:r', CENTRE + dx, -3, { scale: 1, birth: 0.001 })), panels = [-1.4, 0.1, 1.4].map((dx, index) => new Actor(index === 1 ? 'brokenpillar' : 'rubble', CENTRE + dx * (P2() ? 1.4 : 2.4), -0.8, { scale: index === 1 ? 0.5 : 0.42, birth: 0.001 })); wreckers.forEach(person => { holding(person, 'axehead', { dx: 0.44, dy: 1, scale: 0.56 }); person.face('up'); }); await arrive(CENTRE, '走到聖所前面', { up: [4.6, 3.7] });
  const blows = count => { for (let i = 0; i < count; i++) later(i * 0.32, () => { const person = wreckers[i % wreckers.length]; tremble([person], 0.1); glint(person.p.x, 2.4, -2.4, '#ffd8a0', 8); play(i % 2 ? 'thud' : 'clang'); }); };
  await tell(4, 4, { '會中吼叫': () => { play('roar'); play('drum'); }, '自己的旗': () => { flags.forEach(flag => bg(flag.birth(0.8))); play('wind'); } });
  await tell(5, 6, { '揚起斧子': () => blows(6), '一切雕刻的': () => { panels.forEach((panel, index) => later(index * 0.4, () => { bg(panel.birth(0.3)); play('crack'); stirDust(panel.p.x, 14, 1.6); })); }, '斧子錘子': () => { blows(8); quake(0.14, 2); } }, { hold: 1 });
  await tell(7, 8, { '用火焚燒': () => { (P2() ? [-1.8, 0, 1.8] : [-3.6, -1.2, 1.2, 3.6]).forEach((dx, index) => { const flame = fire(CENTRE + dx, -4.6, 1, 1.4 + index % 2 * 0.4, 0); later(index * 0.3, () => bg(tween(1, t => { flame.k = t; }))); later(5, () => bg(tween(3, t => { flame.k = 1 - t * 0.7; }))); }); play('fire'); play('crackle'); [-1, 1].forEach(side => smokeColumn(CENTRE + side * 2, -5.4, { y: 4, rate: 22, height: 1.6, size: 0.24, strength: 0.9 })); }, '拆毀到地': () => { quake(0.26, 2); play('crash'); stirDust(CENTRE, 50, 9); house.setArt('templeruin'); skyTo('ash', 3); }, '會所都燒毀了': 'low' }, { hold: 1.4 });
  await tell(9, 9, { '不再有先知': () => { bg(Promise.all([...wreckers].map(person => vanish(person, 2)))); flags.forEach(flag => bg(tween(1.4, t => { flag.u.uBirth.value = Math.max(0.001, 1 - t); }))); play('wind'); }, '要到幾時': () => { const man = cast('亞薩', CENTRE - (P2() ? 1.4 : 2), { z: -0.6 }); man.face('glum'); play('harp'); } }, { hold: 1.6, endHold: 3.4 }); await close();
}

async function youDividedTheSea() {
  // 想起古時：海分開、深處的影子沉下去、磐石裂開流出水、江河乾了
  openGround({ ...SKY.dusk, stars: 0.3, place: 'hebron' }, { mood: 'strings', hill: 0.9, grass: 420, trees: [[-10, -6, 'olive'], [29, -6, 'olive']], sun: null }); const man = cast('亞薩', CENTRE, { z: -0.7 }), light = heaven(CENTRE, { z: -2.6, rest: 0.001, width: 0.8 }); man.face('pray'); await arrive(CENTRE, '走到亞薩身邊');
  await tell(10, 12, { '要到幾時呢': 'low', '要到永遠嗎': 'breath', '縮回你的右手': () => { man.face('glum'); play('harp'); }, '自古以來為我的王': () => { man.face('up'); bg(light.to(0.9, 2)); play('light'); play('horn'); } }, { hold: 1 });
  const deep = await changeScene(() => { const sea = greatSea({ ...SKY.storm }, { mood: 'flood', near: -1.2, centre: CENTRE }), monster = new Actor('leviathanhead', CENTRE + (P2() ? 2 : 4), -5.4, { y: -0.6, scale: P2() ? 0.36 : 0.56, sink: 0, shadow: false, birth: 1 }); monster.mat.color.set('#3c4c60'); monster.u.uFlip.value = 1; sea.rise(0.8, 0.4); standBy(CENTRE, { lane: 2, up: [4.4, 3.6], pitch: 12 }); return { sea, monster }; });
  await tell(13, 14, { '將海分開': () => { play('bigsplash'); play('wind'); deep.sea.rise(0.2, 2); quake(0.16, 2); }, '水中大魚': () => { play('whale'); }, '鱷魚的頭': () => { bolt(deep.monster.p.x, { z: -7 }); play('thunder'); const y = deep.monster.p.y; bg(tween(2.6, t => { deep.monster.p.y = y - t * t * 6; }).then(() => { deep.monster.mesh.visible = false; })); play('bigsplash'); skyTo('dawn', 4); } }, { hold: 1.6 });
  const rock = await changeScene(() => { openGround({ ...SKY.gold, place: 'horeb' }, { mood: 'psalm', hill: 1, grass: 80, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']] }); const cliff = highRock(CENTRE + (P2() ? 1 : 1.6), -2.8, { scale: P2() ? 0.7 : 0.9 }), jet = gush(cliff.p.x, -2, { y: 2.2, strength: 0.6 }), stream = way(t => [cliff.p.x - t * (P2() ? 5 : 9), -1.4 + Math.sin(t * 6) * 0.3 + t * 1.2], { wide: 1.2, shown: 0, colour: '#3478a8', gold: '#b8ecff' }), folk = people([['father', CENTRE - (P2() ? 1.4 : 2), -0.9, 'ochre'], ['mother', CENTRE - (P2() ? 2.4 : 3.2), -1, 'teal'], ['boy', CENTRE - 0.6, -0.6, 'clay', 0.7]]); poses(folk, 'up'); standBy(CENTRE); return { cliff, jet, stream, folk }; });
  await tell(15, 15, { '分裂磐石': () => { play('crack'); quake(0.14, 0.8); rock.jet.open(1, 1); play('splash'); }, '水便成了溪河': () => { bg(rock.stream.unroll(1, 2)); bg(rock.stream.lit(0.8, 2)); poses(rock.folk, 'pray'); tune([0, 2, 4]); }, '江河乾了': 'wind' }, { hold: 1.8, endHold: 3.2 }); await close();
}

async function summerAndWinter() {
  // 同一棵樹：白天、黑夜、夏天、冬天
  openGround({ ...SKY.morning, place: 'highland' }, { mood: 'psalm', hill: 0.9, grass: 700, flowers: 0.8, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']] }); const tree = new Actor('tree:apple:4', CENTRE + (P2() ? 1 : 1.6), -2.4, { scale: P2() ? 1 : 1.2, sway: 0.02 }), man = cast('亞薩', CENTRE - (P2() ? 1 : 1.6), { z: -0.7 }), moon = moonPhases(CENTRE - (P2() ? 2.2 : 5), P2() ? 9.4 : 7.4), snow = snowfall({ centre: CENTRE, width: P2() ? 14 : 30 }); moon.mesh.visible = false; man.face('up'); await arrive(CENTRE, '走到大樹下', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(16, 16, { '白晝屬你': () => { sunrise(2); play('light'); }, '黑夜也屬你': () => { skyTo('night', 1.6, { stars: 1.2 }); moon.mesh.visible = true; play('star'); }, '亮光和日頭': () => { skyTo('noon', 2); moon.mesh.visible = false; sunrise(2); play('horn'); } }, { hold: 1.6 });
  await tell(17, 17, { '一切疆界': () => { [-1, 1].forEach(side => { const stone = new Actor('landmark', CENTRE + side * (P2() ? 3.4 : 5.4), -1, { scale: 0.8, birth: 0.001 }); bg(stone.birth(0.6)); }); play('thud'); }, '夏天': () => { skyTo('harvest', 1.6); play('bees'); petals(16, CENTRE, 14, ['#ffe08a', '#ffc060', '#fff0c0']); }, '冬天是你所定的': () => { skyTo('mist', 1.8); snow.fall(1.2, 1); tree.setArt('baretree:2'); play('chime'); play('wind'); } }, { hold: 3, endHold: 4 }); await close();
}

async function doNotForgetTheDove() {
  // 黑暗裡一隻斑鳩，四圍有野獸的眼睛；光照下來
  openGround({ ...SKY.deepnight, stars: 0.5, place: 'drycanaan' }, { mood: 'war', hill: 1, grass: 240, trees: [[-10, -6, 'broomtree'], [29, -6, 'broomtree']] }); new Actor('baretree:1', CENTRE + 0.4, -1.8, { scale: 0.66 }); const dove = new Actor('perch', CENTRE + 0.4, -0.8, { y: 0.76, scale: 0.8, sink: 0, shadow: false }), beasts = shadeBeasts('wolf', P2() ? [[CENTRE - 3.2, -1.8], [CENTRE + 3.6, -1.6], [CENTRE + 2.6, -2.6]] : [[CENTRE - 6, -2], [CENTRE - 4, -2.8], [CENTRE + 4.6, -2.6], [CENTRE + 6.4, -1.8]], { scale: 0.86 }), light = heaven(CENTRE + 0.4, { z: -1.4, rest: 0.001, width: 0.6 }), poor = people([['widow', CENTRE - (P2() ? 1.4 : 2), -0.7, 'sack'], ['boy', CENTRE - (P2() ? 0.7 : 1.2), -0.5, 'ash', 0.7]]); poses(poor, 'glum'); await arrive(CENTRE, '走到困苦人的身邊');
  await tell(18, 20, { '褻瀆了你的名': 'say5', '斑鳩的性命': () => { beasts.closeIn(0.36, 2.4); play('low'); play('bird'); dove.p.y = 0.76; }, '困苦人的性命': () => { poses(poor, 'pray'); play('heart'); }, '所立的約': () => { bg(light.to(0.8, 2)); play('light'); play('harp'); }, '強暴的居所': 'wind' }, { hold: 1 });
  await tell(21, 21, { '蒙羞回去': 'low', '讚美你的名': () => { beasts.flee(11, 3); poses(poor, 'up'); tune([0, 2, 4, 5]); bg(light.to(1.1, 2)); } }, { hold: 1 });
  await tell(22, 23, { '求你起來': () => { play('horn'); skyTo('dawn', 5); }, '終日辱罵你': 'say3', '不要忘記': () => { poses(poor, 'pray'); play('heart'); }, '時常上升': () => { glint(CENTRE + 0.4, 1.6, -0.6, '#ffffff', 24); play('bird'); petals(14, CENTRE, 12); } }, { hold: 1.6, endHold: 4.8 }); await close(1.8);
}

export const SCENES = [sheepOfYourPasture, axesAndHammers, youDividedTheSea, summerAndWinter, doNotForgetTheDove];
