// 詩篇第九篇：寶座已經設擺；受欺壓的人有高臺；惡人的腳被自己的網纏住
import { Actor, P2, bg, glint, lerp, people, play, rig, tween, vanish } from './kit.js';
import { stirDust } from './psalmland.js';
import { heightOf, highRock, leaveTo, poses, shades, skyTo, tune } from './psalmthings.js';
import { israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cityGate, farTown } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { quake } from './battle.js';
import { rejoice } from './sanctuary.js';

const CENTRE = 10.4;

async function withMyWholeHeart() {
  const land = openGround({ ...SKY.gold, place: 'jezreel' }, { mood: 'psalm', hill: 0.5, grass: 480, flowers: 0.2, trees: [[-9, -5.8, 'oak'], [28, -5.8, 'oak']] }), town = farTown(CENTRE + (P2() ? 2.4 : 5), -12, { scale: 0.74, houses: 5, seed: 4 }), david = cast('大衛', CENTRE - 1, { z: -0.6 }), foes = shades([['officer', CENTRE + 1.6, -1.2], ['soldier', CENTRE + 2.8, -1.6], ['officer', CENTRE + 4, -1.1], ['soldier', CENTRE + 5.2, -1.6]]); void land; await arrive(CENTRE, '走到平原上');
  await tell(1, 3, { '一心稱謝': () => { david.named(2.4); david.face('pray'); play('harp'); }, '奇妙的作為': 'chime', '歡喜快樂': () => { david.face('up'); tune(); }, '轉身退去': () => { poses(foes, 'side', () => false); leaveTo(foes, 12, 3.6); play('horn'); }, '跌倒滅亡': () => { stirDust(CENTRE + 6, 40, 7); play('thud'); } });
  await tell(4, 6, { '為我伸冤': 'chime', '坐在寶座上': 'light', '斥責外邦': 'thunder', '塗抹他們的名': 'wind', '拆毀他們的城邑': () => { town.ruin(); quake(0.16, 2); }, '歸於無有': () => { skyTo('dust', 3); play('low'); } }, { endHold: 2.4 }); await close();
}

async function hisThroneIsSet() {
  openGround({ ...SKY.morning, place: 'moriah' }, { mood: 'light', hill: 1.2, grass: 480, trees: [[-9, -5.8, 'olive'], [28, -5.8, 'olive']] }); const rock = highRock(CENTRE - (P2() ? 1.8 : 3.4), -3.2, { scale: P2() ? 0.52 : 0.62 }), throne = new Actor('throne', rock.p.x, -3.1, { y: rock.top, scale: 0.94, sink: 0 }), light = heaven(rock.p.x, { z: -3.6, rest: 0.2, width: 0.7 }), tower = new Actor('strongtower', CENTRE + (P2() ? 2.8 : 5), -3.4, { scale: P2() ? 0.5 : 0.56 }), poor = people([['widow', CENTRE + 0.2, -0.6, 'dim'], ['boy', CENTRE + 1, -0.4, 'dim', 0.7], ['elder', CENTRE - 0.8, -0.8, 'sack'], ['reaper', CENTRE - 1.8, -0.5, 'dim']], { sp: 2 }); poses(poor, 'glum'); void throne; await arrive(CENTRE, '走到寶座的山前');
  await tell(7, 8, { '坐著為王': () => { bg(light.to(0.8, 2)); play('horn'); poses(poor, 'up'); }, '設擺他的寶座': () => { glint(rock.p.x, rock.top + 1.6, -3, '#ffe2a0', 40); play('light'); }, '審判世界': 'chime' });
  await tell(9, 10, { '受欺壓的人': () => { play('harp'); poses(poor, 'side'); }, '在患難的時候作高臺': () => { poor.forEach((person, index) => bg(walkTo(person, tower.p.x - 1.5 + index * 0.9, -1.4 - index % 2 * 0.3).then(() => person.face('up')))); }, '認識你名的人': 'chime', '沒有離棄': () => { light.pulse(1.4); play('harp'); } }, { endHold: 3.6 }); await close();
}

