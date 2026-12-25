// 詩篇第一百二十篇（上行之詩）：我願和睦，但我發言，他們就要爭戰
import { Actor, P2, bg, fire, glint, later, play, tween } from './kit.js';
import { poses, shades, skyTo, tune, volley } from './psalmthings.js';
import { household } from './psalmroads.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { openGround } from './kingdom.js';

const CENTRE = 10.4;

async function tooLongAmongTheTentsOfKedar() {
  // 黑帳棚中間，一家人住得不平安；尖的話像箭，像炭火；最後，他們把東西放上驢，走上那條往高處的路
  openGround({ ...SKY.dusk, stars: 0.2, place: 'haran' }, { mood: 'grief', hill: 0.6, grass: 90, trees: [[-10, -6, 'rock:1'], [29, -6, 'broomtree']], sun: null }); (P2() ? [-3.2, 3.2] : [-7, -2, 4, 8.4]).forEach((dx, index) => new Actor('goattent', CENTRE + dx, -3.4 - index % 2 * 0.8, { scale: P2() ? 0.5 : 0.6 })); const family = household(CENTRE - (P2() ? 2.2 : 3), { donkey: false, spacing: P2() ? 0.94 : 1.1 }), hosts = shades((P2() ? [2.8, 3.8] : [4, 5.2, 6.4]).map((dx, index) => [['man', 'soldier', 'merchant'][index], CENTRE + dx, -1.1, ['dim', 'iron', 'plum'][index]])); hosts.forEach(person => person.face('side', true)); poses(family, 'glum'); await arrive(CENTRE, '走到黑帳棚中間的一家人旁邊');
  await tell(1, 2, { '（上行': 'harp', '在急難中求告': () => { family.grandfather.face('pray'); play('breath'); }, '他就應允我': () => { play('light'); glint(family.grandfather.p.x, 2.2, -0.4, '#ffe2a0', 24); }, '說謊的嘴唇': () => { hosts.forEach((person, index) => later(index * 0.3, () => play('say' + (3 + index)))); }, '詭詐的舌頭': 'low' }, { hold: 0.6 });
  await tell(3, 4, { '要給你甚麼': () => { family.father.face('side'); play('say1'); }, '利箭': () => { volley([CENTRE + (P2() ? 3 : 5), 2.4, -1.6], [CENTRE - (P2() ? 5 : 11), 3.2, -2], 3); play('wind'); }, '炭火': () => { const coals = fire(CENTRE + (P2() ? 1.9 : 2.8), -1, 0.7, 0.9, 0); bg(tween(0.8, t => { coals.k = t; })); play('fire'); } }, { hold: 0.8 });
  await tell(5, 6, { '有禍了': () => { poses(family, 'glum'); play('low'); }, '許久同住': () => { hosts.forEach(person => person.face('up')); play('drum'); } }, { hold: 0.6 });
  await tell(7, 7, { '我願和睦': () => { family.father.face('up'); play('harp'); tune([0, 2, 4]); }, '他們就要爭戰': () => { play('clang'); tremble(hosts, 0.06); later(1.4, () => { play('step'); family.forEach(person => bg(walkTo(person, person.p.x + (P2() ? 13 : 20), 0.3))); hosts.forEach(person => person.face('side', true)); skyTo('dawn', 5); later(1, () => play('light')); }); } }, { hold: 5, endHold: 5 }); await close(1.8);
}

export const SCENES = [tooLongAmongTheTentsOfKedar];
