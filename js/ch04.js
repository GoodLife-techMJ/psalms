// 詩篇第四篇：晚上的詩。窄的地方變寬了；躺在床上，燈一盞一盞熄了，安然睡覺
import { Actor, P2, bg, glow, later, people, play, setMood, tween, tweenEnv } from './kit.js';
import { gorge } from './psalmland.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, sway, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, holding, sparkle } from './actors.js';
import { home, village } from './town.js';
import { lieDown } from './handy.js';
import { openGround } from './kingdom.js';
import { dozing } from './wild.js';
import { palaceRoof } from './citadel.js';
import { dance } from './choir.js';
import { stoneAltar } from './gathering.js';

const CENTRE = 10.4;

async function youGaveMeRoom() {
  // 兩面岩壁夾著一條窄路；唱到「使我寬廣」，岩壁往兩邊退開
  openGround({ ...SKY.ember, stars: 0.1, place: 'goodland', hemiI: 1, keyI: 0.96, key: '#ffd8b0' }, { mood: 'strings', hill: 0.4, grass: 700, flowers: 0.36, trees: [[-1, -6.6, 'fig'], [21.6, -6.4, 'olive']], sun: [0.05, 0.12] }); const david = cast('大衛', CENTRE, { z: -0.6 }), walls = gorge(CENTRE), nobles = people([['prince', CENTRE + 14, -0.6, 'purple'], ['counsellor', CENTRE + 15.2, -1, 'crimson'], ['treasurer', CENTRE + 16.4, -0.6, 'plum']], { sp: 2.4 }), light = heaven(CENTRE, { z: -1.6, rest: 0.001, width: 0.5 }); david.face('glum');
  await arrive(CENTRE, '走進窄窄的峽谷', { mark: CENTRE - (P2() ? 2.6 : 3.4) });
  await tell(1, 1, { '用絲弦的樂器': () => { glimpse('lyre', CENTRE, pictureHeight() - 0.8, { size: 1.6, seconds: 2.6 }); play('harp'); }, '顯我為義': () => { david.named(2.4); david.face('pray'); }, '求你應允我': 'flute', '我在困苦中': () => { walls.open(P2() ? 1.75 : 2.3, 1.4); david.face('glum'); play('low'); }, '使我寬廣': () => { walls.open(P2() ? 13 : 19, 3.4); david.face('up'); play('light'); bg(tweenEnv({ ...SKY.gold }, 3)); }, '求你憐恤我': () => { david.face('pray'); play('harp'); } }, { endHold: 1.4 });
  await tell(2, 2, { '你們這上流人哪': () => { nobles.forEach((person, index) => bg(walkTo(person, CENTRE + 2.3 + index * (P2() ? 1.05 : 1.4), person.p.z, true))); }, '變為羞辱': () => { nobles.forEach(person => person.face('side', true)); sway(nobles, 0.05, 6); play('say3'); }, '你們喜愛虛妄': () => { nobles.forEach((person, index) => { person.face('up'); later(index * 0.3, () => { sparkle(person, '#ffd8f0', 14, 2.2); play('pop'); }); }); }, '尋找虛假': () => { nobles.forEach((person, index) => later(index * 0.24, () => { sparkle(person, '#c0e0ff', 14, 2.6); play('pop'); })); david.face('side'); } }, { endHold: 1.2 });
  await tell(3, 3, { '你們要知道': () => { david.face('side'); nobles.forEach(person => person.face('side', true)); }, '分別虔誠人': () => { bg(light.to(0.8, 1.6)); play('light'); }, '歸他自己': () => { david.face('up'); bg(tweenEnv({ ...SKY.dusk, stars: 0.3 }, 4)); }, '他必聽我': () => { play('harp'); nobles.forEach(person => person.face('glum')); } }, { endHold: 3.4 }); await close();
}

async function onYourBed() {
  // 夜裡的房間：一盞燈、一張床，窗外有星星
  home({ hemiI: 0.74, keyI: 0.62 }, { centre: CENTRE, table: false, family: false, mood: 'strings', door: 22, lamps: [] }); new Actor('sleepmat', CENTRE + 0.9, -1.5, { scale: 1.1, shadow: false }); new Actor('lampstool', CENTRE - 1.3, -1.9, { scale: 0.62 }); glow(CENTRE - 1.3, 2.4, -0.4, () => 1, { c: '#ffbe70', dist: 12, k: 20 }); new Actor('waterjars', CENTRE + 4.4, -2.7, { scale: 0.72 }); new Actor('woodchest', CENTRE - 3.8, -2.8, { scale: 0.7 }); const moonbeam = heaven(CENTRE + 2.6, { z: -3.4, rest: 0.4, width: 0.3, lamp: 2 }); void moonbeam; const man = people([['david', CENTRE + 0.9, -1.4, 'azure']])[0]; man.face('side'); await arrive(CENTRE, '走進夜裡的房間');
  await tell(4, 4, { '應當畏懼': () => { man.face('bow'); play('low'); }, '不可犯罪': 'breath', '在床上的時候': () => { man.face('sit'); play('harp'); }, '心裡思想': () => { bg(tweenEnv({ hemiI: 0.58, keyI: 0.5 }, 2)); play('breath'); }, '並要肅靜': () => { setMood('rest'); } }, { endHold: 1.4 });
  const hill = await changeScene(() => { openGround({ ...SKY.dusk, stars: 0.4, place: 'salem' }, { mood: 'strings', hill: 0.9, grass: 420, trees: [[1, -5.6, 'olive'], [20, -5.6, 'olive']], sun: [0.06, 0.1] }); const altar = stoneAltar(CENTRE + 0.6, -2, { burning: 0.7 }), david = people([['david', CENTRE - 1.8, -0.8, 'azure']])[0], folk = people([['elder', CENTRE + 3, -0.8, 'wool'], ['woman', CENTRE + 4, -1.1, 'teal'], ['youth', CENTRE - 3, -1.2, 'moss']]); david.face('side'); folk.forEach((person, index) => person.face('side', index < 2)); standBy(CENTRE); return { altar, david, folk }; });
  await tell(5, 5, { '公義的祭': () => { hill.altar.burn(1); hill.david.face('pray'); play('fire'); }, '倚靠耶和華': () => { hill.folk.forEach(person => person.face('pray')); hill.david.face('up'); play('harp'); } }, { endHold: 3.6 }); await close();
}

