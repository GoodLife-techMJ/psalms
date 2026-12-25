// 詩篇第十六篇：用繩量給我的地界，坐落在佳美之處；生命的道路
import { Actor, P2, bg, glint, later, people, petals, play } from './kit.js';
import { cord, way } from './psalmland.js';
import { poses, shades, skyTo, tears, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { vineyard } from './land.js';
import { openGround } from './kingdom.js';

const CENTRE = 10.4;

async function youAreMyLord() {
  openGround({ ...SKY.gold, place: 'gilead' }, { mood: 'psalm', hill: 1, grass: 460, trees: [[-9, -5.8, 'oak'], [28, -5.8, 'oak']] }); const david = cast('大衛', CENTRE - 1, { z: -0.6 }), saints = people([['elder', CENTRE - (P2() ? 3 : 4.4), -1, 'wool'], ['woman', CENTRE - (P2() ? 2.1 : 3.2), -0.7, 'teal']]), idol = new Actor('carvedimage', CENTRE + (P2() ? 2.8 : 4), -2, { scale: 0.86 }), followers = shades([['prince', CENTRE + (P2() ? 1.7 : 2.6), -1.1, 'plum'], ['woman', CENTRE + (P2() ? 3.9 : 5.4), -1.1, 'dim']], { colour: '#9c94ac' }); void idol; poses(followers, 'side', index => index === 1); await arrive(CENTRE, '走到大衛身邊');
  await tell(1, 2, { '保佑我': () => { david.named(2.4); david.face('pray'); play('harp'); }, '你是我的主': () => { david.face('bow'); play('chime'); }, '不在你以外': () => { david.face('up'); play('light'); } });
  await tell(3, 4, { '世上的聖民': () => { david.face('side', true); poses(saints, 'side'); play('harp'); }, '最喜悅的': 'chime', '以別神': () => { poses(followers, 'bow'); play('low'); }, '愁苦必加增': () => { tears(followers[1], 4); skyTo('storm', 3); }, '我不獻上': () => { david.face('side'); play('thud'); }, '別神的名號': () => { david.face('side', true); skyTo('gold', 3); } }, { endHold: 3 }); await close();
}

async function pleasantPlaces() {
  // 兩個人拉著繩子量地，一塊一塊界石立起來
  vineyard({ ...SKY.harvest }, { mood: 'psalm' }); const near = [CENTRE - (P2() ? 3.2 : 6), CENTRE + (P2() ? 3.4 : 6)], men = people([['man', CENTRE - 0.6, 0.2, 'ochre'], ['youth', CENTRE + 0.6, 0.2, 'moss']], { sp: 1.8 }), rope = cord(() => [men[0].p.x + 0.3, men[0].p.y + 0.9, 0.4], () => [men[1].p.x - 0.3, men[1].p.y + 0.9, 0.4], { slack: 0.1 }), david = cast('大衛', CENTRE, { z: -1.4 }), light = heaven(CENTRE + 1.6, { z: -1.8, rest: 0.001, width: 0.4 }); men[1].face('side', true); await arrive(CENTRE, '走進葡萄園');
  await tell(5, 6, { '我的產業': () => { david.face('pray'); play('harp'); }, '杯中的分': () => { holding(david, 'silvercup', { dx: 0.4, dy: 0.8, scale: 0.5 }); david.face('down'); play('chime'); }, '用繩量給我': () => { rope.pull(0.4, 3); men.forEach((person, index) => bg(walkTo(person, near[index], 0.2, index === 1))); play('step'); }, '佳美之處': () => { near.forEach((x, index) => later(index * 0.5, () => { const stone = new Actor('landmark', x, 0.6, { scale: 0.8, birth: 0.001 }); bg(stone.birth(0.8)); play('thud'); glint(x, 1.6, 0.8, '#ffe2a0', 12); })); }, '實在美好': () => { petals(30, CENTRE, 16, ['#a8e06c', '#fff0a8', '#ffffff']); play('light'); } }, { hold: 1.4 });
  await tell(7, 8, { '指教我': 'chime', '夜間也警戒我': () => { skyTo('night', 3, { stars: 1.1 }); play('low'); david.face('sit'); }, '擺在我面前': () => { david.face('up'); play('harp'); }, '在我右邊': () => { bg(light.to(0.9, 1.8)); play('light'); }, '不致搖動': 'chime' }, { endHold: 3.4 }); await close();
}

async function thePathOfLife() {
  openGround({ ...SKY.dusk, stars: 0.2, place: 'highland' }, { mood: 'psalm', hill: 0.2, grass: 240, flowers: 0.4, trees: [[1.6, -8, 'oak'], [19.4, -8, 'olive']], sun: null }); const road = way(t => [CENTRE + Math.sin(t * 6) * 0.9 * (1 - t), 9 - t * (P2() ? 40 : 31)], { colour: '#a08058', wide: 1.5, shown: 0 }), david = cast('大衛', CENTRE, { z: 1 }), gate = heaven(CENTRE, { z: -13, rest: 0.001, width: 0.9 }); david.face('up'); await arrive(CENTRE, '走到大衛身邊', { pitch: 24, up: [2.4, 1.1], reach: [6, 10, 8], lane: 0.9 });
  await tell(9, 10, { '我的心歡喜': () => { david.face('down'); play('harp'); }, '安然居住': 'chime', '撇在陰間': () => { play('low'); david.face('glum'); }, '不叫你的聖者': () => { david.face('up'); play('light'); } });
  await tell(11, 11, { '生命的道路': () => { road.unroll(1, 3); road.lit(1, 3); play('light'); }, '指示我': () => { bg(david.go(CENTRE, -3)); }, '滿足的喜樂': () => { bg(gate.to(1.1, 3)); skyTo('gold', 4); play('horn'); }, '永遠的福樂': () => { petals(36, CENTRE, 14); tune(); } }, { endHold: 5 }); await close(1.8);
}

export const SCENES = [youAreMyLord, pleasantPlaces, thePathOfLife];
