// 詩篇第三十七篇：一位老人慢慢說給年輕人聽：如草被割下；默然倚靠；青翠樹不見了；和平人有好結局
import { Actor, P2, bg, flock, glint, later, people, petals, play, setMood, tween, vanish } from './kit.js';
import { shieldOfLight, stirDust, sunrise, way } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { village } from './town.js';
import { wheatRows } from './land.js';
import { cheer, openGround } from './kingdom.js';
import { smokeColumn } from './battle.js';

const CENTRE = 10.4;

async function likeTheGrass() {
  // 老年的大衛坐在樹下，身邊幾個年輕人
  openGround({ ...SKY.morning, place: 'mamre' }, { mood: 'psalm', hill: 0.7, grass: 520, flowers: 0.3, trees: [[CENTRE - 1.8, -3.4, 'oak'], [-9, -6, 'oak'], [29, -6, 'oak']] }); const old = cast('年老的大衛', CENTRE - 0.4, { z: -1.2 }), young = people([['youth', CENTRE + (P2() ? 1 : 1.4), -0.7, 'moss', 0.94], ['boy', CENTRE - (P2() ? 1.9 : 2.4), -0.5, 'sky', 0.74], ['girl', CENTRE + 0.3, -0.1, 'rose', 0.74]]), patch = wheatRows(CENTRE + (P2() ? 2.2 : 3.4), CENTRE + (P2() ? 5.4 : 9.4), { z: -2.4, rows: 2, gap: 1.3 }), reaper = people([['reaper', CENTRE + 13, -1.8, 'ochre']], { sp: 2.4 })[0]; old.face('down'); poses(young, 'up'); await arrive(CENTRE, '走到樹下的老人身邊');
  await tell(1, 2, { '大衛的詩': () => { old.named(2.6); play('harp'); }, '心懷不平': () => { young[0].face('glum'); play('low'); }, '如草快被割下': () => { bg(walkTo(reaper, CENTRE + (P2() ? 3 : 4.4), -1.6, true)); play('wind'); patch.forEach((stand, index) => later(1 + index * 0.2, () => { bg(tween(0.6, t => { stand.u.uBirth.value = Math.max(0.001, 1 - t); })); play('step'); })); }, '快要枯乾': 'low' }, { hold: 1.4 });
  await tell(3, 6, { '倚靠耶和華而行善': () => { old.face('up'); play('light'); }, '以他的信實為糧': 'chime', '以耶和華為樂': () => { poses(young, 'down'); play('flute'); }, '交託耶和華': () => { young[0].face('pray'); play('harp'); }, '必成全': 'horn', '如光發出': () => { const light = heaven(young[0].p.x, { z: -1.6, rest: 0.6, width: 0.4 }); void light; skyTo('gold', 2.4); play('light'); }, '明如正午': () => { skyTo('noon', 2.4); petals(20, CENTRE, 14); } }, { endHold: 3 }); await close();
}

async function restInTheLord() {
  openGround({ ...SKY.dusk, stars: 0.3, place: 'ephrath' }, { mood: 'strings', hill: 0.9, grass: 420, trees: [[-10, -5.8, 'olive'], [28, -5.8, 'olive']] }); const young = people([['youth', CENTRE - 0.6, -0.7, 'moss']])[0], old = cast('年老的大衛', CENTRE - (P2() ? 1.8 : 2.2), { z: -0.9 }), rich = shades([['prince', CENTRE + (P2() ? 2 : 3), -1.6, 'purple'], ['merchant', CENTRE + (P2() ? 3 : 4.2), -2, 'plum']], { colour: '#7c7090' }), house = new Actor('strongtower', CENTRE + (P2() ? 3.4 : 5.4), -4.4, { scale: 0.62 }), hoard = new Actor('goldheap:3', CENTRE + (P2() ? 2.4 : 3.6), -1, { scale: 0.5 }); young.face('side'); old.face('side'); await arrive(CENTRE, '走到老人和年輕人身邊');
  await tell(7, 8, { '默然倚靠': () => { setMood('none'); young.face('sit'); play('breath'); }, '耐性等候他': () => { setMood('strings'); play('harp'); }, '惡謀成就的': 'say3', '止住怒氣': () => { young.face('glum'); play('heart'); }, '離棄忿怒': () => { young.face('up'); play('light'); } });
  await tell(9, 10, { '必被剪除': 'crack', '必承受地土': 'chime', '還有片時': () => { bg(Promise.all([...rich].map(person => vanish(person, 2.4)))); play('wind'); }, '細察他的住處': () => { [house, hoard].forEach(thing => bg(tween(2.2, t => { thing.u.uBirth.value = Math.max(0.001, 1 - t); }).then(() => { thing.mesh.visible = false; }))); play('low'); } }, { hold: 1.8 });
  await tell(11, 11, { '承受地土': () => { skyTo('dawn', 3); sunrise(5); poses([young, old], 'up'); play('horn'); }, '豐盛的平安': () => { petals(30, CENTRE, 18); flock('dove', 5, { y: 6, z: -7 }); play('bird'); tune(); } }, { endHold: 4 }); await close();
}

