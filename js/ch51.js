// 詩篇第五十一篇：求你為我造清潔的心；憂傷痛悔的心，你必不輕看
import { Actor, G, P2, bg, fire, glint, later, people, petals, play, tween, wait } from './kit.js';
import { stirDust } from './psalmland.js';
import { nightRoom, poses, skyTo, tears, tune } from './psalmthings.js';
import { snowfall } from './psalmstage.js';
import { israelites, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding, recast } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { cedarPorch } from './citadel.js';
import { dance } from './choir.js';
import { farLights, smokeColumn } from './battle.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function iKnowMyTransgressions() {
  // 先知來過以後：王把冠冕放在地上，跪著禱告
  const room = nightRoom(CENTRE, { mood: 'grief', bright: 10, lamp: P2() ? -2.4 : -3.2 }), king = cast('大衛王', CENTRE, { z: -0.6 }), prophet = cast('拿單', CENTRE - (P2() ? 1.7 : 2.3), { z: -0.8 }), light = heaven(CENTRE, { z: -1.6, rest: 0.001, width: 0.6 }); prophet.face('side'); king.face('side', true); await arrive(CENTRE, '走進王的房間');
  await tell(1, 1, { '先知拿單來見他': () => { play('say4'); king.face('down'); }, '他作這詩': () => { recast(king, '大衛'); new Actor('crown', CENTRE + 1.1, 0, { scale: 0.54 }); play('clang'); bg(walkTo(prophet, CENTRE - 9, prophet.p.z, true)); }, '憐恤我': () => { king.face('pray'); play('heart'); }, '塗抹我的過犯': () => { play('harp'); } }, { hold: 1 });
  await tell(2, 4, { '洗除淨盡': () => { tears(king, 5); play('splash'); }, '我知道我的過犯': () => { king.face('glum'); play('low'); }, '常在我面前': 'heart', '惟獨得罪了你': () => { king.face('bow'); play('thud'); }, '顯為公義': () => { bg(light.to(0.4, 3)); }, '顯為清正': 'low' });
  await tell(5, 6, { '在罪孽裡生的': 'low', '內裡誠實': () => { king.face('pray'); bg(light.to(0.7, 2)); play('light'); }, '使我得智慧': () => { bg(room.flame.to(1.2, 2)); play('chime'); } }, { endHold: 3.4 }); await close();
}

async function whiterThanSnow() {
  // 牛膝草沾水灑下來；再來是一片雪地，把一切都蓋白
  sanctuary({ ...SKY.dawn, place: 'salem' }, { centre: CENTRE, altarX: CENTRE + (P2() ? 3 : 5), priests: 0, mood: 'strings' }); const man = cast('大衛', CENTRE - 0.6, { z: -0.6 }), priest = people([['priest', CENTRE + (P2() ? 0.7 : 0.9), -0.7, 'linen']])[0]; holding(priest, 'hyssop', { dx: -0.4, dy: 0.86, scale: 0.6 }); priest.face('side', true); man.face('pray'); await arrive(CENTRE, '走到聖所的院子');
  await tell(7, 7, { '用牛膝草': () => { priest.face('up', true); play('splash'); for (let i = 0; i < 4; i++) later(i * 0.3, () => glint(man.p.x + (i % 2 - 0.5) * 0.6, 2.4 - i * 0.2, -0.3, '#c8f0ff', 14)); }, '洗滌我': () => { gushOver(man); play('bigsplash'); } }, { hold: 1 });
  const field = await changeScene(() => { openGround({ ...SKY.dawn, place: 'snowfield' }, { mood: 'still', hill: 0.8, grass: 0, trees: [] }); const person = cast('大衛', CENTRE, { z: -0.7 }), snow = snowfall({ centre: CENTRE, width: P2() ? 14 : 30 }), light = heaven(CENTRE, { z: -2.6, rest: 0.2, width: 0.8 }); person.face('up'); snow.fall(1, 2); [-1, 1].forEach(side => new Actor('snowbank', CENTRE + side * (P2() ? 3.6 : 6.4), -3, { scale: 0.9 })); standBy(CENTRE); return { person, snow, light }; }, { tint: '#ffffff' });
  await wait(1.6); play('chime');
  await tell(8, 9, { '歡喜快樂的聲音': () => { tune([0, 2, 4, 5, 7]); play('bird'); }, '可以踴躍': () => { field.person.face('up'); dance([field.person], 0.14); play('pop'); }, '求你掩面': () => { field.person.face('pray'); }, '塗抹我一切': () => { bg(field.light.to(1, 2)); play('light'); field.snow.fall(1.6, 1); } }, { hold: 1.4, endHold: 3.6 }); await close();
}

const gushOver = person => { for (let i = 0; i < 8; i++) later(i * 0.12, () => glint(person.p.x + (i % 3 - 1) * 0.3, 2.6 - i * 0.18, -0.2, '#d8f4ff', 10)); };

