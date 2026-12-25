// 詩篇第九十八篇：地的四極都看見我們上帝的救恩；願大水拍手，願諸山一同歡呼
import { Actor, P2, bg, fire, flock, glint, later, people, petals, play, tween } from './kit.js';
import { sunrise } from './psalmland.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { fishPass, treesRejoice, wavesClap } from './psalmseasons.js';
import { israelites } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { bonfire, village } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { dance, singers } from './choir.js';
import { greatSea } from './wonders.js';

const CENTRE = 10.4;

async function theEndsOfTheEarthHaveSeen() {
  // 一座山頭點起火，遠處的山頭看見，也點起來；火光一直傳到地的四極
  openGround({ ...SKY.dusk, stars: 0.6, place: 'zagros' }, { mood: 'psalm', hill: 1, grass: 460, flowers: 0.4, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']], sun: null }); const folk = israelites(P2() ? 5 : 7, CENTRE - (P2() ? 2.2 : 3.4), { z: -0.7, spacing: 1.14 }), hills = (P2() ? [[-2.8, -9, 0.2], [2.8, -10, 0.24], [-0.4, -13, 0.24], [3.6, -15, 0.2]] : [[-5.6, -8, 0.28], [6, -9, 0.32], [-8.6, -12, 0.36], [1.6, -13, 0.34], [9.8, -14, 0.36]]).map(([dx, z, scale]) => { const hill = new Actor('mountain:tabor', CENTRE + dx, z, { scale, shadow: false }); const flame = fire(CENTRE + dx, z + 0.2, hill.p.y + 134 / 16 * scale - 0.9, 0.9, 0); return { hill, flame }; }); bonfire(CENTRE + (P2() ? 1.6 : 2.4), -1.8, 1); poses(folk, 'up'); await arrive(CENTRE, '走到山上的火堆旁', { up: [4.4, 3.7], reach: [6.5, 11.4, 9.6] });
  const answer = index => { const beacon = hills[index]; if (!beacon) return; bg(tween(0.8, t => { beacon.flame.k = t * 1.2; })); glint(beacon.hill.p.x, 4, beacon.hill.p.z + 1, '#ffc060', 20); play('fire'); play('horn'); };
  await tell(1, 2, { '（一篇詩': 'harp', '唱新歌': () => { tune([0, 2, 4, 5]); cheer(folk, CENTRE); }, '施行救恩': () => { play('light'); answer(0); }, '列邦人眼前': () => answer(1) }, { hold: 1 });
  await tell(3, 3, { '所發的慈愛': () => { poses(folk, 'pray'); play('heart'); answer(2); }, '地的四極': () => { answer(3); later(0.6, () => answer(4)); }, '神的救恩': () => { poses(folk, 'up'); skyTo('dawn', 4); tune([0, 4, 7, 12]); petals(20, CENTRE, 16); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function withTrumpetsAndTheRamsHorn() {
  // 城裡的大樂隊：先是琴，再來號和角，最後大家一起
  village({ ...SKY.morning, place: 'nodcity' }, { start: CENTRE - 14, well: null, spacing: 5, mood: 'psalm' }); singers(CENTRE - (P2() ? 1.6 : 3.2), { count: P2() ? 2 : 4, spacing: 1.4, z: -1.2 }); const horns = people((P2() ? [1, 2.3, 3.5] : [1.6, 3, 4.4, 5.8]).map((dx, index) => [['priest', 'priestb', 'levite', 'priest'][index], CENTRE + dx, -1.1, 'linen'])), folk = people((P2() ? [-0.6, 0.6] : [-1.8, -0.6, 0.6]).map((dx, index) => [['girl', 'boy', 'girl'][index], CENTRE + dx, -0.4, ['rose', 'clay', 'saffron'][index], 0.74])), light = heaven(CENTRE, { z: -4.6, rest: 0.001, width: 1.4 }); horns.forEach((person, index) => holding(person, index % 2 ? 'shofar' : 'silvertrumpet', { dx: 0.4, dy: 0.96, scale: 0.6 })); await arrive(CENTRE, '走到城裡的樂隊中間');
  await tell(4, 5, { '歡樂；': () => { cheer(folk, CENTRE); play('drum'); }, '要用琴歌頌': () => { tune([0, 2, 4, 5, 7]); play('harp'); }, '詩歌的聲音': () => { tune([7, 5, 4, 2]); play('flute'); } }, { hold: 1 });
  await tell(6, 6, { '用號和角聲': () => { poses(horns, 'up'); play('horn'); later(0.7, () => play('horn')); horns.forEach((person, index) => later(index * 0.2, () => glint(person.p.x + 0.5, 2, -0.9, '#ffe2a0', 18))); }, '面前歡呼': () => { bg(light.to(0.9, 2)); play('light'); dance(folk); play('cymbal'); petals(28, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2, endHold: 1 }); await close();
}

async function letTheRiversClapTheirHands() {
  // 兩邊的大水湧上來，像手掌一樣拍在一起；山跟著跳
  const sea = greatSea({ ...SKY.gold }, { mood: 'sea', near: -1.2, centre: CENTRE }), hands = wavesClap(CENTRE, { z: -2.6 }), hills = (P2() ? [['tabor', -3, 0.36], ['nebo', 2.8, 0.36]] : [['tabor', -9, 0.6], ['nebo', 0.4, 0.5], ['tabor', 9.4, 0.62]]).map(([name, dx, scale]) => { const hill = new Actor('mountain:' + name, CENTRE + dx, -15, { y: -0.4, scale, shadow: false }); return hill; }); sea.rise(0.1, 0.2); await arrive(CENTRE, '走到大水邊', { lane: 2, up: [4.6, 3.7], pitch: 12 });
  await tell(7, 7, { '充滿的澎湃': () => { sea.rise(0.4, 1.6); play('bigsplash'); fishPass(CENTRE - 9, CENTRE + 9); }, '也要發聲': () => { play('horn'); flock('dove', 6, { y: 8, z: -8 }); play('bird'); } }, { hold: 1.4 });
  await tell(8, 8, { '願大水拍手': () => { sea.rise(0.1, 1); bg(hands.clap(6, 0.9)); play('drum'); }, '一同歡呼': () => { treesRejoice(hills, 6); play('rumble'); tune([0, 2, 4, 5, 7]); } }, { hold: 2 });
  await tell(9, 9, { '他來要審判': () => { sunrise(3); play('horn'); play('light'); }, '按公正審判萬民': () => { bg(hands.clap(5, 0.9)); treesRejoice(hills, 6); petals(26, CENTRE, 18); tune([0, 2, 4, 5, 7, 9, 12]); } }, { hold: 3.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [theEndsOfTheEarthHaveSeen, withTrumpetsAndTheRamsHorn, letTheRiversClapTheirHands];
