// 詩篇第一百三十二篇（上行之詩）：我不容我的眼睛睡覺，直等我為耶和華尋得所在
import { Actor, P2, bg, glint, later, onUpdate, people, petals, play } from './kit.js';
import { zionAfar } from './psalmland.js';
import { nightRoom, poses, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { lightsAround } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cityGate } from './town.js';
import { cheer, openGround, royalHall } from './kingdom.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function iWillNotGiveSleepToMyEyes() {
  // 大衛的床空著，他一直走來走去；後來，有人在基列‧耶琳的田野找到了約櫃
  const room = nightRoom(CENTRE, { mood: 'strings', bright: 9 }), david = cast('大衛王', CENTRE + (P2() ? 1.2 : 1.6), { z: -0.6 }); david.face('side'); await arrive(CENTRE, '走進王的房間');
  await tell(1, 5, { '（上行': 'harp', '所受的一切苦難': () => { david.face('glum'); play('breath'); }, '起誓': () => { david.face('pray'); play('heart'); glint(david.p.x, 2.2, -0.3, '#ffe2a0', 20); }, '我的床榻': () => { david.face('side'); play('step'); bg(walkTo(david, CENTRE - (P2() ? 0.8 : 1), -0.3)); }, '眼目打盹': () => { bg(walkTo(david, CENTRE + (P2() ? 1.4 : 2), -0.3)); room.flame.to(0.7, 2); play('step'); }, '為耶和華尋得': () => { david.face('up'); play('light'); tune([0, 2, 4]); } }, { hold: 0.8 });
  const fields = await changeScene(() => { openGround({ ...SKY.dawn, place: 'orchard' }, { mood: 'pipe', hill: 0.9, grass: 640, flowers: 0.8, trees: [[-10, -6, 'fig'], [29, -6, 'apple']] }); const ark = new Actor('covenantark', CENTRE + (P2() ? 1.6 : 2.4), -2, { scale: 0.8 }), cover = lightsAround({ p: { x: CENTRE + (P2() ? 1.6 : 2.4), y: 0.75, z: -1.8 } }, { count: 8, wide: 1.7, up: 1.2, size: 0.2 }), finders = people((P2() ? [11, 12.2] : [12, 13.2, 14.4]).map((dx, index) => [['youth', 'man', 'maid'][index], CENTRE + dx, -0.5, ['moss', 'ochre', 'rose'][index]]), { sp: 2.8 }); standBy(CENTRE); return { ark, cover, finders }; });
  await tell(6, 7, { '在以法他': () => { fields.finders.forEach((person, index) => bg(walkTo(person, CENTRE + (P2() ? [-1, 3.6][index] : [-0.8, 0.4, 5][index]), -0.5).then(() => person.face('side', index === fields.finders.length - 1)))); play('step'); }, '就尋見了': () => { fields.cover.show(2); play('light'); play('horn'); }, '他的居所': 'chime', '下拜': () => { poses(fields.finders, 'bow'); tune([0, 4, 7]); } }, { hold: 2, endHold: 1 }); await close();
}

async function ariseLordToYourRestingPlace() {
  // 號角響起來，約櫃抬進城，祭司的衣服發亮，聖民在兩旁歡呼；大衛的後代一個一個坐上寶座
  cityGate({ ...SKY.gold, place: 'canaan' }, { centre: CENTRE + (P2() ? 1 : 2), elders: 0, mood: 'glory', extras: false }); const start = CENTRE - 13, ark = new Actor('covenantark', start, -1, { y: 0.75 + 1.05, scale: 0.7, sink: 0, shadow: false }), bearers = people([['priest', start - 1, -0.7, 'linen'], ['levite', start - 0.4, -1.3, 'linen'], ['levite', start + 0.4, -1.3, 'linen'], ['priest', start + 1, -0.7, 'linen']], { sp: 2 }), crowd = people((P2() ? [2.9, 3.9] : [4.6, 5.8, 7, 8.2]).map((dx, index) => [['mother', 'youth', 'elder', 'maid'][index], CENTRE + dx, -0.7, ['teal', 'moss', 'azure', 'rose'][index]])); onUpdate(() => { ark.p.x = (bearers[1].p.x + bearers[2].p.x) / 2; ark.p.y = 1.8 + Math.sin(ark.p.x * 4) * 0.03; }); crowd.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到城門口');
  await tell(8, 9, { '興起': () => { play('horn'); bearers.forEach((person, index) => { const to = CENTRE + (P2() ? 0.4 : 0.8) + [-1, -0.4, 0.4, 1][index]; bg(walkTo(person, to, person.p.z).then(() => person.face('side'))); }); play('step'); }, '同入安息之所': () => { play('light'); }, '披上公義': () => { bearers.forEach(person => { glint(person.p.x, 1.4, -0.3, '#fff4c8', 14); }); play('chime'); }, '聖民歡呼': () => { cheer(crowd, CENTRE); play('drum'); } }, { hold: 1 });
  const hall = await changeScene(() => { royalHall({ throne: CENTRE + (P2() ? 1.4 : 2), mood: 'court' }); const david = cast('大衛王', CENTRE - (P2() ? 1.8 : 2.4), { z: -0.6 }), heirs = people((P2() ? [0.1, 1.2] : [0.2, 1.4, 2.6, 3.8]).map((dx, index) => [['solomon', 'judah', 'boyking', 'judah'][index], CENTRE + dx, -0.5, ['purple', 'azure', 'saffron', 'teal'][index], [1, 1, 0.76, 1][index]])); heirs.forEach(heir => { heir.a.mesh.visible = false; }); david.face('pray'); standBy(CENTRE); return { david, heirs }; });
  await tell(10, 12, { '你僕人大衛': () => { hall.david.face('up'); play('harp'); }, '憑誠實起了誓': () => { play('light'); glint(CENTRE, 4, -2, '#ffe2a0', 40); }, '必不反覆': 'chime', '坐在你的寶座上': () => { hall.heirs.forEach((heir, index) => later(index * 0.6, () => { heir.a.mesh.visible = true; heir.face('up'); glint(heir.p.x, 1.6, -0.3, '#ffe2a0', 18); tune([index * 2]); })); }, '永遠坐': () => { play('horn'); tune([0, 4, 7]); } }, { hold: 2.2, endHold: 1 }); await close();
}

