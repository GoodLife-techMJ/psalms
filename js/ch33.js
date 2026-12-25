// 詩篇第三十三篇：十弦瑟唱新歌；他說有，就有；從天上觀看地上的人
import { Actor, Beast, P2, bg, later, people, petals, play, tween, tweenEnv } from './kit.js';
import { chaffWind, shieldOfLight, stirDust, sunrise } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { noteOf, strings } from './psaltery.js';
import { israelites } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { farTown } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { greatSea, shutTheSea } from './wonders.js';
import { farLights, lightAt } from './battle.js';
import { assembly } from './gathering.js';
import { pluck } from './audio.js';

const CENTRE = 10.4;

async function harpOfTenStrings() {
  // 十根弦立在天和地中間，一根一根響起來
  openGround({ ...SKY.deepnight, stars: 0.8, place: 'mizpah' }, { mood: 'strings', hill: 0.8, grass: 460, trees: [[-10, -6, 'oak'], [30, -6, 'oak']], sun: null }); const harp = strings({ count: 10, centre: CENTRE, wide: P2() ? 6.4 : 13, z: -3.6, low: 0.9, high: P2() ? 9 : 7.6, thick: 0.06, fine: 1, dim: '#d8ac68', shown: 0.5 }), players = people([['singer', CENTRE - (P2() ? 2 : 3), -1, 'purple'], ['davidking', CENTRE, -0.8, 'royal'], ['singerb', CENTRE + (P2() ? 2 : 3), -1, 'azure']]); players.forEach(person => holding(person, 'lyre', { dx: 0.42, dy: 0.62, scale: 0.56 })); poses(players, 'down'); await arrive(CENTRE, '走到十弦瑟前面', { up: [4, 3.2] });
  const run = (from, to, gap = 0.22) => { for (let i = from; i < to; i++) later((i - from) * gap, () => { harp.pluck(i, 1); pluck(noteOf(i, 10, 52), { loud: 0.8 }); }); };
  await tell(1, 2, { '靠耶和華歡樂': () => { bg(tween(1.4, t => { harp.uniforms.shown.value = 0.5 + t * 0.5; })); play('light'); }, '彈琴稱謝': () => run(0, 5), '十弦瑟': () => run(0, 10, 0.26) }, { hold: 2 });
  await tell(3, 3, { '唱新歌': () => { skyTo('dawn', 3); run(3, 10, 0.16); poses(players, 'up'); }, '彈得巧妙': () => { [9, 6, 8, 4, 7, 2].forEach((index, order) => later(order * 0.18, () => { harp.pluck(index, 1); pluck(noteOf(index, 10, 52), { loud: 0.8 }); })); }, '聲音洪亮': () => { harp.sweepAll(1); play('horn'); petals(24, CENTRE, 16); } }, { hold: 1.6, endHold: 3.4 }); await close();
}

async function heSpokeAndItWas() {
  // 先是全暗；一句話，天和星出來；海水聚起來像牆
  const sea = greatSea({ ...SKY.deepnight, stars: 0, hemiI: 0.2, keyI: 0.16 }, { mood: 'still', near: -1.2, centre: CENTRE }), light = heaven(CENTRE, { z: -10, rest: 0.001, width: 1.2 }); await arrive(CENTRE, '走到黑暗的水邊', { lane: 1.9, up: [5, 4], pitch: 11 });
  await tell(4, 5, { '的言語正直': () => { bg(light.to(0.7, 2)); play('light'); }, '盡都誠實': 'chime', '遍地滿了': () => { bg(tweenEnv({ hemiI: 0.5, keyI: 0.46 }, 2)); play('harp'); } }, { hold: 0.8 });
  await tell(6, 7, { '諸天藉耶和華': () => { skyTo('deepnight', 2, { stars: 1.8 }); play('star'); }, '他口中的氣': () => { play('breath'); [0, 0.5, 1].forEach(after => later(after, () => play('star'))); }, '聚集海水如壘': () => { sea.rise(1.2, 2.4); play('bigsplash'); }, '在庫房': () => { const doors = shutTheSea(CENTRE); bg(doors.close(2.6)); } }, { hold: 2.4 });
  const land = await changeScene(() => { openGround({ ...SKY.deepnight, stars: 0.6, place: 'pasture' }, { mood: 'psalm', hill: 0.8, grass: 40, flowers: 0, trees: [] }); const trees = [[-4.6, 'tree:apple'], [4.8, 'tree:fig'], [-7.4, 'tree:olive'], [8, 'tree:olive']].slice(0, P2() ? 2 : 4).map(([dx, art]) => new Actor(art, CENTRE + dx * (P2() ? 0.66 : 1), -4.4, { scale: 1, birth: 0.001 })), folk = israelites(P2() ? 5 : 9, CENTRE - (P2() ? 2.4 : 4.4), { z: -0.7, spacing: P2() ? 1.2 : 1.1 }); poses(folk, 'up'); standBy(CENTRE); return { trees, folk }; });
  await tell(8, 9, { '敬畏耶和華': () => { poses(land.folk, 'bow'); play('low'); }, '他說有': () => { skyTo('morning', 1.2); sunrise(3); play('light'); }, '命立': () => { land.trees.forEach((tree, index) => later(index * 0.2, () => bg(tree.birth(0.9)))); play('horn'); poses(land.folk, 'up'); petals(30, CENTRE, 18); } }, { hold: 1.6, endHold: 3.6 }); await close();
}

