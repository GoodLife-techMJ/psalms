// 詩篇第一百三十九篇（大衛的詩）：耶和華啊，你已經鑒察我，認識我
import { Actor, P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { sunrise, sunset, way } from './psalmland.js';
import { layOn, nightRoom, shades, skyTo, tune } from './psalmthings.js';
import { wingsOfLight } from './psalmstage.js';
import { orbOfLight } from './psalmstories.js';
import { lightsAround } from './psalmseasons.js';
import { dice } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { greatSea } from './wonders.js';
import { farLights } from './battle.js';

const CENTRE = 10.4;

async function youHaveSearchedMeAndKnownMe() {
  // 一個人在自己的房間裡：坐下、起來、走路、躺下；光一直在他前面，也在他後面
  const room = nightRoom(CENTRE, { mood: 'still', bright: 10 }), man = cast('大衛', CENTRE + (P2() ? 1.4 : 1.8), { z: -0.5 }), around = lightsAround(man, { count: 10, wide: 1.2, up: 1.1, size: 0.2 }), light = heaven(CENTRE, { z: -2.2, rest: 0.001, width: 1 }); man.face('side'); await arrive(CENTRE, '走進夜裡的房間');
  await tell(1, 3, { '（大衛的': 'harp', '認識我': () => { man.face('up'); play('light'); bg(light.to(0.3, 2)); }, '我坐下': () => { man.face('sit'); play('pop'); }, '我起來': () => { man.face('up'); play('step'); }, '我的意念': 'star', '我行路': () => { bg(walkTo(man, CENTRE - (P2() ? 0.8 : 1), -0.4)); play('step'); }, '我躺臥': () => { layOn(man, room.cot); play('breath'); }, '你也深知': 'heart' }, { hold: 1 });
  await tell(4, 6, { '舌頭上的話': () => { play('say1'); }, '前後環繞我': () => { around.show(1.4); play('light'); play('chime'); tune([0, 2, 4]); }, '按手在我身上': () => { bg(light.to(0.8, 2)); play('heart'); }, '至高': () => { tune([4, 7, 9]); play('star'); } }, { hold: 2, endHold: 1 }); await close();
}

async function ifITakeTheWingsOfTheMorning() {
  // 升到天上，星星裡有光；下到最深的地方，也有光；飛到海的盡頭，兩道光的翅膀托著他；黑夜亮得像白天
  openGround({ ...SKY.deepnight, stars: 1.8, place: 'highland' }, { mood: 'deep', hill: 1, grass: 340, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); const seeker = cast('大衛', CENTRE - (P2() ? 0.4 : 0.4), { z: -0.6 }), star = orbOfLight(CENTRE + 0.6, P2() ? 8 : 6.6, -4, { colour: 'gold', size: 1 }); seeker.face('side'); await arrive(CENTRE, '夜裡，走上很高的山', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(7, 7, { '我往哪裡去': () => { play('step'); play('breath'); }, '躲避你的面': () => { seeker.face('glum'); play('low'); } }, { hold: 0.6 });
  await tell(8, 8, { '升到天上': () => { seeker.face('up'); star.show(1.4); play('star'); tune([7, 9, 11]); }, '在陰間下榻': () => { skyTo('ash', 1.2, { stars: 0 }); play('low'); later(1.4, () => { star.go(CENTRE + 0.6, 1.4, 2); play('light'); }); } }, { hold: 2.4 });
  const sea = await changeScene(() => { const water = greatSea({ ...SKY.dawn }, { mood: 'sea', near: -1.2, centre: CENTRE }), man = cast('大衛', CENTRE + (P2() ? 0.4 : 0.6), { z: 0.3 }); water.rise(0.2, 0.3); man.face('up'); standBy(CENTRE, { lane: 2, up: [4.4, 3.6], pitch: 12 }); return { water, man }; });
  await tell(9, 10, { '清晨的翅膀': () => { sea.wings = wingsOfLight(sea.man.p.x, -0.2, { wide: P2() ? 2.8 : 4.4, high: 3.4 }); sunrise(4); play('rise'); }, '飛到海極': () => { flock('dove', 6, { y: 7, z: -10 }); play('splash'); }, '必引導我': () => { play('light'); tune([0, 2, 4, 7]); sea.man.face('side'); }, '必扶持我': 'heart' }, { hold: 2 });
  await tell(11, 12, { '黑暗必定遮蔽': () => { sea.wings.dim(0.3); sunset(1.6); skyTo('deepnight', 2, { stars: 0 }); sea.man.face('glum'); play('low'); }, '不能遮蔽我': () => { sea.wings.dim(1); skyTo('night', 2, { stars: 1.6 }); play('star'); sea.man.face('up'); }, '黑夜卻如白晝': () => { skyTo('morning', 2.4); sunrise(2); play('light'); play('horn'); tune([0, 4, 7]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function fearfullyAndWonderfullyMade() {
  // 母親坐在燈旁邊，懷裡一點小小的光，跟著心跳一亮一亮；書上一天一天的日子寫好了；沙和星星，怎麼數都數不完
  const room = nightRoom(CENTRE, { mood: 'rest', bright: 9 }), mother = people([['mother', CENTRE + (P2() ? 0.6 : 0.8), -0.5, 'teal']])[0], spark = orbOfLight(CENTRE + (P2() ? 0.6 : 0.8), 1.2, -0.2, { colour: 'gold', size: 0.26 }), book = new Actor('openscroll', CENTRE + (P2() ? 2.4 : 3.6), -1.2, { y: P2() ? 3.6 : 3.2, scale: 0.42, sink: 0, shadow: false, birth: 0.001 }); mother.face('sit'); await arrive(CENTRE, '走進母親的房間');
  const beat = () => { for (let i = 0; i < 6; i++) later(i * 0.9, () => { spark.burst(4); play('heart'); }); };
  await tell(13, 14, { '我的肺腑': () => { spark.show(1.6); play('light'); beat(); }, '覆庇我': () => { room.flame.to(0.6, 2); tune([0, 2, 4]); }, '奇妙可畏': () => { glint(mother.p.x, 1.8, 0, '#ffe2a0', 30); play('chime'); }, '心深知道': 'heart' }, { hold: 0.8 });
  await tell(15, 16, { '暗中受造': () => { room.flame.to(0.3, 2); play('low'); }, '不向你隱藏': () => { spark.burst(24); play('light'); }, '早已看見': 'star', '你都寫在': () => { bg(book.birth(1.4)); play('scribble'); tune([0, 2, 4, 5]); } }, { hold: 1.6 });
  const shore = await changeScene(() => { const water = greatSea({ ...SKY.night, stars: 2 }, { mood: 'still', near: -1.2, centre: CENTRE }), man = cast('大衛', CENTRE + 0.4, { z: 0.3 }), grains = farLights(500); water.rise(0.1, 0.3); man.face('sit'); standBy(CENTRE, { lane: 2, up: [4.6, 3.8], pitch: 12 }); return { man, grains }; });
  let counted = 0; const sprinkle = amount => { for (let i = 0; i < amount; i++) later(i * 0.02, () => { counted += 1; shore.grains.add(CENTRE + (dice(counted) - 0.5) * (P2() ? 11 : 26), 0.82, 0.4 + dice(counted + 300) * 2.2, '#ffe2a0', 0, 0.07 + dice(counted + 600) * 0.06); }); play('chime'); };
  await tell(17, 18, { '何等寶貴': () => { play('star'); tune([4, 7, 9]); }, '何等眾多': () => { sprinkle(140); }, '比海沙更多': () => { sprinkle(260); }, '我睡醒的時候': () => { skyTo('dawn', 3); sunrise(4); shore.man.face('up'); play('light'); tune([0, 2, 4, 7]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function leadMeInTheWayEverlasting() {
  // 拿著刀的影子從路上走開；他跪下來，把自己的心打開給光看；然後一條發亮的路，從腳前一直伸到遠遠的地方
  openGround({ ...SKY.dusk, stars: 0.5, place: 'jezreel' }, { mood: 'strings', hill: 0.8, grass: 560, flowers: 0.5, trees: [[-10, -6, 'olive'], [29, -6, 'cypress']], sun: null }); const david = cast('大衛', CENTRE - (P2() ? 1.4 : 1.8), { z: -0.6 }), foes = shades((P2() ? [1.6, 2.8] : [2.4, 3.8, 5.2]).map((dx, index) => [['soldier', 'scoundrel', 'soldier'][index], CENTRE + dx, -0.9, ['iron', 'crimson', 'dim'][index]])), light = heaven(CENTRE - (P2() ? 1.4 : 1.8), { z: -1.4, rest: 0.001, width: 0.9 }), road = way(t => [CENTRE - (P2() ? 1.4 : 1.8) + t * (P2() ? 7 : 16), 0.5 - t * t * 5], { wide: 0.9, shown: 0, colour: '#c8a050', gold: '#ffe8a8' }); foes.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到傍晚的路上');
  await tell(19, 22, { '離開我去吧': () => { david.face('side'); play('horn'); foes.forEach(person => bg(walkTo(person, CENTRE + 17, -0.9))); play('step'); }, '妄稱你的名': 'low', '我豈不恨惡': () => { david.face('glum'); play('drum'); }, '切切地恨惡': 'breath' }, { hold: 0.8 });
  await tell(23, 24, { '求你鑒察我': () => { david.face('pray'); bg(light.to(0.9, 2.4)); play('light'); }, '知道我的意念': () => { glint(david.p.x, 1.3, -0.2, '#ffe2a0', 30); play('heart'); tune([0, 2, 4]); }, '有甚麼惡行': () => { david.face('bow'); play('breath'); }, '永生的道路': () => { bg(road.unroll(1, 3)); bg(road.lit(1, 3)); skyTo('dawn', 4); sunrise(5); david.face('up'); play('horn'); later(1.6, () => { bg(walkTo(david, CENTRE + (P2() ? 1 : 1.8), 0.1).then(() => david.face('up'))); }); petals(24, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 4, endHold: 5 }); await close(1.8);
}

export const SCENES = [youHaveSearchedMeAndKnownMe, ifITakeTheWingsOfTheMorning, fearfullyAndWonderfullyMade, leadMeInTheWayEverlasting];
