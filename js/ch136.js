// 詩篇第一百三十六篇：他的慈愛永遠長存。每一節重複一次，天上就多亮一盞燈，一共二十六盞
import { Actor, Beast, P2, bg, glint, later, people, petals, play, tween } from './kit.js';
import { moonByNight, sunrise, sunset } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { birdSettles } from './psalmstories.js';
import { growUp } from './psalmseasons.js';
import { household, lampString } from './psalmroads.js';
import { israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { village } from './town.js';
import { wheatRows } from './land.js';
import { cheer, openGround } from './kingdom.js';
import { standard } from './names.js';
import { quake } from './battle.js';
import { pilgrims } from './sanctuary.js';

const CENTRE = 10.4;
// 「他的慈愛永遠長存」每出現一次，就點亮下一盞燈
const refrain = (lamps, first, last) => Object.fromEntries(Array.from({ length: last - first + 1 }, (_, index) => [`${first + index}:永遠長存`, () => { lamps.next(); tune([[0, 2, 4, 7][index % 4]]); }]));
const LOOK = { up: [4.4, 3.6], reach: [6.4, 11.4, 9.6] };

async function byUnderstandingMadeTheHeavens() {
  // 一片黑的水上，先有天，再有地；大光、太陽、月亮、星星；第一盞到第九盞燈亮起來
  openGround({ ...SKY.deepnight, stars: 0, place: 'aram' }, { mood: 'deep', hill: 0.9, grass: 420, flowers: 0.6, trees: [[-10, -6, 'olive'], [29, -6, 'cypress']], sun: null }); const lamps = lampString(0, { centre: CENTRE }), family = people((P2() ? [-1.8, -0.7, 0.4] : [-2.4, -1.2, 0]).map((dx, index) => [['elder', 'mother', 'boy'][index], CENTRE + dx, -0.6, ['wool', 'teal', 'clay'][index], index === 2 ? 0.74 : 1])); poses(family, 'pray'); await arrive(CENTRE, '走進還很暗的地方', LOOK);
  await tell(1, 4, { ...refrain(lamps, 1, 4), '稱謝耶和華': () => { play('harp'); poses(family, 'up'); }, '獨行大奇事': 'star' }, { hold: 0.6 });
  await tell(5, 9, { ...refrain(lamps, 5, 9), '用智慧造天': () => { skyTo('night', 1.6, { stars: 1.2 }); play('rise'); }, '鋪地': () => { quake(0.08, 1); play('rumble'); }, '造成大光': () => { skyTo('dawn', 1.8); play('light'); }, '造日頭': () => { sunrise(2.4); skyTo('morning', 2.4); play('horn'); }, '造月亮星宿': () => { sunset(1); skyTo('night', 2, { stars: 1.8 }); later(1.2, () => moonByNight()); play('star'); } }, { hold: 2, endHold: 1 }); await close();
}

async function whoDividedTheRedSea() {
  // 夜裡離開埃及；海分成兩半，大家從中間走過去；然後是很長的曠野，火柱走在前面；第十六盞燈
  village({ ...SKY.deepnight, place: 'goshen' }, { start: CENTRE - 14, well: null, spacing: 5.4, mood: 'grief' }); let lamps = lampString(9, { centre: CENTRE }); const folk = israelites(P2() ? 4 : 7, CENTRE - (P2() ? 1.4 : 2.6), { z: -0.6, spacing: 1.14 }); poses(folk, 'glum'); await arrive(CENTRE, '走到埃及的夜裡', LOOK);
  await tell(10, 12, { ...refrain({ next: () => lamps.next() }, 10, 12), '擊殺埃及人': () => { play('low'); play('breath'); }, '領以色列人': () => { folk.forEach(person => person.face('side')); play('step'); play('horn'); }, '大能的手': () => { folk.forEach(person => bg(walkTo(person, person.p.x + 13, -0.4))); play('drum'); } }, { hold: 1 });
  await changeScene(() => { openGround({ ...SKY.dawn, place: 'seabed', hemiI: 1, keyI: 1 }, { mood: 'flood', hill: 0, grass: 0, flowers: 0, trees: [], sun: null }); new Actor('partedsea', CENTRE, -5, { scale: P2() ? 2.4 : 4.9, sink: 0.4, shadow: false }); lamps = lampString(12, { centre: CENTRE }); const line = pilgrims(P2() ? 5 : 9, CENTRE - 12, { z: -0.8, spacing: 1.2, speed: 2.8 }); later(0.6, () => line.forEach(person => bg(walkTo(person, person.p.x + 13, -0.8)))); standBy(CENTRE, LOOK); });
  await tell(13, 14, { ...refrain({ next: () => lamps.next() }, 13, 14), '分裂紅海': () => { play('bigsplash'); play('wind'); }, '從其中經過': 'step' }, { hold: 1.2 });
  const wilderness = await changeScene(() => { openGround({ ...SKY.night, stars: 1, place: 'dust' }, { mood: 'road', hill: 0.6, grass: 40, flowers: 0, trees: [[-10, -6, 'rock:1'], [29, -6, 'acacia']], sun: null }); lamps = lampString(14, { centre: CENTRE }); const column = heaven(CENTRE + (P2() ? 3.4 : 6), { z: -3, rest: 0.4, width: 1 }), line = israelites(P2() ? 4 : 7, CENTRE - 13, { z: -0.6, spacing: 1.14 }); standBy(CENTRE, LOOK); return { column, line }; });
  await tell(15, 16, { ...refrain({ next: () => lamps.next() }, 15, 16), '推翻在紅海': () => { play('bigsplash'); play('low'); }, '行走曠野': () => { bg(wilderness.column.to(1, 2)); play('light'); wilderness.line.forEach((person, index) => bg(walkTo(person, CENTRE - (P2() ? 2 : 3.4) + index * 1.14, -0.6))); play('step'); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function heGaveTheirLandAsAnInheritance() {
  // 山崗上，兩個大王的影子一個一個散掉；荒地變成綠地，界石立起來，每一家都插上自己的旗；第二十二盞燈
  openGround({ ...SKY.dusk, stars: 0.4, place: 'moabhills' }, { mood: 'war', hill: 1, grass: 120, flowers: 0, trees: [[-10, -6, 'rock:1'], [29, -6, 'rock:1']], sun: null }); const lamps = lampString(16, { centre: CENTRE }), kings = shades((P2() ? [[1.4, 1.7], [3.4, 1.9]] : [[2.4, 2], [6, 2.3]]).map(([dx, size], index) => [index ? 'king' : 'prince', CENTRE + dx, -3, index ? 'iron' : 'crimson', size])), family = household(CENTRE - (P2() ? 2.4 : 2.8), { spacing: P2() ? 0.88 : 1.06, donkey: false }); kings.forEach(king => king.face('side', true)); family.forEach(person => person.face('side')); await arrive(CENTRE, '走上應許之地的山崗', LOOK);
  const fades = king => { play('thud'); bg(tween(1.8, t => { king.a.mat.transparent = true; king.a.mat.opacity = 1 - t; }).then(() => { king.a.mesh.visible = false; })); };
  await tell(17, 20, { ...refrain(lamps, 17, 20), '擊殺大君王': 'drum', '有名的君王': () => tremble(kings, 0.05), '亞摩利王': () => fades(kings[0]), '巴珊王噩': () => fades(kings[1]) }, { hold: 0.6 });
  const crops = wheatRows(CENTRE - (P2() ? 1 : 1.4), CENTRE + (P2() ? 6 : 13), { z: -3.2 }).flat(); crops.forEach(stalk => { stalk.mesh.visible = false; });
  await tell(21, 22, { ...refrain(lamps, 21, 22), '賜他的百姓': () => { skyTo('gold', 3); play('light'); play('horn'); crops.forEach((stalk, index) => later(index % 14 * 0.1, () => bg(growUp(stalk, 1.4)))); }, '以色列為業': () => { cheer(family, CENTRE); (P2() ? [['猶大', 2.6], ['以法蓮', 4.2]] : [['猶大', 3.4], ['以法蓮', 5.6], ['但', 7.8]]).forEach(([name, dx], index) => later(index * 0.3, () => { standard(name, CENTRE + dx, -1.6, { scale: P2() ? 0.62 : 0.76 }); play('drum'); })); tune([0, 4, 7]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function whoRememberedUsInOurLowEstate() {
  // 低低坐在地上的人，被扶起來；餅分給每一個人，也分給牲畜和小鳥；第二十六盞燈亮的時候，整條燈都在發光
  openGround({ ...SKY.dusk, stars: 0.4, place: 'shephelah' }, { mood: 'strings', hill: 1, grass: 560, flowers: 0.6, trees: [[-10, -6, 'fig'], [29, -6, 'olive']], sun: null }); const lamps = lampString(22, { centre: CENTRE }), folk = people((P2() ? [-2, -0.9, 0.2, 1.3] : [-2.6, -1.4, -0.2, 1, 2.2]).map((dx, index) => [['widow', 'elder', 'boy', 'father', 'cushite'][index], CENTRE + dx, -0.6, ['sack', 'dim', 'clay', 'dim', 'saffron'][index], index === 2 ? 0.74 : 1])), loaves = (P2() ? [-1.4, 0.7, 2.6] : [-2, 0.4, 2.8, 4.6]).map(dx => new Actor('basketwide', CENTRE + dx, 0.2, { scale: 0.46, birth: 0.001 })); [['sheep', P2() ? 2.6 : 3.8], ['donkey', P2() ? 3.9 : 5.6]].forEach(([kind, dx]) => { const beast = new Beast(kind, CENTRE + dx, -1.4, { s: 0.8, flip: true }); beast.t = 999; }); poses(folk, 'sit'); await arrive(CENTRE, '走到坐在地上的人中間', LOOK);
  await tell(23, 24, { ...refrain(lamps, 23, 24), '顧念我們': () => { play('light'); poses(folk, 'glum'); later(0.6, () => poses(folk, 'up')); play('heart'); }, '脫離敵人': () => { play('horn'); play('chime'); } }, { hold: 0.8 });
  await tell(25, 26, { ...refrain(lamps, 25, 26), '賜糧食': () => { loaves.forEach((basket, index) => later(index * 0.24, () => { bg(basket.birth(0.6)); glint(basket.p.x, 1.4, 0.3, '#ffe2a0', 12); play('pop'); })); birdSettles('sparrow', [CENTRE - 9, 6, -2], [CENTRE + (P2() ? 1.9 : 3.4), 0.78, -0.2]); }, '稱謝天上': () => { cheer(folk, CENTRE); play('horn'); }, '26:永遠長存': () => { lamps.next(); lamps.lamps.forEach((lamp, index) => later(0.4 + index * 0.07, () => { glint(lamp.p.x, lamp.p.y + 0.4, lamp.p.z + 0.2, '#ffe2a0', 10); if (index % 4 === 0) tune([index / 4]); })); petals(28, CENTRE, 18); skyTo('night', 3, { stars: 2 }); } }, { hold: 4, endHold: 5 }); await close(1.8);
}

export const SCENES = [byUnderstandingMadeTheHeavens, whoDividedTheRedSea, heGaveTheirLandAsAnInheritance, whoRememberedUsInOurLowEstate];
