// 詩篇第三十六篇：床上的圖謀；慈愛上及諸天；在你那裡有生命的源頭
import { Actor, P2, bg, flock, glint, later, people, petals, play, ripple, tween, vanish, wait } from './kit.js';
import { arcOfLight, shieldOfLight, stirDust } from './psalmland.js';
import { gush, nightRoom, poses, shades, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { lampFor } from './citadel.js';
import { grazing } from './ashheap.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function plotsOnHisBed() {
  const room = nightRoom(CENTRE, { mood: 'war', extras: false, bright: 10, lamp: P2() ? -2.6 : -3.4 }), wicked = shades([['prince', CENTRE + 1.4, -1.6, 'purple']], { colour: '#6c5c84' })[0], self = shades([['prince', CENTRE + (P2() ? 3 : 3.6), -2.6, 'purple', 1.5]], { hidden: true })[0], david = cast('大衛', CENTRE - (P2() ? 1 : 1.2), { z: -0.4 }); void room; wicked.face('sit'); david.face('side'); await arrive(CENTRE, '走進暗暗的房間');
  await tell(1, 2, { '僕人大衛的詩': 'harp', '在他心裡說': () => { bg(self.a.birth(1.4)); self.face('side', true); play('low'); }, '眼中不怕': 'say5', '自誇自媚': () => { wicked.face('up'); self.face('down'); play('say3'); }, '終不顯露': 'breath' });
  await tell(3, 4, { '罪孽詭詐': 'say5', '已經斷絕': () => { play('crack'); david.face('glum'); }, '在床上圖謀': () => { wicked.face('down'); play('creak'); bg(room.flame.to(0.2, 1.6)); play('low'); }, '不憎惡惡事': () => { play('thud'); } }, { endHold: 3 }); await close();
}

async function yourLoveReachesTheHeavens() {
  // 往上看：天；往旁邊看：高山；往下看：深淵
  openGround({ ...SKY.dawn, place: 'highland' }, { mood: 'psalm', hill: 0.8, grass: 620, flowers: 0.4, trees: [[-11, -6, 'oak'], [30, -6, 'oak']] }); const peaks = (P2() ? [[-2.4, 0.5], [3, 0.72]] : [[-6.6, 0.62], [1.4, 0.94], [8.4, 0.72]]).map(([dx, scale]) => new Actor('hillrock', CENTRE + dx, -8.4, { scale, sink: 0.3 })), david = cast('大衛', CENTRE, { z: -0.8 }), herd = grazing(['sheep', 'goat', 'ox'], (P2() ? [[-2.4, -1.4], [2.4, -1.2], [3.4, -2]] : [[-4, -1.6], [-2.6, -0.6], [3, -1.2], [5, -2]]).map(([dx, z]) => [CENTRE + dx, z])), light = heaven(CENTRE, { z: -6, rest: 0.001, width: 1.1 }); void peaks; void herd; david.face('up'); await arrive(CENTRE, '走到高山前面', { up: [5, 4], reach: [6.5, 11.4, 9.6] });
  await tell(5, 5, { '上及諸天': () => { bg(light.to(1, 3)); play('light'); play('harp'); flock('dove', 6, { y: 9, z: -9 }); }, '達到穹蒼': () => { skyTo('morning', 3); arcOfLight([CENTRE - (P2() ? 6 : 13), 2, -12], [CENTRE + (P2() ? 6 : 13), 2, -12], { high: P2() ? 9 : 7, seconds: 3 }); play('chime'); } }, { hold: 2 });
  await tell(6, 6, { '好像高山': () => { quake(0.08, 1.4); play('rumble'); }, '如同深淵': 'low', '人民、牲畜': () => { david.face('pray'); play('sheep'); petals(16, CENTRE, 14); } }, { hold: 1.2, endHold: 1.4 });
  await changeScene(() => { const sea = greatSea({ ...SKY.dawn }, { mood: 'still', near: -1.2, centre: CENTRE }), man = cast('大衛', CENTRE, { z: 1.7 }); man.face('up'); standBy(CENTRE, { lane: 2, up: [4.4, 3.6], pitch: 12 }); sea.rise(0.5, 2); }); 
  await wait(2.6); ripple(CENTRE - 2, -3); play('splash'); await wait(1.4); await close();
}

