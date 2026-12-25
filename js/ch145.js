// 詩篇第一百四十五篇（大衛的讚美詩）：這代要對那代頌讚你的作為；你張手，使有生氣的都隨願飽足
import { Actor, Beast, P2, bg, flock, glint, later, people, petals, play, stage } from './kit.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { birdSettles, orbOfLight } from './psalmstories.js';
import { dice } from './psalmroads.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { harpNotes } from './elah.js';
import { lineOfLight } from './wonders.js';

const CENTRE = 10.4;

async function oneGenerationToAnother() {
  // 老人說給父親聽，父親說給孩子聽，一點光從這個人手上傳到那個人手上，一直傳到隊伍最後
  openGround({ ...SKY.dusk, stars: 0.8, place: 'hebron' }, { mood: 'psalm', hill: 1, grass: 640, flowers: 0.8, trees: [[-10, -6, 'oak'], [29, -6, 'oak']], sun: null }); const david = cast('年老的大衛', CENTRE - (P2() ? 2.2 : 3), { z: -0.7 }), line = people((P2() ? [-1, 0.1, 1.2, 2.2, 3.1] : [-1.6, -0.3, 1, 2.3, 3.5, 4.6]).map((dx, index) => [['elder', 'father', 'mother', 'youth', 'boy', 'girl'][index], CENTRE + dx, -0.7, ['wool', 'ochre', 'teal', 'moss', 'clay', 'rose'][index], [1, 1, 1, 0.92, 0.74, 0.68][index]])), spark = orbOfLight(david.p.x + 0.5, 1.6, -0.3, { colour: 'gold', size: 0.36 }); david.face('harp'); line.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到年老的大衛身邊');
  await tell(1, 3, { '（大衛的': 'harp', '我要尊崇你': () => { harpNotes(david); tune([0, 2, 4]); }, '天天稱頌你': () => { david.face('up'); play('horn'); }, '無法測度': () => { play('star'); skyTo('night', 3, { stars: 1.8 }); tune([4, 7, 9]); } }, { hold: 0.6 });
  await tell(4, 5, { '這代要對那代': () => { spark.show(0.8); line.forEach((person, index) => later(0.8 + index * 0.8, () => { spark.go(person.p.x, 1.6 * (person.a.mesh.scale.y || 1), 0.7); person.face('up'); glint(person.p.x, 1.4, -0.4, '#ffe2a0', 12); tune([index * 2 % 10]); })); }, '傳揚你的大能': 'chime', '我要默念': () => { david.face('pray'); play('heart'); } }, { hold: 2 });
  await tell(6, 7, { '人要傳說': () => { play('say1'); later(0.6, () => play('say2')); line.forEach((person, index) => person.face('side', index % 2 === 0)); }, '歌唱你的公義': () => { cheer([david, ...line], CENTRE); spark.burst(30); play('drum'); tune([0, 2, 4, 5, 7]); } }, { hold: 2, endHold: 1 }); await close();
}

async function yourKingdomIsEverlasting() {
  // 所有被造的都抬起頭：獅子、鹿、小鳥、樹、人；天上，一座只有光的寶座，和沒有盡頭的階梯
  openGround({ ...SKY.dawn, place: 'highland' }, { mood: 'glory', hill: 1.1, grass: 680, flowers: 1, trees: [[-10, -6, 'cypress'], [29, -6, 'fig']] }); [['lion', P2() ? 2.6 : 3.6, -1.4], ['deer', P2() ? 4.2 : 5.8, -2], ['sheep', P2() ? -2 : -2.8, -1.6]].concat(P2() ? [] : [['elephant', 8.4, -3], ['rabbit', 2.2, -0.8]]).forEach(([kind, dx, z]) => { const beast = new Beast(kind, CENTRE + dx, z, { s: kind === 'elephant' ? 0.8 : 0.74, flip: dx > 0 }); beast.t = 999; }); const folk = people((P2() ? [-0.9, 0.2, 1.3] : [-1.4, -0.2, 1]).map((dx, index) => [['mother', 'cushite', 'elder'][index], CENTRE + dx, -0.7, ['teal', 'saffron', 'wool'][index]])), light = heaven(CENTRE + 0.4, { z: -6, rest: 0.001, width: 2.6 }), arch = stage => lineOfLight(Array.from({ length: 24 }, (_, i) => { const angle = Math.PI * i / 23; return [CENTRE + 0.4 + Math.cos(angle) * (P2() ? 1.6 + stage * 1.1 : 2.6 + stage * 2), (P2() ? 5.6 : 4.4) + Math.sin(angle) * (1.4 + stage * 0.9)]; }), { z: -7, seconds: 1.6, colour: '#ffe8b0', size: 0.14 }); await arrive(CENTRE, '天亮的時候，走到所有被造的中間', { up: [4.6, 3.8], reach: [6.4, 11.4, 9.8] });
  await tell(8, 9, { '有恩惠': () => { bg(light.to(0.5, 2)); play('light'); }, '大有慈愛': 'heart', '覆庇': () => { poses(folk, 'up'); play('chime'); tune([0, 2, 4]); } }, { hold: 0.6 });
  await tell(10, 11, { '都要稱謝你': () => { cheer(folk, CENTRE); flock('dove', 7, { y: 8, z: -8 }); play('bird'); play('horn'); }, '你國的榮耀': () => { bg(light.to(0.8, 2)); play('rise'); } }, { hold: 0.6 });
  await tell(12, 13, { '國度威嚴': () => { skyTo('dusk', 2.4, { stars: 1 }); arch(0); }, '永遠的國': () => { arch(1); play('light'); play('horn'); tune([0, 4, 7]); }, '存到萬代': () => { arch(2); bg(light.to(1, 2)); petals(20, CENTRE, 16); } }, { hold: 3, endHold: 1 }); await close();
}