async function fromTheGatesOfDeath() {
  const gate = cityGate({ ...SKY.gold }, { centre: CENTRE, elders: 0, extras: false, bench: 7.4, z: -5.2, mood: 'psalm' }), crowd = israelites(P2() ? 5 : 9, CENTRE - (P2() ? 2.6 : 4.4), { spacing: P2() ? 1.4 : 1.2, z: -1 }); void gate; poses(crowd, 'up'); await arrive(CENTRE, '走到錫安的城門');
  await tell(11, 12, { '歌頌居錫安的': () => { rejoice(crowd, { centre: CENTRE }); }, '傳揚在眾民中': 'horn', '流人血之罪': 'low', '困苦人的哀求': 'harp' });
  const deep = await changeScene(() => { insideTheCave({ mouth: CENTRE + 7, x1: 30, mood: 'grief', light: 0.62 }); const man = cast('逃難的大衛', CENTRE, { z: -0.8 }), beam = heaven(CENTRE, { z: -1.2, rest: 0.001, width: 0.6 }), height = heightOf(man, 0.75); man.face('glum'); standBy(CENTRE); return { man, beam, height }; });
  await tell(13, 13, { '死門': () => { bg(deep.beam.to(1, 1.6)); play('light'); deep.man.face('up'); }, '提拔起來': () => { deep.height.to(P2() ? 5 : 3.2, 4); play('harp'); }, '求你憐恤我': 'breath', '加給我的苦難': 'low' }, { endHold: 1 });
  const joy = await changeScene(() => { cityGate({ ...SKY.glory }, { centre: CENTRE, elders: 0, extras: false, bench: 7.4, z: -5.2, mood: 'light' }); const man = cast('大衛', CENTRE, { z: -1 }), folk = israelites(P2() ? 5 : 8, CENTRE - (P2() ? 3 : 5), { spacing: P2() ? 1.5 : 1.44, z: 0.2, offset: 4 }); standBy(CENTRE); return { man, folk }; }, { tint: '#fff4d8' });
  await tell(14, 14, { '一切的美德': () => { joy.man.face('down'); poses(joy.folk, 'side', index => index > 3); play('harp'); }, '救恩歡樂': () => { cheer(joy.folk, CENTRE); joy.man.face('pray'); } }, { endHold: 3.6 }); await close();
}

async function caughtInTheirOwnNet() {
  openGround({ ...SKY.dusk, stars: 0.2, place: 'philistia' }, { mood: 'strings', hill: 0.6, grass: 320, trees: [[-9, -5.8, 'thicket'], [27, -5.8, 'thicket']], sun: [-0.12, 0.06] }); const foes = shades([['officer', CENTRE - 0.2, -1.2], ['soldier', CENTRE + 1.4, -1.5], ['officer', CENTRE + 2.9, -1.1]]), net = new Actor('huntnet:0', CENTRE + 1.3, -0.9, { scale: 0.86, y: 0.7, shadow: false }), poor = people([['widow', CENTRE - 3.2, -0.7, 'dim'], ['boy', CENTRE - 2.3, -0.5, 'dim', 0.7]]), light = heaven(CENTRE - 2.8, { z: -1.8, rest: 0.001 }); poses(poor, 'glum'); await arrive(CENTRE, '走到網羅旁邊');
  await tell(15, 16, { '自己所掘的坑': () => { foes.forEach(person => person.face('down')); play('low'); }, '自己暗設的網羅': () => { net.setArt('huntnet:1'); net.p.z = -0.5; play('creak'); }, '纏住了': () => { tremble(foes, 0.14); play('thud'); }, '將自己顯明了': () => { play('light'); skyTo('night', 4, { stars: 1.2 }); }, '自己手所做的': () => tremble(foes, 0.1) }, { endHold: 1.4 });
  await tell(17, 18, { '忘記': 'low', '都必歸到陰間': () => { foes.forEach(person => bg(vanish(person, 2))); play('wind'); }, '不永久被忘': () => { bg(light.to(0.9, 2)); play('harp'); poses(poor, 'up'); }, '不永遠落空': 'chime' });
  await tell(19, 20, { '求你起來': () => { play('horn'); skyTo('deepnight', 3, { stars: 1.8 }); bg(tween(4, t => { rig.up = lerp(rig.up, P2() ? 6 : 5, t * 0.1); })); }, '面前受審判': 'thunder', '不過是人': () => { play('star'); poses(poor, 'pray'); } }, { endHold: 2 }); await close(1.8);
}

export const SCENES = [withMyWholeHeart, hisThroneIsSet, fromTheGatesOfDeath, caughtInTheirOwnNet];
