// 詩篇第七十三篇：我見惡人享平安就心懷不平；等我進了聖所
import { Actor, P2, bg, flock, glint, later, people, petals, play, tween, vanish } from './kit.js';
import { cord, shieldOfLight, stirDust, sunrise, way } from './psalmland.js';
import { heightOf, highRock, lineUp, poses, shades, skyTo, tune } from './psalmthings.js';
import { tangledThought } from './psalmstories.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, sway, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { lampFor } from './citadel.js';
import { persianTerrace } from './persia.js';
import { quake } from './battle.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function myFeetHadAlmostSlipped() {
  // 斜坡上碎石往下滾；上面的大路有一隊享福的人過去
  openGround({ ...SKY.bronze, place: 'aram' }, { mood: 'strings', hill: 1.3, grass: 220, trees: [[-10, -6, 'rock:2'], [29, -6, 'cypress']], sun: null }); const man = cast('亞薩', CENTRE - (P2() ? 1 : 1.6), { z: -0.5 }), stones = (P2() ? [0.2, 1.1, 2] : [0.4, 1.6, 2.8, 4]).map((dx, index) => new Actor('rock:' + (1 + index % 3), CENTRE + dx, -0.1 - index % 2 * 0.4, { scale: 0.4 })), rich = people([['prince', CENTRE + 13, -2.4, 'purple'], ['lady', CENTRE + 14.4, -2.6, 'lilac'], ['merchant', CENTRE + 15.8, -2.3, 'crimson'], ['officer', CENTRE + 17.2, -2.6, 'azure']].slice(0, P2() ? 3 : 4), { sp: 2.4 }); rich.slice(0, 3).forEach(person => holding(person, 'goldnecklace', { dx: 0, dy: 0.86, scale: 0.56 })); man.face('down'); await arrive(CENTRE, '走到亞薩身邊');
  await tell(1, 1, { '（亞薩的詩': 'harp', '實在恩待': () => { man.face('up'); const light = heaven(CENTRE - 1.4, { z: -2, rest: 0.001, width: 0.6 }); bg(light.to(0.7, 2)); later(4, () => bg(light.to(0.1, 3))); play('light'); }, '清心的人': 'chime' });
  await tell(2, 2, { '幾乎失閃': () => { tremble([man], 0.12); stones.forEach((stone, index) => { const from = stone.p.x; later(index * 0.2, () => bg(tween(1.6, t => { stone.p.x = from + t * t * 9; stone.mesh.rotation.z = -t * 9; }))); }); play('crack'); quake(0.12, 1); }, '險些滑跌': () => { man.face('bow'); play('thud'); stirDust(man.p.x, 26, 2.4); } }, { hold: 1 });
  await tell(3, 5, { '狂傲人享平安': () => { lineUp(rich, CENTRE + (P2() ? 1.4 : 2), P2() ? 1.3 : 1.6, { then: 'side', left: true }); play('step'); play('flute'); }, '心懷不平': () => { man.face('glum'); play('heart'); }, '沒有疼痛': 'low', '力氣卻也壯實': () => { poses(rich, 'down'); play('drum'); }, '也不像別人遭災': () => { man.face('side'); play('wind'); } }, { hold: 1, endHold: 3.2 }); await close();
}

