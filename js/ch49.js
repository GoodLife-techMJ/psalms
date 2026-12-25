// 詩篇第四十九篇：用琴解謎語；死的時候甚麼也不能帶去
import { Actor, G, P2, bg, glint, later, people, petals, play, tweenEnv, vanish } from './kit.js';
import { sunrise, way } from './psalmland.js';
import { poses, shadeBeasts, shades, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { village } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { cedarPorch } from './citadel.js';
import { farLights } from './battle.js';

const CENTRE = 10.4;

async function riddleOnTheHarp() {
  // 富足的、貧窮的坐在一起聽琴
  village({ ...SKY.dusk, stars: 0.1 }, { place: 'nodcity', mood: 'strings', well: null, sun: null }); const singer = cast('彈琴的', CENTRE, { z: -1.2 }), rich = people([['prince', CENTRE + (P2() ? 1.6 : 2.2), -0.9, 'purple'], ['merchant', CENTRE + (P2() ? 2.7 : 3.5), -0.6, 'crimson'], ['lady', CENTRE + (P2() ? 3.7 : 4.8), -1, 'lilac']]), poor = people([['widow', CENTRE - (P2() ? 1.5 : 2), -0.9, 'sack'], ['reaper', CENTRE - (P2() ? 2.5 : 3.2), -0.6, 'coat'], ['boy', CENTRE - (P2() ? 3.3 : 4.2), -0.5, 'ash', 0.7]]); singer.face('sit'); poses(rich, 'side', () => true); poses(poor, 'side'); await arrive(CENTRE, '走到彈琴的人那裡');
  await tell(1, 2, { '都當聽這話': () => { singer.face('up'); play('horn'); }, '富足貧窮': () => { poses(rich, 'sit'); later(0.5, () => poses(poor, 'sit')); play('step'); }, '留心聽': 'chime' });
  await tell(3, 4, { '智慧的言語': 'say4', '通達的道理': 'heart', '側耳聽比喻': () => { singer.face('side'); play('low'); }, '用琴解謎語': () => { singer.face('harp'); tune([0, 3, 2, 5, 4, 7, 0]); const lamps = farLights(120); for (let i = 0; i < 40; i++) lamps.add(CENTRE + Math.sin(i * 0.9) * (0.4 + i * 0.05), 2.6 + i * 0.09, -1.6, '#ffd8a0', G.time + i * 0.06, 0.16); } }, { hold: 1.8, endHold: 3.6 }); await close();
}

async function noRansomIsEnough() {
  // 一邊是金子，一邊是一點生命的光：金子加再多，天平也不動
  openGround({ ...SKY.bronze, place: 'shinar' }, { mood: 'hold', hill: 0.6, grass: 260, trees: [[-10, -6, 'palm'], [29, -6, 'palm']], sun: null }); const middle = CENTRE + (P2() ? 0.5 : 0.8), scale = P2() ? 0.62 : 0.74, scales = new Actor('balance:1', middle, -2, { scale }), arm = 46 / 16 * scale, life = farLights(40), rich = people([['prince', middle - (P2() ? 2.8 : 3.6), -1, 'purple'], ['merchant', middle - (P2() ? 3.6 : 4.8), -1.4, 'crimson']]), brother = people([['youth', middle + (P2() ? 2.6 : 3.4), -0.9, 'ash']])[0]; brother.face('sit'); for (let i = 0; i < 14; i++) life.add(middle + arm + Math.cos(i * 0.9) * (i ? 0.2 : 0), 2.6 + Math.sin(i * 0.9) * (i ? 0.2 : 0), -1.8, '#fff0c0', G.time, i ? 0.12 : 0.4); await arrive(CENTRE, '走到天平旁邊');
  scales.setArt('balance:2');
  await tell(5, 6, { '四面環繞我': 'low', '何必懼怕': 'harp', '倚仗財貨': () => { poses(rich, 'up'); play('chime'); }, '誇錢財多': () => { play('say5'); rich[0].face('side'); } });
  await tell(7, 8, { '贖自己的弟兄': () => { let level = 0, heap = null; const pile = () => { level += 1; heap?.remove(); heap = new Actor('goldheap:' + Math.min(3, level), middle - arm, -1.5, { scale: 0.42 + level * 0.1, birth: 0.001 }); bg(heap.birth(0.4)); play('chime'); glint(middle - arm, 1.4, -1.2, '#ffe08a', 14); }; for (let i = 0; i < 3; i++) later(i * 1, pile); }, '替他將贖價給': () => { play('creak'); rich[0].face('glum'); }, '長遠活著': () => { brother.face('up'); play('heart'); }, '價值極貴': () => { for (let i = 0; i < 30; i++) life.add(middle + arm + Math.cos(i * 0.6) * (0.4 + i * 0.02), 2.6 + Math.sin(i * 0.6) * (0.4 + i * 0.02), -1.8, '#ffe8b0', G.time + i * 0.04, 0.1); play('light'); }, '永遠罷休': () => { play('low'); poses(rich, 'glum'); } }, { hold: 1.6, endHold: 3.4 }); await close();
}

async function manDoesNotAbide() {
  // 房子寫著主人的名字，人一個一個走進夜裡；到了早晨，光照著正直人
  village({ ...SKY.night, stars: 0.6 }, { place: 'foothill', mood: 'grief', well: null }); const line = shades([['elder', CENTRE - 1, -1, 'dim'], ['merchant', CENTRE + 0.4, -1.2, 'dim'], ['prince', CENTRE + 1.8, -1, 'dim'], ['lady', CENTRE + 3, -1.3, 'dim']], { colour: '#8c86a8' }), upright = cast('彈琴的', CENTRE - (P2() ? 2 : 3), { z: -0.5 }), goods = [[0.6, 'goldchest'], [2, 'spicejars']].map(([dx, art]) => new Actor(art, CENTRE + dx, -0.3, { scale: 0.5 })); upright.face('glum'); await arrive(CENTRE, '走到夜裡的街上');
  await tell(10, 11, { '智慧人死': 'low', '一同滅亡': () => { line.forEach((person, index) => later(index * 0.7, () => { bg(walkTo(person, person.p.x + 3, person.p.z)); bg(vanish(person, 3)); })); play('wind'); }, '財貨留給別人': () => { goods.forEach(item => glint(item.p.x, 1.2, 0, '#ffe08a', 10)); play('chime'); }, '家室必永存': 'say3', '留到萬代': 'say5', '稱自己的地': () => { new Actor('landmark', CENTRE + (P2() ? 3.2 : 4.4), -1, { scale: 0.8 }); play('thud'); } }, { hold: 1 });
  await tell(12, 13, { '不能長久': () => { bg(tweenEnv({ hemiI: 0.4, keyI: 0.3 }, 3)); play('low'); }, '自己的愚昧': 'wind', '佩服他們的話語': 'say2' });
  const fold = await changeScene(() => { openGround({ ...SKY.deepnight, stars: 0.5, place: 'dryfarm' }, { mood: 'grief', hill: 1, grass: 240, trees: [[-10, -6, 'rock:2'], [29, -6, 'oak']] }); const flockOfShades = shadeBeasts('sheep', Array.from({ length: P2() ? 5 : 8 }, (_, index) => [CENTRE + (P2() ? 1 : 1.6) + index * (P2() ? 0.8 : 1), -2 - index % 3 * 0.5]), { colour: '#4c4868', scale: 0.8, prowl: 0.2 }), man = cast('彈琴的', CENTRE - (P2() ? 1.6 : 2.4), { z: -0.7 }), light = heaven(CENTRE - (P2() ? 1.6 : 2.4), { z: -2, rest: 0.001, width: 0.7 }); man.face('glum'); standBy(CENTRE); return { flockOfShades, man, light }; });
  await tell(14, 14, { '如同羊群': 'sheep', '作他們的牧者': () => { play('low'); fold.flockOfShades.flee(12, 6); }, '到了早晨': () => { skyTo('dawn', 4); sunrise(5); play('bird'); fold.man.face('up'); }, '無處可存': 'wind' }, { hold: 1 });
  await tell(15, 15, { '救贖我的靈魂': () => { bg(fold.light.to(1.1, 2)); play('light'); play('horn'); }, '因他必收納我': () => { fold.man.face('pray'); tune([0, 2, 4, 7]); petals(20, CENTRE, 12); } }, { hold: 1.4, endHold: 1 }); await close();
}

async function heTakesNothingWithHim() {
  // 發財的人家很熱鬧；末了路上只有一個影子，東西都留在後面
  cedarPorch({ ...SKY.gold }, { mood: 'city', centre: CENTRE, lamps: 0 }); const owner = people([['prince', CENTRE, -1.2, 'purple', 1.06]])[0], guests = people([['merchant', CENTRE - 1.6, -0.8, 'crimson'], ['lady', CENTRE + 1.5, -0.8, 'lilac'], ['officer', CENTRE + (P2() ? 2.7 : 3), -1, 'azure'], ['counsellor', CENTRE - (P2() ? 2.8 : 3.2), -1.1, 'saffron']]), hoard = [[-0.9, 'goldheap:2'], [0.9, 'goldheap:3']].map(([dx, art]) => new Actor(art, CENTRE + dx, -2, { scale: 0.6, birth: 0.001 })); poses(guests, 'side', index => index === 1 || index === 2); await arrive(CENTRE, '走進發財的人家裡');
  await tell(16, 16, { '見人發財': () => { hoard.forEach((heap, index) => later(index * 0.5, () => { bg(heap.birth(0.8)); play('chime'); })); }, '家室增榮': () => { cheer(guests, CENTRE); play('drum'); }, '不要懼怕': 'harp' }, { hold: 1 });
  const road = await changeScene(() => { openGround({ ...SKY.night, stars: 0.6, place: 'zagros' }, { mood: 'grief', hill: 0.9, grass: 240, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']] }); const trail = way(t => [CENTRE + (P2() ? 0.6 : 1.4) + t * (P2() ? 2.6 : 5) + Math.sin(t * 5) * 0.4, -0.6 - t * 10], { wide: 1.1, colour: '#585068' }), soul = shades([['prince', CENTRE + (P2() ? 0.4 : 1), -0.8, 'purple', 1.04]], { colour: '#a8a0c4' })[0], left = [[-0.8, 'goldheap:3', 0.56], [-2, 'goldchest', 0.6], [-3, 'robe', 0.5], [0, 'crown', 0.5]].map(([dx, art, size]) => new Actor(art, CENTRE + dx * (P2() ? 0.8 : 1.1) - 0.6, -0.3, { scale: size })), man = cast('彈琴的', CENTRE - (P2() ? 3.4 : 5), { z: -1.2 }); man.face('side'); soul.sp = 0.8; standBy(CENTRE); return { trail, soul, left, man }; });
  await tell(17, 18, { '不能帶去': () => { road.soul.face('up'); bg(walkTo(road.soul, CENTRE + (P2() ? 1.6 : 3.4), -4)); play('step'); }, '不能隨他下去': () => { road.left.forEach(item => glint(item.p.x, 1, 0, '#ffe08a', 8)); play('low'); }, '自誇為有福': 'say3', '人必誇獎你': 'say5' });
  await tell(19, 20, { '歷代的祖宗': () => { bg(vanish(road.soul, 4)); play('wind'); }, '永不見光': () => { bg(tweenEnv({ hemiI: 0.4, keyI: 0.3 }, 3)); play('low'); }, '而不醒悟': () => { road.man.face('harp'); tune([0, 3, 2, 0]); } }, { hold: 1.6, endHold: 4 }); await close(1.8);
}

export const SCENES = [riddleOnTheHarp, noRansomIsEnough, manDoesNotAbide, heTakesNothingWithHim];
