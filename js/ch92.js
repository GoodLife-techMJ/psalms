// 詩篇第九十二篇（安息日的詩歌）：義人要發旺如棕樹，生長如黎巴嫩的香柏樹
import { Actor, Beast, P2, bg, flock, glint, later, people, petals, play, tween, vanish } from './kit.js';
import { chaffWind, sunrise } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { growUp, treesRejoice, wither } from './psalmseasons.js';
import { strings } from './psaltery.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { oliveGrove } from './land.js';
import { cheer, openGround } from './kingdom.js';
import { templeCourt } from './temple.js';

const CENTRE = 10.4;

async function onTheTenStringedLute() {
  // 安息日的早晨，工具都放下了；十條弦從天上垂下來，一條一條響
  oliveGrove({ ...SKY.dawn }, { mood: 'strings' }); const player = people([['singer', CENTRE - 0.6, -0.7, 'linen']])[0], family = people((P2() ? [1, 2.1, 3] : [1.4, 2.7, 3.8]).map((dx, index) => [['father', 'mother', 'girl'][index], CENTRE + dx, -0.8, ['ochre', 'teal', 'rose'][index], index === 2 ? 0.72 : 1])), harp = strings({ count: 10, centre: CENTRE, wide: P2() ? 8 : 15, low: 0.9, high: P2() ? 15 : 10, z: -4.4, shown: 0.001, power: 1.7, thick: 0.08, fine: 0.6, bright: '#fff0b8', dim: '#e8c078' }); new Actor('plough', CENTRE - (P2() ? 3 : 4.6), -1.6, { scale: 0.7 }); player.face('harp'); poses(family, 'sit'); await arrive(CENTRE, '走到安息日的早晨', { up: [4.6, 3.8], reach: [6.5, 11.4, 9.6] });
  const run = (order, gap = 0.16) => order.forEach((item, index) => later(index * gap, () => harp.pluck(item)));
  await tell(1, 1, { '（安息日的詩歌': 'harp', '稱謝耶和華': () => { poses(family, 'up'); play('horn'); }, '你至高者的名': () => { tune([0, 2, 4, 7]); } });
  await tell(2, 3, { '十弦的樂器': () => { bg(harp.show(1, 1)); later(0.8, () => { run([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]); tune([0, 2, 4, 5, 7, 9]); }); }, '幽雅的聲音': () => { run([9, 7, 5, 3, 1]); play('flute'); }, '早晨傳揚': () => { sunrise(3); play('light'); run([2, 4, 6]); }, '每夜傳揚': () => { skyTo('night', 1.6, { stars: 1 }); play('star'); run([7, 5, 3]); }, '這本為美事': () => { skyTo('gold', 2); tune([4, 7, 12]); } }, { hold: 1.6 });
  await tell(4, 4, { '叫我高興': () => { cheer(family, CENTRE); play('chime'); }, '你手的工作': () => { run([0, 2, 4, 6, 8]); petals(22, CENTRE, 16); play('drum'); } }, { hold: 1.4, endHold: 1 }); await close();
}