async function prideIsTheirNecklace() {
  // 露臺上的筵席；金鍊子愈戴愈多，下面的人喝苦水
  persianTerrace({ ...SKY.noon }, { centre: CENTRE, mood: 'city' }); const lords = people((P2() ? [[-0.6, 'prince', 'purple'], [1, 'merchant', 'crimson'], [2.6, 'lady', 'lilac']] : [[-1, 'prince', 'purple'], [1, 'merchant', 'crimson'], [3, 'lady', 'lilac'], [5, 'officer', 'azure']]).map(([dx, kind, garb], index) => [kind, CENTRE + dx, -1.6 - index % 2 * 0.3, garb, 1.06])), chains = lords.map(person => { const chain = holding(person, 'goldnecklace', { dx: 0, dy: 0.86, scale: 0.6 }); chain.mesh.visible = false; return chain; }), hoard = [0, 1].map(index => new Actor('goldheap:' + (2 + index), CENTRE + (P2() ? 1 + index * 2 : 1.4 + index * 3.6), -0.7, { scale: 0.56, birth: 0.001 })), poor = people([['widow', CENTRE - (P2() ? 2.2 : 3.2), -0.4, 'sack'], ['elder', CENTRE - (P2() ? 3.2 : 4.4), -0.6, 'dim']]); poses(lords, 'down'); poses(poor, 'glum'); await arrive(CENTRE, '走到享福的人門前');
  await tell(6, 7, { '驕傲如鏈子': () => { chains.forEach((chain, index) => later(index * 0.4, () => { chain.mesh.visible = true; glint(lords[index].p.x, 1.6, -1.2, '#ffe08a', 16); play('chime'); })); }, '強暴像衣裳': () => { play('low'); poses(lords, 'side', index => index % 2 === 1); }, '心裡所想的': () => { hoard.forEach(heap => bg(heap.birth(1))); play('chime'); } });
  await tell(8, 9, { '他們譏笑人': () => { sway(lords, 0.07, 5); play('say5'); }, '說話自高': () => { poses(lords, 'up'); play('say3'); }, '褻瀆上天': 'low', '毀謗全地': 'say2' });
  await tell(10, 12, { '喝盡了滿杯的苦水': () => { holding(poor[0], 'silvercup', { dx: 0.2, dy: 0.7, scale: 0.36 }); poor[0].face('down'); play('splash'); play('low'); }, '怎能曉得': () => { play('say5'); poses(lords, 'side'); }, '這就是惡人': 'drum', '財寶便加增': () => { hoard.forEach(heap => { heap.setArt('goldheap:3'); glint(heap.p.x, 1.4, -0.4, '#ffe08a', 24); }); play('chime'); } }, { hold: 1, endHold: 3 }); await close();
}

