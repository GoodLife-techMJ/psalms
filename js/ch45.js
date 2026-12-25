// 詩篇第四十五篇：王的婚歌；我的舌頭是快手筆
import { Actor, G, P2, bg, cart, glint, later, people, petals, play } from './kit.js';
import { arcOfLight, stirDust } from './psalmland.js';
import { poses, shades, tune, volley } from './psalmthings.js';
import { israelites, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse } from './visions.js';
import { cast, heaven, holding } from './actors.js';
import { cityGate } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { ivoryHouse } from './temple.js';
import { musicians } from './choir.js';
import { farLights, quake, smokeColumn } from './battle.js';

const CENTRE = 10.4;

async function penOfAReadyWriter() {
  // 寫詩的人坐在矮桌前，字一行一行在紙上亮起來
  openGround({ ...SKY.dawn, place: 'elim' }, { mood: 'strings', hill: 0.5, grass: 620, flowers: 1, trees: [[-10, -6, 'palm'], [29, -6, 'palm']] }); const desk = new Actor('writingtable', CENTRE + (P2() ? 0.6 : 0.8), -0.8, { scale: P2() ? 0.66 : 0.76 }), writer = cast('書記', CENTRE - (P2() ? 1.3 : 1.7), { z: -0.9 }), page = new Actor('openscroll', CENTRE + (P2() ? 0.6 : 1.4), -4.6, { y: P2() ? 4.4 : 3.5, scale: P2() ? 0.62 : 0.7, birth: 0.001, sink: 0, shadow: false }); page.u.uLit.value = 0.8; lilies(); writer.face('sit'); await arrive(CENTRE, '走到寫字的桌子旁邊', { up: [4.4, 3.5] });
  await tell(1, 1, { '（可拉後裔的訓誨詩': 'harp', '調用百合花': () => { petals(24, CENTRE, 14); play('chime'); }, '湧出美辭': () => { writer.face('side'); play('heart'); glint(writer.p.x, 1.4, -0.4, '#ffd0e0', 24); }, '我的舌頭是快手筆': () => { play('scribble'); bg(page.birth(1.6)); for (let i = 0; i < 8; i++) later(i * 0.24, () => glint(desk.p.x + 0.2, 1.7, -0.5, '#ffe2a0', 6)); } }, { hold: 1.8 });
  await tell(2, 2, { '你比世人更美': () => { writer.face('up'); play('harp'); }, '滿有恩惠': () => { petals(24, CENTRE, 14, ['#ffffff', '#ffe8f0', '#e8d8ff']); tune([0, 2, 4, 7]); }, '直到永遠': 'chime' }, { endHold: 3.4 }); await close();
}

function lilies() { for (let i = 0; i < (P2() ? 8 : 16); i++) new Actor('fieldflower', CENTRE + (i % 2 ? 1 : -1) * (2.6 + Math.floor(i / 2) * 0.86), -2 - (i * 7 % 5) * 0.4, { scale: 0.6, shadow: false }); }

async function rideOnForTruth() {
  // 佩刀的王坐車出去：真理、謙卑、公義
  openGround({ ...SKY.gold, place: 'jezreel' }, { mood: 'hold', hill: 0.8, grass: 520, trees: [[-10, -6, 'olive'], [29, -6, 'cypress']] }); const wagon = cart('chariot', CENTRE - (P2() ? 10 : 13), -1.7, { beast: 'horse', sp: 3, s: 0.84, riders: [['solomon', 'royal', 0, 1.3, 0.9]] }), crowd = israelites(P2() ? 5 : 8, CENTRE - (P2() ? 2.6 : 4.6), { z: -3, spacing: P2() ? 1.2 : 1.3 }), foes = shades(Array.from({ length: P2() ? 3 : 5 }, (_, index) => [['officer', 'soldier'][index % 2], CENTRE + (P2() ? 3.4 : 5) + index * (P2() ? 0.9 : 1.2), -2.8 - index % 2 * 0.4])); poses(foes, 'side', () => true); await arrive(CENTRE, '走到大路旁邊');
  await tell(3, 3, { '大能者啊': () => { play('horn'); bg(wagon.go(CENTRE - (P2() ? 1.6 : 2.6))); play('rumble'); }, '腰間佩刀': () => { glimpse('swordblade', CENTRE - (P2() ? 1.4 : 2.6), P2() ? 6 : 5.4, { size: 1.3 }); play('clang'); }, '榮耀和威嚴': () => { cheer(crowd, CENTRE); play('drum'); } });
  await tell(4, 4, { '為真理、謙卑、公義': () => { play('light'); later(0.2, () => glint(CENTRE - 2, 3, -1.4, '#ffe2a0', 24)); later(1, () => glint(CENTRE, 3, -1.4, '#cfe8ff', 24)); later(1.8, () => glint(CENTRE + 2, 3, -1.4, '#ffd0d0', 24)); }, '赫然坐車前往': () => { bg(wagon.go(CENTRE + (P2() ? 0.4 : 0.8))); play('rumble'); }, '無不得勝': 'horn' }, { hold: 1 });
  await tell(5, 5, { '你的箭鋒快': () => { volley([CENTRE + 1, 2.4, -2], [CENTRE + (P2() ? 5 : 8), 1, -2.8], 4, { gap: 0.2 }); }, '仆倒在你以下': () => { poses(foes, 'bow'); play('thud'); stirDust(CENTRE + 5, 24, 5); quake(0.1, 1); } }, { hold: 1.4, endHold: 3.2 }); await close();
}

