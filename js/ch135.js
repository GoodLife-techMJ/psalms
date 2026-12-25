// 詩篇第一百三十五篇：耶和華啊，你的名存到永遠
import { Actor, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { chaffWind } from './psalmland.js';
import { poses, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { village } from './town.js';
import { mapOfCanaan } from './landmap.js';
import { cheer, rainfall } from './kingdom.js';
import { harpNotes } from './elah.js';
import { bolt } from './citadel.js';
import { templeCourt } from './temple.js';
import { singers } from './choir.js';
import { persianHall } from './persia.js';
import { greatSea } from './wonders.js';

const CENTRE = 10.4;

async function youWhoStandInTheHouseOfTheLord() {
  // 早晨的殿院，站著唱歌的人排成兩邊；彈琴的一開始彈，大家就唱起來
  templeCourt({ ...SKY.dawn }, { stage: 4, centre: CENTRE + 2.4, altar: null, mood: 'psalm' }); const choir = singers(CENTRE + (P2() ? 0.9 : 1.2), { count: P2() ? 5 : 8, z: -1.2 }), harpist = cast('彈琴的', CENTRE - (P2() ? 2.2 : 3.2), { z: -0.6 }), light = heaven(CENTRE + 2.4, { z: -4, rest: 0.001, width: 1.6 }); await arrive(CENTRE, '早晨，走進聖殿的院子');
  await tell(1, 4, { '讚美耶和華！': () => { harpist.face('harp'); harpNotes(harpist); choir.sing(1); tune([0, 2, 4]); play('harp'); }, '3:讚美耶和華': () => { cheer(choir.group, CENTRE); play('horn'); }, '這是美好的': () => { petals(18, CENTRE, 16); play('chime'); }, '揀選雅各': () => { bg(light.to(0.8, 2)); play('light'); }, '特作自己的子民': () => { poses(choir.group, 'up'); tune([0, 2, 4, 7]); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function heMakesTheCloudsRise() {
  // 海的盡頭，雲霧一直升上去，變成雨，變成閃電，風從倉庫裡吹出來；然後是埃及、曠野，和分給以色列的地
  const sea = greatSea({ ...SKY.dusk, stars: 0.3 }, { mood: 'sea', near: -1.2, centre: CENTRE }), watchers = people((P2() ? [-1.8, -0.6] : [-2.4, -1.2, 0]).map((dx, index) => [['elder', 'youth', 'maid'][index], CENTRE + dx, 0.3, ['wool', 'moss', 'rose'][index]])), rain = rainfall(), mist = (P2() ? [-2.6, 0.6, 3.4] : [-7, -2.4, 2.4, 7.2]).map((dx, index) => new Actor('cloud:' + (1 + index % 3), CENTRE + dx, -9 - index % 2, { y: 1.2, scale: P2() ? 0.7 : 0.9, sink: 0, shadow: false, birth: 0.001 })); poses(watchers, 'up'); await arrive(CENTRE, '走到海的盡頭', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(5, 7, { '耶和華為大': () => { play('horn'); sea.rise(0.6, 2); }, '都隨自己的意旨': () => { play('bigsplash'); sea.rise(0.2, 2); }, '雲霧從地極': () => { mist.forEach((cloud, index) => { later(index * 0.2, () => bg(cloud.birth(1))); bg(tween(4, t => { cloud.p.y = 1.2 + t * (P2() ? 7 : 5.4); })); }); play('wind'); }, '造電隨雨': () => { bg(rain.fall(0.7, 1)); play('rain'); bolt(CENTRE + (P2() ? 2.4 : 6), { z: -12 }); play('thunder'); }, '帶出風來': () => { play('wind'); chaffWind(CENTRE); mist.forEach(cloud => { const from = cloud.p.x; bg(tween(5, t => { cloud.p.x = from + t * 6; })); }); bg(rain.fall(0, 4)); } }, { hold: 2 });
  const night = await changeScene(() => { village({ ...SKY.deepnight, place: 'nile' }, { start: CENTRE - 14, well: null, spacing: 5.4, mood: 'grief' }); const family = people((P2() ? [-1.4, -0.3, 0.9] : [-1.6, -0.4, 0.8, 2]).map((dx, index) => [['egyptw', 'elder', 'youth', 'egyptw'][index], CENTRE + dx, -0.6, ['linen', 'dim', 'linen', 'fine'][index]])); poses(family, 'glum'); standBy(CENTRE); return family; });
  await tell(8, 9, { '埃及頭生的': () => { play('low'); play('breath'); }, '神蹟奇事': () => { poses(night, 'bow'); play('thud'); } }, { hold: 1.4 });
  const map = await changeScene(() => { return mapOfCanaan([[35.6, 31.6], [35.8, 31.9], [36.1, 32.7], [35.5, 32.2], [35.25, 31.8]], { sky: { ...SKY.dawn }, reach: P2() ? 10 : 16, travellers: P2() ? 3 : 5, mood: 'road', lift: 0.6 }); });
  await tell(10, 12, { '大能的王': 'drum', '亞摩利王': () => { map.flash('亞摩利王西宏', 35.8, 31.95, 3.4); bg(map.to(0.3, 3)); play('step'); }, '巴珊王': () => { map.name('巴珊王噩', 36.1, 32.7); bg(map.to(0.6, 3)); play('step'); }, '賞賜他的百姓': () => { bg(map.to(1, 3)); map.shine([[35.25, 31.8], [35.3, 32.2], [35.4, 32.7], [35.1, 31.4]]); play('light'); play('horn'); tune([0, 4, 7]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function yourNameEnduresForever() {
  // 金的銀的偶像站成一排，一動也不動；轉過頭，四家的人一家一家站出來稱頌
  persianHall({ centre: CENTRE, throne: CENTRE + 40, pillars: [CENTRE - (P2() ? 4.8 : 8.4), CENTRE + (P2() ? 5 : 9)], mood: 'still' }); const idols = (P2() ? [['idol', 0.2], ['goldcalf', 1.9], ['baal', 3.4]] : [['idol', -0.6], ['baal', 1.6], ['goldcalf', 3.8], ['asherah', 5.8]]).map(([name, dx]) => new Actor(name, CENTRE + dx, -1.6, { scale: P2() ? 0.7 : 0.9 })), asker = people([['youth', CENTRE - (P2() ? 1.4 : 2.2), -0.6, 'moss']])[0]; asker.face('side'); await arrive(CENTRE, '走進擺著偶像的廳堂');
  await tell(13, 14, { '存到永遠': () => { asker.face('up'); play('light'); tune([0, 2, 4]); }, '為他的百姓': 'heart' }, { hold: 0.6 });
  await tell(15, 18, { '外邦的偶像': () => { asker.face('side'); idols.forEach((idol, index) => later(index * 0.3, () => glint(idol.p.x, 1.8, -1.2, '#ffd45c', 8))); play('clang'); }, '有口卻不能言': () => { asker.face('up'); play('say2'); }, '有耳卻不能聽': () => { play('low'); }, '沒有氣息': 'breath', '也要如此': () => { idols.forEach(idol => { idol.u.uLit.value = 0; bg(tween(1.6, t => idol.mat.color.setScalar(1 - 0.45 * t))); }); play('thud'); asker.face('side', true); } }, { hold: 1.4 });
  const praise = await changeScene(() => { templeCourt({ ...SKY.gold }, { stage: 4, centre: CENTRE + 2, altar: null, mood: 'glory' }); const zones = P2() ? [-2.4, -0.7, 1, 2.8] : [-3.4, -0.6, 2.4, 5.4], kinds = [['father', 'mother'], ['priest', 'priestb'], ['levite', 'levite'], ['elder', 'cushite']], garb = [['ochre', 'teal'], ['linen', 'linen'], ['linen', 'linen'], ['wool', 'saffron']], houses = zones.map((dx, index) => people([0, 1].slice(0, 2).map(n => [kinds[index][n], CENTRE + dx + n * (P2() ? 0.76 : 1.06) - 0.5, -0.7 - n * 0.3, garb[index][n]]))); houses.flat().forEach(person => person.face('side')); standBy(CENTRE); return { houses }; });
  const sing = index => () => { cheer(praise.houses[index], CENTRE); play(['horn', 'cymbal', 'harp', 'drum'][index]); tune([index * 2, index * 2 + 2]); };
  await tell(19, 21, { '以色列家': sing(0), '亞倫家': sing(1), '利未家': sing(2), '敬畏耶和華的': sing(3), '從錫安受稱頌': () => { play('light'); praise.houses.flat().forEach(person => person.face('up')); }, '讚美耶和華！': () => { cheer(praise.houses.flat(), CENTRE); petals(28, CENTRE, 18); flock('dove', 7, { y: 8, z: -8 }); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [youWhoStandInTheHouseOfTheLord, heMakesTheCloudsRise, yourNameEnduresForever];