async function fountainOfLife() {
  // 翅膀的蔭下；水從泉源湧出來；光一盞一盞照亮別的光
  openGround({ ...SKY.gold, place: 'pasture' }, { mood: 'light', hill: 0.6, grass: 760, flowers: 0.5, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); const wings = heaven(CENTRE, { z: -3, rest: 0.4, width: 1.1 }), spring = new Actor('wellspring', CENTRE + (P2() ? 1.4 : 2), -1.6, { scale: P2() ? 0.72 : 0.9, birth: 0.001 }), jet = gush(spring.p.x, -1.6, { y: 1.8, strength: 0.45 }), folk = people([['widow', CENTRE - 1.8, -0.8, 'dim'], ['boy', CENTRE - 0.8, -0.5, 'clay', 0.7], ['elder', CENTRE - (P2() ? 2.8 : 3), -1, 'wool'], ['traveler', CENTRE + (P2() ? 3.4 : 4.6), -0.8, 'ash']]); poses(folk, 'glum'); await arrive(CENTRE, '走到樹蔭下的人身邊');
  const shelter = shieldOfLight({ p: { x: CENTRE - 1.4, y: 0.8, z: -1 } }, { size: P2() ? 5 : 6, rings: 3, daylight: true });
  await tell(7, 8, { '何其寶貴': () => { wings.pulse(1.1); play('light'); }, '在你翅膀的蔭下': () => { shelter.to(0.6, 2); poses(folk, 'up'); play('wind'); }, '得以飽足': () => { const bread = new Actor('basketwide', CENTRE - 1.2, 0, { scale: 0.62, birth: 0.001 }); bg(bread.birth(1)); play('chime'); }, '樂河的水': () => { bg(spring.birth(1.2)); jet.open(1, 1.6); folk.forEach((person, index) => bg(walkTo(person, spring.p.x + [-1.7, -2.4, -3.2, 1.9][index] * (P2() ? 0.8 : 1), person.p.z))); } }, { hold: 1.4 });
  await tell(9, 9, { '生命的源頭': () => { jet.open(1.3, 1); glint(spring.p.x, 2, -1.2, '#c0f0ff', 40); play('splash'); }, '在你的光中': () => { bg(wings.to(1.3, 2)); skyTo('glory', 3); play('light'); }, '必得見光': () => { const lamps = folk.map(person => lampFor(person, { strength: 0 })); lamps.forEach((lamp, index) => later(index * 0.4, () => { bg(tween(0.6, t => { lamp.k = t; })); play('chime'); })); poses(folk, 'down'); tune([0, 2, 4, 7]); } }, { hold: 2, endHold: 4.4 }); await close();
}

async function thereTheyLieFallen() {
  openGround({ ...SKY.dusk, stars: 0.2, place: 'mizpah' }, { mood: 'strings', hill: 0.8, grass: 420, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const david = cast('大衛', CENTRE - 0.6, { z: -0.7 }), folk = people([['elder', CENTRE - (P2() ? 1.8 : 2.2), -1, 'wool'], ['mother', CENTRE - (P2() ? 2.8 : 3.4), -1.1, 'teal']]), proud = shades([['prince', CENTRE + (P2() ? 2.2 : 3), -1.2, 'purple'], ['officer', CENTRE + (P2() ? 3.2 : 4.2), -0.8], ['scoundrel', CENTRE + (P2() ? 4 : 5.4), -1.3]]), light = heaven(CENTRE - 1, { z: -2.4, rest: 0.2, width: 0.6 }); poses(proud, 'side', () => true); david.face('pray'); poses(folk, 'up'); await arrive(CENTRE, '走到大衛身邊');
  await tell(10, 11, { '常施慈愛': () => { bg(light.to(0.8, 2)); play('light'); }, '心裡正直的': 'harp', '踐踏我': () => { proud.forEach(person => bg(walkTo(person, person.p.x - 0.8, person.p.z, true))); play('drum'); }, '不容凶惡人': () => { shieldOfLight(david, { size: 4 }).to(0.9, 1); play('horn'); } });
  await tell(12, 12, { '已經仆倒': () => { poses(proud, 'bow'); play('crash'); stirDust(CENTRE + 4, 30, 5); quake(0.12, 1); }, '不能再起來': () => { bg(Promise.all([...proud].map(person => vanish(person, 3)))); play('wind'); skyTo('dawn', 4); david.face('up'); tune([0, 2, 4]); } }, { hold: 1.6, endHold: 4.4 }); await close(1.8);
}

export const SCENES = [plotsOnHisBed, yourLoveReachesTheHeavens, fountainOfLife, thereTheyLieFallen];
