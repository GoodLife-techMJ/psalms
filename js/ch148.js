// 詩篇第一百四十八篇：從天上讚美耶和華，在高處讚美他；所有在地上的，大魚和一切深洋
import { Actor, Beast, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { chaffWind, moonByNight, sunrise, sunset } from './psalmland.js';
import { gush, poses, skyTo, tune } from './psalmthings.js';
import { snowfall } from './psalmstage.js';
import { fishPass, glide, lightsAround, skyCurtain } from './psalmseasons.js';
import { dice } from './psalmroads.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { greatSea } from './wonders.js';
import { farLights, quake } from './battle.js';

const CENTRE = 10.4;

async function praiseHimInTheHeights() {
  // 整片天空輪流唱：一排一排的光、太陽、月亮、會發光的星，還有天上的水
  openGround({ ...SKY.night, stars: 0.3, place: 'ridge' }, { mood: 'glory', hill: 0.7, grass: 340, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']], sun: null }); const pair = people([['elder', CENTRE - (P2() ? 1 : 1.2), -0.6, 'wool'], ['girl', CENTRE + 0.2, -0.5, 'rose', 0.7]]), high = farLights(500); poses(pair, 'up'); await arrive(CENTRE, '夜裡，走上山脊', { up: [5.2, 4.4], reach: [6.6, 12.4, 10] });
  const hosts = row => { for (let i = 0; i < (P2() ? 22 : 40); i++) { const t = i / (P2() ? 21 : 39); later(t * 0.8, () => high.add(CENTRE + (t - 0.5) * (P2() ? 11 : 28), (P2() ? 12.4 : 9.6) - row * 1.1 - Math.sin(t * Math.PI) * 0.7, -10, ['#fff4c8', '#ffe0a0', '#ffd0a8'][row], 0, 0.34)); } play('chime'); tune([row * 2, row * 2 + 4]); };
  await tell(1, 2, { '從天上讚美': () => { play('horn'); }, '在高處': () => hosts(0), '他的眾使者': () => hosts(1), '他的諸軍': () => { hosts(2); play('drum'); } }, { hold: 1 });
  let lit = 0; const twinkle = amount => { for (let i = 0; i < amount; i++) later(i * 0.02, () => { lit += 1; high.add(CENTRE + (dice(lit) - 0.5) * (P2() ? 13 : 32), (P2() ? 4.6 : 3.6) + dice(lit + 90) * (P2() ? 11 : 7), -11, '#e8f0ff', 0, 0.1 + dice(lit + 180) * 0.2); }); play('star'); };
  await tell(3, 4, { '日頭月亮': () => { skyTo('morning', 1.6); sunrise(1.6); play('light'); later(2, () => { sunset(1); skyTo('night', 1.6, { stars: 1.8 }); moonByNight(); play('star'); }); }, '放光的星宿': () => { twinkle(180); tune([4, 7, 9]); }, '天上的水': () => { skyCurtain(CENTRE, { colour: '#78c8f0' }); play('splash'); } }, { hold: 2 });
  await tell(5, 6, { '一吩咐便都造成': () => { play('horn'); glint(CENTRE, 6, -4, '#ffffff', 60); play('light'); }, '直到永永遠遠': () => { tune([0, 4, 7]); cheer(pair, CENTRE); }, '不能廢去': 'chime' }, { hold: 2, endHold: 1 }); await close();
}

async function praiseHimFromTheEarth() {
  // 大魚從深洋裡浮上來；火、冰雹、雪、霧、狂風；大山和香柏樹；野獸、昆蟲、飛鳥；最後是君王和平民、少年和老人，站成一排
  const sea = greatSea({ ...SKY.dawn }, { mood: 'sea', near: -1.2, centre: CENTRE }), whale = new Actor('whaleback', CENTRE + (P2() ? 1 : 1.6), -3.4, { y: -4, scale: P2() ? 0.62 : 0.86, sink: 0, shadow: false }), spout = gush(CENTRE + (P2() ? 1 : 1.6), -3.3, { y: 2.4, strength: 0.7 }); sea.rise(0.3, 0.3); await arrive(CENTRE, '走到很深的海邊', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(7, 7, { '大魚': () => { bg(tween(1.4, t => { whale.p.y = -4 + t * 3.4; }).then(() => { play('whale'); spout.open(1, 0.4); return tween(5, t => { whale.p.y = -0.6 + Math.sin(t * 9) * 0.12; }, t => t); }).then(() => spout.open(0, 0.6))); fishPass(CENTRE - 8, CENTRE + 9, { count: P2() ? 6 : 12 }); play('bigsplash'); } }, { hold: 2.8 });
  const peak = await changeScene(() => { openGround({ ...SKY.storm, place: 'cedars' }, { mood: 'war', hill: 1.6, grass: 260, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); (P2() ? [-3.2, 3.4] : [-7, 0.6, 7.4]).forEach((dx, index) => new Actor('lebanoncedar', CENTRE + dx, -3.6 - index % 2, { scale: P2() ? 0.5 : 0.7, sway: 0.02 })); const snow = snowfall({ centre: CENTRE, width: P2() ? 14 : 30 }), watcher = people([['youth', CENTRE - (P2() ? 0.6 : 0.8), -0.5, 'fur']])[0]; watcher.face('up'); standBy(CENTRE, { up: [4.6, 3.8] }); return { snow, watcher }; });
  await tell(8, 9, { '火與冰雹': () => { bolt(CENTRE + (P2() ? 3 : 7), { z: -11 }); play('thunder'); for (let i = 0; i < (P2() ? 12 : 22); i++) later(i * 0.06, () => { const stone = new Actor('hailstone:' + (2 + i % 2), CENTRE + (dice(i + 5) - 0.5) * (P2() ? 10 : 22), -2 + i % 4 * 0.5, { y: 10, scale: 0.4, sink: 0, shadow: false }); bg(tween(0.7, t => { stone.p.y = 10 - 9.2 * t * t; })); }); }, '雪和霧氣': () => { peak.snow.fall(0.9, 0.6); skyTo('mist', 1.4); play('breath'); }, '成就他命': () => { play('wind'); chaffWind(CENTRE); }, '大山和小山': () => { peak.snow.fall(0, 1); skyTo('gold', 2); quake(0.06, 1); play('horn'); }, '香柏樹': () => { play('rise'); tune([0, 2, 4, 7]); } }, { hold: 1.4 });
  const wild = await changeScene(() => { openGround({ ...SKY.morning, place: 'pasture' }, { mood: 'pipe', hill: 1, grass: 700, flowers: 1.2, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); const beasts = (P2() ? [['lion', -1.8, -1.4], ['cowfat', 0.4, -2.2], ['sheep', 1.6, -1.1], ['deer', 3.2, -1.8]] : [['elephant', 8.4, -3], ['lion', -2.4, -1.4], ['cowfat', 0.4, -2.2], ['sheep', 2.2, -1.1], ['deer', 4.6, -1.8], ['rabbit', 6, -0.8]]).map(([kind, dx, z]) => { const beast = new Beast(kind, CENTRE + dx, z, { s: kind === 'elephant' ? 0.84 : 0.76, flip: dx > 0 }); beast.t = 999; return beast; }), bees = lightsAround({ p: { x: CENTRE + (P2() ? 2 : 3), y: 0.75, z: -0.4 } }, { count: 9, wide: 1.2, up: 0.9, size: 0.09 }); standBy(CENTRE); return { beasts, bees }; });
  await tell(10, 10, { '野獸': () => { play('roar'); later(0.8, () => play('sheep')); wild.beasts.forEach((beast, index) => bg(tween(2, t => { beast.p.y = 0.75 + Math.abs(Math.sin(t * 9 + index)) * 0.14; }))); }, '昆蟲': () => { wild.bees.show(0.8); play('bees'); }, '飛鳥': () => { flock('dove', 8, { y: 8, z: -8 }); glide('greateagle', [CENTRE - 13, 6, -5], [CENTRE + 14, 8, -5], { seconds: 5 }); play('bird'); } }, { hold: 2 });
  const all = await changeScene(() => { openGround({ ...SKY.gold, place: 'bethlehem' }, { mood: 'glory', hill: 1, grass: 680, flowers: 1, trees: [[-10, -6, 'olive'], [29, -6, 'cypress']] }); const front = people((P2() ? [['king', 'crimson'], ['judge', 'plum'], ['youth', 'moss'], ['maid', 'rose'], ['elder', 'wool'], ['boy', 'clay']] : [['king', 'crimson'], ['cushite', 'saffron'], ['prince', 'purple'], ['judge', 'plum'], ['youth', 'moss'], ['maid', 'rose'], ['elder', 'wool'], ['widow', 'lilac'], ['boy', 'clay'], ['girl', 'azure']]).map(([kind, garb], index, list) => [kind, CENTRE + (P2() ? 0.4 : 0.9) + (index - (list.length - 1) / 2) * (P2() ? 1.04 : 1.12), -0.7 - index % 2 * 0.24, garb, kind === 'boy' ? 0.74 : kind === 'girl' ? 0.7 : 1])), light = heaven(CENTRE + (P2() ? 0.4 : 0.9), { z: -5, rest: 0.001, width: 2.4 }); standBy(CENTRE); return { front, light }; });
  await tell(11, 12, { '世上的君王': () => { all.front.slice(0, P2() ? 1 : 3).forEach(person => person.face('up')); play('horn'); }, '一切審判官': () => { all.front.slice(P2() ? 1 : 3, P2() ? 2 : 4).forEach(person => person.face('up')); play('drum'); }, '少年人和處女': () => { all.front.slice(P2() ? 2 : 4, P2() ? 4 : 6).forEach(person => person.face('up')); tune([0, 2]); }, '老年人和孩童': () => { all.front.slice(P2() ? 4 : 6).forEach(person => person.face('up')); tune([4, 5]); }, '都當讚美': () => { cheer(all.front, CENTRE); play('horn'); } }, { hold: 1 });
  await tell(13, 14, { '他的名被尊崇': () => { bg(all.light.to(0.45, 2)); play('light'); }, '百姓的角高舉': () => { play('horn'); glint(CENTRE, 4.4, -3, '#ffe2a0', 50); }, '讚美耶和華！': () => { cheer(all.front, CENTRE); petals(28, CENTRE, 18); flock('dove', 8, { y: 8, z: -8 }); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [praiseHimInTheHeights, praiseHimFromTheEarth];