async function theLordHasChosenZion() {
  // 錫安亮著；餅一筐一筐擺出來，窮人也吃得飽；一盞為受膏者預備的燈，一直亮著，上面有一頂冠冕
  openGround({ ...SKY.dusk, stars: 0.6, place: 'salem' }, { mood: 'glory', hill: 1.1, grass: 620, flowers: 0.6, trees: [[-10, -6, 'olive'], [29, -6, 'olive']], sun: null }); const zion = zionAfar(CENTRE + (P2() ? 0.8 : 2), -14, { y: 0.9, scale: P2() ? 0.5 : 0.68 }), light = heaven(CENTRE + (P2() ? 0.8 : 2), { z: -11, rest: 0.001, width: 2 }), poor = people((P2() ? [-1.8, -0.7, 2.8] : [-2.6, -1.4, 3.6, 4.8]).map((dx, index) => [['widow', 'boy', 'elder', 'girl'][index], CENTRE + dx, -0.7, ['wool', 'clay', 'camelhair', 'rose'][index], [1, 0.74, 1, 0.7][index]])), baskets = (P2() ? [0.4, 1.6] : [0.2, 1.3, 2.4]).map((dx, index) => { const basket = new Actor('basketwide', CENTRE + dx, -1.2, { scale: 0.56, birth: 0.001 }); return basket; }); poses(poor, 'sit'); await arrive(CENTRE, '走到看得見錫安的地方', { up: [4.6, 3.8], reach: [6.4, 11.4, 9.8] });
  await tell(13, 14, { '揀選了錫安': () => { zion.shine(3); bg(light.to(1, 3)); play('light'); play('horn'); }, '永遠安息之所': () => { quake(0.06, 1); play('chime'); tune([0, 4, 7]); } }, { hold: 0.8 });
  await tell(15, 16, { '糧食豐滿': () => { baskets.forEach((basket, index) => later(index * 0.3, () => { bg(basket.birth(0.7)); glint(basket.p.x, 1.6, -1, '#ffe2a0', 12); play('pop'); })); poses(poor, 'up'); }, '披上救恩': 'light', '大聲歡呼': () => { cheer(poor, CENTRE); play('drum'); } }, { hold: 1 });
  const lamp = orbOfLight(CENTRE + (P2() ? 0.8 : 1.3), 3.2, -1.6, { colour: 'gold', size: 0.8 }), crown = new Actor('goldcrown', CENTRE + (P2() ? 0.8 : 1.3), -1.5, { y: 4.1, scale: 0.8, sink: 0, shadow: false, birth: 0.001 });
  await tell(17, 18, { '大衛的角': () => { play('horn'); skyTo('night', 3, { stars: 1.6 }); bg(light.to(0.22, 2.4)); }, '預備明燈': () => { lamp.show(1.6); play('light'); tune([0, 2, 4]); }, '披上羞恥': 'low', '頭上發光': () => { bg(crown.birth(1.4)); lamp.burst(30); play('chime'); petals(26, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [iWillNotGiveSleepToMyEyes, ariseLordToYourRestingPlace, theLordHasChosenZion];
