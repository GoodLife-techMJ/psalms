// 詩篇第五十篇：從日出之地到日落之處；千山上的牲畜也是我的
import { Actor, Beast, P2, bg, fire, flock, later, people, petals, play, tween, tweenEnv, wait } from './kit.js';
import { arcOfLight, chaffWind, shieldOfLight, stirDust, sunrise, way, zionAfar } from './psalmland.js';
import { lineUp, poses, shades, skyTo, tears, tune } from './psalmthings.js';
import { israelites, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { grazing } from './ashheap.js';
import { quake } from './battle.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function fromSunriseToSunset() {
  // 太陽從一邊走到另一邊；錫安發光；火和暴風；聖民聚集
  openGround({ ...SKY.dawn, place: 'atad' }, { mood: 'psalm', hill: 0.7, grass: 460, trees: P2() ? [[-10, -6, 'oak'], [29, -6, 'oak']] : [[-1.4, -6, 'oak'], [22.6, -6, 'oak']] }); const hill = zionAfar(CENTRE, -14, { y: 1, scale: P2() ? 0.56 : 0.76 }), singer = cast('彈琴的', CENTRE - (P2() ? 1 : 1.6), { z: -0.7 }); singer.face('up'); sunrise(5); await arrive(CENTRE, '走到看日出的地方', { up: [5.2, 4.2], reach: [6.6, 11.6, 10] });
  await tell(1, 2, { '（亞薩的詩': 'harp', '招呼天下': () => { play('horn'); flock('dove', 5, { y: 8, z: -9 }); }, '從日出之地': () => { skyTo('noon', 2); play('light'); }, '到日落之處': () => { skyTo('ember', 3); }, '全美的錫安': () => { hill.shine(2); play('chime'); }, '已經發光了': () => { arcOfLight([CENTRE - (P2() ? 5 : 12), 2, -12.6], [CENTRE + (P2() ? 5 : 12), 2, -12.6], { high: P2() ? 9 : 7.4, seconds: 3 }); play('light'); } }, { hold: 1.2 });
  await tell(3, 3, { '決不閉口': 'thunder', '有烈火': () => { (P2() ? [-3, 3] : [-6.4, -4, 4, 6.4]).forEach((dx, index) => later(index * 0.2, () => { const flame = fire(CENTRE + dx, -4.4, 1, 1.5, 0); bg(tween(1.2, t => { flame.k = t; })); })); play('fire'); }, '有暴風': () => { chaffWind(CENTRE, { seconds: 4, rate: 70 }); quake(0.12, 2); play('wind'); } }, { hold: 1 });
  const folk = israelites(P2() ? 6 : 10, CENTRE + 13, { z: -1.2, speed: 3.2 });
  await tell(4, 6, { '上天下地': () => { bolt(CENTRE - (P2() ? 4 : 9), { z: -10 }); play('thunder'); }, '招聚我的聖民': () => { lineUp(folk, CENTRE + (P2() ? 1.2 : 1.4), P2() ? 0.94 : 1.15); play('horn'); play('step'); }, '用祭物與我立約': () => { poses(folk, 'pray'); play('harp'); }, '表明他的公義': () => { skyTo('glory', 3); play('light'); poses(folk, 'up'); } }, { hold: 1, endHold: 1 }); await close();
}