async function inPeaceIWillSleep() {
  const homes = village({ ...SKY.dusk, stars: 0.3, mid: '#c898a0', bot: '#ffd0a0', hemiI: 1.22, keyI: 1.4 }, { start: 0, place: 'bethlehem', mood: 'strings', well: null, sun: null }), asking = people((P2() ? [['man', CENTRE - 3.6, -0.9, 'ochre'], ['woman', CENTRE - 2.2, -1.3, 'rose'], ['elder', CENTRE - 0.9, -0.8, 'wool']] : [['man', CENTRE - 5.2, -0.9, 'ochre'], ['woman', CENTRE - 3.8, -1.3, 'rose'], ['elder', CENTRE - 2.4, -0.8, 'wool'], ['youth', CENTRE - 1.1, -1.4, 'clay']])), david = cast('大衛', CENTRE + 0.9, { z: -0.6 }), farmers = people([['reaper', CENTRE + 14, -1.2, 'ochre'], ['woman', CENTRE + 15.2, -0.8, 'sun'], ['youth', CENTRE + 16.4, -1.3, 'moss']], { sp: 3 }), light = heaven(CENTRE, { z: -4, rest: 0.001, width: 0.7 }); david.face('side', true); asking.forEach((person, index) => person.face('side', index % 2 === 1));
  await arrive(CENTRE, '走進傍晚的村子');
  await tell(6, 6, { '有許多人說': () => { play('say0'); later(0.5, () => play('say5')); sway(asking, 0.04, 3); }, '甚麼好處': () => { asking.forEach((person, index) => person.face(['down', 'glum', 'side', 'down'][index], true)); play('low'); }, '求你仰起臉來': () => { david.face('pray'); bg(light.to(1, 2)); play('light'); }, '光照我們': () => { asking.forEach(person => person.face('up')); bg(tweenEnv({ ...SKY.gold, hemiI: 1.3 }, 2)); homes.light(1.6); } });
  await tell(7, 7, { '心裡快樂': () => { david.face('up'); play('harp'); later(0.3, () => sparkle(david, '#ffe2a0', 24)); }, '勝過那豐收': () => { farmers.forEach((person, index) => { holding(person, ['sheaf', 'jar', 'basketwide'][index], { dx: 0.36, dy: 0.7, scale: 0.5 }); bg(walkTo(person, CENTRE + 2.6 + index * (P2() ? 1.05 : 1.6), person.p.z, true)); }); play('drum'); }, '五穀新酒的人': () => { dance(farmers); play('chime'); later(0.8, () => sparkle(david, '#ffe2a0', 30)); } }, { endHold: 2.4 });
  const roof = await changeScene(() => { const city = palaceRoof({ ...SKY.night, stars: 1.2 }, { mood: 'strings', centre: CENTRE, lamps: P2() ? 60 : 110, moon: [-0.12, P2() ? 0.36 : 0.24] }); const sleeper = people([['david', CENTRE + 0.2, -0.7, 'azure']])[0]; new Actor('sleepmat', CENTRE + 0.2, -0.75, { scale: 0.9, shadow: false }); sleeper.face('sit'); new Actor('lyre', CENTRE + 1.9, -0.5, { scale: 0.56 }); standBy(CENTRE, { up: [4.2, 3.4] }); return { city, sleeper }; });
  await tell(8, 8, { '我必安然': () => { bg(tween(9, t => { roof.city.windows.u.k.value = 1 - t * 0.9; }, t => t)); play('harp'); }, '躺下睡覺': () => { lieDown(roof.sleeper); dozing(roof.sleeper); bg(tweenEnv({ stars: 1.8, hemiI: 0.84, keyI: 1 }, 4)); }, '獨有你─耶和華': 'breath', '安然居住': () => { play('star'); later(1.2, () => play('star')); later(2.6, () => play('harp')); } }, { endHold: 7 }); await close(2.4);
}

export const SCENES = [youGaveMeRoom, onYourBed, inPeaceIWillSleep];
