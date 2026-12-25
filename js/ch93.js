// 詩篇第九十三篇：耶和華作王！大水揚起，大水發聲；耶和華在高處大有能力
import { Actor, P2, bg, glint, later, people, petals, play } from './kit.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { skyCurtain } from './psalmseasons.js';
import { israelites } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { goldenHall } from './temple.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function yourThroneIsEstablished() {
  // 大地還在搖的時候，天上的光像衣服披下來；地就站穩了
  openGround({ ...SKY.deepnight, stars: 1.2, place: 'highland' }, { mood: 'still', hill: 1.1, grass: 460, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']] }); const curtain = skyCurtain(CENTRE, { colour: '#c89c58', edge: '#fff0c0', power: 0.46 }), light = heaven(CENTRE, { z: -9, rest: 0.001, width: 1.8 }), seat = new Actor('throne', CENTRE, -9.6, { y: P2() ? 6.4 : 5, scale: P2() ? 0.9 : 1, sink: 0, shadow: false, birth: 0.001 }), folk = israelites(P2() ? 4 : 7, CENTRE - (P2() ? 1.8 : 3.3), { z: -0.8, spacing: 1.14 }); seat.u.uLit.value = 0.3; poses(folk, 'down'); await arrive(CENTRE, '走到夜裡的高地', { up: [5, 4.1], reach: [6.6, 11.6, 10] });
  await tell(1, 1, { '耶和華作王': () => { play('horn'); poses(folk, 'up'); bg(light.to(0.5, 2)); }, '以威嚴為衣': () => { bg(curtain.open(1, 3.4)); play('light'); play('wind'); }, '以能力束腰': () => { play('drum'); tune([0, 4, 7]); }, '世界就堅定': () => { quake(0.16, 1.2); play('rumble'); later(1.4, () => { play('thud'); glint(CENTRE, 1, 0.4, '#ffe2a0', 40); }); } }, { hold: 1.6 });
  await tell(2, 2, { '從太初立定': () => { bg(seat.birth(1.8)); bg(light.to(0.8, 2)); play('chime'); }, '從亙古就有': () => { skyTo('dawn', 5); tune([0, 4, 7, 12]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function theWatersLiftUpTheirVoice() {
  // 大水揚起，一次比一次高；高處的光不動，浪就落下去；最後是安靜的殿
  const sea = greatSea({ ...SKY.storm }, { mood: 'flood', near: -1.2, centre: CENTRE }), light = heaven(CENTRE, { z: -8, rest: 0.2, width: 1.4 }); sea.rise(0.2, 0.3); await arrive(CENTRE, '走到大水邊', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(3, 3, { '大水揚起': () => { sea.rise(0.6, 1.4); play('splash'); play('rumble'); }, '大水發聲': () => { sea.rise(1, 1.4); play('bigsplash'); play('roar'); }, '波浪澎湃': () => { sea.rise(1.4, 1.4); play('bigsplash'); quake(0.16, 2); bolt(CENTRE - (P2() ? 3 : 7), { z: -10 }); play('thunder'); } }, { hold: 1.4 });
  await tell(4, 4, { '在高處大有能力': () => { bg(light.to(0.9, 1.6)); play('light'); play('horn'); }, '勝過諸水': () => { sea.rise(0.5, 2); play('wind'); }, '洋海的大浪': () => { sea.rise(0.04, 2.4); skyTo('dawn', 4); play('breath'); } }, { hold: 1.8 });
  const quiet = await changeScene(() => { goldenHall({ centre: CENTRE, mood: 'psalm', light: 0.9 }); const priests = people([['priest', CENTRE - (P2() ? 1.6 : 2.6), -0.8, 'linen'], ['priestb', CENTRE + (P2() ? 1.6 : 2.6), -0.8, 'linen']]); poses(priests, 'up'); standBy(CENTRE); return { priests }; });
  await tell(5, 5, { '最的確': 'chime', '永稱為聖': () => { poses(quiet.priests, 'bow'); play('light'); tune([0, 4, 7, 12]); }, '是合宜的': () => { poses(quiet.priests, 'pray'); play('heart'); petals(14, CENTRE, 12, ['#ffe8a8', '#fff4d0', '#ffd878']); } }, { hold: 2.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [yourThroneIsEstablished, theWatersLiftUpTheirVoice];
