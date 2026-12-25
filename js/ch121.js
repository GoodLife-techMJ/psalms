// 詩篇第一百二十一篇（上行之詩）：我要向山舉目；保護以色列的，也不打盹也不睡覺
import { Actor, P2, bg, flock, later, petals, play } from './kit.js';
import { moonByNight, stirDust, sunrise, sunset } from './psalmland.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { household } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { bonfire } from './town.js';
import { openGround } from './kingdom.js';

const CENTRE = 10.4;

async function iLiftUpMyEyesToTheMountains() {
  // 路上，一家人抬頭看山；孩子差一點滑倒，光扶住他；夜裡大家睡了，光還醒著
  openGround({ ...SKY.dawn, place: 'zagros' }, { mood: 'pipe', hill: 1, grass: 420, flowers: 0.4, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']] }); (P2() ? [['nebo', -2.4, 0.42], ['tabor', 2.8, 0.46]] : [['tabor', -7, 0.6], ['nebo', 0.6, 0.74], ['horeb', 8, 0.66]]).forEach(([name, dx, scale]) => new Actor('mountain:' + name, CENTRE + dx, -13, { scale, shadow: false })); const family = household(CENTRE - (P2() ? 2.2 : 2.4), { spacing: P2() ? 0.98 : 1.2 }), light = heaven(CENTRE + (P2() ? 0.9 : 1.2), { z: -2.4, rest: 0.001, width: 0.9 }); await arrive(CENTRE, '在山路上追上一家人', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(1, 2, { '（上行': 'harp', '向山舉目': () => { poses(family, 'up'); play('horn'); }, '從何而來': () => { family.son.face('side', true); play('say2'); }, '造天地的耶和華': () => { family.grandfather.face('pray'); sunrise(3); play('light'); tune([0, 2, 4, 7]); } }, { hold: 0.8 });
  await tell(3, 3, { '腳搖動': () => { family.son.face('bow'); stirDust(family.son.p.x, 14, 2); play('thud'); bg(light.to(0.9, 1)); play('light'); later(1.2, () => { family.son.face('up'); play('chime'); }); }, '必不打盹': 'heart' }, { hold: 1.4 });
  const camp = await changeScene(() => { openGround({ ...SKY.night, stars: 1.6, place: 'upland' }, { mood: 'still', hill: 0.9, grass: 380, trees: [[-10, -6, 'oak'], [29, -6, 'oak']], sun: null }); const sleepers = household(CENTRE - (P2() ? 2 : 2.8), { donkey: false, spacing: P2() ? 1.1 : 1.5 }); sleepers.forEach(person => person.face('sit')); bonfire(CENTRE + (P2() ? 3.2 : 5), -1.4, 0.5); const beam = heaven(CENTRE, { z: -4, rest: 0.4, width: 1.6 }); standBy(CENTRE, { up: [4.6, 3.8] }); return { sleepers, beam }; });
  await tell(4, 4, { '保護以色列的': () => { bg(camp.beam.to(0.8, 2)); play('light'); }, '也不睡覺': () => { play('star'); tune([4, 2, 0]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function yourShadeAtYourRightHand() {
  // 中午太陽很大，一片雲停在他們上面；夜裡月亮出來；他們出去，他們進來，光一直在右邊
  openGround({ ...SKY.noon, place: 'negev' }, { mood: 'hold', hill: 0.8, grass: 200, trees: [[-10, -6, 'broomtree'], [29, -6, 'rock:1']] }); const family = household(CENTRE - (P2() ? 2.2 : 2.6), { spacing: P2() ? 0.98 : 1.2 }), shade = (P2() ? [-1.6, 1.4] : [-3, 0, 3]).map((dx, index) => new Actor('cloud:' + (1 + index), CENTRE + dx, -1.8, { y: P2() ? 4.8 : 4.2, scale: 0.6, sink: 0, shadow: false, birth: 0.001 })), light = heaven(CENTRE + (P2() ? 2.8 : 4.2), { z: -1, rest: 0.001, width: 0.5 }); poses(family, 'glum'); await arrive(CENTRE, '走到大太陽底下的一家人旁邊');
  await tell(5, 6, { '保護你的是耶和華': () => { bg(light.to(0.8, 2)); play('light'); }, '蔭庇你': () => { shade.forEach((cloud, index) => later(index * 0.2, () => bg(cloud.birth(0.8)))); play('wind'); poses(family, 'up'); }, '太陽必不傷你': 'chime', '夜間': () => { sunset(1); skyTo('night', 2, { stars: 1.4 }); later(1.6, () => moonByNight()); play('star'); } }, { hold: 1.8 });
  await tell(7, 8, { '一切的災害': () => { poses(family, 'pray'); play('heart'); }, '你出你入': () => { skyTo('dawn', 2.4); family.forEach(person => bg(walkTo(person, person.p.x + (P2() ? 0.6 : 1.6), 0.1).then(() => person.face('side')))); play('step'); }, '直到永遠': () => { bg(light.to(1, 2)); poses(family, 'up'); flock('dove', 6, { y: 8, z: -8 }); petals(18, CENTRE, 16); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [iLiftUpMyEyesToTheMountains, yourShadeAtYourRightHand];
