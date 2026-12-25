// 詩篇第七十一篇：從我年幼，你是我所倚靠的；到年老髮白，求你不要離棄我
import { Actor, G, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { backAway, shieldOfLight, sunrise, way } from './psalmland.js';
import { highRock, lineUp, pitWith, poses, shades, skyTo, tune } from './psalmthings.js';
import { strings } from './psaltery.js';
import { israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse } from './visions.js';
import { cast, heaven, holding } from './actors.js';
import { bonfire } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { lampFor } from './citadel.js';
import { farLights } from './battle.js';

const CENTRE = 10.4;

async function sinceMyYouth() {
  // 老人坐在磐石旁；同一條路上走過嬰孩、孩子、少年、壯年的自己
  openGround({ ...SKY.gold, place: 'shechem' }, { mood: 'strings', hill: 0.9, grass: 620, flowers: 0.5, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); const rock = highRock(CENTRE - (P2() ? 1.9 : 3), -2.6, { scale: P2() ? 0.5 : 0.64 }), old = cast('年老的大衛', CENTRE - (P2() ? 1.8 : 2.8), { z: -0.8 }), light = heaven(CENTRE - (P2() ? 1.8 : 2.8), { z: -2.8, rest: 0.1, width: 0.7 }), path = way(t => [CENTRE - (P2() ? 1 : 1.4) + t * (P2() ? 6 : 11), -0.5 - Math.sin(t * 3) * 0.7], { wide: 1, shown: 0, gold: '#ffe49c' }); old.face('sit'); await arrive(CENTRE, '走到老人身邊');
  await tell(1, 3, { '永不羞愧': () => { old.face('up'); play('harp'); }, '側耳聽我': () => { old.face('pray'); play('heart'); }, '常住的磐石': () => { glint(rock.p.x, rock.top, -2.2, '#ffe2a0', 28); bg(light.to(0.5, 2)); play('light'); }, '我的山寨': 'horn' });
  const ages = [['mother', 0, 1, 'teal'], ['boy', 1, 0.66, 'clay'], ['youth', 2, 0.84, 'coat'], ['man', 3, 1, 'sky']];
  await tell(4, 6, { '惡人的手': 'low', '從我年幼': () => { bg(path.unroll(1, 2)); bg(path.lit(0.8, 2)); play('chime'); const past = people(ages.map(([kind, index, scale, garb]) => [kind, CENTRE + (P2() ? 4 - index * 1.1 : 6 - index * 1.7), -0.9, garb, scale]), { birth: 0.001 }); [...past].forEach((person, index) => later(index * 0.7, () => { bg(person.a.birth(0.8)); person.a.u.uLit.value = 0.4; person.face('side', true); play('chime'); })); }, '從出母胎': 'heart', '被你扶持': () => { bg(light.to(0.8, 2)); play('light'); }, '常常讚美你': () => { old.face('harp'); tune([0, 2, 4, 5]); } }, { hold: 1.6 });
  await tell(7, 8, { '以我為怪': 'say5', '堅固的避難所': () => { shieldOfLight(old, { size: 4, daylight: true }).to(0.7, 1.6); play('light'); }, '滿了我的口': () => { petals(20, CENTRE, 14); tune([4, 5, 7, 9]); } }, { endHold: 3.6 }); await close();
}

async function whenIAmOld() {
  // 冬天的樹下，老人拄著杖；影子在商量
  openGround({ ...SKY.ash, place: 'autumn' }, { mood: 'grief', hill: 0.9, grass: 260, trees: [[-10, -6, 'oak'], [29, -6, 'oak']], sun: null }); const tree = new Actor('baretree:2', CENTRE - (P2() ? 1.8 : 3), -2.6, { scale: 0.86 }), old = cast('年老的大衛', CENTRE - (P2() ? 1 : 1.6), { z: -0.7 }), foes = shades([['officer', CENTRE + (P2() ? 1.6 : 2.6), -1.5, 'iron'], ['counsellor', CENTRE + (P2() ? 2.6 : 3.9), -1.2, 'plum'], ['scoundrel', CENTRE + (P2() ? 3.6 : 5.2), -1.5, 'coat']]), light = heaven(old.p.x, { z: -2, rest: 0.001, width: 0.6 }); void tree; holding(old, 'crutch', { dx: 0.4, dy: 0.1, scale: 0.7 }); poses(foes, 'side', () => true); old.face('down'); await arrive(CENTRE, '走到樹下的老人身邊');
  await tell(9, 9, { '我年老的時候': () => { old.face('glum'); play('wind'); }, '力氣衰弱': () => { tremble([old], 0.06); play('heart'); }, '不要離棄我': () => { old.face('pray'); play('harp'); } });
  await tell(10, 11, { '彼此商議': () => { foes[0].face('side'); play('say3'); }, '已經離棄他': 'say5', '追趕他': () => { foes.forEach(person => bg(walkTo(person, person.p.x - 0.8, person.p.z, true))); play('drum'); }, '沒有人搭救': 'low' });
  await tell(12, 13, { '不要遠離我': () => { bg(light.to(0.9, 2)); play('light'); old.face('up'); }, '速速幫助我': 'horn', '受辱蒙羞': () => { poses(foes, 'glum'); backAway(foes, CENTRE - 20, 10, 3); play('wind'); } }, { hold: 1, endHold: 3.4 }); await close();
}

async function tellTheNextGeneration() {
  // 老人坐著，孩子圍一圈；他說的奇事在天上一件一件亮起來
  openGround({ ...SKY.dusk, stars: 0.5, place: 'harod' }, { mood: 'strings', hill: 0.8, grass: 560, flowers: 0.4, trees: [[-10, -6, 'fig'], [29, -6, 'olive']], sun: null }); bonfire(CENTRE + (P2() ? 1 : 1.3), -1.5, 0.64); const old = cast('年老的大衛', CENTRE - 0.6, { z: -1.3 }), children = people([['boy', CENTRE - (P2() ? 2.4 : 3), -0.7, 'clay', 0.72], ['girl', CENTRE - (P2() ? 1.6 : 1.9), -0.4, 'rose', 0.7], ['youth', CENTRE + (P2() ? 2.1 : 2.8), -0.8, 'moss', 0.9], ['girl', CENTRE + (P2() ? 2.9 : 3.9), -0.6, 'saffron', 0.74], ['boy', CENTRE + 0.4, -0.2, 'sky', 0.7]]); old.face('sit'); poses(children, 'sit'); await arrive(CENTRE, '走到火堆旁的老人身邊', { up: [4.8, 3.8], reach: [6.4, 11.2, 9.4] }); const high = P2() ? 7.4 : 6.2;
  await tell(14, 16, { '常常盼望': () => { old.face('up'); play('harp'); }, '越發讚美你': 'chime', '終日要述說': () => { old.face('side'); play('say4'); }, '不計其數': () => { play('star'); const lamps = farLights(260); for (let i = 0; i < (P2() ? 80 : 160); i++) lamps.add(CENTRE + ((i * 0.618) % 1 - 0.5) * (P2() ? 13 : 30), (P2() ? 6.4 : 5.4) + (i * 0.377 % 1) * (P2() ? 7 : 5), -9 - i % 3, '#ffe2a0', G.time + i * 0.014, 0.18); }, '大能的事': 'horn' });
  await tell(17, 17, { '自我年幼時': () => { play('chime'); glimpse('sling', CENTRE - (P2() ? 2 : 4), high, { size: 1.6, seconds: 4 }); }, '你奇妙的作為': () => { glimpse('lyre', CENTRE, high + 0.4, { size: 1.5, seconds: 4 }); later(0.8, () => glimpse('crown', CENTRE + (P2() ? 2 : 4), high, { size: 1.4, seconds: 4 })); play('star'); poses(children, 'up'); } }, { hold: 1.6 });
  await tell(18, 18, { '年老髮白': () => { old.face('down'); play('heart'); }, '指示下代': () => { poses(children, 'up'); play('light'); old.face('up'); }, '後世的人': () => { children.forEach((child, index) => later(index * 0.3, () => { const lamp = lampFor(child, { strength: 0.001 }); bg(tween(0.8, t => { lamp.k = t * 0.7; })); play('chime'); })); tune([0, 2, 4, 7]); } }, { hold: 2, endHold: 3.8 }); await close();
}

async function withHarpAndLyre() {
  // 從地的深處救上來；鼓瑟彈琴，琴弦從地上一直到天上
  openGround({ ...SKY.dusk, stars: 0.3, place: 'laish' }, { mood: 'psalm', hill: 0.9, grass: 460, flowers: 0.4, trees: [[-10, -6, 'oak'], [29, -6, 'cypress']], sun: null }); const spot = CENTRE, old = cast('年老的大衛', spot, { z: -0.6 }), hole = pitWith(spot, old, { z: -0.6, deep: 0.2, scale: 0.9 }), light = heaven(spot, { z: -1.8, rest: 0.001, width: 0.7 }); old.p.z = -0.5; old.face('pray'); await arrive(CENTRE, '走到大衛身邊', { up: [4.6, 3.7] });
  await tell(19, 19, { '你的公義甚高': () => { bg(light.to(0.5, 2)); play('light'); old.face('up'); }, '誰能像你': 'horn' });
  await tell(20, 21, { '重大急難': 'low', '從地的深處': () => { bg(light.to(1, 1.6)); hole.lift(2.4, P2() ? 1.4 : 2); play('light'); play('rise'); }, '越發昌大': () => { skyTo('dawn', 5); sunrise(6); play('chime'); }, '轉來安慰我': 'heart' }, { hold: 1.6 });
  const stage = await changeScene(() => { openGround({ ...SKY.night, stars: 0.7, place: 'highland' }, { mood: 'psalm', hill: 0.8, grass: 520, flowers: 0.5, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const player = cast('年老的大衛', CENTRE, { z: -0.8 }), harp = strings({ count: P2() ? 9 : 13, centre: CENTRE, wide: P2() ? 9 : 19, low: 0.9, high: P2() ? 15 : 11, z: -4.4, thick: 0.05, fine: 1, dim: '#b89868' }), folk = israelites(P2() ? 4 : 7, CENTRE + 13, { z: -1.4, spacing: 1.2, speed: 3 }); player.face('harp'); standBy(CENTRE, { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] }); return { player, harp, folk }; });
  await tell(22, 23, { '鼓瑟稱讚你': () => { stage.harp.sweepAll(); play('harp'); }, '以色列的聖者': 'horn', '彈琴歌頌你': () => { tune([0, 2, 4, 5, 7, 9]); (P2() ? [1, 3, 5, 7] : [1, 4, 6, 8, 11]).forEach((index, order) => later(order * 0.3, () => stage.harp.pluck(index))); }, '都必歡呼': () => { lineUp(stage.folk, CENTRE + (P2() ? 1.6 : 2.2), P2() ? 0.96 : 1.2, { left: true }); play('step'); play('drum'); } }, { hold: 1.4 });
  await tell(24, 24, { '終日講論': () => { skyTo('dawn', 5); play('light'); cheer(stage.folk, CENTRE); }, '已經蒙羞': () => { flock('dove', 6, { y: 8, z: -8 }); petals(30, CENTRE, 16); tune([4, 5, 7, 9, 12]); } }, { hold: 1.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [sinceMyYouth, whenIAmOld, tellTheNextGeneration, withHarpAndLyre];