async function tooPainfulForMe() {
  // 夜裡在水盆邊洗手，心事纏成一團解不開的線
  openGround({ ...SKY.deepnight, stars: 0.8, place: 'noon' }, { mood: 'strings', hill: 0.8, grass: 320, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const man = cast('亞薩', CENTRE - 0.4, { z: -0.6 }), bowl = new Actor('basin', CENTRE + 0.9, -0.8, { scale: 0.7 }); lampFor(man, { strength: 0.7 }); man.face('side'); await arrive(CENTRE, '走到夜裡的水盆邊', { up: [4.6, 3.7] });
  await tell(13, 14, { '徒然潔淨了我的心': () => { man.face('down'); play('heart'); }, '徒然洗手': () => { play('splash'); glint(bowl.p.x, 1.5, -0.5, '#c0e8ff', 26); }, '每早晨受懲治': () => { man.face('glum'); play('low'); } });
  await tell(15, 16, { '我要這樣講': 'say2', '以奸詐待你': 'low', '怎能明白': () => { tangledThought(CENTRE - 0.2, P2() ? 5 : 4.6); play('star'); man.face('up'); }, '實係為難': () => { man.face('glum'); tremble([man], 0.05); play('low'); } }, { hold: 2, endHold: 3.4 }); await close();
}

async function untilIEnteredTheSanctuary() {
  // 走進聖所，纏住的線鬆開；才看見那些人站的地方是滑的
  const yard = sanctuary({ ...SKY.dawn, place: 'moriah' }, { centre: CENTRE + (P2() ? 0.6 : 1), altarX: CENTRE + (P2() ? 3.6 : 6), priests: 1, mood: 'psalm' }), man = cast('亞薩', CENTRE - (P2() ? 2 : 3), { z: -0.7, sp: 1.4 }), knot = tangledThought(CENTRE + (P2() ? 0.4 : 0.6), P2() ? 6.6 : 5.6); man.face('side'); await arrive(CENTRE, '跟著亞薩走進聖所', { up: [4.6, 3.7] });
  await tell(17, 17, { '進了　神的聖所': () => { bg(walkTo(man, CENTRE + (P2() ? 0.4 : 0.6), -0.8).then(() => man.face('up'))); play('step'); later(1.4, () => { knot.untie(1.6); bg(yard.glory.to(1, 2)); }); }, '他們的結局': () => { play('horn'); man.face('pray'); } }, { hold: 2 });
  const slope = await changeScene(() => { openGround({ ...SKY.dusk, stars: 0.4, place: 'zagros' }, { mood: 'war', hill: 1, grass: 160, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:3']], sun: null }); const ledge = highRock(CENTRE + (P2() ? 0.8 : 1.2), -2.6, { scale: P2() ? 0.78 : 0.96 }), proud = shades((P2() ? [-0.8, 0.4, 1.6] : [-1.6, -0.2, 1.2, 2.6]).map((dx, index) => [['prince', 'merchant', 'lady', 'officer'][index], ledge.p.x + dx, -2.4, ['purple', 'crimson', 'lilac', 'azure'][index]]), { colour: '#b0a4c0' }), heights = proud.map(person => heightOf(person, ledge.top)), watcher = cast('亞薩', CENTRE - (P2() ? 2.8 : 4), { z: -0.7 }); watcher.face('side'); standBy(CENTRE, { up: [4.4, 3.6] }); return { ledge, proud, heights }; });
  await tell(18, 19, { '安在滑地': () => { tremble(slope.proud, 0.14); play('crack'); }, '掉在沉淪之中': () => { slope.proud.forEach((person, index) => later(index * 0.3, () => { const from = person.p.x; slope.heights[index].to(0.4, 1.1); bg(tween(1.1, t => { person.p.x = from + t * 2.4; })); play('step'); })); quake(0.16, 1.6); stirDust(slope.ledge.p.x + 2, 40, 5); }, '何等的荒涼': 'wind', '滅盡了': () => { bg(Promise.all([...slope.proud].map(person => vanish(person, 2)))); play('low'); } }, { hold: 1 });
  await tell(20, 20, { '人睡醒了': () => { skyTo('dawn', 4); play('bird'); }, '輕看他們的影像': () => { play('wind'); petals(10, CENTRE, 12, ['#b0a4c0', '#d0c8dc', '#ffffff']); } }, { hold: 1.4, endHold: 3.4 }); await close();
}

async function youHoldMyRightHand() {
  // 一條光的帶子牽著右手，領他往高處走
  openGround({ ...SKY.night, stars: 0.7, place: 'salem' }, { mood: 'psalm', hill: 1.1, grass: 460, flowers: 0.4, trees: [[-10, -6, 'olive'], [29, -6, 'cypress']] }); const man = cast('亞薩', CENTRE - (P2() ? 2 : 3), { z: -0.6, sp: 0.9 }), light = heaven(CENTRE + (P2() ? 1.4 : 2), { z: -3, rest: 0.001, width: 0.9 }), road = way(t => [CENTRE - (P2() ? 3 : 4.6) + t * (P2() ? 6 : 11) + Math.sin(t * 5) * 0.2, 0.1 - t * 3], { wide: 1.2, shown: 0, gold: '#ffe49c' }); man.face('glum'); await arrive(CENTRE, '走到亞薩身邊');
  await tell(21, 22, { '我心裡發酸': () => { play('heart'); }, '這樣愚昧無知': () => { man.face('bow'); play('low'); } });
  await tell(23, 24, { '常與你同在': () => { bg(light.to(0.7, 2)); play('light'); man.face('up'); }, '攙著我的右手': () => { cord(() => [man.p.x + 0.42, man.p.y + 1, man.p.z + 0.1], () => [man.p.x + (P2() ? 2.6 : 3.6), 4.2, -2.2], { colour: '#ffe49c', slack: 0.6, thick: 0.09 }); glint(man.p.x + 0.5, 1.4, -0.4, '#ffe2a0', 30); play('chime'); }, '你的訓言引導我': () => { bg(road.unroll(1, 2.4)); bg(road.lit(1, 2.4)); man.face('side'); bg(walkTo(man, CENTRE + (P2() ? 0.6 : 1), -1.6)); play('step'); }, '接我到榮耀裡': () => { skyTo('dawn', 5); sunrise(6); play('horn'); } }, { hold: 2 });
  await tell(25, 26, { '在天上我有誰': () => { man.face('up'); play('star'); }, '沒有所愛慕的': 'harp', '心腸衰殘': () => { man.face('glum'); play('low'); }, '我心裡的力量': () => { bg(light.to(1.1, 2)); glint(man.p.x, 1.5, -1.2, '#fff0c0', 30); play('heart'); }, '直到永遠': () => { tune([0, 4, 7, 9]); } });
  await tell(27, 28, { '必要死亡': 'low', '親近　神': () => { man.face('pray'); play('light'); }, '為我的避難所': () => { shieldOfLight(man, { size: 4, daylight: true }).to(0.7, 1.6); }, '一切的作為': () => { flock('dove', 6, { y: 7, z: -8 }); petals(28, CENTRE, 16); tune([4, 5, 7, 9, 12]); } }, { hold: 1.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [myFeetHadAlmostSlipped, prideIsTheirNecklace, tooPainfulForMe, untilIEnteredTheSanctuary, youHoldMyRightHand];
