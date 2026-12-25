// 詩篇第一百一十四篇：滄海看見就奔逃；大山踴躍，如公羊；他叫磐石變為水池
import { Actor, Beast, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { way } from './psalmland.js';
import { gush, highRock, lineUp, poses, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';
import { pilgrims } from './sanctuary.js';

const CENTRE = 10.4;

async function theSeaLookedAndFled() {
  // 隊伍走出來，海看見就跑開；約旦河往回流；大山和小山一上一下地跳，羊也跟著跳
  const sea = greatSea({ ...SKY.dawn }, { mood: 'flood', near: -1.2, centre: CENTRE }), folk = pilgrims(P2() ? 4 : 7, CENTRE - 13, { z: 0.3, spacing: 1.14, speed: 3 }); sea.rise(1, 0.3); await arrive(CENTRE, '走到海邊', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(1, 2, { '出了埃及': () => { lineUp(folk, CENTRE + 0.2, 1.12, { then: 'side' }); play('step'); play('drum'); }, '主的聖所': () => { play('horn'); glint(CENTRE, 5, -2, '#ffe2a0', 30); }, '所治理的國度': 'chime' }, { hold: 0.8 });
  await tell(3, 3, { '滄海看見就奔逃': () => { sea.rise(0, 1.2); play('bigsplash'); play('rumble'); cheer(folk, CENTRE); }, '約旦河也倒流': () => { play('splash'); play('wind'); } }, { hold: 1.4 });
  const hills = await changeScene(() => { openGround({ ...SKY.gold, place: 'jordanbank' }, { mood: 'pipe', hill: 0.4, grass: 520, flowers: 0.8, trees: [] }); const river = way(t => [CENTRE + 14 - t * 28, 0.9 + Math.sin(t * 9) * 0.3], { wide: 1.2, shown: 1, colour: '#3478a8', gold: '#b8ecff' }), mountains = (P2() ? [['tabor', -2.8, 0.3], ['nebo', 0.6, 0.38], ['tabor', 3.6, 0.28]] : [['tabor', -8, 0.44], ['nebo', -3, 0.56], ['horeb', 3, 0.52], ['tabor', 8.4, 0.42]]).map(([name, dx, scale], index) => new Actor('mountain:' + name, CENTRE + dx, -9 - index % 2, { scale, shadow: false })), flock1 = (P2() ? [['ram', -1], ['sheep', 1.2], ['sheep', 2.4]] : [['ram', -2.4], ['ram', -0.6], ['sheep', 1.4], ['sheep', 2.8], ['sheep', 4.2]]).map(([kind, dx]) => { const beast = new Beast(kind, CENTRE + dx, -1.6, { s: kind === 'ram' ? 0.9 : 0.72, flip: dx > 0 }); beast.t = 999; return beast; }); bg(river.lit(0.5, 1)); standBy(CENTRE); return { mountains, flock1 }; });
  const skip = (things, high, speed) => things.forEach((thing, index) => { const ground = thing.p.y; bg(tween(9, t => { thing.p.y = ground + Math.abs(Math.sin(t * speed + index * 0.8)) * high * Math.min(1, (1 - t) * 6); }, t => t)); });
  await tell(4, 4, { '大山踴躍': () => { skip(hills.mountains, 1.1, 34); play('drum'); quake(0.06, 4); tune([0, 2, 4, 5, 7]); }, '小山跳舞': () => { skip(hills.flock1, 0.6, 46); play('sheep'); play('flute'); petals(20, CENTRE, 18); } }, { hold: 3, endHold: 1 }); await close();
}

async function theRockBecameAPool() {
  // 有人問大山大海為甚麼跳；地震動了；磐石裂開，變成一池清水，人和羊都來喝
  openGround({ ...SKY.dusk, stars: 0.2, place: 'midian' }, { mood: 'hold', hill: 1, grass: 30, trees: [[-10, -6, 'rock:1'], [29, -6, 'broomtree']], sun: null }); const cliff = highRock(CENTRE + (P2() ? 1.8 : 3), -3, { scale: P2() ? 0.7 : 0.94 }), jet = gush(cliff.p.x, -2.1, { y: 2, strength: 0.9 }), child = people([['boy', CENTRE - (P2() ? 2.4 : 3.2), -0.6, 'clay', 0.74], ['elder', CENTRE - (P2() ? 1.2 : 1.8), -0.7, 'wool']]), pool = way(t => [cliff.p.x + 3 - t * (P2() ? 7 : 11), -0.9 + Math.sin(t * Math.PI) * 1.1], { wide: 2.2, shown: 0, colour: '#3478a8', gold: '#b8ecff' }), light = heaven(cliff.p.x, { z: -4, rest: 0.001, width: 1.5 }); child[0].face('side'); child[1].face('side', true); await arrive(CENTRE, '走到大磐石前面');
  await tell(5, 6, { '為何奔逃': () => { child[0].face('up'); play('say2'); play('splash'); }, '為何倒流': 'say3', '為何踴躍': () => { child[1].face('up'); play('drum'); }, '為何跳舞': 'flute' }, { hold: 0.6 });
  await tell(7, 7, { '見主的面': () => { bg(light.to(1, 2)); play('light'); play('horn'); }, '便要震動': () => { quake(0.24, 2.4); play('rumble'); poses(child, 'bow'); } }, { hold: 1.2 });
  await tell(8, 8, { '變為水池': () => { play('crack'); jet.open(1, 0.8); play('splash'); bg(pool.unroll(1, 2.4)); bg(pool.lit(0.7, 2.4)); }, '變為泉源': () => { skyTo('morning', 3); poses(child, 'up'); const thirsty = people((P2() ? [-0.2] : [-0.4, 0.8]).map((dx, index) => [['mother', 'youth'][index], CENTRE + dx - 13, -0.4, ['teal', 'moss'][index]]), { sp: 3.4 }); thirsty.forEach(person => bg(walkTo(person, person.p.x + 13, -0.4).then(() => person.face('up')))); play('step'); later(1.6, () => { flock('dove', 6, { y: 8, z: -8 }); petals(20, CENTRE, 16); tune([0, 2, 4, 5, 7, 9]); play('sheep'); }); } }, { hold: 3.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [theSeaLookedAndFled, theRockBecameAPool];
