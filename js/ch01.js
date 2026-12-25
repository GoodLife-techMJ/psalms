// 詩篇第一篇：不走的路、溪水旁的樹、被風吹散的糠秕
import { Actor, P2, bg, env, glow, later, onUpdate, people, petals, play, tweenEnv, vanish } from './kit.js';
import { DAYS, chaffWind, daysGoBy, moonByNight, stirDust, streamTree, toss, way } from './psalmland.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, each, moveOn, setOut, standBy, sway, tell, walkAndListen } from './narrate.js';
import { exit, holding } from './actors.js';
import { threshingFloor } from './land.js';
import { openGround } from './kingdom.js';
import { riverside } from './citadel.js';

const CENTRE = 10.4;

async function theRoadNotTaken() {
  // 一條往前的路，路邊有三群人；旅人從他們旁邊走過去
  openGround({ ...SKY.gold, place: 'canaan' }, { mood: 'psalm', width: 130, path: 0.7, hill: 0.8, grass: 420, trees: [[-8, -5.6, 'olive'], [8.4, -6.2, 'fig'], [21, -5.8, 'olive'], [29.8, -3, 'olive', 1.1], [38, -6, 'oak']], town: 9 }); moonByNight();
  const plotters = people([['scoundrel', 1.8, -1.7, 'ash'], ['counsellor', 3.1, -2.2, 'plum'], ['man', 4.3, -1.7, 'dim']]), standers = people([['officer', 8.4, -1.6, 'dim'], ['scoundrel', 9.8, -2.3, 'clay'], ['youth', 11, -1.7, 'crimson']]), bench = new Actor('elderbench', 16.2, -2.6, { scale: 1.02 }), scoffers = people([['prince', 14.6, -2.2, 'plum'], ['counsellor', 16, -2.2, 'crimson']]); void bench;
  plotters[0].face('side'); plotters[1].face('down'); plotters[2].face('side', true); standers.forEach((person, index) => person.face('side', index > 0)); scoffers.forEach(person => person.face('sit'));
  const reader = people([['elder', 26.4, -1, 'wool']])[0], scroll = holding(reader, 'scroll', { dx: 0.5, dy: 0.62, scale: 0.5 }); reader.face('side', true); void scroll; const lamp = new Actor('oillamp:lit', 27.8, -0.7, { scale: 0.6, shadow: false }); glow(27.4, 2.2, 0.6, () => Math.max(0, env.stars - 0.2), { c: '#ffb860', dist: 12, k: 17 }); void lamp;
  await setOut(-4.6, { until: 44 });
  await walkAndListen([[18.6, '從他們旁邊走過去', 1, 1, { '惡人的計謀': () => { plotters.forEach((person, index) => person.face(index === 1 ? 'pray' : 'side', index === 2)); play('say2'); }, '罪人的道路': () => { standers.forEach(person => person.face('down')); play('say5'); }, '褻慢人的座位': () => { sway(scoffers, 0.05, 6); play('say3'); } }]]);
  await moveOn(27, '走到橄欖樹下', { mark: 23.8 });
  await tell(2, 2, { '惟喜愛': () => { reader.face('down'); play('harp'); }, '晝夜思想': () => { reader.face('side', true); bg(daysGoBy(DAYS, 1)); play('breath'); }, '這人便為有福': () => { later(3.4, () => { reader.face('up'); play('chime'); petals(18, 27, 9); }); } }, { endHold: 6.4 }); await close();
}

async function plantedByStreams() {
  // 同一個地方，樹一點一點長大；季節換過去，旁邊的灌木乾了，這棵樹還是綠的
  riverside({ ...SKY.morning, place: 'upland' }, { mood: 'psalm', wide: 5, near: 2.1, place: 'upland', reeds: 14, grass: 460 }); const tree = streamTree(CENTRE, -1.1, { scale: P2() ? 0.62 : 0.6 }), shrubs = [[-6.8, -0.9, 0.9], [7.2, -1, 0.86], [-9.6, -1.2, 1]].map(([dx, z, scale]) => new Actor('bush:2', CENTRE + dx, z, { scale })), family = people([['father', CENTRE + 15, 0.2, 'ochre'], ['mother', CENTRE + 16.2, 0, 'teal'], ['boy', CENTRE + 17.2, 0.6, 'sky', 0.7], ['girl', CENTRE + 18, 0.3, 'rose', 0.7]]);
  await arrive(CENTRE, '走到溪水旁', { pitch: 16, up: [4.4, 3.5], lane: 1.5 });
  await tell(3, 3, { '他要像一棵樹': () => { bg(tree.grow(1)); }, '栽在溪水旁': () => { play('splash'); bg(tree.grow(2)); }, '按時候結果子': () => { bg(tweenEnv({ ...SKY.harvest }, 1.6)); bg(tree.grow(3, 1.1).then(() => tree.grow(4, 0.8))); }, '葉子也不枯乾': () => { bg(tweenEnv({ ...SKY.scorch }, 1.6)); play('wind'); each(shrubs, 0.2, (shrub, index) => { shrub.setArt('drybush:' + (1 + index)); shrub.mesh.scale.setScalar(0.72); }); }, '凡他所做的': () => { bg(tweenEnv({ ...SKY.morning }, 2)); family.forEach((person, index) => bg(walkTo(person, CENTRE + [2.2, 3.4, 0.6, 4.4][index], [0.3, -0.1, 0.7, 0.5][index], true))); play('harp'); }, '盡都順利': () => { later(2, () => { family.forEach((person, index) => { person.face(index > 1 ? 'pray' : 'up'); holding(person, 'figs', { dx: 0.34, dy: 0.86, scale: 0.42 }); }); play('chime'); play('bird'); petals(24, CENTRE, 14, ['#a8e06c', '#fff0a8', '#ffffff']); }); } }, { endHold: 6 }); await close();
}

