// 詩篇第三十一篇：堅固的磐石、破碎的器皿、我終身的事在你手中
import { Actor, P2, bg, flock, glint, glow, later, people, petals, play, tween, vanish, wait } from './kit.js';
import { backAway, gorge, moonByNight, shieldOfLight, stirDust, sunrise } from './psalmland.js';
import { heightOf, highRock, poses, shades, skyTo, tears, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cityGate } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { assembly } from './gathering.js';

const CENTRE = 10.4;

async function myRockAndFortress() {
  openGround({ ...SKY.storm, place: 'adullam', hemiI: 0.9, keyI: 0.9 }, { mood: 'war', hill: 1.4, grass: 160, trees: [[-9, -5.8, 'olive'], [28, -5.8, 'olive']], sun: null }); const rock = highRock(CENTRE + (P2() ? 1.4 : 2.4), -3, { scale: P2() ? 0.7 : 0.86, kind: 2 }), david = cast('逃難的大衛', CENTRE - (P2() ? 1.8 : 2.6), { z: -0.7, speed: 2.4 }), hunters = shades([['officer', CENTRE - (P2() ? 12 : 14), -1], ['officer', CENTRE - (P2() ? 13 : 15.4), -1.4]]), net = new Actor('huntnet:0', CENTRE - (P2() ? 0.7 : 1), 0.1, { scale: P2() ? 0.4 : 0.5, shadow: false, birth: 0.001 }), light = heaven(rock.p.x, { z: -3.6, rest: 0.001, width: 0.6 }); david.face('pray'); await arrive(CENTRE, '走到大衛身邊', { up: [4.2, 3.4] });
  await tell(1, 3, { '我投靠你': () => { play('horn'); }, '快快救我': () => { hunters.forEach((person, index) => bg(walkTo(person, CENTRE - (P2() ? 3.4 : 5) - index * 1, person.p.z, false))); play('drum'); }, '我堅固的磐石': () => { glint(rock.p.x, rock.top, -2.6, '#ffe2a0', 30); play('thud'); }, '我的山寨': () => { bg((async () => { await walkTo(david, rock.p.x - 1.6, -1.6); const height = heightOf(david, 0.75); await height.to(rock.top, 1.2); await tween(0.5, t => { david.p.x = rock.p.x - 1.6 + 1.6 * t; david.p.z = -1.6 - 1.2 * t; }); david.face('down'); })()); play('step'); }, '求你為你名的': () => { bg(light.to(0.8, 2)); play('light'); } }, { hold: 1 });
  await tell(4, 5, { '暗設的網羅': () => { bg(net.birth(1)); play('creak'); }, '你是我的保障': () => { shieldOfLight(david, { size: 3.6 }).to(0.8, 1.4); poses(hunters, 'up'); play('horn'); }, '交在你手裡': () => { david.face('pray'); light.pulse(1.3); skyTo('gold', 4); play('harp'); }, '救贖了我': 'light' }, { hold: 1.6, endHold: 3 }); await close();
}

async function aSpaciousPlace() {
  // 兩邊都是山壁；後來山壁退開，四面都是草地
  openGround({ ...SKY.dusk, place: 'goodland' }, { mood: 'strings', hill: 0.5, grass: 760, flowers: 0.5, trees: [[-14, -6.6, 'fig'], [33, -6.4, 'olive']] }); const walls = gorge(CENTRE), david = cast('大衛', CENTRE, { z: -0.7 }), idols = [-1, 1].map(side => new Actor('idol:' + (side < 0 ? 1 : 2), CENTRE + side * (P2() ? 2 : 2.6), -2.6, { scale: 0.7 })); david.face('glum'); await arrive(CENTRE, '走進窄窄的山谷', { up: [3.7, 2.5], reach: [6.4, 10.4, 8.4], lane: 1.2 });
  await tell(6, 7, { '虛無之神': () => { idols.forEach(idol => { bg(tween(1, t => { idol.mesh.rotation.z = -t * 0.5; })); }); play('crack'); }, '我卻倚靠耶和華': () => { david.face('up'); play('horn'); }, '高興歡喜': 'chime', '見過我的困苦': () => { david.face('pray'); play('light'); } });
  await tell(8, 8, { '交在仇敵手裡': 'low', '寬闊之處': () => { walls.open(P2() ? 7 : 12, 3.4); play('rumble'); skyTo('morning', 4); david.face('up'); later(2, () => { petals(40, CENTRE, 20); play('harp'); flock('dove', 6, { y: 6, z: -8 }); }); } }, { hold: 3, endHold: 3.4 }); await close();
}

