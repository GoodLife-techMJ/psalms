// 詩篇第一百四十一篇（大衛的詩）：願我的禱告如香陳列在你面前；願我舉手祈求，如獻晚祭
import { Actor, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { breathe } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { furrows } from './psalmstage.js';
import { orbOfLight } from './psalmstories.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { home } from './town.js';
import { anoint, cheer, openGround } from './kingdom.js';
import { quake, smokeColumn } from './battle.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function likeIncenseBeforeYou() {
  // 獻晚祭的時候，香爐的煙慢慢往上升，他的手也舉起來；另一邊，影子擺著一桌好菜叫他，他轉過頭走開
  sanctuary({ ...SKY.dusk, stars: 0.3, place: 'shephelah' }, { centre: CENTRE + (P2() ? 1.4 : 2.4), altarX: CENTRE + (P2() ? 3.4 : 7), priests: 1, mood: 'still' }); const david = cast('大衛', CENTRE - (P2() ? 1.4 : 1.8), { z: -0.5 }), x = CENTRE + (P2() ? 0.6 : 0.9), censer = new Actor('censer', x, -0.9, { y: 1.5, scale: 0.9, sink: 0, shadow: false }); smokeColumn(x, -1, { y: 2.6, rate: 14, height: 0.7, size: 0.09, strength: 1, colour: '#d8ccc8' }); david.face('pray'); breathe(censer, 0.05); await arrive(CENTRE, '獻晚祭的時候，走進聖所');
  await tell(1, 2, { '（大衛的': 'harp', '快快臨到我': () => { david.face('up'); play('breath'); }, '我的禱告': () => { play('light'); glint(x, 2.4, -0.6, '#ffe2a0', 24); }, '舉手祈求': () => { cheer([david], CENTRE); tune([0, 2, 4, 7]); }, '如獻晚祭': 'chime' }, { hold: 1.4 });
  const feast = await changeScene(() => { home({ hemiI: 0.7, keyI: 0.6 }, { centre: CENTRE, table: false, family: false, mood: 'low', door: 22, day: false, lamps: [CENTRE - 5, CENTRE + 6] }); new Actor('spread', CENTRE + (P2() ? 1.8 : 2.8), -0.5, { scale: 0.9, shadow: false }); const hosts = shades((P2() ? [1, 2.7] : [1.4, 2.8, 4.2]).map((dx, index) => [['prince', 'merchant', 'lady'][index], CENTRE + dx, -1.3, ['crimson', 'plum', 'purple'][index]])), man = cast('大衛', CENTRE - (P2() ? 1 : 1.2), { z: -0.4 }), guard = orbOfLight(CENTRE - (P2() ? 0.7 : 0.9), 1.5, 0, { colour: 'gold', size: 0.24 }); poses(hosts, 'sit'); man.face('side'); standBy(CENTRE); return { hosts, man, guard }; });
  await tell(3, 4, { '禁止我的口': () => { feast.guard.show(1); play('light'); }, '把守我的嘴': 'chime', '偏向邪惡': () => { play('say3'); feast.man.face('glum'); }, '他們的美食': () => { feast.man.face('side', true); play('step'); bg(walkTo(feast.man, feast.man.p.x - 0.8, -0.3).then(() => feast.man.face('up'))); play('heart'); } }, { hold: 2, endHold: 1 }); await close();
}

async function letTheWickedFallIntoTheirOwnNets() {
  // 老人提醒他，像把油倒在頭上；被犁過的土地很硬；他抬頭看，從兩張網中間走過去，網在後面自己垮了
  openGround({ ...SKY.noon, place: 'drycanaan' }, { mood: 'hold', hill: 0.9, grass: 160, trees: [[-10, -6, 'olive'], [29, -6, 'rock:2']] }); const david = cast('大衛', CENTRE + (P2() ? 0.6 : 0.8), { z: -0.6 }), elder = people([['elder', CENTRE - (P2() ? 0.7 : 0.8), -0.6, 'wool']])[0]; elder.face('side'); david.face('side', true); await arrive(CENTRE, '走到老人和大衛旁邊');
  await tell(5, 5, { '任憑義人擊打': () => { play('say2'); david.face('glum'); }, '頭上的膏油': () => { anoint(elder, david); play('light'); }, '不要躲閃': () => { david.face('up'); play('heart'); } }, { hold: 1.4 });
  const field = await changeScene(() => { openGround({ ...SKY.dust, place: 'burnt' }, { mood: 'grief', hill: 0.8, grass: 30, flowers: 0, trees: [[-10, -6, 'rock:1'], [29, -6, 'rock:2']] }); furrows(CENTRE); const man = cast('大衛', CENTRE - (P2() ? 0.6 : 0.8), { z: 0.2 }); man.face('glum'); (P2() ? [1.6, 2.8] : [2, 3.4, 4.8, 6.4]).forEach((dx, index) => new Actor('rock:' + (1 + index % 4), CENTRE + dx, -1.6 - index % 2 * 0.6, { scale: 0.42 })); standBy(CENTRE); return { man }; });
  await tell(6, 7, { '扔在巖下': () => { play('thud'); quake(0.06, 0.8); }, '這話甘甜': () => { play('harp'); tune([0, 2, 4]); }, '散在墓旁': () => { play('low'); play('wind'); }, '刨地的土塊': 'dig' }, { hold: 1 });
  const escape = await changeScene(() => { openGround({ ...SKY.dusk, stars: 0.3, place: 'nod' }, { mood: 'strings', hill: 0.9, grass: 340, trees: [[-10, -6, 'acacia'], [29, -6, 'acacia']], sun: null }); const man = cast('大衛', CENTRE - (P2() ? 2 : 2.6), { z: 0.2 }), nets = (P2() ? [0.2, 2.6] : [0.4, 3.6]).map(dx => new Actor('huntnet:1', CENTRE + dx, -1.8, { scale: P2() ? 0.56 : 0.8 })), setters = shades((P2() ? [1.4, 3.8] : [2, 5.4]).map((dx, index) => [['man', 'scoundrel'][index], CENTRE + dx, -2.2, ['dim', 'ash'][index]])), beam = heaven(CENTRE + (P2() ? 3 : 5), { z: -1, rest: 0.001, width: 1 }); man.face('up'); standBy(CENTRE); return { man, nets, setters, beam }; });
  await tell(8, 10, { '眼目仰望你': () => { play('star'); bg(escape.beam.to(0.8, 2)); play('light'); }, '撇得孤苦': 'heart', '設的網羅': () => { play('creak'); escape.man.face('side'); }, '自己的網裡': () => { escape.nets.forEach((net, index) => later(index * 0.3, () => { play('crack'); bg(tween(1, t => { net.mesh.rotation.z = -t * 0.9; net.mesh.scale.y = 1 - t * 0.7; })); })); escape.setters.forEach(person => person.face('bow')); }, '得以逃脫': () => { bg(walkTo(escape.man, CENTRE + (P2() ? 2.8 : 4.8), 0.2).then(() => escape.man.face('up'))); play('step'); play('horn'); skyTo('dawn', 3); flock('dove', 6, { y: 8, z: -8 }); petals(20, CENTRE, 16); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [likeIncenseBeforeYou, letTheWickedFallIntoTheirOwnNets];
