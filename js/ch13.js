// 詩篇第十三篇：四次「要到幾時」，月亮圓了又缺；最後唱起歌來
import { P2, bg, flock, glint, petals, play, refs } from './kit.js';
import { sunrise } from './psalmland.js';
import { moonPhases, shades, skyTo, tears, tune } from './psalmthings.js';
import { tremble } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { dance } from './choir.js';

const CENTRE = 10.4;

async function howLong() {
  openGround({ ...SKY.deepnight, stars: 1.1, place: 'negev' }, { mood: 'grief', hill: 1, grass: 110, trees: [[-7, -5.6, 'olive'], [24, -5.8, 'rock:3']] }); refs.sky.u.moonOn.value = 0; const man = cast('大衛', CENTRE, { z: -0.7 }), moon = moonPhases(CENTRE + (P2() ? 2 : 5), P2() ? 9.4 : 6.6), foe = shades([['prince', CENTRE + (P2() ? 3.4 : 5.4), -3.2, 'purple', 1.2]], { hidden: true })[0]; man.face('sit'); await arrive(CENTRE, '走到大衛身邊', { up: [5, 4] });
  await tell(1, 2, { '你忘記我': () => { bg(moon.pass(1, 0.3)); man.face('glum'); }, '要到永遠嗎': 'low', '你掩面不顧我': () => { bg(moon.pass(1, 0.28)); play('wind'); }, '終日愁苦': () => { bg(moon.pass(1, 0.24)); tears(man, 4); }, '升高壓制我': () => { bg(foe.a.birth(1.2)); foe.face('down'); play('low'); bg(moon.pass(1, 0.24)); } }, { hold: 1.4 });
  await tell(3, 4, { '求你看顧我': () => { man.face('pray'); play('harp'); }, '眼目光明': () => { glint(CENTRE, 2.4, -0.5, '#ffe2a0', 20); play('light'); }, '沉睡至死': 'low', '我勝了他': 'say3', '搖動的時候': () => { tremble([man], 0.08); play('heart'); } }, { endHold: 2.6 }); await close();
}

async function iWillSing() {
  openGround({ ...SKY.night, stars: 0.4, place: 'orchard' }, { mood: 'psalm', hill: 0.7, grass: 640, flowers: 0.6, trees: [[-9, -5.6, 'fig'], [25, -5.6, 'olive']] }); const man = cast('大衛', CENTRE, { z: -0.6, scale: 1.06 }); man.face('up'); await arrive(CENTRE, '走進快天亮的果園');
  await tell(5, 6, { '倚靠你的慈愛': () => { skyTo('dawn', 3); sunrise(5); play('light'); }, '救恩快樂': () => { man.face('pray'); play('bird'); petals(20, CENTRE, 14); }, '歌唱': () => { holding(man, 'lyre', { dx: 0.42, dy: 0.6, scale: 0.6 }); man.face('down'); dance([man], 0.12); tune([0, 2, 4, 7, 5, 4, 2, 4, 7, 9], 0.22); skyTo('gold', 4); }, '厚恩待我': () => { flock('dove', 6, { y: P2() ? 7 : 5.4, z: -6 }); play('chime'); petals(30, CENTRE, 16); } }, { endHold: 5.4 }); await close(1.8);
}

export const SCENES = [howLong, iWillSing];