async function heLooksDownFromHeaven() {
  // 從很高的地方往下看：一村一村的人，每個人頭上都有一點光
  openGround({ ...SKY.gold, place: 'canaan' }, { mood: 'light', hill: 0.4, grass: 700, flowers: 0.3, trees: [[-11, -8, 'olive'], [31, -8, 'olive']] }); const towns = (P2() ? [[-2.6, -6.4], [2.8, -7.4]] : [[-7, -6.4], [0.4, -8], [7.4, -6.6]]).map(([dx, z], index) => farTown(CENTRE + dx, z, { scale: 0.5, houses: 3, seed: 5 + index })), spots = (P2() ? [[-3, -3.6], [-1.4, -2.4], [0.4, -3.8], [1.8, -2.4], [3.2, -3.8], [0, -1.2], [2.8, -0.9], [-2.2, -0.8]] : [[-7.4, -3.8], [-5.6, -2.6], [-3.4, -3.9], [-1.6, -2.4], [0.6, -4], [2.4, -2.6], [4.4, -3.8], [6.4, -2.4], [8, -3.6], [-3, -0.8], [0.4, -0.9], [4, -0.8], [7, -0.6]]), kinds = [['father', 'ochre'], ['mother', 'teal'], ['cushite', 'sun'], ['elder', 'wool'], ['girl', 'rose', 0.74], ['youth', 'moss'], ['envoy', 'coloured'], ['widow', 'dim'], ['boy', 'sky', 0.7], ['merchant', 'plum']], folk = people(spots.map(([dx, z], index) => { const [kind, garb, scale] = kinds[index % kinds.length]; return [kind, CENTRE + dx, z, garb, (scale || 1) * 0.86]; })), lamps = farLights(40); void towns; folk.forEach((person, index) => person.face(['down', 'side', 'side'][index % 3], index % 2 === 1)); await arrive(CENTRE, '走到能看見各處的地方', { pitch: 25, up: [2.4, 0.9], reach: [6.6, 11.4, 9.6], lane: 1 });
  await tell(10, 12, { '歸於無有': () => { chaffWind(CENTRE, { seconds: 2, rate: 40 }); play('wind'); }, '永遠立定': 'thud', '萬代常存': 'chime', '那國是有福的': () => { poses(folk, 'up'); play('horn'); }, '那民是有福的': () => { petals(20, CENTRE, 16); play('harp'); } });
  await tell(13, 15, { '從天上觀看': () => { const glory = heaven(CENTRE, { z: -5, rest: 0.5, width: 0.9 }); glory.pulse(1.2); }, '一切的世人': () => { folk.forEach((person, index) => lightAt(lamps, person.p.x, person.p.z, { colour: '#ffe08a', size: 0.42, lift: 2.2, delay: index * 0.12 })); play('light'); play('star'); }, '一切的居民': 'chime', '眾人心的': () => { play('heart'); later(0.8, () => play('heart')); }, '一切作為的': () => { folk.forEach((person, index) => person.face(['up', 'pray', 'down'][index % 3])); tune([0, 2, 4, 7]); } }, { hold: 1.4, endHold: 4 }); await close();
}

