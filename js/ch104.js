// 詩篇第一百零四篇：耶和華啊，你所造的何其多，都是你用智慧造成的
import { Actor, Beast, P2, bg, fire, flock, glint, later, people, petals, play, tween } from './kit.js';
import { chaffWind, sunrise, sunset, way } from './psalmland.js';
import { gush, heightOf, highRock, moonPhases, poses, skyTo, tune } from './psalmthings.js';
import { birdSettles } from './psalmstories.js';
import { fishPass, glide, skyCurtain, treesRejoice } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { vineyard } from './land.js';
import { cheer, openGround, rainfall } from './kingdom.js';
import { bolt } from './citadel.js';
import { harbour } from './temple.js';
import { greatSea } from './wonders.js';
import { quake, smokeColumn } from './battle.js';

const CENTRE = 10.4;

async function coveredWithLight() {
  // 黑暗裡先有光；天幕從中間往兩邊鋪開；雲彩像車子跑過去
  openGround({ ...SKY.deepnight, stars: 0.2, place: 'jordanbank' }, { mood: 'still', hill: 0.4, grass: 160, trees: [] }); const light = heaven(CENTRE, { z: -8, rest: 0.001, width: 1.6 }), curtain = skyCurtain(CENTRE, { colour: '#84b4f4', edge: '#fff4c8', power: 0.56 }), clouds = (P2() ? [0, 3, 6] : [0, 4, 8, 12]).map((lag, index) => new Actor('cloud:' + (1 + index % 3), CENTRE - 14 - lag, -8, { y: (P2() ? 6.4 : 5) + index % 2 * 1.4, scale: 0.7, sink: 0, shadow: false })); await arrive(CENTRE, '走進還沒有天亮的地方', { up: [5, 4.1], reach: [6.6, 11.6, 10] });
  await tell(1, 2, { '你要稱頌耶和華': () => { play('heart'); tune([0, 2, 4]); }, '你為至大': 'horn', '披上亮光': () => { bg(light.to(1, 2)); play('light'); glint(CENTRE, 5, -7, '#fff4d0', 60); }, '鋪張穹蒼': () => { bg(curtain.open(1, 3.4)); skyTo('dawn', 3); play('wind'); play('chime'); } }, { hold: 2 });
  await tell(3, 4, { '用雲彩為車輦': () => { clouds.forEach((cloud, index) => { const from = cloud.p.x; bg(tween(7 + index * 0.4, t => { cloud.p.x = from + t * 40; }, t => t)); }); play('rumble'); }, '藉著風的翅膀': () => { play('wind'); chaffWind(CENTRE); }, '以風為使者': 'wind', '以火焰為僕役': () => { (P2() ? [-3.4, 3.4] : [-7, -3.4, 3.4, 7]).forEach((dx, index) => { const flame = fire(CENTRE + dx, -3, 1, 1.2, 0); later(index * 0.2, () => bg(tween(0.8, t => { flame.k = t; }))); }); play('fire'); tune([0, 4, 7]); } }, { hold: 2, endHold: 1 }); await close();
}

async function theWatersFled() {
  // 大水蓋過一切；一聲雷，水退下去，山升上來，水留在自己的界限裡
  const sea = greatSea({ ...SKY.storm }, { mood: 'flood', near: -1.2, centre: CENTRE }), peaks = (P2() ? [['tabor', -2.8, 0.38], ['nebo', 2.8, 0.42]] : [['tabor', -8.4, 0.56], ['horeb', 0, 0.62], ['nebo', 8.6, 0.6]]).map(([name, dx, scale]) => { const peak = new Actor('mountain:' + name, CENTRE + dx, -14, { y: -7, scale, shadow: false }); return peak; }); sea.rise(1.2, 0.3); await arrive(CENTRE, '走到蓋滿了水的地方', { lane: 2, up: [4.6, 3.8], pitch: 12 });
  await tell(5, 6, { '永不動搖': 'thud', '用深水遮蓋': () => { sea.rise(1.5, 1.6); play('bigsplash'); }, '諸水高過山嶺': 'rumble' }, { hold: 0.8 });
  await tell(7, 8, { '你的斥責一發': () => { bolt(CENTRE - (P2() ? 3 : 6), { z: -10 }); play('thunder'); quake(0.2, 2); }, '水便奔逃': () => { sea.rise(0.4, 2); play('bigsplash'); }, '你的雷聲一發': () => { bolt(CENTRE + (P2() ? 3 : 6), { z: -10 }); play('thunder'); }, '諸山升上': () => { peaks.forEach((peak, index) => later(index * 0.4, () => bg(tween(3, t => { peak.p.y = -7 + 6.6 * t; })))); play('rise'); play('rumble'); skyTo('dawn', 4); } }, { hold: 2.4 });
  await tell(9, 9, { '你定了界限': () => { sea.rise(0.04, 2); play('chime'); const line = way(t => [CENTRE - 14 + t * 28, 0.1 + Math.sin(t * 9) * 0.12], { wide: 0.5, shown: 0, colour: '#f0d890', gold: '#fff4c0' }); bg(line.unroll(1, 2)); bg(line.lit(1, 2)); }, '遮蓋地面': () => { play('breath'); tune([0, 4, 7]); } }, { hold: 2, endHold: 1 }); await close();
}

