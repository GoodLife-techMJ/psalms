// 詩篇第七十五篇：我曾立了地的柱子；不要把你們的角高舉
import { Actor, Beast, P2, bg, flock, glint, later, people, petals, play, tween, vanish } from './kit.js';
import { stirDust } from './psalmland.js';
import { heightOf, poses, shades, skyTo, tune } from './psalmthings.js';
import { israelites, tremble } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function pillarsOfTheEarth() {
  // 地搖動的時候，一根一根的光柱從地裡立起來撐住
  openGround({ ...SKY.gold, place: 'canaan' }, { mood: 'psalm', hill: 0.8, grass: 460, flowers: 0.4, trees: [[-10, -6, 'olive'], [29, -6, 'cypress']] }); const pillars = (P2() ? [-3.4, -1.1, 1.1, 3.4] : [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5]).map(dx => { const pillar = new Actor('bronzepillar', CENTRE + dx, -3.8, { scale: P2() ? 0.6 : 0.78, sink: 0, shadow: false }); pillar.u.uLit.value = 0.3; pillar.home = pillar.p.y; pillar.p.y = pillar.home - 14; pillar.mesh.visible = false; return pillar; }), folk = israelites(P2() ? 5 : 8, CENTRE - (P2() ? 2.2 : 4), { z: -0.9, spacing: 1.12 }); poses(folk, 'up'); await arrive(CENTRE, '走到稱謝的人中間', { up: [4.6, 3.7] });
  await tell(1, 1, { '（亞薩的詩歌': 'harp', '我們稱謝你，我們稱謝你': () => { cheer(folk, CENTRE); tune([0, 2, 4, 5, 7]); }, '你的名相近': () => { const light = heaven(CENTRE, { z: -4.6, rest: 0.001, width: 1.2 }); bg(light.to(0.7, 2)); play('light'); }, '奇妙的作為': 'chime' });
  await tell(2, 3, { '所定的日期': 'horn', '都消化了': () => { quake(0.24, 3); play('rumble'); tremble(folk, 0.12); poses(folk, 'bow'); }, '地的柱子': () => { pillars.forEach((pillar, index) => later(index * 0.24, () => { pillar.mesh.visible = true; play('thud'); stirDust(pillar.p.x, 14, 1.6); bg(tween(1.3, t => { pillar.p.y = pillar.home - 14 * (1 - t) * (1 - t); })); })); later(1.6, () => poses(folk, 'up')); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function liftNotUpYourHorn() {
  // 兩隻公山羊頂角；高處的人降下來，低處的人升上去
  openGround({ ...SKY.harvest, place: 'moabhills' }, { mood: 'hold', hill: 1.2, grass: 360, trees: [[-10, -6, 'oak'], [29, -6, 'rock:2']] }); const rams = [-1, 1].map(side => { const ram = new Beast('ram', CENTRE + side * (P2() ? 1.9 : 2.6), -1.8, { s: 1.15, sp: 3, flip: side > 0 }); ram.t = 999; return ram; }), proud = shades([['prince', CENTRE + (P2() ? 3 : 5), -2.2, 'purple', 1.06]], { colour: '#b0a4c0' })[0], lowly = people([['reaper', CENTRE - (P2() ? 3 : 5), -2.2, 'coat']])[0], up = heightOf(proud, 3.4), down = heightOf(lowly, 0.78); proud.face('side', true); lowly.face('side'); await arrive(CENTRE, '走到山羊頂角的地方', { up: [4.2, 3.4] });
  const butt = times => { for (let i = 0; i < times; i++) later(i * 1.1, () => { rams.forEach((ram, index) => { const side = index ? 1 : -1, home = CENTRE + side * (P2() ? 1.9 : 2.6); bg(tween(0.35, t => { ram.p.x = home - side * t * t * (P2() ? 1.1 : 1.7); }).then(() => { play('crack'); glint(CENTRE, 1.7, -1.6, '#ffe0a0', 10); return tween(0.5, t => { ram.p.x = home - side * (1 - t) * (P2() ? 1.1 : 1.7); }); })); }); }); };
  await tell(4, 5, { '不要行事狂傲': () => { butt(2); }, '不要舉角': () => { butt(2); play('drum'); }, '把你們的角高舉': () => { proud.face('up'); play('say5'); }, '挺著頸項說話': 'say3' }, { hold: 1 });
  await tell(6, 7, { '非從東': () => { play('wind'); proud.face('side'); }, '非從西': () => { proud.face('side', true); }, '從南而來': () => { proud.face('down'); }, '惟有　神斷定': () => { const light = heaven(CENTRE, { z: -3.6, rest: 0.001, width: 1.1 }); bg(light.to(1, 1.6)); play('light'); play('horn'); }, '使這人降卑': () => { up.to(0.78, 2.4); play('low'); }, '使那人升高': () => { down.to(3.4, 2.4); play('rise'); lowly.face('up'); later(2.2, () => { glint(lowly.p.x, 5, -2, '#ffe2a0', 34); play('chime'); }); } }, { hold: 3, endHold: 3.4 }); await close();
}

async function theCupInHisHand() {
  // 天上一個大杯慢慢傾斜；末了義人的角舉起來
  openGround({ ...SKY.dusk, stars: 0.4, place: 'jezreel' }, { mood: 'war', hill: 0.8, grass: 460, trees: [[-10, -6, 'olive'], [29, -6, 'fig']], sun: null }); const cup = new Actor('greatcup', CENTRE + (P2() ? 0.6 : 1), -4.6, { y: P2() ? 6 : 4.8, scale: P2() ? 0.62 : 0.74, sink: 0, shadow: false, birth: 0.001 }), wicked = shades((P2() ? [1.4, 2.4, 3.4] : [2, 3.3, 4.6, 5.9]).map((dx, index) => [['prince', 'officer', 'merchant', 'counsellor'][index], CENTRE + dx, -1.3 - index % 2 * 0.4, ['purple', 'iron', 'crimson', 'plum'][index]]), { colour: '#847c9c' }), man = cast('亞薩', CENTRE - (P2() ? 1.8 : 2.8), { z: -0.7 }), light = heaven(cup.p.x, { z: -5, rest: 0.001, width: 1 }); cup.u.uLit.value = 0.6; poses(wicked, 'down'); man.face('up'); await arrive(CENTRE, '走到亞薩身邊', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(8, 8, { '手裡有杯': () => { bg(cup.birth(1.2)); bg(light.to(0.7, 2)); play('light'); poses(wicked, 'up'); }, '其中的酒起沫': () => { glint(cup.p.x, cup.p.y + 4, -4.2, '#ffc0d0', 24); play('splash'); }, '他倒出來': () => { bg(tween(1.6, t => { cup.mesh.rotation.z = -t * 0.9; })); play('low'); for (let i = 0; i < 16; i++) later(1 + i * 0.12, () => glint(cup.p.x + 1.6 + i * 0.06, cup.p.y + 1.6 - i * 0.24, -3, '#c84870', 4)); }, '而且喝盡': () => { poses(wicked, 'bow'); play('thud'); quake(0.1, 1); } }, { hold: 2 });
  await tell(9, 9, { '我要宣揚': () => { play('horn'); skyTo('dawn', 5); bg(tween(1.4, t => { cup.u.uBirth.value = Math.max(0.001, 1 - t); })); }, '歌頌雅各的': () => { man.face('harp'); tune([0, 2, 4, 5, 7, 9]); } });
  await tell(10, 10, { '我要砍斷': () => { bg(Promise.all([...wicked].map(person => vanish(person, 2)))); play('crack'); }, '義人的角必被高舉': () => { const horn = new Actor('shofar', CENTRE, -2, { y: 1.4, scale: 1.4, sink: 0, shadow: false, birth: 0.001 }), from = 1.4; horn.u.uLit.value = 0.8; bg(horn.birth(0.6)); bg(tween(3, t => { horn.p.y = from + t * (P2() ? 4.4 : 3); })); play('horn'); later(2.4, () => { glint(CENTRE, P2() ? 6.6 : 5.2, -1.8, '#ffe08a', 50); flock('dove', 6, { y: 8, z: -8 }); petals(28, CENTRE, 16); tune([4, 7, 9, 12]); }); man.face('up'); } }, { hold: 3.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [pillarsOfTheEarth, liftNotUpYourHorn, theCupInHisHand];
