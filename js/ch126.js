// 詩篇第一百二十六篇（上行之詩）：流淚撒種的，必歡呼收割
import { P2, bg, glint, later, people, petals, play } from './kit.js';
import { sunrise, way, zionAfar } from './psalmland.js';
import { lineUp, poses, skyTo, tears, tune } from './psalmthings.js';
import { furrows } from './psalmstage.js';
import { growUp } from './psalmseasons.js';
import { household } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { holding } from './actors.js';
import { wheatRows } from './land.js';
import { cheer, openGround } from './kingdom.js';
import { pilgrims } from './sanctuary.js';

const CENTRE = 10.4;

async function likeThoseWhoDream() {
  // 天還沒亮，回家的隊伍走過來，像在做夢；看見錫安亮起來，大家笑出聲音；路旁的外邦人也說：他們的神真的為他們行了大事
  openGround({ ...SKY.night, stars: 1.2, place: 'highland' }, { mood: 'still', hill: 1, grass: 520, flowers: 0.4, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']], sun: null }); const zion = zionAfar(CENTRE + (P2() ? 0.6 : 2), -14, { y: 0.9, scale: P2() ? 0.5 : 0.7 }), line = pilgrims(P2() ? 5 : 8, CENTRE - 13, { z: -0.7, spacing: 1.14, speed: 2.4 }), watchers = people((P2() ? [3.7] : [6, 7.2]).map((dx, index) => [['egyptw', 'merchant'][index], CENTRE + dx, -1.4, ['linen', 'plum'][index]])); watchers.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到夜裡的路旁');
  await tell(1, 1, { '（上行': 'harp', '帶回錫安': () => { lineUp(line, CENTRE - (P2() ? 0.6 : 0.2), 1.12, { then: 'up' }); play('step'); }, '做夢的人': () => { zion.shine(2); play('light'); play('star'); tune([4, 7, 9]); } }, { hold: 1.2 });
  await tell(2, 3, { '滿口喜笑': () => { skyTo('dawn', 2.4); cheer(line, CENTRE); play('drum'); }, '外邦中就有人說': () => { watchers.forEach(person => person.face('up')); play('say2'); }, '行了大事！': 'horn', '果然為我們': () => { sunrise(3); play('heart'); }, '我們就歡喜': () => { cheer(line, CENTRE); petals(24, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.2, endHold: 1 }); await close();
}

async function thoseWhoSowInTears() {
  // 乾的河床忽然有水；一個人流著淚把種子撒下去；田長起來了，他抱著禾捆笑著回來
  openGround({ ...SKY.dust, place: 'negev' }, { mood: 'grief', hill: 0.8, grass: 60, trees: [[-10, -6, 'broomtree'], [29, -6, 'rock:1']] }); const stream = way(t => [CENTRE - 15 + t * 30, 0.4 + Math.sin(t * 10) * 0.5], { wide: 1.4, shown: 0, colour: '#3478a8', gold: '#c8f0ff' }), family = household(CENTRE - (P2() ? 2.2 : 2.8), { spacing: P2() ? 0.96 : 1.14, donkey: false }); poses(family, 'pray'); await arrive(CENTRE, '走到南地的乾河床旁邊');
  await tell(4, 4, { '使我們被擄的人': () => { play('breath'); play('harp'); }, '河水復流': () => { bg(stream.unroll(1, 2.2)); bg(stream.lit(0.6, 2.2)); play('splash'); poses(family, 'up'); } }, { hold: 1.2 });
  const field = await changeScene(() => { openGround({ ...SKY.dusk, stars: 0.1, place: 'negevfield' }, { mood: 'strings', hill: 0.8, grass: 120, trees: [[-10, -6, 'olive'], [29, -6, 'fig']], sun: null }); furrows(CENTRE); const sower = people([['father', CENTRE - (P2() ? 3 : 5), -0.4, 'ochre']], { sp: 1.3 })[0], corn = wheatRows(CENTRE - (P2() ? 5 : 11), CENTRE + (P2() ? 6 : 13), { z: -2.4 }).flat(); holding(sower, 'sack:1', { dx: -0.2, dy: 0.5, scale: 0.46 }); corn.forEach(stalk => { stalk.mesh.visible = false; }); sower.face('glum'); standBy(CENTRE); return { sower, corn }; });
  await tell(5, 5, { '流淚撒種的': () => { bg(walkTo(field.sower, CENTRE + (P2() ? 1.4 : 2.4), -0.4)); tears(field.sower, 5, 7); for (let i = 0; i < 14; i++) later(i * 0.3, () => glint(field.sower.p.x + 0.6, 1.2, -0.2, '#e8c878', 5)); play('step'); play('breath'); }, '歡呼收割': () => { skyTo('harvest', 3); field.corn.forEach((stalk, index) => later(0.4 + index % 12 * 0.12, () => bg(growUp(stalk, 1.6)))); play('rise'); play('light'); } }, { hold: 2.2 });
  const crew = people((P2() ? [2.4] : [4, 5.4]).map((dx, index) => [['mother', 'youth'][index], CENTRE + dx + 11, -0.5, ['teal', 'moss'][index]]), { sp: 3 });
  await tell(6, 6, { '流淚出去': () => { field.sower.face('up'); play('harp'); }, '歡歡樂樂': () => { holding(field.sower, 'sheaf', { dx: 0.36, dy: 0.5, scale: 0.6 }); crew.forEach((person, index) => { holding(person, 'sheaf', { dx: 0.36, dy: 0.5, scale: 0.6 }); bg(walkTo(person, CENTRE + (P2() ? 2.8 : 3.8 + index * 1.3), -0.5).then(() => person.face('up'))); }); play('step'); play('drum'); }, '帶禾捆回來': () => { later(1, () => { cheer([field.sower, ...crew], CENTRE); petals(26, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); play('horn'); }); } }, { hold: 3.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [likeThoseWhoDream, thoseWhoSowInTears];