async function aHorseIsAVainHope() {
  openGround({ ...SKY.dust, place: 'jezreel' }, { mood: 'war', hill: 0.4, grass: 260, trees: [[-10, -6, 'broomtree'], [30, -6, 'broomtree']] }); const king = shades([['pharaoh', CENTRE + (P2() ? 0.4 : 0.6), -1, 'linen', 1.1]], { colour: '#c8b8a0' })[0], troops = shades(Array.from({ length: P2() ? 4 : 8 }, (_, index) => ['officer', CENTRE + (P2() ? 1.5 : 1.9) + index * 0.9, -1.4 - index % 2 * 0.6])), steeds = [0, 1].map(index => new Beast('horse', CENTRE - (P2() ? 1.6 : 2) - index * 2.4, -1.4 - index * 0.5, { s: 1 })); steeds.forEach(steed => { steed.t = 999; }); poses(troops, 'side', () => true); king.face('side', true); await arrive(CENTRE, '走到軍隊前面');
  await tell(16, 17, { '不能因兵多得勝': () => { troops.forEach((person, index) => later(index * 0.14, () => person.face('bow'))); play('thud'); play('low'); }, '不能因力大得救': () => { king.face('glum'); play('crack'); }, '靠馬得救': () => { steeds.forEach((steed, index) => bg(steed.go(CENTRE - 16 - index * 2, steed.p.z, true))); play('drum'); stirDust(CENTRE - 3, 30, 6); }, '枉然的': 'wind' }, { hold: 1 });
  const fed = await changeScene(() => { openGround({ ...SKY.dusk, place: 'drycanaan' }, { mood: 'strings', hill: 0.6, grass: 60, flowers: 0, trees: [[-1, -6, 'tamarisk'], [22, -6, 'tamarisk']] }); const folk = people([['mother', CENTRE - 0.6, -0.8, 'dim'], ['boy', CENTRE + 0.5, -0.5, 'clay', 0.7], ['girl', CENTRE - 1.7, -0.5, 'dim', 0.74], ['father', CENTRE + 1.6, -0.9, 'ochre']]), light = heaven(CENTRE, { z: -2.4, rest: 0.001, width: 0.6 }); poses(folk, 'sit'); standBy(CENTRE); return { folk, light }; });
  await tell(18, 19, { '眼目看顧': () => { bg(fed.light.to(0.8, 2)); play('light'); poses(fed.folk, 'up'); }, '仰望他慈愛的': 'harp', '脫離死亡': 'heart', '在饑荒中存活': () => { skyTo('gold', 3); const food = [[-2.6, 'sack:1'], [2.7, 'basket'], [0, 'basketwide']].slice(0, 2).map(([dx, art]) => new Actor(art, CENTRE + dx, -0.4, { scale: 0.62, birth: 0.001 })); food.forEach((thing, index) => later(index * 0.4, () => bg(thing.birth(0.8)))); play('chime'); poses(fed.folk, 'pray'); } }, { endHold: 3 }); await close();
}

async function ourSoulWaits() {
  openGround({ ...SKY.night, stars: 0.8, place: 'ridge' }, { mood: 'psalm', hill: 0.8, grass: 480, flowers: 0.3, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const folk = assembly(P2() ? 10 : 18, CENTRE, { standing: true, inner: 0.6 }), light = heaven(CENTRE, { z: -5, rest: 0.1, width: 0.9 }); poses(folk, 'up'); await arrive(CENTRE, '走到等候的人中間', { up: [4, 3.2] });
  await tell(20, 22, { '等候耶和華': () => { skyTo('dawn', 6, { stars: 0 }); sunrise(8); play('harp'); }, '我們的盾牌': () => { shieldOfLight({ p: { x: CENTRE, y: 0.9, z: -1.4 } }, { size: P2() ? 6 : 8, rings: 3 }).to(0.7, 2); play('light'); }, '靠他歡喜': () => { cheer(folk, CENTRE); play('horn'); }, '所仰望你的': () => { poses(folk, 'pray'); bg(light.to(1, 2)); }, '施行慈愛': () => { petals(40, CENTRE, 18); tune([0, 2, 4, 5, 7]); } }, { hold: 1.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [harpOfTenStrings, heSpokeAndItWas, heLooksDownFromHeaven, aHorseIsAVainHope, ourSoulWaits];
