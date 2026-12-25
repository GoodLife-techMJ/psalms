// 詩篇第一百二十三篇（上行之詩）：坐在天上的主啊，我向你舉目
import { P2, bg, glint, later, people, play } from './kit.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { household } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { ivoryHouse } from './temple.js';

const CENTRE = 10.4;

async function asTheEyesOfServants() {
  // 屋子裡，僕人看著主人的手，使女看著主母的手；一家人走到外面，也這樣抬頭看天
  ivoryHouse({ centre: CENTRE, throne: CENTRE + 40, mood: 'still' }); const pairs = people([['man', CENTRE - (P2() ? 2 : 3), -0.8, 'linen'], ['father', CENTRE - (P2() ? 0.7 : 1.2), -0.8, 'fine'], ['maid', CENTRE + (P2() ? 1.2 : 1.8), -0.8, 'linen'], ['lady', CENTRE + (P2() ? 2.5 : 3.6), -0.8, 'purple']]); pairs[0].face('side'); pairs[1].face('side', true); pairs[2].face('side'); pairs[3].face('side', true); await arrive(CENTRE, '走進大戶人家的屋子');
  await tell(1, 1, { '（上行': 'harp', '我向你舉目': () => { glint(CENTRE, 5, -2, '#ffe2a0', 24); play('chime'); } }, { hold: 0.6 });
  await tell(2, 2, { '望主人的手': () => { pairs[1].face('up'); glint(pairs[1].p.x, 2, -0.5, '#ffe2a0', 14); play('light'); }, '望主母的手': () => { pairs[3].face('up'); glint(pairs[3].p.x, 2, -0.5, '#ffe2a0', 14); play('chime'); }, '也照樣望': () => { play('heart'); }, '憐憫我們': () => { poses(pairs, 'pray'); tune([0, 2, 4]); } }, { hold: 1.2 });
  const outside = await changeScene(() => { openGround({ ...SKY.dusk, stars: 0.8, place: 'moriah' }, { mood: 'strings', hill: 1, grass: 420, trees: [[-10, -6, 'olive'], [29, -6, 'olive']], sun: null }); const family = household(CENTRE - (P2() ? 2.2 : 2.8), { spacing: P2() ? 0.98 : 1.16, donkey: false }), passers = shades((P2() ? [12, 13.2] : [14, 15.2, 16.4]).map((dx, index) => [['merchant', 'prince', 'counsellor'][index], CENTRE + dx, -1.8, ['purple', 'crimson', 'plum'][index]])), light = heaven(CENTRE, { z: -4, rest: 0.001, width: 1.4 }); poses(family, 'glum'); standBy(CENTRE, { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] }); return { family, passers, light }; });
  await tell(3, 4, { '求你憐憫我們': () => { poses(outside.family, 'up'); play('breath'); }, '3:已到極處': () => { outside.passers.forEach(person => bg(walkTo(person, CENTRE - 18, -1.8))); play('step'); }, '安逸人的譏誚': () => { play('say4'); later(0.6, () => play('say5')); poses(outside.family, 'glum'); }, '4:已到極處': () => { skyTo('night', 3, { stars: 1.8 }); poses(outside.family, 'up'); bg(outside.light.to(0.8, 3)); play('light'); play('star'); tune([0, 4, 7]); } }, { hold: 4, endHold: 5 }); await close(1.8);
}

export const SCENES = [asTheEyesOfServants];