async function theirBowsShallBeBroken() {
  openGround({ ...SKY.dust, place: 'judea' }, { mood: 'war', hill: 1.2, grass: 200, trees: [[-9, -5.8, 'olive'], [28, -5.8, 'rock:2']] }); const poor = people([['reaper', CENTRE - (P2() ? 1.4 : 1.8), -0.8, 'ochre'], ['widow', CENTRE - (P2() ? 2.4 : 2.9), -0.9, 'dim'], ['boy', CENTRE - (P2() ? 0.6 : 0.8), -0.5, 'clay', 0.7]]), archers = shades([['officer', CENTRE + (P2() ? 2 : 2.8), -1], ['officer', CENTRE + (P2() ? 3 : 4), -1.4], ['prince', CENTRE + (P2() ? 4 : 5.2), -0.8, 'purple']]), bows = archers.slice(0, 2).map(person => holding(person, 'bow', { dx: 0.4, dy: 0.5, scale: 0.42 })), light = heaven(CENTRE - 1.6, { z: -2.6, rest: 0.001, width: 0.6 }); poses(archers, 'side', () => true); poses(poor, 'glum'); await arrive(CENTRE, '走到困苦的人身邊');
  await tell(12, 13, { '咬牙': 'say5', '主要笑他': () => { bg(light.to(0.4, 1.6)); play('thunder'); }, '受罰的日子': 'low' });
  await tell(14, 15, { '弓上弦': () => { play('creak'); archers.forEach(person => person.face('up')); }, '刀出鞘': 'clang', '打倒困苦窮乏': () => { poses(poor, 'bow'); play('drum'); }, '自己的心': 'low', '必被折斷': () => { bows.forEach((bow, index) => later(index * 0.3, () => { play('crack'); glint(archers[index].p.x, 1.6, -0.6, '#e8c490', 16); if (bow.drop) bow.drop(); })); poses(archers, 'glum'); } }, { hold: 1.2 });
  await tell(16, 17, { '所有的雖少': () => { const loaf = new Actor('basketwide', CENTRE - 1.6, 0.1, { scale: 0.5, birth: 0.001 }); bg(loaf.birth(1)); poses(poor, 'down'); play('chime'); }, '強過許多': 'harp', '扶持義人': () => { bg(light.to(0.9, 2)); poses(poor, 'up'); play('light'); play('horn'); } }, { endHold: 3.6 }); await close();
}

