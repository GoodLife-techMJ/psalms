// 詩篇第三十四篇：裝瘋被趕出城；你們要嘗嘗主恩的滋味；靠近傷心的人
import { Actor, P2, bg, glint, later, people, petals, play, setMood, vanish } from './kit.js';
import { backAway, sunrise } from './psalmland.js';
import { birdFlight, poses, shadeBeasts, shades, skyTo, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { bonfire } from './town.js';
import { philistineGate } from './philistia.js';
import { cheer, openGround } from './kingdom.js';

const CENTRE = 10.4;

async function drivenOut() {
  // 非利士的城門口：他用手指在門上亂畫，被趕了出來；走到城外就唱起歌
  philistineGate({ ...SKY.dusk, stars: 0 }, { centre: CENTRE + (P2() ? 1.6 : 3), mood: 'war' }); const david = cast('大衛', CENTRE - 0.2, { z: -1.6, speed: 2.8 }), king = people([['philistine', CENTRE + (P2() ? 2 : 3.4), -1.2, 'purple']])[0], guards = people([['philistine', CENTRE + (P2() ? 3 : 4.8), -1.6, 'teal'], ['philistine', CENTRE + (P2() ? 3.9 : 6), -1.1, 'teal']]); king.face('side', true); guards.forEach(person => { person.face('side', true); holding(person, 'spear', { dx: 0.4, dy: 0.05, scale: 0.8 }); }); david.face('up'); await arrive(CENTRE, '走到非利士人的城門口');
  await tell(1, 1, { '裝瘋': () => { tremble([david], 0.24); play('scribble'); }, '被他趕出去': () => { king.face('down'); play('horn'); guards.forEach(person => bg(walkTo(person, person.p.x - 1.6, person.p.z, true))); bg(walkTo(david, CENTRE - (P2() ? 3.2 : 4.6), -0.4, true)); play('step'); }, '就作這詩': 'harp', '時時稱頌耶和華': () => { david.face('up'); play('light'); } }, { hold: 1.6, endHold: 1 });
  const free = await changeScene(() => { openGround({ ...SKY.gold, place: 'adullam' }, { mood: 'psalm', hill: 1.2, grass: 420, trees: [[-1, -5.8, 'olive'], [22, -5.8, 'olive']] }); const man = cast('大衛', CENTRE, { z: -0.9 }), poor = people([['widow', CENTRE + 13, -0.8, 'dim'], ['elder', CENTRE + 14.3, -0.5, 'sack'], ['youth', CENTRE + 15.6, -0.9, 'clay'], ['mother', CENTRE - 14, -0.8, 'teal'], ['reaper', CENTRE - 15.4, -0.6, 'ochre']], { sp: 3 }); holding(man, 'lyre', { dx: 0.42, dy: 0.62, scale: 0.58 }); standBy(CENTRE); return { man, poor }; });
  await tell(2, 3, { '因耶和華誇耀': () => tune(), '謙卑人聽見': () => { free.poor.forEach((person, index) => bg(walkTo(person, CENTRE + [1.4, 2.5, 3.6, -1.4, -2.6][index] * (P2() ? 0.9 : 1.2), person.p.z).then(() => person.face('up')))); play('step'); }, '一同高舉': () => { cheer(free.poor, CENTRE); petals(24, CENTRE, 14); play('horn'); } }, { hold: 1.4, endHold: 3 }); await close();
}

async function angelEncamps() {
  // 夜裡，一圈光在帳棚四面安營
  openGround({ ...SKY.deepnight, stars: 0.9, place: 'judea', hemiI: 0.5, keyI: 0.46 }, { mood: 'strings', hill: 1.3, grass: 160, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const tent = new Actor('tent:2', CENTRE + 0.4, -2.8, { scale: 0.96, edge: '#ffd890' }), folk = people([['elder', CENTRE - 1.2, -1, 'wool'], ['mother', CENTRE + 0.3, -0.8, 'teal'], ['boy', CENTRE + 1.3, -0.6, 'sky', 0.7]]), camp = Array.from({ length: P2() ? 6 : 10 }, (_, index) => { const n = P2() ? 6 : 10, t = index / (n - 1), angle = Math.PI * (1 - t); const light = heaven(CENTRE + 0.4 + Math.cos(angle) * (P2() ? 4.2 : 7.6), { z: -3 - Math.sin(angle) * 4.4, rest: 0.001, width: 0.28, lamp: 4 }); return light; }), shadesOut = shades([['officer', CENTRE - (P2() ? 4 : 8), -4.6], ['officer', CENTRE + (P2() ? 4.4 : 8.4), -4.6]]); void tent; bonfire(CENTRE - 0.2, 0.5, 0.6); poses(folk, 'glum'); await arrive(CENTRE, '走到曠野的帳棚旁', { up: [4.2, 3.4], reach: [6.2, 10.8, 9] });
  await tell(4, 6, { '曾尋求耶和華': () => { folk[0].face('pray'); play('harp'); }, '一切的恐懼': 'heart', '便有光榮': () => { poses(folk, 'up'); folk.forEach((person, index) => later(index * 0.3, () => glint(person.p.x, person.p.y + 1.6, -0.4, '#ffe2a0', 16))); play('light'); }, '這困苦人呼求': () => { poses(folk, 'pray'); play('low'); }, '一切患難': 'chime' });
  await tell(7, 7, { '四圍安營': () => { camp.forEach((light, index) => later(index * 0.18, () => { bg(light.to(0.8, 1.4)); })); play('light'); play('horn'); backAway(shadesOut, CENTRE, 8, 3); }, '搭救他們': () => { poses(folk, 'up'); play('star'); tune([0, 4, 7]); } }, { hold: 2.4, endHold: 4 }); await close();
}

async function tasteAndSee() {
  openGround({ ...SKY.gold, place: 'vineland' }, { mood: 'psalm', hill: 0.7, grass: 620, flowers: 0.4, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); const table = new Actor('longtable', CENTRE + 0.4, -1.6, { scale: P2() ? 0.5 : 0.62 }), guests = people([['widow', CENTRE - (P2() ? 1.4 : 2.2), -2.2, 'sky'], ['elder', CENTRE - (P2() ? 0.3 : 0.6), -2.3, 'wool'], ['youth', CENTRE + (P2() ? 0.9 : 1.2), -2.2, 'moss'], ['mother', CENTRE + (P2() ? 2 : 2.8), -2.3, 'teal']]), david = cast('大衛', CENTRE + (P2() ? 3 : 4.6), { z: -1 }); void table; ['basketwide', 'honeycomb'].forEach((art, index) => new Actor(art, CENTRE - (P2() ? 1.6 : 2.4) + index * (P2() ? 3 : 4.2), -0.6, { scale: 0.6 })); david.face('side', true); poses(guests, 'down'); await arrive(CENTRE, '走到筵席旁邊');
  await tell(8, 9, { '主恩的滋味': () => { poses(guests, 'up'); play('chime'); petals(16, CENTRE, 12); }, '他是美善': () => { poses(guests, 'down'); play('harp'); }, '投靠他的人有福': () => { cheer(guests, CENTRE); }, '一無所缺': 'light' });
  await tell(10, 10, { '少壯獅子': () => { const lion = shadeBeasts('lion', [[CENTRE - (P2() ? 3.6 : 7), -4.2]], { colour: '#5c4430', scale: 0.8 }); lion.closeIn(0.1, 3); play('roar'); }, '甚麼好處都不缺': () => { poses(guests, 'up'); play('chime'); } }, { hold: 1, endHold: 1.4 });
  const lesson = await changeScene(() => { openGround({ ...SKY.morning, place: 'mamre' }, { mood: 'pipe', hill: 0.7, grass: 520, flowers: 0.4, trees: [[CENTRE + 1.6, -3.2, 'oak'], [-2, -6, 'oak'], [23, -6, 'oak']] }); const teacher = cast('大衛', CENTRE + 0.8, { z: -1.4 }), pupils = people([['boy', CENTRE - (P2() ? 1.8 : 2.4), -0.4, 'sky', 0.7], ['girl', CENTRE - (P2() ? 0.8 : 1.2), -0.2, 'rose', 0.72], ['youth', CENTRE + (P2() ? 2.4 : 3), -0.4, 'moss', 0.9], ['girl', CENTRE + (P2() ? 3.4 : 4.2), -0.2, 'lilac', 0.76], ['boy', CENTRE + 0.2, 0.2, 'clay', 0.66]]); teacher.face('down'); poses(pupils, 'sit'); standBy(CENTRE); return { teacher, pupils }; });
  await tell(11, 14, { '你們當來聽': () => { poses(lesson.pupils, 'up'); play('flute'); }, '喜好存活': 'heart', '得享美福': () => { petals(16, CENTRE, 12); play('chime'); }, '禁止舌頭': () => { lesson.teacher.face('side'); play('thud'); }, '詭詐的話': 'low', '離惡行善': () => { lesson.teacher.face('up'); play('light'); }, '尋求和睦': () => { const bird = birdFlight([CENTRE - 9, 6, -3], [CENTRE + 9, 7, -5], { seconds: 5 }); void bird; play('bird'); lesson.pupils.forEach(person => person.face('up')); }, '一心追趕': () => { lesson.pupils.slice(0, 2).forEach((person, index) => { person.sp = 3; bg(walkTo(person, CENTRE + 5 + index, 0.4)); }); play('step'); } }, { endHold: 3 }); await close();
}

async function nearToTheBrokenhearted() {
  openGround({ ...SKY.dusk, stars: 0.3, place: 'bethlehem' }, { mood: 'grief', hill: 1, grass: 360, trees: [[-9, -5.8, 'olive'], [28, -5.8, 'olive']], sun: null }); const woman = people([['widow', CENTRE, -0.7, 'dim']])[0], light = heaven(CENTRE + (P2() ? 4 : 7), { z: -3.6, rest: 0.4, width: 0.6 }), wicked = shades([['scoundrel', CENTRE - (P2() ? 3 : 4.4), -2.8], ['prince', CENTRE - (P2() ? 2 : 3), -3.2, 'purple']]); woman.face('sit'); poses(wicked, 'side'); await arrive(CENTRE, '走到傷心的人身邊');
  await tell(15, 17, { '看顧義人': () => { light.pulse(0.9); play('light'); }, '他們的呼求': () => { woman.face('pray'); play('harp'); }, '向行惡的人': () => { play('thunder'); poses(wicked, 'glum'); }, '除滅他們的名號': () => { bg(Promise.all([...wicked].map(person => vanish(person, 2)))); play('wind'); }, '脫離一切患難': 'horn' });
  const near = heaven(CENTRE + (P2() ? 1 : 1.2), { z: -1.4, rest: 0.001, width: 0.4 });
  await tell(18, 20, { '靠近傷心的人': () => { bg(light.to(0.05, 2)); bg(near.to(0.9, 2)); woman.face('side'); setMood('strings'); play('harp'); }, '靈性痛悔': 'heart', '義人多有苦難': 'low', '脫離這一切': () => { woman.face('up'); play('light'); }, '連一根也不折斷': () => { glint(CENTRE, 1.6, -0.5, '#ffffff', 24); play('chime'); } }, { hold: 1.4 });
  await tell(21, 22, { '必害死惡人': 'low', '必被定罪': 'thud', '救贖他僕人': () => { near.pulse(1.3); skyTo('dawn', 4); sunrise(6); play('horn'); }, '必不致定罪': () => { woman.face('pray'); petals(24, CENTRE, 14); tune([0, 2, 4, 7]); } }, { endHold: 5 }); await close(1.8);
}

export const SCENES = [drivenOut, angelEncamps, tasteAndSee, nearToTheBrokenhearted];