async function wickedSpringUpLikeGrass() {
  // 草一夜之間長得比人還高；一陣熱風，全部枯黃；星還是在原來的地方
  openGround({ ...SKY.morning, place: 'noon' }, { mood: 'hold', hill: 0.7, grass: 300, trees: [[-10, -6, 'oak'], [29, -6, 'broomtree']] }); const watcher = people([['elder', CENTRE - (P2() ? 1.6 : 2.4), -0.7, 'wool']])[0], fool = shades([['prince', CENTRE + (P2() ? 1.4 : 2), -1.2, 'purple']], { colour: '#a89cb8' })[0], weeds = Array.from({ length: P2() ? 14 : 26 }, (_, index) => { const weed = new Actor('meadowtuft:' + (1 + index % 4), CENTRE - (P2() ? 4.6 : 8.6) + index * (P2() ? 0.7 : 0.68), [-3.4, -2.2, -2.8, -1.8][index % 4], { scale: 1.5, sway: 0.03 }); weed.mesh.visible = false; return weed; }), star = orbOfLight(CENTRE, P2() ? 9 : 7, -8, { colour: 'gold', size: 0.7 }); watcher.face('up'); fool.face('side', true); await arrive(CENTRE, '走到草地上的老人旁邊', { up: [4.6, 3.8], reach: [6.5, 11.4, 9.6] });
  await tell(5, 6, { '你的工作何其大': () => { sunrise(2); play('horn'); }, '你的心思極其深': () => { bg(star.show(1)); play('star'); }, '愚頑人也不明白': () => { fool.face('down'); play('say3'); } }, { hold: 1 });
  await tell(7, 7, { '惡人茂盛如草': () => { weeds.forEach((weed, index) => later(index * 0.05, () => bg(growUp(weed, 1.4)))); play('rise'); fool.face('up'); }, '發旺的時候': 'say5', '要滅亡': () => { skyTo('scorch', 1.6); weeds.forEach((weed, index) => later(index * 0.04, () => wither(weed, 1.8, { left: 0.3 }))); play('wind'); play('low'); } }, { hold: 1.8 });
  await tell(8, 9, { '是至高': () => { skyTo('dusk', 2, { stars: 0.6 }); star.burst(40); play('horn'); }, '你的仇敵': 'low', '也要離散': () => { bg(vanish(fool, 1.6)); chaffWind(CENTRE); play('wind'); weeds.forEach((weed, index) => later(index * 0.04, () => bg(tween(1, t => { weed.mesh.scale.y = 0.3 * (1 - t); }).then(() => { weed.mesh.visible = false; })))); watcher.face('pray'); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function flourishLikeThePalm() {
  // 野牛抬起角；新油；棕樹和香柏樹在殿的院子裡長高，老了仍然結果子
  openGround({ ...SKY.harvest, place: 'bashan' }, { mood: 'hold', hill: 1.2, grass: 560, flowers: 0.4, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const bull = new Beast('wildox', CENTRE + (P2() ? 1.8 : 3), -1.6, { s: 1.1, flip: true }), man = people([['father', CENTRE - (P2() ? 1 : 1.6), -0.7, 'ochre']])[0], light = heaven(man.p.x, { z: -2.4, rest: 0.001, width: 0.8 }); bull.t = 999; await arrive(CENTRE, '走到野牛站著的山坡');
  await tell(10, 11, { '高舉了我的角': () => { play('horn'); glint(bull.p.x - 0.9, 2.2, -1.4, '#ffe2a0', 30); }, '如野牛的角': 'rumble', '被新油膏了的': () => { man.face('pray'); bg(light.to(0.8, 1.6)); for (let i = 0; i < 14; i++) later(i * 0.1, () => glint(man.p.x + (i % 5 - 2) * 0.06, 2.2 - i % 5 * 0.15, -0.5, '#ffc848', 4)); play('light'); }, '仇敵遭報': 'low', '惡人受罰': () => { man.face('up'); play('thunder'); } }, { hold: 1 });
  const court = await changeScene(() => { templeCourt({ ...SKY.morning }, { centre: CENTRE + (P2() ? 0 : 0.4), stage: 4, fireOn: false, altar: CENTRE + 60, mood: 'psalm' }); const palms = (P2() ? [-2.8] : [-7, -4]).map((dx, index) => { const tree = new Actor('tree:palm:' + (3 + index), CENTRE + dx, -2.6 - index * 0.4, { scale: P2() ? 1 : 1.24, sway: 0.02 }); tree.mesh.visible = false; return tree; }), cedars = (P2() ? [3] : [4.8, 8]).map((dx, index) => { const tree = new Actor('lebanoncedar', CENTRE + dx, -2.8 - index * 0.5, { scale: P2() ? 0.5 : 0.66, sway: 0.01 }); tree.mesh.visible = false; return tree; }), old = people((P2() ? [-1.3, 1.3] : [-1.8, 1.8]).map((dx, index) => [['elder', 'elder'][index], CENTRE + dx, -0.7, ['wool', 'sky'][index]])); poses(old, 'up'); standBy(CENTRE); return { palms, cedars, old }; });
  await tell(12, 13, { '發旺如棕樹': () => { court.palms.forEach((tree, index) => later(index * 0.4, () => bg(growUp(tree, 2.4)))); play('rise'); }, '香柏樹': () => { court.cedars.forEach((tree, index) => later(index * 0.4, () => bg(growUp(tree, 2.6)))); play('rise'); play('chime'); }, '發旺在我們': () => { petals(20, CENTRE, 16, ['#c8f0a0', '#e8ffc0', '#ffe8a8']); } }, { hold: 1.6 });
  await tell(14, 15, { '仍要結果子': () => { court.old.forEach((person, index) => holding(person, index ? 'cluster' : 'basketwide', { dx: 0.3, dy: 0.6, scale: 0.5 })); play('pop'); play('heart'); }, '常發青': () => { treesRejoice([...court.palms, ...court.cedars], 4); play('wind'); }, '是正直的': 'horn', '他是我的磐石': () => { sunrise(3); play('light'); }, '毫無不義': () => { flock('dove', 6, { y: 8, z: -8 }); petals(24, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2, endHold: 5 }); await close(1.8);
}

export const SCENES = [onTheTenStringedLute, wickedSpringUpLikeGrass, flourishLikeThePalm];
