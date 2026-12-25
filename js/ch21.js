// 詩篇第二十一篇：王因上帝的能力歡喜；精金的冠冕戴在他頭上
import { Actor, P2, bg, fire, glint, later, lerp, people, petals, play, tween, tweenEnv } from './kit.js';
import { sunrise } from './psalmland.js';
import { leaveTo, lineUp, poses, shades, skyTo, tune } from './psalmthings.js';
import { israelites } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, recast } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { cedarHall } from './citadel.js';

const CENTRE = 10.4;

async function crownOfPureGold() {
  const hall = cedarHall({ throne: CENTRE + 0.4, mood: 'light' }), king = cast('大衛', CENTRE + 0.4, { z: -1.7, scale: 1.1 }), court = people([['zadok', CENTRE - (P2() ? 1.8 : 2.6), -1.2, 'linen'], ['nathan', CENTRE + (P2() ? 2.6 : 3.6), -1.2, 'wool'], ['levite', CENTRE - (P2() ? 3 : 4.4), -0.9, 'linen'], ['elder', CENTRE + (P2() ? 3.7 : 5.2), -0.8, 'wool']]), light = heaven(CENTRE + 0.4, { z: -2.8, rest: 0.2, width: 0.6 }); void hall; king.face('down'); court.forEach((person, index) => person.face('side', index === 1 || index === 3)); await arrive(CENTRE, '走進王宮');
  await tell(1, 2, { '因你的能力歡喜': () => { king.face('up'); play('horn'); }, '快樂何其大': () => tune(), '已經賜給他': 'chime', '未嘗不應允': () => { bg(light.to(0.7, 2)); play('light'); } }, { endHold: 1.4 });
  await tell(3, 4, { '以美福迎接他': () => { petals(24, CENTRE, 12); poses(court, 'up'); }, '精金的冠冕': () => { const crown = new Actor('goldcrown', king.p.x, -1.5, { y: P2() ? 8 : 6.4, scale: 0.5, sink: 0, shadow: false }); bg(tween(2.2, t => { crown.p.y = lerp(P2() ? 8 : 6.4, 2.75, t); }).then(() => { crown.remove(); recast(king, '大衛王'); glint(king.p.x, 3, -1.4, '#ffe08a', 40); play('chime'); play('horn'); })); }, '戴在他頭上': 'light', '他向你求壽': () => { king.face('pray'); play('harp'); }, '直到永遠': 'chime' }, { hold: 1.6 });
  await tell(5, 7, { '大有榮耀': () => { light.pulse(1.2); }, '尊榮威嚴': 'horn', '洪福': () => { poses(court, 'pray'); play('harp'); }, '歡喜快樂': () => { petals(24, CENTRE, 12); tune(); }, '必不搖動': () => { king.face('down'); play('chime'); } }, { endHold: 3 }); await close();
}

async function weWillSingOfYourPower() {
  openGround({ ...SKY.night, stars: 0.4, place: 'gerar' }, { mood: 'war', hill: 0.6, grass: 260, trees: [[-9, -5.8, 'palm'], [28, -5.8, 'palm']] }); const plotters = shades([['prince', CENTRE - 1.6, -1.3, 'purple'], ['counsellor', CENTRE - 0.4, -1.7], ['officer', CENTRE + 0.9, -1.4], ['officer', CENTRE + 2, -1.8]]), light = heaven(CENTRE, { z: -5, rest: 0.001, width: 0.9 }), wall = Array.from({ length: P2() ? 5 : 8 }, (_, index) => fire(CENTRE + (index - (P2() ? 2 : 3.5)) * (P2() ? 2.2 : 2.6), -4.4, 0.8, 1.5, 0)); plotters.forEach((person, index) => person.face('side', index > 1)); await arrive(CENTRE, '走到暗中商量的人旁邊');
  await tell(8, 10, { '搜出你的一切仇敵': () => { bg(light.to(0.8, 1.6)); play('light'); poses(plotters, 'up'); }, '那些恨你的人': 'low', '炎熱的火爐': () => { wall.forEach((flame, index) => later(index * 0.12, () => bg(tween(1.2, t => { flame.k = t; })))); play('fire'); bg(tweenEnv({ ...SKY.blaze }, 2)); }, '吞滅他們': 'thunder', '燒盡了': 'crackle', '滅絕他們的後裔': () => { wall.forEach(flame => bg(tween(2, t => { flame.k = 1 - t; }))); play('wind'); } });
  await tell(11, 12, { '有意加害': 'say2', '卻不能做成': () => { poses(plotters, 'glum'); play('thud'); }, '轉背逃跑': () => { leaveTo(plotters, 14, 4); play('horn'); }, '搭箭在弦': 'creak' }, { endHold: 0.8 });
  await tell(13, 13, { '顯為至高': () => { bg(light.to(1.1, 2)); skyTo('dawn', 3); sunrise(5); play('horn'); }, '我們就唱詩': () => { const crowd = israelites(P2() ? 6 : 9, CENTRE + 13, { z: -0.6 }); lineUp(crowd, CENTRE + 0.6, P2() ? 1.4 : 1.4); later(4, () => cheer(crowd, CENTRE)); }, '歌頌你的大能': () => { skyTo('glory', 3); tune(); } }, { endHold: 5.4 }); await close(1.8);
}

export const SCENES = [crownOfPureGold, weWillSingOfYourPower];
