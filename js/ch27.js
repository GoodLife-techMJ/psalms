// 詩篇第二十七篇：耶和華是我的亮光；你的面我正要尋求；要等候耶和華
import { Actor, P2, beam, bg, glow, people, petals, play, tween, vanish } from './kit.js';
import { stirDust, sunrise, torchHost, way } from './psalmland.js';
import { heightOf, highRock, poses, shades, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { quake } from './battle.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function whomShallIFear() {
  // 大軍的火把圍過來，中間這盞燈卻愈來愈亮
  openGround({ ...SKY.deepnight, stars: 0.5, place: 'judea', hemiI: 0.4, keyI: 0.36 }, { mood: 'strings', hill: 1.6, grass: 110, trees: [[-9, -5.8, 'rock:1'], [28, -5.8, 'olive']] }); const david = cast('大衛', CENTRE, { z: -0.7 }), torches = torchHost({ centre: CENTRE, inner: P2() ? 4.4 : 7 }), lamp = { k: 0 }, raiders = shades([['officer', CENTRE + (P2() ? 3.2 : 5.2), -1.4], ['officer', CENTRE + (P2() ? 4.2 : 6.6), -1.8], ['officer', CENTRE - (P2() ? 3.2 : 4), -2.4]], { hidden: true }), light = heaven(CENTRE, { z: -1.6, rest: 0.001, width: 0.5 }); glow(CENTRE, 2.4, 0, () => lamp.k, { c: '#ffe2a0', dist: 12, k: 5 }); david.face('up'); await arrive(CENTRE, '走到大衛身邊', { reach: [6.4, 11, 9.4], up: [4.2, 3.4] });
  await tell(1, 2, { '我的亮光': () => { bg(tween(1.6, t => { lamp.k = t; })); bg(light.to(0.8, 1.6)); play('light'); }, '是我的拯救': 'horn', '我還怕誰呢': () => { david.face('down'); }, '我性命的保障': 'thud', '我的仇敵': () => { raiders.appear(0.8); play('low'); }, '絆跌仆倒': () => { poses(raiders, 'bow'); play('crash'); stirDust(CENTRE + 4, 30, 6); } });
  await tell(3, 3, { '安營攻擊我': () => { bg(torches.gather(1, 3)); play('drum'); }, '也不害怕': () => { david.face('up'); light.pulse(1.1); play('harp'); }, '興起刀兵': () => { bg(torches.closeIn(1, 3)); play('horn'); quake(0.1, 2); }, '仍舊安穩': () => { david.face('sit'); bg(tween(2, t => { lamp.k = 1 + t * 0.7; })); play('light'); } }, { endHold: 3.6 }); await close();
}

async function oneThingIAsk() {
  const yard = sanctuary({ ...SKY.dawn, place: 'salem' }, { centre: CENTRE, altarX: CENTRE + (P2() ? 3.6 : 6), priests: 1, mood: 'light' }), david = cast('大衛', CENTRE - 0.4, { z: -1.4 }); david.face('up'); await arrive(CENTRE, '走到帳幕前面');
  await tell(4, 4, { '有一件事': () => { david.face('pray'); play('harp'); }, '一生一世': 'chime', '瞻仰他的榮美': () => { bg(yard.glory.to(1.1, 2)); david.face('up'); play('light'); }, '求問': 'harp' }, { hold: 1, endHold: 1.6 });
  const high = await changeScene(() => { openGround({ ...SKY.storm, place: 'adullam' }, { mood: 'strings', hill: 1.3, grass: 160, trees: [[-1, -6, 'olive'], [22, -6, 'olive']], sun: null }); const tent = new Actor('tent:3', CENTRE - (P2() ? 1.8 : 3.4), -2.8, { scale: 1.1, edge: '#ffe2a0' }), rock = highRock(CENTRE + (P2() ? 2 : 3.6), -3, { scale: P2() ? 0.66 : 0.84 }), man = cast('大衛', CENTRE - (P2() ? 1.8 : 3.4) + 1.6, { z: -1 }), foes = shades([['officer', CENTRE - 14, -0.6], ['officer', CENTRE + 14, -0.7], ['officer', CENTRE + 15.4, -1]]); glow(tent.p.x, 1.8, -2, () => 0.9, { c: '#ffd890', dist: 6, k: 18 }); standBy(CENTRE, { up: [4.2, 3.4] }); return { tent, rock, man, foes }; });
  await tell(5, 6, { '遭遇患難': () => { high.foes.forEach((person, index) => bg(walkTo(person, CENTRE + [P2() ? -3.4 : -6, P2() ? 3 : 5.4, P2() ? 4 : 6.8][index], person.p.z, index > 0))); play('thunder'); }, '他必暗暗地': () => { bg(walkTo(high.man, high.tent.p.x, -2.2).then(() => { high.man.a.mesh.visible = false; })); play('breath'); }, '隱密處': () => { poses(high.foes, 'up'); play('wind'); }, '高舉在磐石上': () => { high.man.a.mesh.visible = true; high.man.to = null; high.man.p.x = high.rock.p.x; high.man.p.z = -2.8; const height = heightOf(high.man, high.rock.top + 3); height.to(high.rock.top, 1.6); play('light'); skyTo('gold', 4); high.man.face('down'); }, '昂首': 'horn', '歡然獻祭': () => { poses(high.foes, 'glum'); play('harp'); }, '唱詩歌頌': () => { holding(high.man, 'lyre', { dx: 0.42, dy: 0.62, scale: 0.58 }); tune(); } }, { hold: 1.2, endHold: 3.4 }); await close();
}

