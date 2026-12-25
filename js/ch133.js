// 詩篇第一百三十三篇（大衛上行之詩）：弟兄和睦同居是何等地善，何等地美
import { Actor, P2, flock, glint, later, people, petals, play } from './kit.js';
import { sunrise, zionAfar } from './psalmland.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { bonfire } from './town.js';
import { anoint, cheer, openGround } from './kingdom.js';
import { templeCourt } from './temple.js';

const CENTRE = 10.4;

async function whenBrothersDwellTogether() {
  // 一圈人圍著火坐在一起；油慢慢流到祭司的衣襟；黑門山的甘露一點一點落到錫安
  openGround({ ...SKY.dusk, stars: 0.6, place: 'steppe' }, { mood: 'rest', hill: 0.9, grass: 560, flowers: 0.5, trees: [[-10, -6, 'acacia'], [29, -6, 'acacia']], sun: null }); bonfire(CENTRE + 0.4, -0.9, 0.8); const brothers = people((P2() ? [-2.3, -1.2, 1.9, 3] : [-3, -1.8, -0.8, 1.7, 2.8, 4]).map((dx, index) => [['man', 'youth', 'father', 'elder', 'man', 'youth'][index], CENTRE + dx, -0.7 - (Math.abs(dx) < 1.4 ? 0.4 : 0), ['ochre', 'moss', 'azure', 'wool', 'clay', 'teal'][index]])); brothers.forEach(person => person.face('side', person.p.x > CENTRE)); await arrive(CENTRE, '走到火堆旁邊');
  await tell(1, 1, { '（大衛上行': 'harp', '弟兄和睦同居': () => { poses(brothers, 'sit'); play('heart'); tune([0, 2, 4]); }, '何等地美': () => { brothers.forEach((person, index) => later(index * 0.15, () => glint(person.p.x, 1.4, -0.4, '#ffe2a0', 8))); play('chime'); } }, { hold: 1.4 });
  const court = await changeScene(() => { templeCourt({ ...SKY.gold }, { stage: 4, centre: CENTRE + 2, altar: null, mood: 'psalm' }); const moses = people([['elder', CENTRE - (P2() ? 0.8 : 1), -0.6, 'wool']])[0], aaron = people([['priest', CENTRE + (P2() ? 0.6 : 0.8), -0.8, 'linen']])[0]; aaron.face('sit'); moses.face('side'); standBy(CENTRE); return { moses, aaron }; });
  await tell(2, 2, { '貴重的油': () => { anoint(court.moses, court.aaron); play('light'); }, '流到他的衣襟': () => { for (let i = 0; i < 12; i++) later(i * 0.14, () => glint(court.aaron.p.x + (i % 3 - 1) * 0.12, 1.7 - i * 0.07, -0.5, '#ffd870', 4)); play('chime'); tune([7, 4, 2, 0]); } }, { hold: 1.6 });
  const dew = await changeScene(() => { openGround({ ...SKY.night, stars: 1.2, place: 'bashan' }, { mood: 'still', hill: 1.2, grass: 700, flowers: 0.8, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']], sun: null }); new Actor('mountain:horeb', CENTRE - (P2() ? 2 : 6), -17, { scale: P2() ? 0.5 : 0.8, shadow: false }); const zion = zionAfar(CENTRE + (P2() ? 1.6 : 4.4), -13, { y: 0.9, scale: P2() ? 0.4 : 0.56 }), together = people((P2() ? [-1.8, -0.7, 0.4, 1.5] : [-2.2, -1, 0.2, 1.4, 2.6]).map((dx, index) => [['man', 'mother', 'youth', 'elder', 'maid'][index], CENTRE + dx, -0.7, ['ochre', 'teal', 'moss', 'wool', 'rose'][index]])); poses(together, 'up'); standBy(CENTRE, { up: [4.6, 3.8], reach: [6.4, 11.4, 9.8] }); return { zion, together }; });
  await tell(3, 3, { '黑門的甘露': () => { for (let i = 0; i < 26; i++) later(i * 0.12, () => glint(CENTRE - (P2() ? 3.6 : 8) + i * (P2() ? 0.28 : 0.6), 6 - i * 0.12, -5, '#c8f0ff', 3)); play('light'); play('rain'); }, '錫安山': () => { dew.zion.shine(2); play('star'); }, '所命定的福': () => { skyTo('dawn', 4); play('horn'); cheer(dew.together, CENTRE); }, '永遠的生命': () => { sunrise(3); petals(28, CENTRE, 18); flock('dove', 6, { y: 8, z: -8 }); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [whenBrothersDwellTogether];
