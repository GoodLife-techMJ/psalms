// 詩篇第八十一篇：當在月朔並月望吹角；你要大大張口，我就給你充滿
import { Actor, P2, bg, flock, glint, later, people, petals, play, tween, vanish } from './kit.js';
import { backAway, stirDust, way } from './psalmland.js';
import { gush, highRock, moonPhases, poses, shades, skyTo, tune } from './psalmthings.js';
import { birdSettles } from './psalmstories.js';
import { israelites, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { wheatRows } from './land.js';
import { cheer, openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { dance, singers } from './choir.js';
import { farLights, quake } from './battle.js';

const CENTRE = 10.4;

async function newMoonAndFullMoon() {
  // 月牙慢慢圓了，角聲四起，眾人打手鼓、彈琴
  openGround({ ...SKY.night, stars: 1, place: 'salem' }, { mood: 'psalm', hill: 0.9, grass: 560, flowers: 0.4, trees: P2() ? [[-10, -6, 'olive'], [29, -6, 'olive']] : [[0, -6, 'olive'], [21, -6, 'olive']] }); const moon = moonPhases(CENTRE, P2() ? 9.4 : 7.4), horns = people((P2() ? [-3, 3] : [-6.4, 6.4]).map((dx, index) => [['priest', 'priestb'][index], CENTRE + dx, -1, 'linen'])), folk = people((P2() ? [-1.6, 0, 1.6] : [-3, -1.4, 1.4, 3]).map((dx, index) => [['girl', 'boy', 'maid', 'youth'][index], CENTRE + dx, -0.5, ['rose', 'saffron', 'teal', 'moss'][index], [0.74, 0.7, 1, 1][index]])), lamps = farLights(P2() ? 8 : 16); singers(CENTRE, { count: P2() ? 4 : 7, spacing: P2() ? 1.4 : 1.5, z: -1.8 }); horns.forEach((person, index) => holding(person, 'shofar', { dx: index ? -0.4 : 0.4, dy: 0.96, scale: 0.7 })); (P2() ? [-3.6, -1.2, 1.2, 3.6] : [-8, -5, -2, 2, 5, 8]).forEach((dx, index) => lamps.add(CENTRE + dx, 1.6 + index % 2 * 0.3, -6, '#ffc870', index * 0.2, 0.24)); moon.setArt('moonphase:1'); await arrive(CENTRE, '走到過節的人中間', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(1, 2, { '（亞薩的詩': 'harp', '大聲歡呼': () => { cheer(folk, CENTRE); play('drum'); }, '唱起詩歌': () => { tune([0, 2, 4, 5]); }, '打手鼓': () => { dance(folk); play('drum'); }, '彈美琴與瑟': 'flute' });
  await tell(3, 4, { '並月望': () => { bg(moon.pass(1, 0.3)); poses(horns, 'up'); play('horn'); later(1.2, () => { moon.setArt('moonphase:4'); glint(CENTRE, moon.p.y + 1, -11.6, '#fff4d0', 40); }); }, '吹角': () => { play('horn'); later(0.8, () => play('horn')); petals(24, CENTRE, 18); }, '定的律例': 'chime', '的典章': () => { poses(folk, 'up'); play('light'); } }, { hold: 1.6, endHold: 1 }); await close();
}

async function handsSetFreeFromTheBasket() {
  // 埃及的磚場：筐子放下來了；雷聲裡的應允；米利巴的水
  openGround({ ...SKY.scorch, place: 'egyptfarm' }, { mood: 'hold', hill: 0.3, grass: 120, trees: [[-10, -6, 'palm'], [29, -6, 'palm']] }); const slaves = people((P2() ? [-1.8, -0.4, 1, 2.4] : [-3.4, -1.8, -0.2, 1.4, 3]).map((dx, index) => [['father', 'youth', 'elder', 'man', 'father'][index], CENTRE + dx, -0.8 - index % 2 * 0.4, ['sack', 'clay', 'dim', 'ash', 'ochre'][index]])), loads = slaves.map(person => holding(person, 'basketwide', { dx: 0, dy: 1.36, scale: 0.6 })), driver = shades([['egyptw', CENTRE + (P2() ? 3.8 : 5.6), -1.2, 'linen']], { colour: '#a89c94' })[0]; driver.face('side', true); poses(slaves, 'glum'); (P2() ? [-3.4] : [-6.6, 7.2]).forEach(dx => new Actor('mudpit', CENTRE + dx, -2.2, { scale: 0.8, shadow: false })); await arrive(CENTRE, '走到背筐子的人中間');
  await tell(5, 6, { '攻擊': 'thunder', '不明白的言語': () => { poses(slaves, 'side'); play('say6'); }, '得脫重擔': () => { const light = heaven(CENTRE, { z: -3, rest: 0.001, width: 1.4 }); bg(light.to(0.9, 2)); play('light'); play('horn'); poses(slaves, 'up'); }, '放下筐子': () => { loads.forEach((load, index) => later(index * 0.24, () => { load.drop(); new Actor('basketwide', slaves[index].p.x + 0.5, -0.1, { scale: 0.6 }); play('thud'); stirDust(slaves[index].p.x, 10, 1); })); bg(vanish(driver, 1.4)); } }, { hold: 1.4 });
  const spring = await changeScene(() => { openGround({ ...SKY.storm, place: 'horeb' }, { mood: 'hold', hill: 1, grass: 60, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); const cliff = highRock(CENTRE + (P2() ? 1.4 : 2.2), -2.8, { scale: P2() ? 0.68 : 0.86 }), jet = gush(cliff.p.x, -2, { y: 2, strength: 0.7 }), pool = way(t => [cliff.p.x - 1 + t * (P2() ? -6 : -11), -0.2 + Math.sin(t * 6) * 0.3], { wide: 1.4, shown: 0, colour: '#3478a8', gold: '#b8ecff' }), folk = israelites(P2() ? 4 : 6, CENTRE - (P2() ? 3 : 4), { z: -1, spacing: 1.06 }); poses(folk, 'glum'); standBy(CENTRE); return { jet, pool, folk }; });
  await tell(7, 7, { '急難中呼求': () => { poses(spring.folk, 'pray'); play('low'); }, '雷的隱密處': () => { bolt(CENTRE - (P2() ? 2.6 : 6), { z: -10 }); play('thunder'); quake(0.12, 1.4); }, '米利巴水': () => { play('crack'); spring.jet.open(1, 1); bg(spring.pool.unroll(1, 2)); play('splash'); poses(spring.folk, 'up'); skyTo('dawn', 4); } }, { hold: 2, endHold: 1 }); await close();
}

async function openYourMouthWide() {
  // 窩裡的小鳥張口等著；有人聽，有人掉頭走自己的路
  openGround({ ...SKY.noon, place: 'cedars' }, { mood: 'psalm', hill: 1.2, grass: 620, flowers: 0.5, trees: [[-10, -6, 'cedar'], [29, -6, 'cedar']] }); const stump = new Actor('rock:2', CENTRE + (P2() ? 1 : 1.6), -1.6, { scale: 0.9 }), top = 1.9, brood = new Actor('nestlings', stump.p.x, -1.4, { y: top - 0.3, scale: P2() ? 0.54 : 0.62, sink: 0, shadow: false }), folk = people((P2() ? [-2.4, -1.2, -0.2] : [-4, -2.6, -1.2]).map((dx, index) => [['elder', 'mother', 'boy'][index], CENTRE + dx, -0.7, ['wool', 'teal', 'clay'][index], index === 2 ? 0.72 : 1])), idol = new Actor('idol', CENTRE + (P2() ? 3.6 : 6), -2.4, { scale: 0.8 }); idol.mat.color.set('#a49cac'); poses(folk, 'down'); await arrive(CENTRE, '走到鳥窩旁邊');
  await tell(8, 9, { '我要勸戒你': 'harp', '聽從我': () => { poses(folk, 'up'); play('breath'); }, '別的神': () => { folk.forEach(person => person.face('side')); play('low'); }, '不可下拜': () => { play('crack'); bg(tween(1.2, t => { idol.mesh.rotation.z = -t * t * 1.5; }).then(() => { play('thud'); stirDust(idol.p.x, 20, 2); })); } }, { hold: 1 });
  await tell(10, 10, { '從埃及地領上來': () => { poses(folk, 'up'); play('horn'); }, '大大張口': () => { brood.setArt('nestlings:open'); bg(tween(6, t => { brood.p.y = top - 0.3 + Math.abs(Math.sin(t * 30)) * 0.05; })); play('bird'); later(0.5, () => play('bird')); }, '給你充滿': () => { bg(birdSettles('swallow', [stump.p.x - 8, P2() ? 8 : 6.4, -1.6], [stump.p.x + 1.2, top + 0.5, -1.3], { seconds: 2, scale: 0.8 }).then(() => { glint(stump.p.x, top + 1, -1, '#ffe2a0', 26); play('chime'); })); } }, { hold: 2.6 });
  const crowd = people((P2() ? [-0.8, 0.4, 1.6, 2.8] : [-1.6, 0, 3.4, 4.8]).map((dx, index) => [['father', 'youth', 'merchant', 'woman'][index], CENTRE + 14 + dx, -0.4, ['ochre', 'moss', 'plum', 'rose'][index]]), { sp: 3 });
  await tell(11, 12, { '不聽我的聲音': () => { crowd.forEach((person, index) => bg(walkTo(person, CENTRE + (P2() ? [-3, -1.6, 2, 3.4] : [-3, 0.2, 3.4, 5])[index], -0.3).then(() => person.face('side', index % 2 === 0)))); play('step'); }, '全不理我': 'low', '隨自己的計謀': () => { crowd.forEach((person, index) => bg(walkTo(person, CENTRE + (index % 2 ? 15 : -15), -0.3))); poses(folk, 'glum'); play('wind'); skyTo('dust', 5); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function honeyFromTheRock() {
  // 聽從的路上：仇敵退去，麥子黃熟，磐石的縫裡流出蜜來
  openGround({ ...SKY.harvest, place: 'wheat' }, { mood: 'psalm', hill: 0.8, grass: 420, flowers: 0.4, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); wheatRows(CENTRE - (P2() ? 6 : 11), CENTRE - (P2() ? 0.4 : 1), { z: -2.4, rows: 3, gap: 1.2 }); const cliff = highRock(CENTRE + (P2() ? 2 : 4), -2.8, { scale: P2() ? 0.62 : 0.8 }), folk = israelites(P2() ? 5 : 7, CENTRE - (P2() ? 2.2 : 3.4), { z: -0.8, spacing: P2() ? 1 : 1.1 }), foes = shades((P2() ? [2.6, 3.8] : [3, 4.6, 6.2]).map((dx, index) => [['soldier', 'officer', 'soldier'][index], CENTRE + dx, -0.7, 'iron'])); poses(folk, 'side'); await arrive(CENTRE, '走到麥田邊');
  await tell(13, 14, { '甚願我的民': 'harp', '肯行我的道': () => { bg(way(t => [CENTRE - 14 + t * 28, 0.6 + Math.sin(t * 5) * 0.2], { wide: 1, shown: 0 }).unroll(1, 2)); play('chime'); }, '速速治服': () => { backAway(foes, CENTRE - 20, 11, 3); play('horn'); play('wind'); } }, { hold: 1 });
  await tell(15, 16, { '永久長存': () => { poses(folk, 'up'); play('heart'); }, '上好的麥子': () => { folk.forEach((person, index) => index % 2 === 0 && holding(person, 'sheaf', { dx: 0.3, dy: 0.5, scale: 0.6 })); play('pop'); petals(18, CENTRE, 16, ['#ffe08a', '#ffc860', '#fff0c0']); }, '磐石出的蜂蜜': () => { const combs = [-0.7, 0.5].map((dx, index) => { const comb = new Actor('honeycomb', cliff.p.x + dx, -1.7, { y: 1.5 + index * 0.6, scale: 0.8, sink: 0, shadow: false, birth: 0.001 }); comb.u.uLit.value = 0.5; bg(comb.birth(0.8)); return comb; }); play('bees'); for (let i = 0; i < 26; i++) later(0.6 + i * 0.14, () => glint(combs[i % 2].p.x, combs[i % 2].p.y + 0.3 - (i % 5) * 0.16, -1.4, '#ffc040', 4)); }, '叫他們飽足': () => { cheer(folk, CENTRE); flock('dove', 6, { y: 8, z: -8 }); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [newMoonAndFullMoon, handsSetFreeFromTheBasket, openYourMouthWide, honeyFromTheRock];
