// 詩篇第一百零七篇：願耶和華的贖民說這話；他從他們的禍患中搭救他們
import { Actor, Beast, P2, bg, flock, glint, later, onUpdate, people, petals, play, tween } from './kit.js';
import { chaffWind, stirDust, sunrise, way } from './psalmland.js';
import { layOn, nightRoom, poses, shades, sitOn, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { fishPass, growUp } from './psalmseasons.js';
import { fromEveryWind } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { cityGate } from './town.js';
import { vineyard } from './land.js';
import { cheer, openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function letTheRedeemedSaySo() {
  // 空空的平原，人從東、西、南、北走來，站到同一道光裡
  openGround({ ...SKY.gold, place: 'siddim' }, { mood: 'psalm', hill: 0.8, grass: 520, flowers: 0.6, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const people4 = fromEveryWind(CENTRE + 0.4, P2() ? 5 : 9), light = heaven(CENTRE + 0.4, { z: -3, rest: 0.2, width: 1.4 }); await arrive(CENTRE, '走到平原的中間');
  await tell(1, 1, { '稱謝耶和華': 'harp', '永遠長存': () => { bg(light.to(0.6, 2)); play('light'); tune([0, 2, 4, 7]); } }, { hold: 0.6 });
  await tell(2, 3, { '所救贖的': 'heart', '從各地': () => { bg(people4.come()); play('step'); }, '從南從北': 'horn', '所招聚來的': () => { later(0.8, () => { cheer(people4, CENTRE); petals(24, CENTRE, 18); }); bg(light.to(0.9, 2)); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.6, endHold: 1 }); await close();
}

async function lostInTheWilderness() {
  // 在荒地裡轉來轉去的一群人；一條發亮的直路鋪到城門口，有人端出飯來
  openGround({ ...SKY.scorch, place: 'south' }, { mood: 'grief', hill: 0.8, grass: 20, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']] }); const lost = people((P2() ? [-1.6, -0.4, 0.8, 2] : [-2.6, -1.3, 0, 1.3, 2.6]).map((dx, index) => [['father', 'mother', 'elder', 'boy', 'widow'][index], CENTRE + dx, -0.8, ['ochre', 'teal', 'wool', 'clay', 'sack'][index], index === 3 ? 0.74 : 1]), { sp: 2 }), road = way(t => [CENTRE - 3 + t * (P2() ? 9 : 17), 0.7 + Math.sin(t * 2.4) * 0.3], { wide: 1.1, shown: 0, gold: '#fff0b0' }); poses(lost, 'side'); await arrive(CENTRE, '走進荒地');
  await tell(4, 5, { '荒地漂流': () => { lost.forEach((person, index) => bg(walkTo(person, person.p.x + (index % 2 ? 1.2 : -0.8), person.p.z).then(() => person.face('side', index % 2 === 0)))); play('step'); play('wind'); }, '尋不見': () => { chaffWind(CENTRE); poses(lost, 'glum'); }, '心裡發昏': () => { poses(lost, 'sit'); play('low'); play('breath'); } }, { hold: 0.8 });
  await tell(6, 7, { '哀求耶和華': () => { poses(lost, 'pray'); play('heart'); }, '搭救他們': () => { skyTo('dawn', 3); play('light'); play('horn'); }, '行走直路': () => { bg(road.unroll(1, 2.4)); bg(road.lit(1, 2.4)); poses(lost, 'side'); later(1, () => { lost.forEach(person => bg(walkTo(person, person.p.x + 16, 0.2))); play('step'); }); } }, { hold: 2.4 });
  const home = await changeScene(() => { cityGate({ ...SKY.gold, place: 'jezreel' }, { centre: CENTRE + (P2() ? 1 : 1.6), elders: 0, mood: 'rest', extras: false }); const guests = people((P2() ? [-1.8, -0.7, 1.6] : [-3, -1.8, 1.8, 3]).map((dx, index) => [['father', 'mother', 'elder', 'widow'][index], CENTRE + dx, -0.7, ['ochre', 'teal', 'wool', 'sack'][index]])), table = new Actor('spread', CENTRE + 0.4, 0, { scale: 0.7, shadow: false, birth: 0.001 }); poses(guests, 'side'); standBy(CENTRE); return { guests, table }; });
  await tell(8, 9, { '都稱讚他': () => { cheer(home.guests, CENTRE); play('drum'); }, '得以知足': () => { bg(home.table.birth(0.8)); play('pop'); }, '得飽美物': () => { poses(home.guests, 'sit'); play('chime'); tune([0, 2, 4, 5]); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function hePiercedTheGatesOfBronze() {
  // 黑暗的地方，一扇關死的銅門；一聲響，門從中間破開，光衝進來，鐵鍊掉在地上
  openGround({ ...SKY.deepnight, stars: 0.001, place: 'blazing', hemiI: 0.7, keyI: 0.6 }, { mood: 'grief', hill: 0.4, grass: 0, trees: [], sun: null }); const size = P2() ? 0.62 : 0.78; new Actor('greatgate', CENTRE + 0.4, -3.6, { scale: size }); const leaves = [-1, 1].map(side => { const leaf = new Actor('gateleaves', CENTRE + 0.4 + side * size * 0.95, -3.5, { scale: size * 0.52, shadow: false }); leaf.mat.color.set('#c07c3c'); leaf.side = side; return leaf; }), bar = new Actor('ironrod', CENTRE + 2.2, -3.4, { y: 2, scale: 1, sink: 0, shadow: false }), captives = people((P2() ? [-1.8, -0.5, 1.6] : [-3, -1.4, 1.8, 3.4]).map((dx, index) => [['father', 'youth', 'elder', 'widow'][index], CENTRE + dx, -0.8, ['sack', 'ash', 'dim', 'sack'][index]])), irons = captives.map(person => new Actor('fetters', person.p.x, -0.3, { scale: 0.6, shadow: false })), light = heaven(CENTRE + 0.4, { z: -4.2, rest: 0.001, width: 1.6 }); bar.mesh.rotation.z = Math.PI / 2; poses(captives, 'sit'); await arrive(CENTRE, '走進黑暗的地方');
  await tell(10, 12, { '被困苦和鐵鍊': () => { play('clang'); poses(captives, 'glum'); }, '藐視至高者': 'low', '他們仆倒': () => { poses(captives, 'bow'); play('breath'); } }, { hold: 0.8 });
  await tell(13, 14, { '哀求耶和華': () => { poses(captives, 'pray'); play('heart'); }, '拯救他們': () => { bg(light.to(0.4, 2)); play('light'); }, '折斷他們的綁索': () => { play('crack'); irons.forEach((iron, index) => later(index * 0.2, () => { const from = iron.p.x; play('clang'); bg(tween(0.8, t => { iron.p.x = from - t * 0.9; iron.mesh.rotation.z = t * 1.4; })); })); poses(captives, 'up'); } }, { hold: 1 });
  await tell(15, 16, { '都稱讚他': 'harp', '打破了銅門': () => { quake(0.24, 1.6); play('crash'); leaves.forEach(leaf => { const from = leaf.p.x; bg(tween(1, t => { leaf.p.x = from + leaf.side * t * 2.2; leaf.mesh.rotation.z = -leaf.side * t * 0.7; leaf.mat.transparent = true; leaf.mat.opacity = 1 - t * 0.8; })); }); bg(light.to(1.1, 1)); skyTo('dawn', 3); }, '砍斷了鐵閂': () => { play('clang'); bg(tween(1, t => { bar.p.y = 2 - t * 1.6; bar.mesh.rotation.z = Math.PI / 2 + t; })); later(1, () => { poses(captives, 'up'); play('horn'); tune([0, 4, 7, 12]); }); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function heSentHisWordAndHealedThem() {
  // 躺在床上的人推開食物；一句話像光一樣進到房間裡，他坐起來、站起來；後來在院子裡唱歌
  const room = nightRoom(CENTRE, { mood: 'grief', bright: 9 }), sick = people([['father', CENTRE, -0.8, 'dim']])[0], nurse = people([['mother', CENTRE - (P2() ? 1.8 : 2.6), -0.6, 'teal']])[0], word = orbOfLight(CENTRE + (P2() ? 3 : 6), P2() ? 7 : 5.6, -1.4, { colour: 'gold', size: 0.5 }); holding(nurse, 'milkbowl', { dx: 0.4, dy: 0.7, scale: 0.6 }); if (room.cot) layOn(sick, room.cot); else sick.face('sit'); nurse.face('side'); await arrive(CENTRE, '走進生病的人的房間');
  await tell(17, 18, { '受苦楚': () => { play('breath'); play('low'); }, '厭惡各樣的食物': () => { nurse.face('glum'); play('low'); }, '臨近死門': 'wind' });
  await tell(19, 20, { '哀求耶和華': () => { nurse.face('pray'); play('heart'); }, '他發命醫治': () => { bg(word.show(0.6)); play('light'); bg(word.go(CENTRE + 1.4, 2.6, 2)); later(2, () => word.burst(60)); }, '脫離死亡': () => { sitOn(sick, room.cot); sick.face('sit'); play('chime'); nurse.face('up'); tune([0, 2, 4]); } }, { hold: 1.8 });
  const yard = await changeScene(() => { sanctuary({ ...SKY.morning, place: 'salem' }, { centre: CENTRE + 1, altarX: CENTRE + (P2() ? 2.6 : 5), priests: 1, mood: 'psalm' }); const healed = people((P2() ? [-1.8, -0.6, 0.6] : [-3, -1.7, -0.4, 0.9]).map((dx, index) => [['father', 'mother', 'youth', 'elder'][index], CENTRE + dx, -0.6, ['ochre', 'teal', 'moss', 'wool'][index]])); poses(healed, 'up'); standBy(CENTRE); return healed; });
  await tell(21, 22, { '都稱讚他': () => { tune([0, 2, 4, 5]); play('flute'); }, '感謝為祭': () => { poses(yard, 'pray'); play('harp'); }, '歡呼述說': () => { cheer(yard, CENTRE); play('horn'); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function heMadeTheStormBeStill() {
  // 船被浪抬到天上，又落到底下；船上的人呼求，風停了，海像鏡子一樣平
  const sea = greatSea({ ...SKY.gold }, { mood: 'sea', near: -1.2, centre: CENTRE }), ship = new Actor('ship', CENTRE + (P2() ? 1 : 2), -4.4, { y: -0.4, scale: P2() ? 0.62 : 0.8, sink: 0, shadow: false }), sailing = { wild: 0 }; let clock = 0; onUpdate(dt => { clock += dt; ship.p.y = -0.4 + Math.sin(clock * 1.7) * (0.1 + sailing.wild * 1.5); ship.mesh.rotation.z = Math.sin(clock * 1.7 + 0.8) * (0.03 + sailing.wild * 0.26); }); await arrive(CENTRE, '走到海邊', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  const stir = (to, seconds) => { const from = sailing.wild; bg(tween(seconds, t => { sailing.wild = from + (to - from) * t; })); };
  await tell(23, 25, { '在海上坐船': 'creak', '深水中的奇事': () => { fishPass(CENTRE - 8, CENTRE + 9); play('splash'); }, '狂風就起來': () => { skyTo('storm', 2); play('wind'); stir(0.7, 2); sea.rise(0.8, 2); }, '波浪也揚起': () => { sea.rise(1.2, 1.4); play('bigsplash'); play('thunder'); } }, { hold: 0.8 });
  await tell(26, 28, { '上到天空': () => { stir(1, 1); play('bigsplash'); }, '搖搖晃晃': 'creak', '無法可施': () => { bolt(CENTRE - (P2() ? 3 : 7), { z: -12 }); play('thunder'); }, '哀求耶和華': () => { play('heart'); glint(ship.p.x, 3, -4, '#ffe2a0', 24); } }, { hold: 0.8 });
  await tell(29, 30, { '使狂風止息': () => { stir(0, 2); sea.rise(0.05, 2.4); skyTo('dawn', 3); play('light'); }, '波浪就平靜': 'breath', '便歡喜': () => { play('chime'); tune([0, 2, 4, 7]); }, '到所願去的海口': () => { sunrise(3); play('horn'); const from = ship.p.x; bg(tween(5, t => { ship.p.x = from + t * (P2() ? 1.4 : 3); })); } }, { hold: 1.6 });
  const port = people((P2() ? [-1.6, -0.4, 0.8, 2] : [-3, -1.7, -0.4, 0.9, 2.2]).map((dx, index) => [['sailor', 'elder', 'mother', 'judge', 'sailor'][index], CENTRE + dx, 0.4, ['clay', 'wool', 'teal', 'azure', 'moss'][index]]));
  await tell(31, 32, { '都稱讚他': () => { cheer(port, CENTRE); play('drum'); }, '民的會中': 'harp', '長老的位上': () => { poses(port, 'up'); play('horn'); tune([0, 2, 4, 5, 7]); } }, { hold: 2, endHold: 1 }); await close();
}

async function wildernessIntoPools() {
  // 河乾了；旱地又冒出水來，水邊長出樹，人在那裡蓋房子、種葡萄；羊群多了
  openGround({ ...SKY.dust, place: 'negevfield' }, { mood: 'hold', hill: 0.7, grass: 240, trees: [[-10, -6, 'broomtree'], [29, -6, 'broomtree']] }); const river = way(t => [CENTRE - 14 + t * 28, 0.2 + Math.sin(t * 9) * 0.4], { wide: 1.6, shown: 1, colour: '#3478a8', gold: '#c8a068' }), trees = (P2() ? [-2.8, 0.4, 3.2] : [-7, -3.8, 0.4, 4, 7.4]).map((dx, index) => { const tree = new Actor(index % 2 ? 'tree:fig:2' : 'tree:palm:3', CENTRE + dx, -3.2, { scale: 0.8, sway: 0.02 }); tree.mesh.visible = false; return tree; }); await arrive(CENTRE, '走到河邊');
  await tell(33, 34, { '江河變為曠野': () => { bg(river.lit(1, 2)); play('wind'); }, '乾渴之地': () => { stirDust(CENTRE, 20, 9); play('low'); }, '居民的罪惡': 'breath' }, { hold: 0.8 });
  await tell(35, 36, { '變為水潭': () => { bg(river.lit(0, 2)); play('splash'); skyTo('morning', 3); }, '變為水泉': () => { trees.forEach((tree, index) => later(index * 0.3, () => bg(growUp(tree, 1.6)))); play('rise'); tune([0, 2, 4]); }, '住在那裡': 'heart' }, { hold: 1.4 });
  const town = await changeScene(() => { vineyard({ ...SKY.gold }, { from: CENTRE - 16, to: CENTRE + 16, mood: 'psalm' }); const folk = people((P2() ? [-1.8, -0.6, 0.6] : [-3, -1.6, 0.4, 1.7]).map((dx, index) => [['father', 'mother', 'boy', 'girl'][index], CENTRE + dx, -0.7, ['ochre', 'teal', 'clay', 'rose'][index], index > 1 ? 0.74 : 1])), herd = (P2() ? [2.2, 3.2] : [3.4, 4.6, 5.8, 7]).map((dx, index) => { const beast = new Beast(index % 2 ? 'goat' : 'sheep', CENTRE + dx + 9, -1.2 - index % 2 * 0.5, { s: 0.84, flip: true }); beast.t = 999; beast.goal = CENTRE + dx; return beast; }); poses(folk, 'side'); standBy(CENTRE); return { folk, herd }; });
  await tell(37, 39, { '種田地': () => { holding(town.folk[0], 'spade', { dx: 0.4, dy: 0.2, scale: 0.6 }); holding(town.folk[1], 'basketwide', { dx: 0.1, dy: 0.7, scale: 0.44 }); play('dig'); }, '賜福給他們': () => { petals(20, CENTRE, 16); play('chime'); }, '牲畜減少': () => { town.herd.forEach((beast, index) => { const from = beast.p.x; beast.a.anim = true; later(index * 0.2, () => bg(tween(2.4, t => { beast.p.x = from + (beast.goal - from) * t; }).then(() => { beast.a.anim = false; }))); }); play('sheep'); }, '減少且卑下': () => { skyTo('dusk', 2); poses(town.folk, 'glum'); play('low'); } }, { hold: 1.2 });
  await tell(40, 41, { '君王蒙羞': () => { play('wind'); const ruler = shades([['king', CENTRE + (P2() ? 1.6 : 2.4), -1.4, 'purple']])[0]; ruler.face('glum'); bg(walkTo(ruler, CENTRE + 16, -1.4)); play('step'); }, '安置在高處': () => { skyTo('morning', 2); poses(town.folk, 'up'); play('light'); }, '多如羊群': 'sheep' }, { hold: 0.8 });
  await tell(42, 43, { '看見就歡喜': () => { cheer(town.folk, CENTRE); play('drum'); }, '塞口無言': 'low', '凡有智慧的': () => { poses(town.folk, 'pray'); play('harp'); }, '耶和華的慈愛': () => { poses(town.folk, 'up'); sunrise(3); flock('dove', 8, { y: 8, z: -8 }); petals(26, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [letTheRedeemedSaySo, lostInTheWilderness, hePiercedTheGatesOfBronze, heSentHisWordAndHealedThem, heMadeTheStormBeStill, wildernessIntoPools];