async function cattleOnAThousandHills() {
  // 祭壇的院子之後，到山上看：樹林的、千山的、天上的、野地的
  const yard = sanctuary({ ...SKY.gold, place: 'salem' }, { centre: CENTRE, altarX: CENTRE + (P2() ? 2.6 : 4.4), priests: 2, mood: 'psalm' }), folk = people([['elder', CENTRE - 1.6, -0.8, 'wool'], ['father', CENTRE - 0.5, -0.7, 'ochre']]), bull = new Beast('ox', CENTRE + 0.9, -0.5, { s: 0.8 }); void yard; bull.t = 999; poses(folk, 'up'); await arrive(CENTRE, '走進聖所的院子');
  await tell(7, 9, { '當聽我的話': () => { play('horn'); poses(folk, 'bow'); }, '是你的　神': 'light', '並不因你的祭物': () => { poses(folk, 'down'); play('low'); }, '從你家中取公牛': () => { bg(bull.go(CENTRE + 13, -0.5, false)); play('step'); }, '圈內取山羊': 'sheep' });
  const hills = await changeScene(() => { openGround({ ...SKY.morning, place: 'bashan' }, { mood: 'light', hill: 1.5, grass: 760, flowers: 0.6, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const herd = grazing(['cowfat', 'goat', 'sheep', 'ox', 'ram'], (P2() ? [[-2.6, -2], [0.4, -2.4], [2.8, -1.8], [-1.2, -3.4], [1.8, -3.8]] : [[-5.4, -2], [-3, -3.4], [-0.6, -2.4], [2.4, -3], [4.6, -1.8], [6.8, -3], [0.8, -4.4]]).map(([dx, z]) => [CENTRE + dx, z]), { s: 0.8 }), wild = [['deer', -16, -1.2], ['fox', -17.4, -0.7], ['lion', -20, -1.6], ['rabbit', -15, -0.3], ['giraffe', -23, -2.4], ['elephant', -26, -2.2]].map(([kind, dx, z]) => new Beast(kind, CENTRE + dx, z, { s: 0.9, sp: 2.6 })), man = people([['father', CENTRE - (P2() ? 1.4 : 2), -0.4, 'ochre']])[0]; man.face('up'); standBy(CENTRE, { up: [4.4, 3.6], reach: [6.4, 11.2, 9.6] }); return { herd, wild, man }; });
  await tell(10, 11, { '樹林中的百獸': () => { hills.wild.forEach((beast, index) => bg(beast.go(CENTRE + (P2() ? [3, 1.4, -0.4, 2.2, 4.4, -3.4] : [6.4, 3, -0.6, 1.2, 8.4, -6.8])[index], beast.p.z))); play('step'); play('roar'); }, '千山上的牲畜': 'sheep', '山中的飛鳥': () => { flock('dove', 9, { y: 7, z: -8 }); play('bird'); }, '都屬我': () => { petals(20, CENTRE, 16); play('chime'); } }, { hold: 1.8 });
  await tell(12, 13, { '不用告訴你': 'low', '所充滿的都是我的': () => { skyTo('gold', 3); play('light'); }, '公牛的肉': 'low' });
  await tell(14, 15, { '以感謝為祭': () => { hills.man.face('pray'); play('harp'); const light = heaven(CENTRE - (P2() ? 1.4 : 2), { z: -2, rest: 0.001, width: 0.7 }); bg(light.to(0.9, 2)); }, '求告我': 'heart', '我必搭救你': () => { play('horn'); shieldOfLight(hills.man, { size: 4 }).to(0.7, 1.4); }, '榮耀我': () => { hills.man.face('up'); tune([0, 2, 4, 5, 7]); } }, { endHold: 3.4 }); await close();
}

async function youThoughtIWasLikeYou() {
  // 嘴裡提說律例的人，把書卷丟到背後
  openGround({ ...SKY.ash, place: 'hebron' }, { mood: 'war', hill: 0.9, grass: 280, trees: [[-10, -6, 'olive'], [29, -6, 'olive']], sun: null }); const wicked = shades([['scribe', CENTRE, -0.8, 'plum', 1.06]], { colour: '#8c84a4' })[0], gang = shades([['scoundrel', CENTRE + (P2() ? 2.2 : 3), -1.1], ['officer', CENTRE + (P2() ? 3.2 : 4.3), -0.8], ['lady', CENTRE + (P2() ? 4.1 : 5.5), -1.2]]), brother = people([['youth', CENTRE - (P2() ? 2.4 : 3.4), -0.9, 'sky']])[0], book = holding(wicked, 'bookroll', { dx: 0, dy: 0.72, scale: 0.6 }), deeds = [['tabletsbroken', 1], ['goldlump', 1.3], ['openletter', 0.42], ['razor', 1.2]].map(([art, size], index) => new Actor(art, CENTRE + (index - 1.5) * (P2() ? 1.5 : 2.2), -2.6, { y: 3.6, scale: size, sink: 0, shadow: false, birth: 0.001 })); poses(gang, 'side', () => true); brother.face('glum'); await arrive(CENTRE, '走到拿書卷的人面前');
  await tell(16, 17, { '傳說我的律例': () => { wicked.face('up'); play('say3'); }, '丟在背後': () => { book.remove(); new Actor('bookroll', CENTRE - 1, -0.3, { scale: 0.6 }); play('thud'); stirDust(CENTRE - 1, 12, 1.4); wicked.face('side'); } }, { hold: 1 });
  await tell(18, 20, { '與他同夥': () => { bg(walkTo(wicked, CENTRE + (P2() ? 1 : 1.6), -0.8)); play('step'); }, '口任說惡言': 'say5', '編造詭詐': 'say2', '毀謗你的兄弟': () => { wicked.face('side', true); brother.face('down'); tears(brother, 3); play('low'); } });
  await tell(21, 21, { '我還閉口不言': () => { bg(tweenEnv({ hemiI: 0.45 }, 2)); }, '恰和你一樣': 'low', '其實我要責備你': () => { bolt(CENTRE + (P2() ? 3 : 7), { z: -9 }); play('thunder'); poses(gang, 'bow'); }, '擺在你眼前': () => { deeds.forEach((deed, index) => later(index * 0.4, () => { bg(deed.birth(0.8)); deed.u.uLit.value = 0.7; play('chime'); })); wicked.face('bow'); } }, { hold: 2, endHold: 3.6 }); await close();
}

async function thanksgivingAsSacrifice() {
  // 正路上，獻感謝的人往光那裡走
  openGround({ ...SKY.dawn, place: 'jordanbank' }, { mood: 'light', hill: 0.6, grass: 720, flowers: 0.8, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); const road = way(t => [CENTRE + (P2() ? 0.4 : 0.8) * Math.sin(t * 2), 1.2 - t * 12], { wide: 1.4, colour: '#c8a46c', gold: '#ffe49c' }), light = heaven(CENTRE, { z: -9, rest: 0.4, width: 1.2 }), forgetful = shades([['merchant', CENTRE + (P2() ? 2.8 : 4), -1.2], ['scoundrel', CENTRE + (P2() ? 3.8 : 5.4), -0.9]]), folk = people([['elder', CENTRE - (P2() ? 1.6 : 2), -0.8, 'wool'], ['mother', CENTRE - (P2() ? 2.6 : 3.2), -0.6, 'teal'], ['boy', CENTRE - (P2() ? 3.4 : 4.2), -0.4, 'clay', 0.7]], { sp: 1.4 }); holding(folk[0], 'sheaf', { dx: 0, dy: 0.7, scale: 0.5 }); holding(folk[1], 'bread', { dx: 0, dy: 0.72, scale: 0.6 }); poses(forgetful, 'side'); await arrive(CENTRE, '走到正路上');
  await tell(22, 22, { '要思想這事': () => { poses(forgetful, 'down'); play('horn'); }, '無人搭救': () => { poses(forgetful, 'glum'); play('low'); play('wind'); } }, { hold: 1 });
  await tell(23, 23, { '獻上為祭': () => { bg(road.lit(0.9, 2)); play('light'); poses(folk, 'up'); tune([0, 2, 4, 5]); }, '那按正路而行': () => { folk.forEach((person, index) => later(index * 0.5, () => bg(walkTo(person, CENTRE + (index - 1) * 0.5, -3.4 - index * 0.6).then(() => person.face('up'))))); play('step'); }, '我的救恩': () => { bg(light.to(1.2, 2)); play('horn'); flock('dove', 6, { y: 7, z: -8 }); petals(28, CENTRE, 16); tune([4, 7, 9, 12]); } }, { hold: 2, endHold: 5 }); await wait(0.2); await close(1.8);
}

export const SCENES = [fromSunriseToSunset, cattleOnAThousandHills, youThoughtIWasLikeYou, thanksgivingAsSacrifice];