async function yourThroneIsForever() {
  // 象牙宮：寶座、油、香氣、絲弦的聲音
  ivoryHouse({ throne: null, centre: CENTRE, mood: 'light' }); const seat = new Actor('throne', CENTRE, -3.2, { scale: P2() ? 0.94 : 1.06 }), king = cast('所羅門', CENTRE, { z: -2.2 }), light = heaven(CENTRE, { z: -3.9, rest: 0.3, width: 1 }), players = musicians(P2() ? 2 : 4, CENTRE + (P2() ? 2.6 : 3.6), { z: -1.2 }), ladies = people((P2() ? [['lady', CENTRE - 3.4, -1.4, 'lilac'], ['maid', CENTRE - 4.4, -1, 'rose']] : [['lady', CENTRE - 5.4, -1.8, 'lilac'], ['maid', CENTRE - 4.4, -1.2, 'rose'], ['lady', CENTRE - 6.6, -1.3, 'teal']])); void seat; king.face('up'); poses(ladies, 'side'); await arrive(CENTRE, '走進象牙宮', { up: [3.8, 3.1] });
  await tell(6, 6, { '你的寶座': () => { bg(light.to(1.1, 2.4)); play('light'); play('horn'); }, '是永永遠遠的': () => { arcOfLight([CENTRE - 3, 1, -3.8], [CENTRE + 3, 1, -3.8], { high: 4.6, seconds: 2 }); play('chime'); }, '國權是正直的': () => { glimpse('scepter', CENTRE, P2() ? 6.4 : 5.4, { size: 1.3 }); play('star'); } }, { hold: 1 });
  await tell(7, 7, { '你喜愛公義': 'harp', '喜樂油膏你': () => { king.face('pray'); rainOfOil(); play('splash'); tune([0, 2, 4, 7, 9]); } }, { hold: 1.4 });
  await tell(8, 8, { '沒藥、沉香、肉桂': () => { [-2.2, 2.2].forEach(dx => { new Actor('spicejars', CENTRE + dx * (P2() ? 0.8 : 1.1), -1.8, { scale: 0.7 }); smokeColumn(CENTRE + dx * (P2() ? 0.8 : 1.1), -1.7, { y: 1.8, rate: 12, colour: '#d8c4e8', height: 0.7, size: 0.1, strength: 1 }); }); play('wind'); }, '絲弦樂器': () => { poses(players, 'up'); tune([0, 4, 2, 7, 4, 9, 7]); }, '使你歡喜': () => { king.face('down'); petals(16, CENTRE, 10); } });
  await tell(9, 9, { '君王的女兒': () => { poses(ladies, 'down'); play('say4'); }, '王后佩戴': () => { const queen = cast('王后', CENTRE - 9, { z: -1.8, sp: 2.6 }); bg(walkTo(queen, CENTRE + (P2() ? 1.4 : 1.6), -2.1).then(() => { queen.face('down'); glint(queen.p.x, 2, -1.6, '#ffe08a', 40); play('chime'); })); } }, { hold: 2, endHold: 3.4 }); await close();
}

const rainOfOil = () => { for (let i = 0; i < 6; i++) later(i * 0.18, () => glint(CENTRE, 3.2 - i * 0.2, -1.9, '#ffd060', 12)); };

