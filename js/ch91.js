// 詩篇第九十一篇：住在至高者隱密處的；你要投靠在他的翅膀底下
import { Actor, Beast, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { backAway, daysGoBy, shieldOfLight, stirDust } from './psalmland.js';
import { heightOf, highRock, lineUp, poses, shadeBeasts, shades, skyTo, tune, volley } from './psalmthings.js';
import { wingsOfLight } from './psalmstage.js';
import { lightsAround } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { bolt, lampFor } from './citadel.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function inTheShadowOfTheAlmighty() {
  // 太陽很大的曠野；走路的人走進一片陰涼；山寨在高處
  openGround({ ...SKY.scorch, place: 'shur' }, { mood: 'psalm', hill: 1, grass: 120, trees: [[-10, -6, 'broomtree'], [29, -6, 'rock:1']] }); const tower = new Actor('strongtower', CENTRE + (P2() ? 2 : 4), -4.4, { scale: P2() ? 0.66 : 0.6 }), wayfarers = people([['father', CENTRE - 14, -0.8, 'ochre'], ['mother', CENTRE - 15.2, -0.9, 'teal'], ['boy', CENTRE - 16.2, -0.7, 'clay', 0.72]], { sp: 2.6 }), shade = new Actor('suncanopy', CENTRE - (P2() ? 0.8 : 1), -1.6, { scale: P2() ? 0.5 : 0.62, birth: 0.001 }); await arrive(CENTRE, '走到大太陽底下', { up: [4.4, 3.6] });
  await tell(1, 1, { '至高者隱密處': () => { lineUp(wayfarers, CENTRE - (P2() ? 0.8 : 1), 1.1, { then: 'up' }); play('step'); play('harp'); }, '全能者的蔭下': () => { bg(shade.birth(1.2)); skyTo('morning', 3); play('wind'); play('light'); } }, { hold: 1.8 });
  await tell(2, 2, { '他是我的避難所': 'horn', '是我的山寨': () => { glint(tower.p.x, 5.4, -4, '#ffe2a0', 40); play('chime'); }, '是我所倚靠的': () => { poses(wayfarers, 'pray'); play('heart'); tune([0, 2, 4, 7]); } }, { hold: 1.4, endHold: 1 }); await close();
}

async function underHisWings() {
  // 網子張開在草裡，還沒有落下，翅膀先遮了過來
  openGround({ ...SKY.dusk, stars: 0.4, place: 'hunt' }, { mood: 'hold', hill: 0.9, grass: 620, trees: [[-10, -6, 'oak'], [29, -6, 'cypress']], sun: null }); const net = new Actor('huntnet', CENTRE + 0.2, -0.4, { y: P2() ? 6.6 : 5.6, scale: 0.7, sink: 0, shadow: false }), hunters = shades((P2() ? [-3.4, 3.4] : [-6.4, 6.4]).map((dx, index) => [['scoundrel', 'soldier'][index], CENTRE + dx, -1.8, ['iron', 'crimson'][index]])), folk = people([['mother', CENTRE - 0.6, -0.7, 'teal'], ['boy', CENTRE + 0.5, -0.6, 'clay', 0.72]]); net.mesh.rotation.z = 0.12; hunters.forEach((person, index) => person.face('side', index > 0)); poses(folk, 'glum'); await arrive(CENTRE, '走到草裡張著網的地方', { up: [4.4, 3.6] });
  await tell(3, 3, { '捕鳥人的網羅': () => { bg(tween(2, t => { net.p.y = (P2() ? 6.6 : 5.6) - t * 2; })); play('creak'); }, '毒害的瘟疫': () => { play('low'); stirDust(CENTRE, 20, 8); } }, { hold: 0.8 });
  await tell(4, 4, { '自己的翎毛': () => { wingsOfLight(CENTRE, -1.8, { high: P2() ? 4.8 : 4.4 }); play('light'); bg(tween(1.4, t => { net.p.y += 0.09; net.mesh.rotation.z = 0.12 + t * 2; }).then(() => { net.mesh.visible = false; })); poses(folk, 'up'); }, '翅膀底下': () => { backAway(hunters, CENTRE, 9, 4); play('wind'); play('horn'); }, '大小的盾牌': () => { const ring = shieldOfLight(folk[0], { size: 3.4 }); ring.to(1, 1.4); play('clang'); tune([0, 4, 7]); } }, { hold: 2.2, endHold: 1 }); await close();
}

