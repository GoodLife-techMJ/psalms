// 詩篇第八十二篇：上帝站在有權力者的會中；求你起來審判世界
import { Actor, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { stirDust, sunrise } from './psalmland.js';
import { heightOf, poses, shades, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { home } from './town.js';
import { openGround } from './kingdom.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function defendTheOrphan() {
  // 坐在高處的審判官；光站在他們中間；孤兒寡婦在下面等著
  openGround({ ...SKY.gold, place: 'salem' }, { mood: 'hold', hill: 0.9, grass: 460, flowers: 0.3, trees: P2() ? [[-10, -6, 'olive'], [29, -6, 'olive']] : [[-1, -6, 'cypress'], [22, -6, 'cypress']] }); const spots = P2() ? [-3, 3] : [-6.2, -3.2, 3.2, 6.2], judges = shades(spots.map((dx, index) => [['judge', 'prince', 'counsellor', 'judge'][index], CENTRE + dx, -2.4, ['royal', 'purple', 'plum', 'crimson'][index]]), { colour: '#c8bccc' }), poor = people([['widow', CENTRE - 1.2, -0.5, 'sack'], ['girl', CENTRE - 0.3, -0.4, 'ash', 0.72], ['boy', CENTRE + 0.4, -0.4, 'dim', 0.7], ['leper', CENTRE + 1.3, -0.5, 'coat']]), light = heaven(CENTRE, { z: -2.8, rest: 0.001, width: 1.1 }); spots.forEach(dx => new Actor('seathigh', CENTRE + dx, -2.7, { scale: 0.86 })); judges.forEach(judge => heightOf(judge, 1.5)); poses(judges, 'sit'); poses(poor, 'glum'); await arrive(CENTRE, '走到有權力的人的會中', { up: [4.4, 3.6] });
  await tell(1, 2, { '（亞薩的詩': 'harp', '有權力者的會中': () => { bg(light.to(1, 2)); play('light'); play('horn'); }, '行審判': () => { poses(judges, 'down'); quake(0.08, 1); }, '不秉公義': 'low', '徇惡人的情面': () => { const rich = shades([['merchant', CENTRE + (P2() ? 4.2 : 7.6), -1.4, 'purple']], { colour: '#8c84a0' })[0]; rich.face('side', true); holding(rich, 'pouch', { dx: 0.36, dy: 0.7, scale: 0.7 }); play('pop'); } }, { hold: 1 });
  await tell(3, 4, { '貧寒的人': () => { poses(poor, 'pray'); play('heart'); }, '孤兒伸冤': () => { poor.forEach((person, index) => later(index * 0.3, () => { glint(person.p.x, 1.6, -0.2, '#ffe2a0', 16); play('chime'); })); }, '施行公義': () => { const scale = new Actor('scales', CENTRE, -2.2, { y: P2() ? 4.6 : 3.9, scale: 0.9, sink: 0, shadow: false, birth: 0.001 }); scale.u.uLit.value = 0.8; bg(scale.birth(0.8)); play('light'); }, '救他們脫離': () => { bg(light.to(1.2, 2)); poses(poor, 'up'); play('horn'); tune([0, 2, 4]); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function theFoundationsAreShaken() {
  // 黑暗裡走來走去的人；地動了，高處的座位倒下來；光照遍萬邦
  openGround({ ...SKY.deepnight, stars: 0.36, place: 'moabhighland' }, { mood: 'war', hill: 1, grass: 240, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']] }); const walkers = shades((P2() ? [-2.4, 0, 2.4] : [-5, -2, 1.6, 4.8]).map((dx, index) => [['judge', 'prince', 'counsellor', 'judge'][index], CENTRE + dx, -1.6 - index % 2 * 0.5, ['royal', 'purple', 'plum', 'crimson'][index]]), { colour: '#6c6484' }), seats = (P2() ? [-3, 0, 3] : [-6, -2, 2, 6]).map(dx => new Actor('seathigh', CENTRE + dx, -3.6, { scale: 0.86 })); walkers.forEach(person => { person.sp = 1.4; }); await arrive(CENTRE, '走到黑暗裡的人旁邊', { up: [4.4, 3.6] });
  const wander = () => walkers.forEach((person, index) => { const home = person.p.x; bg(walkTo(person, home + (index % 2 ? -1.8 : 1.8), person.p.z).then(() => walkTo(person, home - (index % 2 ? -1 : 1), person.p.z)).then(() => walkTo(person, home, person.p.z))); });
  await tell(5, 5, { '仍不知道': 'low', '在黑暗中走來走去': () => { wander(); play('step'); }, '根基都搖動了': () => { quake(0.26, 3); play('rumble'); seats.forEach((seat, index) => later(0.4 + index * 0.3, () => { bg(tween(1, t => { seat.mesh.rotation.z = (index % 2 ? 1 : -1) * t * t * 1.4; }).then(() => { play('crash'); stirDust(seat.p.x, 20, 2); })); })); } }, { hold: 1.8 });
  await tell(6, 7, { '你們是神': 'horn', '至高者的兒子': () => { poses(walkers, 'up'); play('light'); }, '要死': () => { poses(walkers, 'glum'); play('low'); }, '要仆倒': () => { poses(walkers, 'bow'); play('thud'); }, '王子中的一位': () => { const crown = new Actor('goldcrown', CENTRE + 0.4, 0, { scale: 0.56, shadow: false }); crown.mesh.rotation.z = 0.5; play('clang'); } }, { hold: 1.6 });
  await changeScene(() => { openGround({ ...SKY.glory, place: 'bashan' }, { mood: 'psalm', hill: 1.6, grass: 620, flowers: 0.7, trees: [[-10, -6, 'oak'], [29, -6, 'cypress']] }); const nations = people((P2() ? [-3.2, -2, -0.7, 0.7, 2, 3.2] : [-6, -4.4, -2.8, -1.2, 0.6, 2.2, 3.8, 5.4]).map((dx, index) => [['egyptw', 'father', 'cushite', 'widow', 'lady', 'boy', 'merchant', 'youth'][index], CENTRE + dx, -0.8 - index % 2 * 0.4, ['linen', 'ochre', 'saffron', 'sack', 'lilac', 'clay', 'purple', 'moss'][index], index === 5 ? 0.72 : 1])), light = heaven(CENTRE, { z: -5, rest: 0.4, width: 1.8 }); poses(nations, 'side'); later(3, () => { poses(nations, 'up'); bg(light.to(1, 3)); }); standBy(CENTRE); });
  await tell(8, 8, { '求你起來': () => { play('horn'); sunrise(4); play('light'); }, '得萬邦為業': () => { flock('dove', 7, { y: 8, z: -8 }); petals(28, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [defendTheOrphan, theFoundationsAreShaken];