async function springsInTheValleys() {
  // 山谷裡湧出泉水，流成溪；野驢、鹿、羊都來喝水；樹上的鳥唱歌
  openGround({ ...SKY.morning, place: 'lakes' }, { mood: 'pipe', hill: 1.2, grass: 720, flowers: 0.8, trees: [[-10, -6, 'willow'], [29, -6, 'willow']] }); const spring = gush(CENTRE + (P2() ? 1.6 : 3), -2.8, { y: 1, strength: 0.8 }), brook = way(t => [CENTRE + (P2() ? 1.6 : 3) - Math.sin(t * 3.2) * 1.6 - t * (P2() ? 5 : 10), -2.6 + t * 2.6], { wide: 1.4, shown: 0, colour: '#3478a8', gold: '#b8ecff' }), tree = new Actor('tree:oak:2', CENTRE + (P2() ? 3.2 : 5.6), -3.4, { scale: 1, sway: 0.02 }), drinkers = (P2() ? [['donkey', -1.4], ['deer', 0.4]] : [['donkey', -3.4], ['donkey', -1.8], ['deer', 0.2], ['wildgoat', 1.8]]).map(([kind, dx]) => { const beast = new Beast(kind, CENTRE + dx - 13, -1.3, { s: 0.86 }); beast.t = 999; beast.goal = CENTRE + dx; return beast; }); await arrive(CENTRE, '走到山谷裡');
  await tell(10, 11, { '泉源湧在山谷': () => { spring.open(1, 1); play('splash'); }, '流在山間': () => { bg(brook.unroll(1, 2.6)); bg(brook.lit(0.7, 2.6)); }, '走獸有水喝': () => { drinkers.forEach((beast, index) => { const from = beast.p.x; beast.a.anim = true; later(index * 0.2, () => bg(tween(2.6, t => { beast.p.x = from + (beast.goal - from) * t; }).then(() => { beast.a.anim = false; play('sheep'); }))); }); play('step'); }, '得解其渴': 'splash' }, { hold: 2 });
  await tell(12, 13, { '天上的飛鳥': () => { for (let i = 0; i < 3; i++) later(i * 0.5, () => bg(birdSettles(i % 2 ? 'swallow' : 'sparrow', [CENTRE - 8, 8, -3], [tree.p.x - 1 + i, 4.4 + i % 2 * 0.8, -3.2], { seconds: 2, scale: 0.8 }))); play('bird'); }, '在樹枝上啼叫': () => { play('bird'); tune([7, 9, 7, 12]); }, '澆灌山嶺': () => { const rain = rainfall(); bg(rain.fall(0.5, 1)); play('rain'); later(5, () => bg(rain.fall(0, 2))); }, '地就豐足': () => { petals(20, CENTRE, 16); tune([0, 2, 4, 5]); } }, { hold: 2, endHold: 1 }); await close();
}

