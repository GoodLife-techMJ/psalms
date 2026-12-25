// 詩篇第九十六篇：你們要向耶和華唱新歌；林中的樹木都要在耶和華面前歡呼
import { Actor, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { sunrise } from './psalmland.js';
import { lineUp, poses, skyTo, tune } from './psalmthings.js';
import { fishPass, treesRejoice } from './psalmseasons.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { wheatRows } from './land.js';
import { cheer, openGround } from './kingdom.js';
import { templeCourt } from './temple.js';
import { dance } from './choir.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function singANewSong() {
  // 一個人起頭，遠近的人一個一個接上；偶像只是木頭；諸天的星亮起來
  openGround({ ...SKY.noon, place: 'orchard' }, { mood: 'psalm', hill: 0.9, grass: 620, flowers: 0.9, trees: [[-10, -6, 'apple'], [29, -6, 'fig']] }); const singer = people([['singer', CENTRE - 0.3, -0.6, 'sky']])[0], folk = people((P2() ? [-2.6, -1.4, 1.2, 2.5] : [-3.8, -2.7, -1.6, 0.9, 2, 3.1, 4.3, 5.5]).map((dx, index) => [['egyptw', 'father', 'sheba', 'boy', 'merchant', 'cushite', 'mother', 'philistine'][index], CENTRE + dx, -1.2 - index % 2 * 0.4, ['linen', 'ochre', 'lilac', 'clay', 'plum', 'saffron', 'teal', 'crimson'][index], index === 3 ? 0.74 : 1])), idol = new Actor('idol', CENTRE + (P2() ? 3.6 : 7.4), -2.6, { scale: 0.84 }); singer.face('harp'); poses(folk, 'down'); await arrive(CENTRE, '走到唱歌的人旁邊', { up: [4.6, 3.8], reach: [6.5, 11.4, 9.6] });
  const joinIn = (from, to) => folk.slice(from, to).forEach((person, index) => later(index * 0.3, () => { person.face('up'); glint(person.p.x, 2, -1, '#ffe2a0', 12); play('chime'); }));
  await tell(1, 3, { '唱新歌': () => { tune([0, 2, 4, 5]); joinIn(0, P2() ? 1 : 2); }, '全地都要': () => { joinIn(P2() ? 1 : 2, P2() ? 2 : 4); tune([4, 5, 7]); }, '天天傳揚': () => { joinIn(P2() ? 2 : 4, P2() ? 3 : 6); play('drum'); }, '在列邦中': () => { joinIn(P2() ? 3 : 6, 8); play('horn'); }, '他的奇事': () => { petals(24, CENTRE, 18); tune([0, 4, 7, 9]); } }, { hold: 0.8 });
  await tell(4, 6, { '當受敬畏': () => { poses(folk, 'bow'); play('low'); }, '都屬虛無': () => { bg(tween(1.4, t => { idol.mat.transparent = true; idol.mat.opacity = 1 - t; }).then(() => { idol.mesh.visible = false; play('pop'); })); play('breath'); }, '創造諸天': () => { skyTo('night', 2, { stars: 1.8 }); play('star'); poses(folk, 'up'); }, '在他聖所': () => { skyTo('gold', 3); const light = heaven(CENTRE, { z: -5, rest: 0.001, width: 1.4 }); bg(light.to(0.8, 2)); play('light'); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function bringAnOffering() {
  // 萬族捧著禮物，一個接一個走進院子
  templeCourt({ ...SKY.gold }, { centre: CENTRE + (P2() ? 0.4 : 1), stage: 4, altar: CENTRE + (P2() ? 40 : 7.4), mood: 'psalm' }); const givers = people((P2() ? [0, 1.5, 3, 4.5] : [0, 1.6, 3.2, 4.8, 6.4, 8]).map((lag, index) => [['egyptw', 'merchant', 'sheba', 'cushite', 'hiram', 'father'][index], CENTRE - 13 - lag, -0.7, ['linen', 'plum', 'lilac', 'saffron', 'azure', 'ochre'][index]]), { sp: 2.8 }), light = heaven(CENTRE, { z: -4.6, rest: 0.001, width: 1.4 }); ['goldvessel', 'spicejars', 'gemchest', 'basketwide', 'silverbowl', 'cluster'].forEach((art, index) => givers[index] && holding(givers[index], art, { dx: 0.1, dy: 0.72, scale: 0.42 })); await arrive(CENTRE, '走到聖殿的院宇', { up: [4.2, 3.4] });
  await tell(7, 8, { '民中的萬族': () => { lineUp(givers, CENTRE + (P2() ? 0.2 : 0.8), P2() ? 1.4 : 1.6, { then: 'up' }); play('step'); play('drum'); }, '榮耀歸給他': 'horn', '進入他的院宇': () => { poses(givers, 'bow'); bg(light.to(0.8, 2)); play('light'); } }, { hold: 1.2 });
  await tell(9, 10, { '聖潔的': 'chime', '在他面前戰抖': () => { poses(givers, 'pray'); quake(0.08, 1.4); play('low'); }, '耶和華作王': () => { poses(givers, 'up'); play('horn'); bg(light.to(1.1, 2)); }, '世界就堅定': 'thud', '按公正審判': () => { tune([0, 4, 7]); petals(20, CENTRE, 16); } }, { hold: 1.6, endHold: 1 }); await close();
}

async function treesOfTheForestSing() {
  // 海翻起浪花；麥田搖動；樹林一起跳起來，因為他來了
  const sea = greatSea({ ...SKY.morning }, { mood: 'sea', near: -1.2, centre: CENTRE }); sea.rise(0.1, 0.2); await arrive(CENTRE, '走到海邊', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(11, 11, { '願天歡喜': () => { flock('dove', 7, { y: 8, z: -8 }); play('bird'); tune([0, 2, 4]); }, '充滿的澎湃': () => { sea.rise(0.6, 1.6); fishPass(CENTRE - 8, CENTRE + 9); play('bigsplash'); } }, { hold: 1.8 });
  const wood = await changeScene(() => { openGround({ ...SKY.gold, place: 'wheat' }, { mood: 'psalm', hill: 0.8, grass: 620, flowers: 0.9, trees: [] }); wheatRows(CENTRE - (P2() ? 7 : 13), CENTRE + (P2() ? 7 : 13), { z: -2, rows: 1, gap: 1.2 }); const trees = (P2() ? [-4, -1.4, 1.3, 3.9] : [-9.4, -6.8, -4.2, -1.5, 1.4, 4.2, 6.9, 9.6]).map((dx, index) => new Actor('tree:' + ['oak:3', 'cypress:2', 'fig:2', 'olive:4', 'apple:3', 'cypress:3', 'oak:1', 'fig:3'][index], CENTRE + dx, -3.8 - index % 2 * 0.8, { scale: 1, sway: 0.02 })), folk = people((P2() ? [-1.4, 0, 1.4] : [-2.8, -1.4, 0, 1.4, 2.8]).map((dx, index) => [['mother', 'boy', 'father', 'girl', 'elder'][index], CENTRE + dx, -0.6, ['teal', 'clay', 'ochre', 'rose', 'wool'][index], index % 2 ? 0.74 : 1])); poses(folk, 'up'); standBy(CENTRE); return { trees, folk }; });
  await tell(12, 12, { '所有的都歡樂': () => { play('wind'); petals(20, CENTRE, 18, ['#ffe08a', '#ffc860', '#fff0c0']); cheer(wood.folk, CENTRE); }, '林中的樹木': () => { treesRejoice(wood.trees, 9); play('drum'); tune([0, 2, 4, 5, 7]); } }, { hold: 1.4 });
  await tell(13, 13, { '因為他來了': () => { sunrise(3); play('horn'); play('light'); }, '按公義審判': 'thunder', '按他的信實': () => { treesRejoice(wood.trees, 7); dance(wood.folk); flock('dove', 8, { y: 8, z: -8 }); petals(30, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [singANewSong, bringAnOffering, treesOfTheForestSing];