async function noFearOfTheNight() {
  // 屋裡一盞燈；夜裡的影子、白天的箭都在門外
  openGround({ ...SKY.deepnight, stars: 0.36, place: 'mizpah' }, { mood: 'war', hill: 1, grass: 360, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const man = people([['elder', CENTRE, -0.7, 'wool']])[0], glow = lampFor(man, { strength: 1 }), wolves = shadeBeasts('wolf', P2() ? [[CENTRE - 3.4, -1.8], [CENTRE + 3.4, -1.8]] : [[CENTRE - 6, -2], [CENTRE - 4, -2.8], [CENTRE + 4.4, -2.6], [CENTRE + 6.4, -1.8]], { scale: 0.9 }), ring = shieldOfLight(man, { size: 3 }); glow.k = 1; man.face('side'); await arrive(CENTRE, '走到夜裡提燈的人旁邊');
  await tell(5, 6, { '黑夜的驚駭': () => { wolves.closeIn(0.3, 2); play('low'); ring.to(0.7, 1.6); }, '白日飛的箭': () => { skyTo('noon', 1.4); volley([CENTRE + (P2() ? 6 : 10), 4, -1], [CENTRE + 1.6, 1.8, -0.8], 5); later(0.9, () => { ring.glance(); play('clang'); }); }, '黑夜行的瘟疫': () => { skyTo('deepnight', 1.4, { stars: 0.36 }); play('wind'); }, '滅人的毒病': () => { man.face('up'); play('breath'); } }, { hold: 1 });
  await tell(7, 8, { '雖有千人': () => { play('rumble'); play('crash'); quake(0.12, 1.6); }, '不得臨近你': () => { ring.to(1, 1); ring.glance(); play('light'); wolves.flee(11, 3); }, '親眼觀看': () => { man.face('side'); skyTo('dawn', 4); play('harp'); } }, { hold: 1.6, endHold: 1 }); await close();
}

async function theirHandsWillHoldYou() {
  // 光圍著走路的人；石頭路上腳沒有碰著；獅子和蛇讓出路來
  openGround({ ...SKY.dawn, place: 'ridge' }, { mood: 'hold', hill: 1.1, grass: 260, trees: [[-10, -6, 'rock:2'], [29, -6, 'cypress']] }); (P2() ? [-2.6, 0.4, 2.8] : [-5.4, -2.6, 0.4, 3.2, 5.8]).forEach((dx, index) => new Actor('rock:' + (1 + index % 3), CENTRE + dx, -0.5, { scale: 0.42 })); const walker = people([['youth', CENTRE - (P2() ? 2.4 : 4), -0.6, 'moss']], { sp: 1.5 })[0], lights = lightsAround(walker, { count: P2() ? 5 : 7 }); new Actor('tent:3', CENTRE - (P2() ? 3 : 5.4), -3, { scale: 0.76 }); walker.face('side'); await arrive(CENTRE, '走到石頭路上');
  await tell(9, 10, { '是我的避難所': 'horn', '當你的居所': () => { walker.face('up'); play('heart'); }, '災害也不挨近': 'chime' });
  await tell(11, 12, { '吩咐他的使者': () => { lights.show(1.4); play('light'); play('star'); }, '一切道路上': () => { bg(walkTo(walker, CENTRE + (P2() ? 0.6 : 1), -0.6)); play('step'); }, '用手托著你': () => { const base = walker.p.y; bg(tween(3, t => { walker.p.y = base + Math.sin(t * Math.PI) * 0.7; })); play('rise'); }, '碰在石頭上': 'chime' }, { hold: 1.4 });
  const lion = new Beast('lion', CENTRE + 14, -1.4, { s: 0.9, sp: 2.4 }), viper = new Actor('viper', CENTRE + (P2() ? 2.6 : 3.6), -0.2, { scale: 0.7, birth: 0.001 }); lion.t = 999; lion.flip = true; lion.a.flip = true; lion.a.anim = true; const prowl = (to, seconds) => { const from = lion.p.x; return bg(tween(seconds, t => { lion.p.x = from + (to - from) * t; }, t => t)); };
  await tell(13, 13, { '獅子和虺蛇': () => { bg(viper.birth(0.5)); play('roar'); prowl(CENTRE + (P2() ? 3.2 : 5), 1.6); }, '踐踏少壯獅子': () => { bg(walkTo(walker, CENTRE + (P2() ? 1.4 : 2.4), -0.6)); play('drum'); bg(tween(2, t => { viper.p.x += 0.06; viper.mesh.scale.y = 1 - t * 0.4; }).then(() => { viper.mesh.visible = false; })); later(0.8, () => { lion.flip = false; lion.a.flip = false; prowl(CENTRE + 18, 3); }); tune([0, 4, 7]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function setOnHigh() {
  // 磐石頂上，愛他的人站在光裡；一天一天，頭髮白了，仍然在那裡
  openGround({ ...SKY.storm, place: 'horeb' }, { mood: 'psalm', hill: 1.2, grass: 120, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); const crag = highRock(CENTRE + 0.4, -2.6, { scale: P2() ? 0.72 : 0.92 }), person = people([['youth', CENTRE - (P2() ? 1.4 : 2), -0.6, 'sky']])[0], lift = heightOf(person, 0.75), light = heaven(CENTRE + 0.4, { z: -3.4, rest: 0.001, width: 1 }); person.face('pray'); await arrive(CENTRE, '走到磐石底下', { up: [4.6, 3.8], reach: [6.5, 11.4, 9.6] });
  await tell(14, 14, { '因為他專心愛我': () => { play('heart'); bg(light.to(0.5, 2)); play('light'); }, '搭救他；': 'horn', '安置在高處': () => { const from = [person.p.x, person.p.z]; lift.to(crag.top, 2.2); bg(tween(2.4, t => { person.p.x = from[0] + (CENTRE + 0.4 - from[0]) * t; person.p.z = from[1] + (-2.5 - from[1]) * t; }).then(() => person.face('up'))); play('rise'); skyTo('dawn', 3); } }, { hold: 2 });
  await tell(15, 16, { '我就應允他': 'chime', '急難中': () => { bolt(CENTRE - (P2() ? 3.4 : 8), { z: -10 }); play('thunder'); }, '與他同在': () => { bg(light.to(1.1, 1.6)); play('light'); }, '使他尊貴': 'horn', '足享長壽': () => { bg(daysGoBy([SKY.noon, { ...SKY.dusk, stars: 0.3 }, SKY.night, SKY.dawn, SKY.gold], 0.6)); play('chime'); later(1.6, () => { person.kind = 'elder'; person.garb = 'wool'; person.look('up', false); glint(person.p.x, person.p.y + 1.2, -2.2, '#ffe2a0', 20); }); }, '我的救恩顯明': () => { flock('dove', 6, { y: 8, z: -8 }); petals(24, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [inTheShadowOfTheAlmighty, underHisWings, noFearOfTheNight, theirHandsWillHoldYou, setOnHigh];