async function chaffAndTheTwoWays() {
  // 山頂的打麥場：木叉往上揚，空殼被風帶走
  openGround({ ...SKY.harvest, place: 'bethlehem' }, { mood: 'dust', hill: 1.1, grass: 300, trees: [[-9, -5.8, 'olive'], [27, -5.8, 'olive']] }); threshingFloor(CENTRE, -2.2, { oxen: 1 }); [[-3.4, -0.9, 2], [3.6, -0.8, 3]].forEach(([dx, z, size]) => new Actor('grainheap:' + size, CENTRE + dx, z, { scale: 0.8 })); const workers = people([['reaper', CENTRE - 1.9, 0.1, 'ochre'], ['youth', CENTRE + 2.2, 0.2, 'moss']]); workers.forEach((person, index) => { person.face('side', index === 1); holding(person, 'winnowfork', { dx: 0.5, dy: 0.5, scale: 0.62 }); });
  let turn = 0, next = 1.4; const work = { on: true }; onUpdate(dt => { next -= dt; if (next > 0 || !work.on) return; next = 1.5; const person = workers[turn++ % 2]; person.face(person.d === 'pray' ? 'side' : 'pray', turn % 2 === 0); toss(person.p.x + (turn % 2 ? 0.8 : -0.8), 1.6, 0.2, { count: 40 }); play('step'); });
  const crowd = people([['father', CENTRE + 15, -0.6, 'sky'], ['mother', CENTRE + 16.1, -0.9, 'rose'], ['elder', CENTRE + 17.2, -0.5, 'wool'], ['woman', CENTRE + 18.2, -0.9, 'teal']]), dim = people([['scoundrel', CENTRE - 4.4, -0.7, 'dim'], ['officer', CENTRE - 5.4, -1.1, 'dim']], { birth: 0.001 }); await arrive(CENTRE, '走上打麥場', { reach: [5.6, 9.4, 7.6] });
  await tell(4, 4, { '乃像糠秕': () => { [-1.6, 0.2, 1.8].forEach((dx, index) => later(index * 0.25, () => toss(CENTRE + dx, 1.5, 0.1, { count: 60, gust: 1.5 }))); }, '被風吹散': () => { chaffWind(CENTRE, { seconds: 4.6, rate: 130 }); work.on = false; } }, { endHold: 3 });
  await tell(5, 5, { '因此': () => { bg(tweenEnv({ ...SKY.mist }, 2)); play('low'); dim.forEach(person => bg(person.a.birth(0.8))); crowd.forEach((person, index) => bg(walkTo(person, CENTRE + 0.4 + index * 1.15, person.p.z, true))); }, '必站立不住': () => { tremble(dim, 0.12); play('wind'); }, '罪人在義人的會中': () => { bg(tweenEnv({ ...SKY.glory }, 2)); play('light'); crowd.forEach(person => person.face('up')); }, '也是如此': () => { exit(dim, -12, { speed: 3 }); } }, { endHold: 2.4 });
  // 兩條路：一條有光，一條走著走著就不見了
  const roads = await changeScene(() => { openGround({ ...SKY.dusk, place: 'highland', hemiI: 0.95, keyI: 1 }, { mood: 'psalm', hill: 0.2, grass: 160, flowers: 0.3, trees: [[1.4, -7.4, 'oak'], [19.4, -7.4, 'olive']] }); const spread = P2() ? 4.4 : 7.4, line = side => (t, bend) => [CENTRE + side * (Math.max(0, t - 0.27) ** 1.15 * spread * 2.4 * bend + Math.sin(t * 7) * 0.24), 9 - t * 28], good = way(line(1), { colour: '#8c7050', gold: '#ffdc84', wide: 1.5 }), bad = way(line(-1), { colour: '#74604c', wide: 1.5, y: 0.015 }), walker = people([['elder', CENTRE + 1.4, 0.2, 'wool']], { sp: 1.1 })[0], lost = people([['scoundrel', CENTRE - 1.7, 0, 'dim']], { sp: 0.9 })[0]; walker.face('up'); lost.face('up'); standBy(CENTRE, { pitch: 26, up: [2.3, 1.4], reach: [6, 10, 8], lane: 1.2 }); return { good, bad, walker, lost, far: CENTRE + spread * 1.1 }; });
  await tell(6, 6, { '知道義人的道路': () => { roads.good.lit(1, 2); play('light'); bg(roads.walker.go(CENTRE + (P2() ? 3.2 : 5), -4.6)); }, '惡人的道路': () => { bg(roads.lost.go(CENTRE - (P2() ? 2.6 : 4), -3.4)); play('low'); }, '卻必滅亡': () => { roads.bad.vanish(1, 3.4); play('wind'); stirDust(CENTRE - 3.4, 40, 5); later(1.6, () => { bg(vanish(roads.lost, 1.6)); play('harp'); bg(tweenEnv({ ...SKY.gold }, 3)); }); } }, { endHold: 5.4 }); await close(1.8);
}

export const SCENES = [theRoadNotTaken, plantedByStreams, chaffAndTheTwoWays];