async function heHoldsHisHand() {
  // 走著走著跌了一跤，光托住他，沒有仆倒；老人說起自己一生看見的
  openGround({ ...SKY.gold, place: 'shephelah' }, { mood: 'psalm', hill: 0.6, grass: 560, flowers: 0.3, trees: [[-10, -6.6, 'olive'], [30, -6.6, 'oak']] }); const road = way(t => [CENTRE - 16 + 36 * t, -0.9 - Math.sin(t * Math.PI * 1.4) * 1], { wide: 1.6 }), walker = people([['youth', CENTRE - 1.6, -0.9, 'moss']], { sp: 1.3 })[0], beggar = people([['widow', CENTRE + (P2() ? 3 : 4.4), -2, 'dim'], ['boy', CENTRE + (P2() ? 3.9 : 5.4), -1.8, 'clay', 0.7]]); void road; walker.face('side'); await arrive(CENTRE, '走到路旁邊', { pitch: 17, up: [3, 2.1], lane: 1.5 });
  await tell(18, 20, { '完全人的日子': 'chime', '存到永遠': 'horn', '在饑荒的日子': 'low', '必得飽足': () => { play('harp'); }, '惡人卻要滅亡': 'thud', '如煙消滅': () => { const plume = smokeColumn(CENTRE + (P2() ? 1 : 2), -5, { y: 0.9, rate: 34, size: 0.2, strength: 1 }); play('breath'); later(2.4, () => bg(tween(1.6, t => { plume.k = 1 - t; }))); } });
  await tell(21, 22, { '恩待人': () => { bg(walkTo(walker, beggar[0].p.x - 1.1, -1.7).then(() => { holding(beggar[0], 'sack:1', { dx: 0.34, dy: 0.5, scale: 0.4 }); poses(beggar, 'up'); play('chime'); })); }, '蒙耶和華賜福': 'light' });
  await tell(23, 24, { '被耶和華立定': () => { bg(road.lit(0.9, 2)); bg(walkTo(walker, CENTRE + 0.2, -0.8, true)); play('step'); }, '他雖失腳': () => { play('thud'); walker.to = null; bg(tween(0.5, t => { walker.a.mesh.rotation.z = t * 0.7; })); }, '用手攙扶他': () => { const hand = heaven(walker.p.x, { z: -1.3, rest: 0.9, width: 0.34 }); void hand; play('light'); bg(tween(1.2, t => { walker.a.mesh.rotation.z = 0.7 * (1 - t); }).then(() => walker.face('up'))); } }, { hold: 1.6, endHold: 1.4 });
  const tale = await changeScene(() => { openGround({ ...SKY.dusk, stars: 0.2, place: 'mamre' }, { mood: 'strings', hill: 0.7, grass: 420, trees: [[CENTRE - 1.8, -3.4, 'oak'], [-2, -6, 'oak'], [23, -6, 'oak']] }); const old = cast('年老的大衛', CENTRE - 0.4, { z: -1.1 }), young = people([['youth', CENTRE + (P2() ? 1 : 1.4), -0.7, 'moss', 0.94], ['boy', CENTRE - (P2() ? 1.9 : 2.4), -0.5, 'sky', 0.74], ['girl', CENTRE + 0.3, -0.1, 'rose', 0.74]]), past = shades([['davidboy', CENTRE + (P2() ? 3 : 4.6), -2.4, 'clay']], { hidden: true, colour: '#e8dcb8' })[0]; poses(young, 'up'); standBy(CENTRE); return { old, young, past }; });
  await tell(25, 26, { '從前年幼': () => { bg(tale.past.a.birth(1.4)); play('flute'); }, '現在年老': () => { tale.old.face('side'); play('low'); }, '未見過義人被棄': () => { tale.old.face('up'); play('light'); }, '終日恩待人': 'harp', '後裔也蒙福': () => { petals(20, CENTRE, 12); poses(tale.young, 'down'); tune(); } }, { endHold: 3 }); await close();
}

async function dwellForever() {
  // 有田、有房子、有孩子的地方
  village({ ...SKY.morning }, { place: 'bethlehem', mood: 'land' }); const family = people([['father', CENTRE - (P2() ? 1.4 : 1.8), -0.8, 'ochre'], ['mother', CENTRE - 0.3, -0.7, 'teal'], ['girl', CENTRE + 0.8, -0.4, 'rose', 0.7], ['elder', CENTRE + (P2() ? 2 : 2.4), -0.9, 'wool']]), spy = shades([['scoundrel', CENTRE + (P2() ? 3.6 : 6), -2.6]], { hidden: true })[0], light = heaven(CENTRE, { z: -2.6, rest: 0.2, width: 0.6 }); poses(family, 'down'); await arrive(CENTRE, '走進安穩的村子');
  await tell(27, 29, { '離惡行善': 'harp', '永遠安居': () => { cheer(family, CENTRE); }, '喜愛公平': 'light', '不撇棄': () => { bg(light.to(0.8, 2)); }, '必被剪除': 'crack', '永居其上': () => { petals(20, CENTRE, 14); play('horn'); } });
  await tell(30, 31, { '談論智慧': () => { family[3].face('side', true); play('say2'); }, '在他心裡': () => { holding(family[0], 'scroll', { dx: 0.4, dy: 0.6, scale: 0.44 }); play('heart'); }, '總不滑跌': 'step' });
  await tell(32, 33, { '窺探義人': () => { bg(spy.a.birth(1)); spy.face('side', true); play('low'); }, '不撇他在': () => { shieldOfLight(family[1], { size: P2() ? 5 : 6, daylight: true }).to(0.8, 1.4); play('light'); }, '不定他的罪': () => { bg(vanish(spy, 2)); poses(family, 'up'); tune(); } }, { endHold: 3.4 }); await close();
}