async function likeABrokenVessel() {
  // 認識他的人看見他就躲開；一個破碎的瓦器
  cityGate({ ...SKY.dusk, stars: 0 }, { place: 'salem', centre: CENTRE + 1, elders: 0, extras: false, mood: 'grief' }); const david = cast('逃難的大衛', CENTRE, { z: -0.6 }), friends = people([['elder', CENTRE + (P2() ? 2.2 : 3), -1, 'wool'], ['woman', CENTRE - (P2() ? 2.4 : 2.6), -1.1, 'rose'], ['merchant', CENTRE + (P2() ? 3.3 : 4.8), -0.8, 'ochre'], ['youth', CENTRE - (P2() ? 3.4 : 3.8), -1.4, 'moss']], { sp: 2.2 }), jar = new Actor('clayjar:0', CENTRE + 1.2, -0.1, { scale: 0.4 }); friends.forEach((person, index) => person.face('side', index % 2 === 0)); david.face('glum'); await arrive(CENTRE, '走到城門口');
  await tell(9, 10, { '在急難之中': () => { david.face('pray'); play('low'); }, '因憂愁而': () => { david.face('glum'); tears(david, 5); }, '愁苦所消耗': 'wind', '骨頭也枯乾': () => { tremble([david], 0.06); play('heart'); } });
  await tell(11, 11, { '成了羞辱': 'say3', '都懼怕我': () => { friends.forEach((person, index) => person.face('side', index % 2 === 1)); play('low'); }, '都躲避我': () => { friends.forEach((person, index) => bg(walkTo(person, CENTRE + (index % 2 ? -15 : 15), person.p.z))); play('step'); } }, { hold: 1 });
  await tell(12, 13, { '被人忘記': () => { david.face('sit'); play('wind'); }, '破碎的器皿': () => { jar.setArt('clayjar:1'); play('crack'); play('crash'); stirDust(jar.p.x, 10, 1.4); }, '讒謗': () => { const plot = shades([['counsellor', CENTRE + (P2() ? 2.6 : 4.4), -2.6], ['prince', CENTRE + (P2() ? 3.6 : 5.6), -2.9, 'purple'], ['officer', CENTRE - (P2() ? 2.8 : 3.4), -2.8]], { hidden: true }); plot.appear(1); play('say5'); }, '圖謀要害': 'low' }, { hold: 1.2, endHold: 3 }); await close();
}

async function myTimesAreInYourHand() {
  // 日出、日落、月圓、月缺，都在光裡面轉
  openGround({ ...SKY.night, stars: 0.6, place: 'jezreel' }, { mood: 'psalm', hill: 0.6, grass: 420, flowers: 0.2, trees: [[-9, -6, 'olive'], [28, -6, 'fig']] }); moonByNight(); const david = cast('大衛', CENTRE, { z: -0.7 }), light = heaven(CENTRE, { z: -2, rest: 0.3, width: 0.6 }), ring = shieldOfLight(david, { size: 5, rings: 3 }), foes = shades([['scoundrel', CENTRE - (P2() ? 3.2 : 5), -2.6], ['prince', CENTRE + (P2() ? 3.2 : 5), -2.6, 'purple']]); david.face('up'); await arrive(CENTRE, '走到大衛身邊', { up: [4.4, 3.6] });
  await tell(14, 15, { '仍舊倚靠你': () => { david.face('pray'); bg(light.to(0.7, 2)); play('horn'); }, '在你手中': () => { ring.to(0.9, 2); play('light'); bg((async () => { for (const name of ['morning', 'gold', 'dusk', 'deepnight', 'dawn']) { skyTo(name, 1.3, { stars: name === 'deepnight' ? 1.6 : 0 }); play('chime'); await wait(1.25); } })()); }, '救我脫離仇敵': () => { backAway(foes, CENTRE, 7, 3); play('drum'); } }, { hold: 1.6 });
  await tell(16, 18, { '你的臉光照': () => { light.pulse(1.4); david.face('up'); play('light'); }, '不致羞愧': 'harp', '緘默無聲': () => { poses(foes, 'glum'); play('low'); }, '撒謊的人': 'say3', '啞而無言': 'thud' }, { endHold: 3 }); await close();
}

