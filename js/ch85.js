// 詩篇第八十五篇：慈愛和誠實彼此相遇；公義和平安彼此相親
import { Actor, P2, bg, flock, later, people, petals, play } from './kit.js';
import { way } from './psalmland.js';
import { lineUp, poses, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { israelites } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { cheer, openGround, rainfall } from './kingdom.js';

const CENTRE = 10.4;

async function youRestoredJacob() {
  // 被擄的人回來；有人用一件衣服遮蓋他們；天邊的烏雲收起來
  openGround({ ...SKY.storm, place: 'gilead' }, { mood: 'hold', hill: 1, grass: 560, flowers: 0.5, trees: [[-10, -6, 'oak'], [29, -6, 'cypress']], sun: null }); const home = people((P2() ? [2.2, 3.3] : [3.6, 4.8, 6]).map((dx, index) => [['elder', 'mother', 'girl'][index], CENTRE + dx, -0.8, ['wool', 'teal', 'rose'][index], index === 2 ? 0.74 : 1])), back = people((P2() ? [0, 1.1, 2.2, 3.3] : [0, 1.2, 2.4, 3.6, 4.8]).map((dx, index) => [['father', 'youth', 'widow', 'boy', 'man'][index], CENTRE - 15 + dx, -0.8, ['sack', 'ash', 'dim', 'clay', 'sack'][index], index === 3 ? 0.72 : 1]), { sp: 2.6 }); home.forEach(person => person.face('side', true)); new Actor('tent:2', CENTRE + (P2() ? 3.4 : 6.6), -3.2, { scale: 0.8 }); await arrive(CENTRE, '走到等著的人旁邊');
  await tell(1, 1, { '（可拉後裔的詩': 'harp', '向你的地施恩': () => { play('rain'); play('chime'); }, '救回被擄的雅各': () => { lineUp(back, CENTRE - (P2() ? 1 : 1.4), P2() ? 1 : 1.16, { then: 'side' }); play('step'); play('horn'); later(2.8, () => { poses(home, 'up'); cheer(home, CENTRE); }); } }, { hold: 2 });
  await tell(2, 3, { '赦免了你百姓': () => { poses(back, 'bow'); play('low'); }, '遮蓋了他們': () => { const light = heaven(CENTRE - (P2() ? 1 : 1.4), { z: -2.4, rest: 0.001, width: 1.4 }); bg(light.to(0.8, 2)); play('light'); play('heart'); }, '收轉了所發的忿怒': () => { skyTo('morning', 2); poses(back, 'up'); play('wind'); }, '猛烈的怒氣': () => { petals(20, CENTRE, 16); tune([0, 2, 4, 5]); } }, { hold: 1.6, endHold: 3 }); await close();
}

async function willYouNotReviveUs() {
  // 又一代人在枯黃的地上禱告；一滴一滴的雨，花慢慢醒來
  openGround({ ...SKY.dust, place: 'drycanaan' }, { mood: 'grief', hill: 0.9, grass: 300, trees: [[-10, -6, 'olive'], [29, -6, 'olive']], sun: null }); const folk = israelites(P2() ? 4 : 6, CENTRE - (P2() ? 1.8 : 2.8), { z: -0.9, spacing: 1.16 }), tufts = Array.from({ length: P2() ? 9 : 18 }, (_, index) => new Actor('meadowtuft:' + (1 + index % 4), CENTRE - (P2() ? 4.4 : 8.6) + index * (P2() ? 1.1 : 1.02), [-3.4, -2.3, -1.6, 0.2][index % 4], { scale: 0.8, sway: 0.03, birth: 0.001 })), rain = rainfall(); poses(folk, 'pray'); await arrive(CENTRE, '走到禱告的人旁邊');
  await tell(4, 5, { '使我們回轉': 'harp', '向我們止息': 'breath', '到永遠嗎': () => { poses(folk, 'glum'); play('low'); }, '延留到萬代': 'wind' }, { hold: 1 });
  await tell(6, 7, { '將我們救活': () => { bg(rain.fall(0.5, 1.6)); play('rain'); poses(folk, 'up'); }, '靠你歡喜': () => { tufts.forEach((tuft, index) => later(index * 0.16, () => { bg(tuft.birth(0.6)); if (index % 4 === 0) play('pop'); })); }, '得見你的慈愛': () => { bg(rain.fall(0, 2)); skyTo('dawn', 4); play('light'); }, '賜給我們': () => { cheer(folk, CENTRE); tune([0, 2, 4, 7]); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function righteousnessAndPeaceMeet() {
  // 四顆光：慈愛和誠實從兩頭走來相遇，公義和平安靠在一起；地裡長出花，天上照下光，最後成了一條路
  openGround({ ...SKY.dawn, place: 'goodland' }, { mood: 'psalm', hill: 0.9, grass: 700, flowers: 0.6, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); const wide = P2() ? 3.8 : 7.6, low = P2() ? 3.4 : 3, high = P2() ? 5.6 : 4.8, mercy = orbOfLight(CENTRE - wide, low, -1.4, { colour: 'rose' }), truth = orbOfLight(CENTRE + wide, low, -1.4, { colour: 'green' }), justice = orbOfLight(CENTRE - wide, high, -1.8, { colour: 'gold' }), peace = orbOfLight(CENTRE + wide, high, -1.8, { colour: 'blue' }), folk = people((P2() ? [-1.8, -0.6, 0.6, 1.8] : [-3, -1.8, -0.6, 0.6, 1.8, 3]).map((dx, index) => [['elder', 'mother', 'boy', 'father', 'maid', 'youth'][index], CENTRE + dx, -0.6, ['wool', 'teal', 'clay', 'ochre', 'rose', 'moss'][index], index === 2 ? 0.72 : 1])); poses(folk, 'down'); await arrive(CENTRE, '走到聽的人中間', { up: [4.6, 3.8], reach: [6.5, 11.4, 9.6] });
  await tell(8, 9, { '我要聽': () => { poses(folk, 'up'); play('breath'); }, '將平安賜給': 'heart', '不可再轉去': 'low', '誠然與敬畏他的人相近': () => { [mercy, truth, justice, peace].forEach((orb, index) => later(index * 0.4, () => { bg(orb.show(0.8)); play('star'); })); }, '住在我們的地上': 'light' }, { hold: 1 });
  await tell(10, 10, { '慈愛和誠實': () => { bg(mercy.go(CENTRE - 0.5, low, 2)); bg(truth.go(CENTRE + 0.5, low, 2).then(() => { mercy.burst(40); truth.burst(40); })); play('flute'); }, '公義和平安': () => { bg(justice.go(CENTRE - 0.44, high, 2)); bg(peace.go(CENTRE + 0.44, high, 2).then(() => { justice.burst(40); peace.burst(40); tune([0, 4, 7]); })); play('flute'); } }, { hold: 2.6 });
  await tell(11, 12, { '誠實從地而生': () => { bg(truth.go(CENTRE + 0.5, 0.6, 1.4).then(() => { for (let i = 0; i < (P2() ? 8 : 16); i++) later(i * 0.1, () => { const tuft = new Actor('meadowtuft:' + (1 + i % 4), CENTRE + (i % 2 ? 1 : -1) * (0.6 + Math.floor(i / 2) * (P2() ? 1 : 1.04)), -1.8 + i % 3 * 0.3, { scale: 0.9, sway: 0.03, birth: 0.001 }); bg(tuft.birth(0.6)); if (i % 3 === 0) play('pop'); }); })); }, '公義從天而現': () => { const light = heaven(CENTRE, { z: -3.4, rest: 0.001, width: 1.3 }); bg(justice.go(CENTRE, high + 2.4, 1.6)); bg(light.to(1, 2)); play('light'); play('horn'); }, '多出土產': () => { folk.forEach((person, index) => index % 2 === 0 && holding(person, ['sheaf', 'basketwide', 'cluster'][index / 2 % 3], { dx: 0.32, dy: 0.5, scale: 0.5 })); play('chime'); } }, { hold: 2 });
  await tell(13, 13, { '行在他面前': () => { const road = way(t => [CENTRE - 14 + t * 28, 0.5 + Math.sin(t * 5) * 0.2], { wide: 1.4, shown: 0 }); bg(justice.go(CENTRE - wide, 2, 1.4).then(() => { bg(justice.go(CENTRE + wide, 2, 4)); return road.unroll(1, 4); })); play('horn'); }, '可走的路': () => { cheer(folk, CENTRE); petals(30, CENTRE, 18); flock('dove', 6, { y: 8, z: -8 }); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 3.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [youRestoredJacob, willYouNotReviveUs, righteousnessAndPeaceMeet];