async function likeAGreenTree() {
  // 一棵青翠的大樹長起來；再走過去，已經不見了
  openGround({ ...SKY.noon, place: 'bashan' }, { mood: 'psalm', hill: 0.8, grass: 520, trees: [[-10, -6.4, 'oak'], [30, -6.4, 'oak']] }); const tree = new Actor('tree:olive', CENTRE + 0.6, -3, { scale: 0.5 }), lord = shades([['prince', CENTRE + 0.6, -1.6, 'purple', 1.1]], { colour: '#7c7090' })[0], old = cast('年老的大衛', CENTRE - (P2() ? 2.4 : 3), { z: -0.8 }), passer = people([['traveler', CENTRE + 13, -0.6, 'ash']], { sp: 2.6 })[0]; old.face('side'); await arrive(CENTRE, '走到大樹前面', { up: [4.4, 3.6] });
  await tell(34, 34, { '等候耶和華': 'harp', '他就抬舉你': 'light', '你必看見': () => { old.face('up'); play('chime'); } });
  await tell(35, 35, { '大有勢力': () => { lord.face('down'); play('horn'); }, '好像一根青翠樹': () => { bg(tween(3, t => { tree.mesh.scale.setScalar(1 + t * 2); })); play('rise'); play('wind'); } }, { hold: 2.4 });
  bg(tween(1.2, t => { tree.u.uBirth.value = Math.max(0.001, 1 - t); })); bg(vanish(lord, 1.2)); play('wind');
  await tell(36, 36, { '有人從那裡經過': () => { bg(walkTo(passer, CENTRE + 1.6, -0.6, true)); play('step'); }, '他沒有了': () => { tree.mesh.visible = false; stirDust(CENTRE + 0.6, 20, 3); play('low'); }, '我也尋找他': () => { bg(walkTo(old, CENTRE, -1)); }, '尋不著': () => { passer.face('down'); setMood('none'); play('breath'); } }, { hold: 1.4, endHold: 4 }); await close();
}

async function thePeaceableManHasAnEnd() {
  openGround({ ...SKY.gold, place: 'ridge' }, { mood: 'psalm', hill: 0.8, grass: 620, flowers: 0.4, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const old = cast('年老的大衛', CENTRE - 0.4, { z: -0.9 }), young = people([['youth', CENTRE + 1, -0.7, 'moss'], ['mother', CENTRE + 2, -1, 'teal'], ['boy', CENTRE + (P2() ? 2.9 : 3), -0.5, 'sky', 0.7], ['girl', CENTRE - (P2() ? 1.5 : 1.7), -0.5, 'rose', 0.74], ['father', CENTRE - (P2() ? 2.5 : 2.8), -0.9, 'ochre']]), light = heaven(CENTRE, { z: -3.4, rest: 0.3, width: 0.7 }), camp = shieldOfLight({ p: { x: CENTRE, y: 0.7, z: -1.2 } }, { size: P2() ? 7 : 9, rings: 3 }); old.face('down'); await arrive(CENTRE, '走到老人和孩子們中間');
  await tell(37, 38, { '細察那完全人': () => { poses(young, 'up'); play('harp'); }, '有好結局': () => { petals(24, CENTRE, 16); play('light'); }, '必一同滅絕': 'low', '終必剪除': 'crack' });
  await tell(39, 40, { '由於耶和華': () => { bg(light.to(0.9, 2)); play('horn'); }, '他們的營寨': () => { camp.to(0.8, 2); play('light'); }, '解救他們': () => { old.face('pray'); }, '投靠他': () => { skyTo('dusk', 4, { stars: 0.6 }); later(3, () => skyTo('night', 3, { stars: 1.4 })); poses(young, 'pray'); play('star'); tune([0, 2, 4, 7]); } }, { endHold: 6 }); await close(1.8);
}

export const SCENES = [likeTheGrass, restInTheLord, theirBowsShallBeBroken, heHoldsHisHand, dwellForever, likeAGreenTree, thePeaceableManHasAnEnd];