async function theStorkHasHerHome() {
  // 田裡長出菜蔬和糧食；飯桌上有餅、酒、油；香柏樹上有鳥窩，松樹上有鶴；高山上有野山羊和沙番
  vineyard({ ...SKY.gold }, { from: CENTRE - 16, to: CENTRE + 16, mood: 'psalm' }); const family = people((P2() ? [-1.6, -0.5, 1.2] : [-2.6, -1.4, 1.4, 2.6]).map((dx, index) => [['father', 'mother', 'boy', 'girl'][index], CENTRE + dx, -0.7, ['ochre', 'teal', 'clay', 'rose'][index], index > 1 ? 0.74 : 1])); new Actor('spread', CENTRE, 0, { scale: 0.7, shadow: false }); poses(family, 'side'); await arrive(CENTRE, '走到葡萄園裡的一家人旁邊');
  await tell(14, 15, { '使草生長': () => { play('rise'); petals(14, CENTRE, 14, ['#c8f0a0', '#a0d870']); }, '從地裡能得食物': () => { family.forEach((person, index) => index < 2 && holding(person, index ? 'basketwide' : 'sheaf', { dx: 0.3, dy: 0.5, scale: 0.5 })); play('pop'); }, '酒能悅人心': () => { poses(family, 'sit'); play('chime'); }, '油能潤人面': 'light', '糧能養人心': () => { poses(family, 'up'); play('heart'); tune([0, 2, 4, 5]); } }, { hold: 1.4 });
  const wood = await changeScene(() => { openGround({ ...SKY.morning, place: 'cedars' }, { mood: 'psalm', hill: 1.3, grass: 620, flowers: 0.4, trees: [] }); const cedars = (P2() ? [-1.4, 3.6] : [-7.4, -2, 4, 9]).map((dx, index) => new Actor('lebanoncedar', CENTRE + dx, -3.4 - index % 2 * 0.8, { scale: P2() ? 0.62 : 0.74, sway: 0.008 })), nest = new Actor('nestlings', CENTRE + (P2() ? 0.4 : 0.2), -2.6, { y: 2.8, scale: 0.44, sink: 0, shadow: false, birth: 0.001 }); standBy(CENTRE); return { cedars, nest }; });
  await tell(16, 17, { '黎巴嫩的香柏樹': () => { treesRejoice(wood.cedars, 3); play('wind'); }, '在其上搭窩': () => { bg(wood.nest.birth(0.6)); play('bird'); later(1, () => wood.nest.setArt('nestlings:open')); }, '至於鶴': () => { const home = [CENTRE + (P2() ? 2.4 : 3.6), 0.75, -1.4]; const bird = glide('stork:fly', [CENTRE + 10, 7, -4], home, { seconds: 2.6, scale: 0.8, high: 0.6 }); bird.done.then(() => { bird.setArt('stork'); bird.p.y = 0.72; play('chime'); }); } }, { hold: 2.8 });
  await changeScene(() => { openGround({ ...SKY.dawn, place: 'horeb' }, { mood: 'pipe', hill: 1.2, grass: 80, trees: [] }); const crag = highRock(CENTRE + (P2() ? 1.2 : 2.4), -3, { scale: P2() ? 0.76 : 0.96 }), goats = (P2() ? [0.6, 2] : [1, 2.6, 4]).map((dx, index) => { const goat = new Beast('wildgoat', CENTRE + dx, -2.9, { s: 0.8, flip: index % 2 === 0 }); goat.t = 999; return goat; }); goats.forEach(goat => heightOf(goat, crag.top)); (P2() ? [-1.6, -0.4] : [-3.4, -2, 0.4]).forEach((dx, index) => { const hyrax = new Actor('hyrax', CENTRE + dx, -1.4 + index * 0.2, { scale: 0.8 }); bg(tween(8, t => { hyrax.p.y = 0.72 + Math.abs(Math.sin(t * 30 + index)) * 0.1; }, t => t)); }); standBy(CENTRE); });
  await tell(18, 18, { '野山羊的住所': 'sheep', '沙番的藏處': () => { play('pop'); tune([4, 7, 9]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function theMoonMarksTheSeasons() {
  // 月亮圓缺，日頭沉落；夜裡百獸出來，獅子吼叫；天亮了，獸回洞裡，人出去做工，直到晚上
  openGround({ ...SKY.dusk, stars: 0.3, place: 'gilead' }, { mood: 'still', hill: 1, grass: 620, trees: P2() ? [[-10, -6, 'oak'], [29, -6, 'oak']] : [[-0.6, -6, 'oak'], [5, -7, 'cypress'], [16.6, -7, 'oak'], [22, -6, 'cypress']] }); const moon = moonPhases(CENTRE + (P2() ? 1.4 : 4), P2() ? 9.6 : 7.6), beasts = (P2() ? [['lion', 1.4, -1.6], ['fox', -2.2, -1.4]] : [['lion', 2, -1.6], ['lioness', 3.8, -2.2], ['fox', -3.6, -1.4], ['deer', -5.6, -2.4]]).map(([kind, dx, z]) => { const beast = new Beast(kind, CENTRE + dx + (dx > 0 ? 12 : -12), z, { s: 0.86, flip: dx > 0 }); beast.t = 999; beast.goal = CENTRE + dx; beast.away = beast.p.x; beast.a.mesh.visible = false; return beast; }), worker = people([['reaper', CENTRE - 12, -0.6, 'coat'], ['father', CENTRE - 13.4, -0.8, 'ochre']], { sp: 2.6 }); moon.mesh.visible = false; worker.forEach(person => { person.a.mesh.visible = false; }); await arrive(CENTRE, '走到傍晚的樹林邊', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  const move = (list, spot, seconds) => list.forEach((beast, index) => { const from = beast.p.x, to = spot(beast); beast.a.mesh.visible = true; beast.a.anim = true; const turned = to < from; beast.flip = turned; beast.a.flip = turned; later(index * 0.3, () => bg(tween(seconds, t => { beast.p.x = from + (to - from) * t; }, t => t).then(() => { beast.a.anim = false; }))); });
  await tell(19, 21, { '安置月亮': () => { sunset(1); skyTo('night', 2, { stars: 1.2 }); later(1.7, () => { moon.mesh.visible = true; bg(moon.pass(1, 0.22)); play('star'); }); }, '日頭自知沉落': 'low', '百獸就都爬出來': () => { move(beasts, beast => beast.goal, 3); play('step'); }, '獅子吼叫': () => { play('roar'); quake(0.08, 1); }, '尋求食物': 'breath' }, { hold: 1.8 });
  await tell(22, 23, { '日頭一出': () => { skyTo('dawn', 1.6); moon.mesh.visible = false; sunrise(2); play('horn'); }, '獸便躲避': () => { move(beasts, beast => beast.away, 2.6); play('step'); }, '人出去做工': () => { worker.forEach((person, index) => { person.a.mesh.visible = true; holding(person, index ? 'plough' : 'sheaf', { dx: 0.4, dy: 0.3, scale: 0.4 }); bg(walkTo(person, CENTRE + (index ? 1.4 : -0.4), person.p.z).then(() => person.face('dig'))); }); play('step'); play('dig'); }, '直到晚上': () => { skyTo('dusk', 2.4, { stars: 0.4 }); poses(worker, 'up'); play('harp'); tune([4, 2, 0]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function theSeaGreatAndWide() {
  // 又大又廣的海：船走過去，魚群跳過去，大魚浮上來噴水；到了時候，都得著食物
  const { vessel } = harbour({ ...SKY.gold }, { ship: CENTRE + (P2() ? 7 : 12), near: -1.2, mood: 'sea' }); await arrive(CENTRE, '走到大海邊', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  const whale = new Actor('whaleback', CENTRE + (P2() ? 0.6 : 0), -3.4, { y: -4, scale: P2() ? 0.62 : 0.86, sink: 0, shadow: false }), spout = gush(CENTRE + (P2() ? 0.6 : 0), -3.3, { y: 2.4, strength: 0.7 }), home = CENTRE + (P2() ? 5.1 : 8.3 + Math.max(0, innerWidth / innerHeight - 1.6) * 5), deep = new Actor('leviathanhead', home, -3, { y: -4.5, scale: P2() ? 0.36 : 0.62, sink: 0, shadow: false }); deep.u.uFlip.value = 1;
  const sail = (to, seconds) => { const from = vessel.p.x; bg(tween(seconds, t => { vessel.p.x = from + (to - from) * t; }, t => t)); };
  await tell(24, 25, { '所造的何其多': () => { tune([0, 2, 4, 5, 7]); play('horn'); }, '用智慧造成': 'light', '又大又廣': () => { play('bigsplash'); play('wind'); }, '大小活物都有': () => { bg(tween(1.6, t => { whale.p.y = -4 + t * 3.4; }).then(() => { play('whale'); spout.open(1, 0.4); return tween(3.6, t => { whale.p.y = -0.6 + Math.sin(t * 9) * 0.12; }, t => t); }).then(() => { spout.open(0, 0.6); return tween(1.6, t => { whale.p.y = -0.6 - t * 3.6; }); })); fishPass(CENTRE - 8, CENTRE + 9, { count: P2() ? 6 : 12 }); play('splash'); } }, { hold: 1.8 });
  await tell(26, 27, { '有船行走': () => { sail(CENTRE - (P2() ? 7 : 12), 16); play('creak'); }, '游泳在其中': () => { bg(tween(2, t => { deep.p.y = -4.5 + t * 3.5; }).then(() => tween(9, t => { deep.p.y = -1 + Math.sin(t * 20) * 0.14; deep.p.x = home + Math.sin(t * 6) * 0.25; }, t => t)).then(() => tween(2, t => { deep.p.y = -1 - t * 3.5; }))); play('bigsplash'); later(1, () => play('low')); }, '按時給牠食物': () => { play('chime'); } }, { hold: 3 });
  await tell(28, 28, { '你張手': () => { for (let i = 0; i < 26; i++) later(i * 0.08, () => glint(CENTRE - (P2() ? 3.6 : 7) + i * 3.7 % (P2() ? 7 : 14), 4 - i % 5 * 0.5, -2, '#ffe8a8', 4)); play('light'); fishPass(CENTRE + 9, CENTRE - 8, { count: P2() ? 5 : 9 }); }, '飽得美食': 'heart' }, { hold: 1.6 });
  await tell(29, 30, { '你掩面': () => { skyTo('ash', 2); play('low'); play('wind'); }, '歸於塵土': 'breath', '你發出你的靈': () => { skyTo('dawn', 2.4); play('wind'); play('light'); flock('dove', 8, { y: 7, z: -8 }); }, '更換為新': () => { sunrise(3); fishPass(CENTRE - 8, CENTRE + 9); petals(24, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function iWillSingAsLongAsILive() {
  // 山冒煙，地震動，歌的人沒有停；從孩子唱到老，活物都在旁邊聽
  openGround({ ...SKY.dusk, stars: 0.4, place: 'horeb' }, { mood: 'hold', hill: 1, grass: 160, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); new Actor('mountain:horeb', CENTRE + (P2() ? 1 : 2), -11, { scale: P2() ? 0.5 : 0.74, shadow: false }); const smoke = smokeColumn(CENTRE + (P2() ? 1 : 2), -11.2, { y: P2() ? 6.4 : 9, rate: 26, height: 1.8, size: 0.34, strength: 0.001 }), singer = people([['singer', CENTRE - (P2() ? 1.2 : 1.8), -0.7, 'sky']])[0]; singer.face('up'); await arrive(CENTRE, '走到冒煙的山下', { up: [4.6, 3.8], reach: [6.5, 11.4, 9.6] });
  await tell(31, 32, { '存到永遠': 'horn', '喜悅自己所造的': () => { play('heart'); play('light'); }, '地便震動': () => { quake(0.2, 2); play('rumble'); }, '山就冒煙': () => { bg(tween(1.4, t => { smoke.k = t; })); play('fire'); singer.face('pray'); } }, { hold: 2 });
  const choir = await changeScene(() => { openGround({ ...SKY.gold, place: 'goodland' }, { mood: 'psalm', hill: 0.9, grass: 720, flowers: 0.9, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); const voices = people((P2() ? [-2.2, -0.6, 1, 2.6] : [-3.4, -1.2, 1, 3.2]).map((dx, index) => [['boy', 'youth', 'singer', 'elder'][index], CENTRE + dx, -0.6, ['sky', 'azure', 'sky', 'wool'][index], index ? 1 : 0.74])); voices.forEach((person, index) => { holding(person, 'lyre', { dx: 0.34, dy: index ? 0.62 : 0.42, scale: 0.6 }); }); [['sheep', -4.6], ['deer', 4.8], ['rabbit', -3.4], ['lion', 6.6]].slice(0, P2() ? 1 : 4).forEach(([kind, dx]) => { const beast = new Beast(kind, CENTRE + dx, -1.9, { s: 0.8, flip: dx > 0 }); beast.t = 999; }); poses(voices, 'down'); standBy(CENTRE); return voices; });
  await tell(33, 34, { '我要一生': () => { choir.forEach((person, index) => later(index * 0.7, () => { person.face('up'); glint(person.p.x, 1.6, -0.4, '#ffe2a0', 14); tune([index * 2, index * 2 + 2]); })); }, '以我的默念': () => { poses(choir, 'pray'); play('heart'); }, '耶和華歡喜': () => { cheer(choir, CENTRE); play('flute'); } }, { hold: 1.4 });
  await tell(35, 35, { '歸於無有': () => { play('wind'); play('low'); }, '我的心哪': () => { poses(choir, 'up'); play('heart'); }, '你們要讚美': () => { sunrise(3); flock('dove', 9, { y: 8, z: -8 }); petals(34, CENTRE, 20); play('horn'); play('drum'); tune([0, 2, 4, 5, 7, 9, 12]); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [coveredWithLight, theWatersFled, springsInTheValleys, theStorkHasHerHome, theMoonMarksTheSeasons, theSeaGreatAndWide, iWillSingAsLongAsILive];