async function createInMeACleanHeart() {
  // 王宮的屋頂上，天快亮；胸口有一點乾淨的光
  cedarPorch({ ...SKY.night, stars: 0.8 }, { mood: 'psalm', centre: CENTRE, lamps: P2() ? 14 : 26 }); const man = cast('大衛', CENTRE, { z: -0.6 }), light = heaven(CENTRE, { z: -1.8, rest: 0.001, width: 0.6 }), heart = farLights(160), spark = (rounds, size, colour) => { for (let i = 0; i < rounds; i++) heart.add(CENTRE + Math.cos(i * 0.785) * (i ? 0.2 : 0) * size, 1.62 + Math.sin(i * 0.785) * (i ? 0.2 : 0) * size, -0.1, colour, G.time + i * 0.06, i ? 0.12 : 0.34); }; man.face('down'); await arrive(CENTRE, '走到屋頂上');
  await tell(10, 10, { '造清潔的心': () => { spark(9, 1, '#fffaf0'); play('heart'); play('chime'); }, '正直': () => { spark(17, 1.8, '#ffe8b0'); bg(light.to(0.6, 2)); play('light'); } }, { hold: 1.6 });
  await tell(11, 11, { '不要丟棄我': () => { man.face('pray'); play('low'); }, '不要從我收回': () => { tears(man, 3); play('wind'); } });
  await tell(12, 13, { '救恩之樂': () => { skyTo('dawn', 5); man.face('up'); tune([0, 2, 4, 5, 7, 9]); }, '扶持我': () => { bg(light.to(1, 2)); play('light'); }, '指教有過犯的人': () => { const folk = people([['youth', CENTRE + 11, -0.7, 'moss'], ['officer', CENTRE + 12.4, -1, 'ash'], ['woman', CENTRE - 11, -0.9, 'rose']], { sp: 3 }); folk.forEach((person, index) => bg(walkTo(person, CENTRE + (P2() ? [1.4, 2.5, -1.5] : [1.8, 3.2, -2])[index], person.p.z, index < 2).then(() => person.face('up')))); man.face('side'); play('step'); play('say2'); }, '必歸順你': () => { petals(18, CENTRE, 12); play('chime'); } }, { endHold: 3.4 }); await close();
}

async function aBrokenSpirit() {
  // 唱歌、傳揚讚美；最後把城牆一段一段築起來
  openGround({ ...SKY.gold, place: 'noon' }, { mood: 'psalm', hill: 0.9, grass: 460, flowers: 0.4, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const man = cast('大衛', CENTRE, { z: -0.8 }), folk = israelites(P2() ? 4 : 7, CENTRE + (P2() ? 1.6 : 2.2), { z: -1.2, spacing: P2() ? 0.9 : 1.1 }), light = heaven(CENTRE, { z: -2.4, rest: 0.2, width: 0.7 }); poses(folk, 'side', () => true); man.face('pray'); await arrive(CENTRE, '走到大衛身邊');
  await tell(14, 15, { '拯救我的': () => { play('harp'); }, '流人血的罪': () => { man.face('bow'); play('low'); }, '高聲歌唱': () => { holding(man, 'lyre', { dx: 0.4, dy: 0.62, scale: 0.56 }); man.face('up'); tune([0, 2, 4, 5, 7]); }, '使我嘴唇張開': 'say4', '傳揚讚美': () => { cheer(folk, CENTRE); petals(18, CENTRE, 14); } });
  await tell(16, 17, { '不喜愛祭物': 'low', '憂傷的靈': () => { man.face('pray'); bg(light.to(0.9, 2)); play('heart'); }, '憂傷痛悔的心': () => { tears(man, 4); }, '必不輕看': () => { play('light'); glint(CENTRE, 1.8, -0.4, '#ffe8c0', 30); } }, { hold: 1.4 });
  const city = await changeScene(() => { openGround({ ...SKY.dawn, place: 'moriah' }, { mood: 'light', hill: 1, grass: 420, flowers: 0.3, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const walls = (P2() ? [-7.6, -3.8, 0, 3.8, 7.6] : [-11.4, -7.6, -3.8, 0, 3.8, 7.6, 11.4]).map((dx, index) => new Actor(dx === 0 ? 'citywall:gate' : 'citywall', CENTRE + dx, -4.6, { scale: 0.8, birth: 0.001, shadow: false })), builders = people([['mason', CENTRE - (P2() ? 2.4 : 4), -1.8, 'clay'], ['father', CENTRE + (P2() ? 2.4 : 4), -1.7, 'ochre'], ['youth', CENTRE + (P2() ? 1.2 : 1.6), -1.9, 'moss']]), king = cast('大衛王', CENTRE - 0.6, { z: -0.6 }); king.face('up'); poses(builders, 'up'); standBy(CENTRE); return { walls, builders, king }; });
  await tell(18, 18, { '善待錫安': 'harp', '建造耶路撒冷': () => { city.walls.forEach((wall, index) => later(index * 0.34, () => { bg(wall.birth(1.2)); play('thud'); stirDust(wall.p.x, 12, 3); })); } }, { hold: 2 });
  await tell(19, 19, { '公義的祭': () => { new Actor('altar', CENTRE + (P2() ? 1.4 : 2), -1.6, { scale: 0.8 }); const flame = fire(CENTRE + (P2() ? 1.4 : 2), -1.5, 1.9, 0.8, 0); bg(tween(1.4, t => { flame.k = t; })); play('fire'); }, '全牲的燔祭': () => { smokeColumn(CENTRE + (P2() ? 1.4 : 2), -1.6, { y: 3, rate: 16, colour: '#d8d0c8', strength: 0.7 }); }, '獻在你壇上': () => { city.king.face('pray'); poses(city.builders, 'pray'); tune([0, 4, 7, 9, 12]); petals(26, CENTRE, 16); } }, { hold: 1.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [iKnowMyTransgressions, whiterThanSnow, createInMeACleanHeart, aBrokenSpirit];
