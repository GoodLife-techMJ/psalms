// 詩篇第一百三十篇（上行之詩）：我從深處向你求告；勝於守夜的，等候天亮
import { Actor, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { sunrise } from './psalmland.js';
import { skyTo, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cheer } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { gateTower } from './citadel.js';
import { torchFor } from './battle.js';

const CENTRE = 10.4;

async function outOfTheDepths() {
  // 很深的洞裡，一個人抬頭喊；頭頂只有一點點亮；一卷很長的帳，一碰到光就捲起來不見了
  insideTheCave({ mouth: CENTRE + 40, x1: CENTRE + 30, mood: 'deep', light: 0.36 }); const caller = people([['man', CENTRE - (P2() ? 0.4 : 0.2), -0.8, 'dim']])[0], light = heaven(CENTRE + 0.4, { z: -2.4, rest: 0.16, width: 1.2 }); caller.face('glum'); await arrive(CENTRE, '走到很深的地方', { up: [4.4, 3.6] });
  await tell(1, 2, { '（上行': 'harp', '從深處': () => { caller.face('up'); play('breath'); play('say2'); later(0.9, () => play('low')); }, '求你聽我': () => { bg(light.to(0.4, 1.6)); play('light'); }, '懇求的聲音': () => { caller.face('pray'); play('heart'); } }, { hold: 0.8 });
  const roll = new Actor('openscroll', CENTRE + (P2() ? 2.6 : 3.4), -1.2, { y: 1.1, scale: P2() ? 0.5 : 0.62, sink: 0, shadow: false, birth: 0.001 });
  await tell(3, 4, { '究察罪孽': () => { bg(roll.birth(1)); play('scribble'); caller.face('bow'); }, '誰能站得住': 'low', '赦免之恩': () => { bg(light.to(1, 2)); play('light'); play('chime'); glint(roll.p.x, 1.6, -1, '#fff4c8', 50); bg(tween(1.8, t => { roll.mesh.scale.y = Math.max(0.03, 1 - t); roll.mat.transparent = true; roll.mat.opacity = 1 - t; }).then(() => { roll.mesh.visible = false; })); }, '叫人敬畏你': () => { caller.face('up'); tune([0, 2, 4, 7]); } }, { hold: 2, endHold: 1 }); await close();
}

async function moreThanWatchmenForTheMorning() {
  // 城牆上，守夜的人一直看著東邊；經文說了兩次「等候天亮」，第二次說完，天真的亮了
  gateTower({ ...SKY.deepnight, stars: 1.6 }, { centre: CENTRE, mood: 'still' }); const guards = people((P2() ? [1.6, 3] : [2.4, 4.6, 6.6]).map((dx, index) => [['soldier', 'youth', 'soldier'][index], CENTRE + dx, -0.8, ['iron', 'moss', 'iron'][index]])), waiter = people([['man', CENTRE - (P2() ? 1 : 1.2), -0.6, 'ochre']])[0]; torchFor(guards[0]); guards.forEach(person => person.face('side')); waiter.face('up'); await arrive(CENTRE, '走上夜裡的城樓', { up: [4.4, 3.6] });
  await tell(5, 6, { '我等候耶和華': () => { play('heart'); play('harp'); }, '仰望他的話': () => { play('star'); }, '勝於守夜的': () => { guards.forEach(person => person.face('up')); play('breath'); skyTo('night', 2, { stars: 1.2 }); } }, { hold: 2.4 });
  await tell(7, 8, { '你當仰望': () => { skyTo('dawn', 3); sunrise(4); play('light'); play('rise'); waiter.face('up'); }, '豐盛的救恩': () => { petals(20, CENTRE, 16); play('chime'); tune([0, 2, 4]); }, '一切的罪孽': () => { cheer([waiter, ...guards], CENTRE); flock('dove', 7, { y: 8, z: -8 }); play('horn'); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [outOfTheDepths, moreThanWatchmenForTheMorning];