async function theKingsDaughter() {
  // 王女出嫁：回頭看父家，再往前走，陪伴的童女跟著
  cityGate({ ...SKY.morning, place: 'goodland' }, { centre: CENTRE + (P2() ? 1 : 3), elders: 0, extras: false, bench: 7.4, z: -5.2, mood: 'light' }); const mother = people([['mother', CENTRE - (P2() ? 3 : 4.2), -1.4, 'teal']])[0], bride = cast('王后', CENTRE - (P2() ? 1.6 : 2.4), { z: -1, sp: 1.6 }), maids = people(Array.from({ length: P2() ? 3 : 5 }, (_, index) => [['maid', 'lady'][index % 2], CENTRE - (P2() ? 8 : 12) - index * 1.1, -0.6 - index % 2 * 0.5, ['rose', 'lilac', 'sky', 'saffron', 'linen'][index]]), { sp: 2.6 }); mother.face('side'); bride.face('side', true); await arrive(CENTRE, '走到王女身邊');
  await tell(10, 11, { '側耳而聽': () => { bride.face('up'); play('harp'); }, '你的民和你的父家': () => { bride.face('side', true); play('low'); }, '羨慕你的美貌': () => { bride.face('down'); glint(bride.p.x, 2, -0.8, '#ffd0e0', 30); play('chime'); }, '你當敬拜他': () => { bride.face('bow'); } });
  await tell(12, 13, { '必來送禮': () => { const [bearer, second] = people([['merchant', CENTRE + 13, -0.7, 'purple'], ['hiram', CENTRE + 14.4, -1.1, 'turquoise']], { sp: 3 }); holding(bearer, 'gemchest', { dx: 0, dy: 0.7, scale: 0.5 }); holding(second, 'spicejars', { dx: 0, dy: 0.7, scale: 0.44 }); bg(walkTo(bearer, CENTRE + (P2() ? 1.4 : 1.8), -0.8, true)); bg(walkTo(second, CENTRE + (P2() ? 2.8 : 3.2), -1.2, true)); play('step'); }, '極其榮華': () => { bride.face('down'); play('light'); }, '金線繡的': () => { glint(bride.p.x, 1.2, -0.7, '#ffe08a', 44); play('star'); } }, { hold: 1.2 });
  await tell(14, 15, { '被引到王前': () => { bg(walkTo(bride, CENTRE + (P2() ? 0.4 : 1), -1.6).then(() => bride.face('up'))); play('step'); }, '陪伴童女': () => { maids.forEach((maid, index) => bg(walkTo(maid, CENTRE - (P2() ? 0.9 : 0.6) - index * (P2() ? 1 : 1.2), maid.p.z).then(() => maid.face('up')))); play('flute'); }, '歡喜快樂': () => { petals(40, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); play('drum'); }, '進入王宮': 'horn' }, { hold: 1.8, endHold: 3.6 }); await close();
}

async function namedInEveryGeneration() {
  // 一代一代的王接下去，名字傳到各地
  openGround({ ...SKY.glory, place: 'carmel' }, { mood: 'psalm', hill: 0.8, grass: 620, flowers: 0.7, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const line = people([['solomonold', CENTRE - (P2() ? 3.4 : 5.4), -1.3, 'royal'], ['solomon', CENTRE - (P2() ? 1.7 : 2.7), -1.3, 'purple'], ['prince', CENTRE, -1.3, 'azure'], ['solomonboy', CENTRE + (P2() ? 1.6 : 2.7), -1.2, 'sky', 0.84], ['boyking', CENTRE + (P2() ? 3 : 5), -1.1, 'rose', 0.72]]), crowns = line.map(person => { const crown = new Actor('crown', person.p.x, -1.2, { y: 3.4, scale: 0.4, sink: 0, shadow: false, birth: 0.001 }); return crown; }), light = heaven(CENTRE, { z: -3.4, rest: 0.4, width: 1.2 }); poses(line, 'down'); await arrive(CENTRE, '走到王的子孫那裡');
  await tell(16, 16, { '接續你的列祖': () => { line.forEach((person, index) => later(index * 0.5, () => { bg(crowns[index].birth(0.8)); glint(person.p.x, 3.5, -1, '#ffe08a', 14); play('chime'); })); }, '在全地作王': () => { play('horn'); bg(light.to(0.9, 2)); } }, { hold: 1.8 });
  await tell(17, 17, { '被萬代記念': () => { const lamps = farLights(500); for (let i = 0; i < (P2() ? 90 : 160); i++) lamps.add(CENTRE + (i * 7.77 % 1 - 0.5) * (P2() ? 14 : 30), 3.6 + (i * 3.31 % 1) * (P2() ? 9 : 6), -8 - i % 4, '#ffe2a0', G.time + i * 0.02, 0.2); play('star'); }, '稱謝你': () => { cheer(line, CENTRE); tune([0, 2, 4, 5, 7, 9, 11, 12]); petals(36, CENTRE, 18); } }, { hold: 2, endHold: 5 }); await close(1.8);
}

export const SCENES = [penOfAReadyWriter, rideOnForTruth, yourThroneIsForever, theKingsDaughter, namedInEveryGeneration];