async function inTheShelterOfYourPresence() {
  // 亭子裡有光；外面的人找來找去，看不見裡面
  openGround({ ...SKY.dusk, stars: 0.4, place: 'mamre' }, { mood: 'strings', hill: 0.7, grass: 420, trees: [[-9, -5.8, 'oak'], [28, -5.8, 'oak']], sun: null }); const hut = new Actor('booth:1', CENTRE + 0.6, -2, { scale: P2() ? 1 : 1.16 }), family = people([['father', CENTRE + 0.1, -1.4, 'ochre'], ['mother', CENTRE + 1, -1.5, 'teal'], ['girl', CENTRE + 0.6, -1, 'rose', 0.7]]), seekers = shades([['officer', CENTRE - (P2() ? 3.2 : 5.4), -1.2], ['officer', CENTRE + (P2() ? 3.8 : 6), -1.2], ['scoundrel', CENTRE - (P2() ? 2.6 : 4), -3.2]], { hidden: true }), lamp = { k: 0.3 }; void hut; glow(CENTRE + 0.6, 1.9, -1, () => lamp.k, { c: '#ffd890', dist: 7, k: 5 }); poses(family, 'down'); await arrive(CENTRE, '走到亭子旁邊');
  await tell(19, 20, { '所積存的': () => { const store = new Actor('goldheap:2', CENTRE + (P2() ? 2 : 2.8), -0.8, { scale: 0.5, birth: 0.001 }); bg(store.birth(1.2)); play('chime'); }, '何等大呢': () => { bg(tween(2, t => { lamp.k = 0.3 + t * 0.6; })); play('light'); poses(family, 'up'); }, '你面前的隱密處': () => { seekers.appear(1); play('low'); shieldOfLight({ p: { x: CENTRE + 0.6, y: 1, z: -1.4 } }, { size: 5.4, front: 0.6 }).to(0.8, 2); }, '人的計謀': () => { seekers.forEach(person => bg(walkTo(person, person.p.x + (person.p.x < CENTRE ? -1 : 1), person.p.z))); play('step'); }, '口舌的爭鬧': 'say5' }, { hold: 1 });
  await tell(21, 22, { '應當稱頌的': () => { play('horn'); bg(Promise.all([...seekers].map(person => vanish(person, 2)))); }, '在堅固城裡': () => { const tower = new Actor('strongtower', CENTRE - (P2() ? 3 : 4.6), -4.6, { scale: 0.56, birth: 0.001 }); bg(tower.birth(1.6)); play('thud'); }, '從你眼前被隔絕': () => { bg(tween(1.6, t => { lamp.k = 0.9 - t * 0.7; })); play('wind'); poses(family, 'glum'); }, '仍聽我': () => { bg(tween(1.6, t => { lamp.k = 0.2 + t * 0.9; })); poses(family, 'pray'); play('light'); play('harp'); } }, { endHold: 3 }); await close();
}

async function beStrongAndTakeHeart() {
  openGround({ ...SKY.night, stars: 0.6, place: 'ridge' }, { mood: 'psalm', hill: 0.8, grass: 520, flowers: 0.3, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const david = cast('大衛', CENTRE, { z: -0.6, scale: 1.06 }), crowd = assembly(P2() ? 9 : 16, CENTRE, { standing: true, inner: 1.8 }), light = heaven(CENTRE, { z: -4, rest: 0.2, width: 0.7 }); david.face('down'); poses(crowd, 'glum'); await arrive(CENTRE, '走進人群裡');
  await tell(23, 24, { '你們都要愛他': () => { poses(crowd, 'up'); play('harp'); }, '保護誠實人': 'light', '行事驕傲的人': 'thud', '仰望耶和華的人': () => { david.face('up'); bg(light.to(0.9, 2)); skyTo('dawn', 3); sunrise(6); play('horn'); }, '都要壯膽': () => { play('heart'); play('drum'); cheer(crowd, CENTRE); }, '堅固你們的心': () => { petals(30, CENTRE, 16); tune([0, 2, 4, 7]); } }, { hold: 1.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [myRockAndFortress, aSpaciousPlace, likeABrokenVessel, myTimesAreInYourHand, inTheShelterOfYourPresence, beStrongAndTakeHeart];