async function yourFaceISeek() {
  // 霧裡只有一團光；他往光那裡走
  openGround({ ...SKY.night, stars: 0.1, place: 'bethel', fogN: 16, fogF: 40 }, { sun: null, mood: 'grief', hill: 0.8, grass: 220, trees: [[-7, -5.8, 'olive'], [25, -5.8, 'olive']] }); const david = cast('大衛', CENTRE - (P2() ? 1.6 : 2.6), { z: -0.8 }), light = heaven(CENTRE + (P2() ? 2.4 : 4.4), { z: -4.2, rest: 0.3, width: 0.9 }), parents = people([['father', CENTRE - (P2() ? 3.4 : 4.6), -1.4, 'ochre'], ['mother', CENTRE - (P2() ? 2.6 : 3.7), -1.8, 'teal']], { sp: 1.2 }), arms = beam(CENTRE - 0.2, -1.4, { w: 1.4, k: 0 }); david.face('side'); await arrive(CENTRE, '走到大衛身邊');
  await tell(7, 8, { '用聲音呼籲': () => { david.face('pray'); play('horn'); }, '憐恤我': 'low', '當尋求我的面': () => { light.pulse(0.9); play('light'); }, '我正要尋求': () => { bg(walkTo(david, CENTRE, -1)); play('step'); } }, { hold: 1 });
  await tell(9, 10, { '不要向我掩面': () => { bg(light.to(0.06, 1.6)); play('wind'); david.face('glum'); }, '你向來是幫助我的': () => { david.face('up'); play('heart'); }, '不要離棄我': 'low', '我父母離棄我': () => { parents.forEach((person, index) => bg(walkTo(person, CENTRE - 16 - index, person.p.z, true))); play('step'); david.face('sit'); }, '必收留我': () => { bg(light.to(1, 2)); bg(tween(2, t => { if (arms.k !== undefined) arms.k = t * 0.5; })); david.face('up'); skyTo('dawn', 5); play('light'); play('harp'); } }, { hold: 1.4, endHold: 4 }); await close();
}

async function waitForTheLord() {
  openGround({ ...SKY.night, stars: 0.6, place: 'jezreel' }, { mood: 'strings', hill: 0.5, grass: 480, flowers: 0.3, trees: [[-9, -6, 'olive'], [28, -6, 'fig']] }); const road = way(t => [CENTRE - 3 + 11 * t, -0.8 - 2.6 * t], { wide: 1.3 }), david = cast('大衛', CENTRE - 0.6, { z: -0.6 }), accusers = shades([['scoundrel', CENTRE + (P2() ? 2.4 : 4), -2.6], ['counsellor', CENTRE + (P2() ? 3.4 : 5.4), -2.3, 'crimson']]); accusers.forEach(person => person.face('side', true)); david.face('up'); await arrive(CENTRE, '走到大衛身邊', { up: [4, 3.2] });
  await tell(11, 12, { '你的道指教我': () => { bg(road.lit(0.6, 3)); play('harp'); }, '走平坦的路': 'chime', '不要把我交給敵人': () => { david.face('pray'); play('low'); }, '妄作見證的': 'say3', '口吐凶言的': 'say5' });
  await tell(13, 13, { '活人之地': () => { skyTo('mist', 4, { stars: 0.2 }); play('light'); }, '早已喪膽了': () => { david.face('sit'); play('low'); } }, { hold: 0.8 });
  await tell(14, 14, { '要等候耶和華': () => { david.face('up'); sunrise(8); skyTo('dawn', 6); bg(Promise.all([...accusers].map(person => vanish(person, 3)))); play('harp'); }, '堅固你的心': () => { play('heart'); play('horn'); }, '我再說': () => { skyTo('morning', 5); bg(road.lit(1, 2)); petals(24, CENTRE, 15); tune([0, 2, 4, 5, 7]); } }, { hold: 2, endHold: 6 }); await close(1.8);
}

export const SCENES = [whomShallIFear, oneThingIAsk, yourFaceISeek, waitForTheLord];
