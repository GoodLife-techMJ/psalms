// 詩篇第一百篇（稱謝詩）：普天下當向耶和華歡呼；當稱謝進入他的門
import { Actor, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { sunrise } from './psalmland.js';
import { lineUp, poses, tune } from './psalmthings.js';
import { israelites } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { pastureLand } from './land.js';
import { cheer, openGround } from './kingdom.js';
import { edgeOfTheWorld } from './wonders.js';
import { farLights } from './battle.js';

const CENTRE = 10.4;

async function makeAJoyfulNoiseAllTheEarth() {
  // 圓圓的大地在星空下轉；大地上的人一處一處亮起來；接著回到草場上的羊群
  edgeOfTheWorld({ centre: CENTRE, mood: 'psalm' }); const lamps = farLights(60), folk = people((P2() ? [-2.6, -1.4, 1.4, 2.6] : [-5, -3.8, 4.8, 6]).map((dx, index) => [['father', 'cushite', 'sheba', 'boy'][index], CENTRE + dx, -0.8, ['ochre', 'saffron', 'lilac', 'clay'][index], index === 3 ? 0.74 : 1])); poses(folk, 'up'); await arrive(CENTRE, '走到看得見大地的地方', { up: [4.8, 3.9], reach: [6.6, 11.6, 9.8] });
  await tell(1, 1, { '（稱謝詩': 'harp', '普天下': () => { for (let i = 0; i < 26; i++) later(i * 0.1, () => { const angle = i * 2.4, r = 0.6 + (i % 7) * 0.42; lamps.add(CENTRE + (P2() ? 0 : 1.6) + Math.cos(angle) * r, (P2() ? 6.6 : 5.4) + Math.sin(angle) * r, -8.6, '#ffe08a', 0, 0.2); if (i % 5 === 0) play('star'); }); }, '耶和華歡呼': () => { cheer(folk, CENTRE); play('horn'); tune([0, 2, 4, 5, 7]); } }, { hold: 1.4 });
  const field = await changeScene(() => { pastureLand({ ...SKY.morning }, { start: CENTRE - 10, sheep: P2() ? 6 : 10, centre: CENTRE + (P2() ? 1 : 2), mood: 'psalm' }); const crowd = israelites(P2() ? 5 : 7, CENTRE - (P2() ? 2.3 : 3.6), { z: -0.7, spacing: 1.14 }); poses(crowd, 'down'); standBy(CENTRE); return crowd; });
  await tell(2, 2, { '樂意事奉': () => { field.forEach((person, index) => index % 2 === 0 && holding(person, 'basketwide', { dx: 0.1, dy: 0.7, scale: 0.44 })); play('pop'); }, '向他歌唱': () => { poses(field, 'up'); tune([0, 2, 4, 7]); play('flute'); } });
  await tell(3, 3, { '我們是他造的': () => { play('heart'); field.forEach((person, index) => later(index * 0.16, () => glint(person.p.x, 1.3, -0.5, '#ffe2a0', 8))); }, '他草場的羊': () => { play('sheep'); petals(20, CENTRE, 16); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function enterHisGatesWithThanksgiving() {
  // 門開了，大家一個接一個唱著歌走進去；一代一代的人都在裡面
  openGround({ ...SKY.gold, place: 'jordan' }, { mood: 'psalm', hill: 0.8, grass: 560, flowers: 0.9, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const gate = new Actor('greatgate', CENTRE + (P2() ? 0.4 : 1), -4, { scale: P2() ? 0.6 : 0.72 }), leaves = [-1, 1].map(side => { const leaf = new Actor('gateleaves', gate.p.x + side * (P2() ? 0.56 : 0.7), -4.2, { scale: P2() ? 0.3 : 0.36, shadow: false }); leaf.side = side; return leaf; }), light = heaven(gate.p.x, { z: -5.4, rest: 0.001, width: 1.3 }), line = people((P2() ? [0, 1.3, 2.6, 3.9] : [0, 1.3, 2.6, 3.9, 5.2, 6.5, 7.8]).map((lag, index) => [['singer', 'mother', 'boy', 'father', 'maid', 'elder', 'girl'][index], CENTRE - 12 - lag, -0.8, ['linen', 'teal', 'clay', 'ochre', 'rose', 'wool', 'saffron'][index], index === 2 || index === 6 ? 0.74 : 1]), { sp: 2.8 }); holding(line[0], 'lyre', { dx: 0.34, dy: 0.62, scale: 0.7 }); await arrive(CENTRE, '走到大門前面', { up: [4.4, 3.6] });
  await tell(4, 4, { '進入他的門': () => { leaves.forEach(leaf => { const from = leaf.p.x; bg(tween(2, t => { leaf.p.x = from + leaf.side * t * (P2() ? 0.8 : 1); leaf.mesh.scale.x = 1 - t * 0.7; })); }); play('creak'); bg(light.to(0.9, 2)); play('light'); lineUp(line, CENTRE - (P2() ? 0.2 : 0), P2() ? 1.2 : 1.24, { then: 'up' }); play('step'); }, '進入他的院': () => { play('horn'); tune([0, 2, 4, 5]); }, '稱頌他的名': () => { cheer(line, CENTRE); play('drum'); } }, { hold: 1.6 });
  await tell(5, 5, { '本為善': 'chime', '存到永遠': () => { sunrise(3); play('heart'); }, '直到萬代': () => { poses(line, 'up'); flock('dove', 8, { y: 8, z: -8 }); petals(34, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [makeAJoyfulNoiseAllTheEarth, enterHisGatesWithThanksgiving];
