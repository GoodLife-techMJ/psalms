// 詩篇第五十九篇：掃羅打發人窺探大衛的房屋；上帝是我的高臺
import { Actor, P2, bg, flock, glint, glow, petals, play, vanish } from './kit.js';
import { backAway, shieldOfLight, stirDust, sunrise, zionAfar } from './psalmland.js';
import { heightOf, highRock, poses, shadeBeasts, shades, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cityGate, village } from './town.js';
import { openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function watchingTheHouse() {
  // 夜裡，一扇窗亮著；屋子外面的暗處站著人
  village({ ...SKY.night, stars: 0.6 }, { place: 'bethlehem', mood: 'war', well: null }); const home = CENTRE + (P2() ? 0.2 : 0.4), tall = P2() ? 0.94 : 1.1, man = cast('大衛', home - 0.2, { z: -1.8 }), watchers = shades((P2() ? [[-3, -1], [-2.1, -0.5], [2.4, -0.6], [3.3, -1.1]] : [[-5.6, -1.2], [-4.4, -0.7], [-3.2, -1.1], [3.4, -1], [4.6, -0.6], [5.8, -1.2]]).map(([dx, z], index) => [['soldier', 'officer'][index % 2], CENTRE + dx, z, 'iron'])), light = heaven(home, { z: -2.4, rest: 0.001, width: 0.6 }); new Actor('windowhouse', home, -3.4, { scale: tall }); new Actor('darkroom', home, -3.9, { y: 4.24 * tall, scale: tall, sink: 0, shadow: false }); glow(home, 5.6 * tall, -2.4, () => 1, { c: '#ffbe70', dist: 9, k: 9 }); poses(watchers, 'side', index => index >= watchers.length / 2); man.face('down'); await arrive(CENTRE, '走到大衛家門前');
  await tell(1, 2, { '窺探大衛的房屋': () => { play('step'); play('low'); }, '救我脫離仇敵': () => { man.face('pray'); play('harp'); }, '安置在高處': () => { man.face('up'); play('chime'); }, '作孽的人': 'low' });
  await tell(3, 5, { '他們埋伏': () => { watchers.forEach(person => bg(walkTo(person, person.p.x + (person.p.x < CENTRE ? 0.6 : -0.6), person.p.z, person.p.x > CENTRE))); play('step'); }, '不是為我的過犯': () => { man.face('glum'); play('heart'); }, '跑來攻擊我': 'drum', '求你興起鑒察': () => { man.face('up'); play('horn'); }, '懲治萬邦': () => { bg(light.to(0.7, 2)); play('light'); bolt(CENTRE + (P2() ? 4 : 9), { z: -9 }); } }, { hold: 1, endHold: 1 }); await close();
}

async function howlingLikeDogs() {
  // 狗的影子在城牆外面繞圈
  cityGate({ ...SKY.deepnight, stars: 0.6, place: 'oldcity' }, { centre: CENTRE + (P2() ? 0.6 : 2), elders: 0, extras: false, bench: 99, z: -5, mood: 'war' }); const dogs = shadeBeasts('wolf', Array.from({ length: P2() ? 4 : 7 }, (_, index) => [CENTRE + (index - (P2() ? 1.5 : 3)) * (P2() ? 2.2 : 2.6), -1.4 - index % 3 * 0.8]), { scale: 0.74, prowl: P2() ? 1.4 : 2 }), man = cast('大衛', CENTRE, { z: -0.5 }), light = heaven(CENTRE, { z: -1.4, rest: 0.001, width: 0.7 }); man.face('glum'); await arrive(CENTRE, '走到城牆外面');
  await tell(6, 7, { '叫號如狗': () => { play('roar'); play('low'); dogs.closeIn(0.24, 2); }, '圍城繞行': 'step', '嘴裡有刀': () => { play('clang'); dogs.forEach(dog => glint(dog.p.x, 1.2, -1, '#e0e8ff', 3)); }, '有誰聽見': 'say5' });
  await tell(8, 10, { '必笑話他們': () => { play('thunder'); quake(0.1, 1); }, '必仰望你': () => { man.face('up'); play('harp'); }, '是我的高臺': () => { bg(light.to(1, 2)); play('light'); play('horn'); }, '以慈愛迎接我': () => { shieldOfLight(man, { size: 4.2 }).to(0.8, 1.4); dogs.closeIn(0, 2); tune([0, 2, 4, 7]); } }, { hold: 1, endHold: 3.6 }); await close();
}

async function scatterThem() {
  openGround({ ...SKY.storm, place: 'mizpah' }, { mood: 'war', hill: 1, grass: 360, trees: [[-10, -6, 'oak'], [29, -6, 'oak']], sun: null }); const man = cast('大衛', CENTRE, { z: -0.7 }), proud = shades(Array.from({ length: P2() ? 6 : 10 }, (_, index) => { const side = index % 2 ? 1 : -1, slot = Math.floor(index / 2); return [['soldier', 'prince', 'officer'][index % 3], CENTRE + side * ((P2() ? 1.9 : 2.6) + slot * (P2() ? 1 : 1.3)), -1.5 - slot % 2 * 0.5, ['iron', 'purple', 'plum'][index % 3]]; })), shield = shieldOfLight(man, { size: 4.6 }), hill = zionAfar(CENTRE + (P2() ? 0 : 6), -17, { y: 1.4, scale: P2() ? 0.5 : 0.62 }); poses(proud, 'side', index => index % 2 === 1); man.face('up'); await arrive(CENTRE, '走到大衛身邊');
  await tell(11, 11, { '恐怕我的民忘記': 'low', '你是我們的盾牌': () => { shield.to(1, 1.4); play('light'); }, '使他們四散': () => { backAway(proud, CENTRE, P2() ? 2.4 : 3.6, 1.8); play('wind'); stirDust(CENTRE, 34, 10); }, '降為卑': () => { poses(proud, 'glum'); play('thud'); } }, { hold: 1 });
  await tell(12, 13, { '嘴裡的言語': 'say5', '驕傲之中被纏住': () => { play('creak'); poses(proud, 'bow'); }, '求你發怒': () => { bolt(CENTRE - (P2() ? 4 : 9), { z: -9 }); play('thunder'); }, '歸於無有': () => { bg(Promise.all([...proud].map(person => vanish(person, 3)))); play('wind'); }, '在雅各中間掌權': () => { hill.shine(2); play('horn'); skyTo('dawn', 4); } }, { hold: 1, endHold: 1 }); await close();
}

async function singInTheMorning() {
  // 狗在下面走來走去；大衛站在高臺上，早晨高聲唱
  openGround({ ...SKY.dusk, stars: 0.4, place: 'jabbok' }, { mood: 'psalm', hill: 0.9, grass: 520, flowers: 0.4, trees: [[-10, -6, 'olive'], [29, -6, 'fig']], sun: null }); const tower = highRock(CENTRE + (P2() ? 0.8 : 1.2), -2.8, { scale: P2() ? 0.7 : 0.9 }), man = cast('大衛', tower.p.x, { z: -2.6 }), dogs = shadeBeasts('wolf', (P2() ? [-2.6, 3.2, 4.4] : [-4.6, -2.8, 4.8, 6.6]).map((dx, index) => [CENTRE + dx, -0.9 - index % 2 * 0.6]), { scale: 0.7, prowl: 1.4 }), light = heaven(tower.p.x, { z: -3.4, rest: 0.1, width: 0.8 }); heightOf(man, tower.top); man.face('sit'); await arrive(CENTRE, '走到高臺下面', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(14, 15, { '到了晚上': () => { skyTo('night', 2, { stars: 1 }); play('star'); }, '叫號如狗': 'roar', '走來走去': 'step', '終夜在外': () => { play('low'); play('wind'); } });
  await tell(16, 17, { '歌頌你的力量': () => { man.face('up'); play('horn'); }, '早晨要高唱': () => { skyTo('dawn', 4); sunrise(6); dogs.flee(12, 3); man.face('harp'); tune([0, 2, 4, 5, 7, 9]); play('bird'); }, '作過我的高臺': () => { bg(light.to(0.9, 2)); play('light'); glint(tower.p.x, tower.top, -2.4, '#ffe2a0', 34); }, '作過我的避難所': 'chime', '我要歌頌你': () => { tune([4, 5, 7, 9, 11]); flock('dove', 7, { y: 8, z: -8 }); }, '賜恩與我的': () => { man.face('up'); petals(32, CENTRE, 16); tune([7, 9, 12]); } }, { hold: 1.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [watchingTheHouse, howlingLikeDogs, scatterThem, singInTheMorning];