async function youOpenYourHand() {
  // 跌倒的被扶起來；光一打開，嘩啦啦落下來的都是食物，人、牛、小鳥都吃飽；最後，大家一起唱
  openGround({ ...SKY.gold, place: 'pasture' }, { mood: 'pipe', hill: 1, grass: 680, flowers: 1, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const fallen = people((P2() ? [-1.8, -0.6] : [-2.4, -1]).map((dx, index) => [['elder', 'widow'][index], CENTRE + dx, -0.6, ['dim', 'sack'][index]])), hungry = people((P2() ? [0.6, 1.6] : [0.6, 1.8, 3]).map((dx, index) => [['boy', 'father', 'girl'][index], CENTRE + dx, -0.6, ['clay', 'ochre', 'rose'][index], [0.74, 1, 0.7][index]])), light = heaven(CENTRE + 0.4, { z: -2.4, rest: 0.001, width: 1.8 }); [['cowfat', P2() ? 3.4 : 5], ['goat', P2() ? 4.8 : 7]].forEach(([kind, dx]) => { const beast = new Beast(kind, CENTRE + dx, -1.6, { s: 0.8, flip: true }); beast.t = 999; }); poses(fallen, 'bow'); poses(hungry, 'glum'); await arrive(CENTRE, '走到跌倒的人和肚子餓的人中間');
  await tell(14, 15, { '將他們扶持': () => { play('light'); bg(light.to(0.6, 1.6)); fallen[0].face('up'); play('heart'); }, '將他們扶起': () => { fallen[1].face('up'); play('chime'); }, '舉目仰望你': () => { poses([...fallen, ...hungry], 'up'); }, '給他們食物': 'pop' }, { hold: 0.6 });
  await tell(16, 17, { '你張手': () => { bg(light.to(0.75, 1)); later(4, () => bg(light.to(0.45, 3))); for (let i = 0; i < (P2() ? 6 : 11); i++) later(i * 0.16, () => { const loaf = new Actor(i % 3 ? 'bread' : 'basketwide', CENTRE + (dice(i + 40) - 0.45) * (P2() ? 7.6 : 13), 0.1 + dice(i + 80) * 0.7, { scale: i % 3 ? 0.7 : 0.4, birth: 0.001 }); bg(loaf.birth(0.5)); play('pop'); }); }, '隨願飽足': () => { cheer(hungry, CENTRE); birdSettles('sparrow', [CENTRE - 9, 6, -2], [CENTRE + (P2() ? 2.4 : 4), 0.78, 0.3]); play('bird'); tune([0, 2, 4, 5]); }, '都有慈愛': 'heart' }, { hold: 1.2 });
  await tell(18, 19, { '求告耶和華的': () => { poses([...fallen, ...hungry], 'pray'); play('breath'); }, '與他們相近': () => { [...fallen, ...hungry].forEach((person, index) => later(index * 0.2, () => glint(person.p.x, 1.6, -0.3, '#ffe2a0', 12))); play('light'); }, '拯救他們': 'horn' }, { hold: 0.8 });
  await tell(20, 21, { '一切愛他的人': 'heart', '一切的惡人': 'low', '我的口要說出': () => { play('harp'); poses([...fallen, ...hungry], 'up'); }, '凡有血氣': () => { cheer([...fallen, ...hungry], CENTRE); flock('dove', 8, { y: 8, z: -8 }); petals(28, CENTRE, 18); play('drum'); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [oneGenerationToAnother, yourKingdomIsEverlasting, youOpenYourHand];
