// 詩篇第七十二篇：像雨降在已割的草地上；願他的榮耀充滿全地
import { Actor, G, P2, S, bg, flock, glint, later, onUpdate, people, petals, plant, play, title, vanish } from './kit.js';
import { chaffWind, sunrise } from './psalmland.js';
import { moonPhases, poses, shades, skyTo, tune } from './psalmthings.js';
import { strings } from './psaltery.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { cityGate } from './town.js';
import { wheatRows } from './land.js';
import { mapOfCanaan } from './landmap.js';
import { cheer, openGround, rainfall } from './kingdom.js';
import { cedarHall } from './citadel.js';
import { ivoryHouse } from './temple.js';
import { farLights, quake } from './battle.js';

const CENTRE = 10.4;

async function endowTheKingWithJustice() {
  // 王坐堂，天平是平的；困苦人站得起來；大山小山帶來平安
  cedarHall({ throne: null, mood: 'light', pillars: [CENTRE - (P2() ? 5.4 : 7.4), CENTRE + (P2() ? 5.4 : 7.4)] }); new Actor('throne', CENTRE + (P2() ? 1 : 1.6), -2.8, { scale: 1 }); const king = cast('所羅門', CENTRE + (P2() ? 1 : 1.6), { z: -1.7 }), scales = new Actor('balance:1', CENTRE - (P2() ? 0.8 : 1.4), -2.4, { scale: P2() ? 0.42 : 0.5 }), poor = people([['widow', CENTRE - (P2() ? 2.4 : 3.6), -0.6, 'sack'], ['boy', CENTRE - (P2() ? 1.7 : 2.8), -0.4, 'ash', 0.7]]), bully = shades([['prince', CENTRE + (P2() ? 3 : 4.4), -1, 'plum', 1.08]], { colour: '#847c9c' })[0], light = heaven(CENTRE + (P2() ? 1 : 1.6), { z: -3.2, rest: 0.1, width: 0.9 }); king.face('down'); poses(poor, 'pray'); bully.face('side', true); await arrive(CENTRE, '走進王宮');
  await tell(1, 2, { '（所羅門的詩': 'harp', '權柄賜給王': () => { bg(light.to(1, 2)); play('light'); king.face('up'); }, '賜給王的兒子': 'chime', '按公平審判': () => { king.face('down'); scales.setArt('balance:0'); play('creak'); poses(poor, 'up'); } }, { hold: 1 });
  await tell(3, 4, { '使民得享平安': () => { play('wind'); play('harp'); }, '困苦人伸冤': () => { poses(poor, 'down'); play('horn'); }, '壓碎那欺壓人的': () => { bully.face('bow'); bg(vanish(bully, 3)); play('thud'); quake(0.1, 0.8); } }, { hold: 1 });
  await changeScene(() => { openGround({ ...SKY.dawn, place: 'gilead' }, { mood: 'psalm', hill: 1.4, grass: 560, flowers: 0.6, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); moonPhases(CENTRE - (P2() ? 2.4 : 6), P2() ? 9.6 : 7.4); const folk = people([['elder', CENTRE - (P2() ? 1.8 : 2.4), -0.8, 'wool'], ['father', CENTRE - 0.6, -0.9, 'ochre'], ['youth', CENTRE + 0.7, -0.7, 'moss'], ['boy', CENTRE + (P2() ? 1.7 : 2), -0.5, 'clay', 0.7]]); poses(folk, 'up'); standBy(CENTRE, { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] }); });
  await tell(5, 5, { '太陽還存': () => { sunrise(3); play('light'); }, '月亮還在': () => { play('star'); }, '直到萬代': () => { tune([0, 4, 7, 9]); petals(18, CENTRE, 14); } }, { hold: 1.6, endHold: 3.2 }); await close();
}

async function rainOnTheMownGrass() {
  // 剛割過的草地，雨下來，草和花一片一片長回來
  openGround({ ...SKY.mist, place: 'pasture' }, { mood: 'still', hill: 0.8, grass: 0, flowers: 0, trees: [[-10, -6, 'olive'], [29, -6, 'olive']], sun: null }); const rain = rainfall(), stacks = (P2() ? [-2.8, 2.8] : [-5.6, -3, 3.4, 6]).map(dx => new Actor('sheaf', CENTRE + dx, -1.8, { scale: 0.8 })), reaper = people([['reaper', CENTRE - 0.6, -0.8, 'ochre'], ['girl', CENTRE + 0.5, -0.6, 'rose', 0.72]]), blooms = Array.from({ length: P2() ? 26 : 56 }, (_, index) => { const x = CENTRE + ((index * 0.618) % 1 - 0.5) * (P2() ? 10 : 20), z = -3.6 + (index * 0.377 % 1) * 4.4; return new Actor(index % 3 ? 'meadowtuft:' + (1 + index % 4) : 'fieldflower', x, z, { scale: index % 3 ? 0.9 : 0.54, shadow: false, birth: 0.001 }); }); void stacks; reaper[0].face('side'); await arrive(CENTRE, '走到割過的草地');
  await tell(6, 6, { '他必降臨': 'wind', '像雨降在': () => { rain.fall(0.8, 2); play('rain'); poses(reaper, 'up'); }, '如甘霖': () => { rain.fall(1, 1); play('splash'); } }, { hold: 1.6 });
  await tell(7, 7, { '義人要發旺': () => { rain.fall(0, 3); blooms.forEach((plant, index) => later(index * 0.05, () => bg(plant.birth(0.8)))); play('rise'); play('chime'); }, '大有平安': () => { skyTo('dawn', 4); flock('dove', 6, { y: 7, z: -8 }); play('bird'); }, '好像月亮長存': () => { poses(reaper, 'pray'); tune([0, 2, 4, 7]); } }, { hold: 2.2, endHold: 3.6 }); await close();
}

async function fromSeaToSea() {
  // 地圖上，光從這海鋪到那海；再來是列王帶禮物走進來
  const map = mapOfCanaan([[35.3, 31.9]], { names: {}, reach: P2() ? 11 : 17, sky: { ...SKY.gold }, mood: 'psalm', lift: 0.6 }); await title(S.part); const shine = (lon, lat, colour = '#ffe2a0') => { map.shine([[lon, lat]], colour); play('chime'); };
  await tell(8, 8, { '執掌權柄': () => { shine(35.23, 31.78, '#fff6d8'); play('horn'); }, '從這海': () => { map.name('大海', 34, 32.2, 1.2); shine(34.3, 32.2, '#a8d8ff'); }, '直到那海': () => { map.name('鹽海', 35.5, 31.4, 1.2); shine(35.5, 31.4, '#a8d8ff'); }, '從大河': () => { map.name('往大河', 35.9, 33.1, 1.2); shine(35.9, 33.1); }, '直到地極': () => { [[34.7, 31.2], [35.9, 32.4], [35.1, 32.8], [34.9, 32], [35.8, 31.5]].forEach(([lon, lat], index) => later(index * 0.24, () => shine(lon, lat))); play('light'); } }, { hold: 2 });
  const court = await changeScene(() => { ivoryHouse({ throne: null, centre: CENTRE, mood: 'hold' }); new Actor('throne', CENTRE + (P2() ? 1.7 : 3.4), -3, { scale: 1 }); const king = cast('所羅門', CENTRE + (P2() ? 1.7 : 3.4), { z: -2 }), guests = people([['father', CENTRE - 13, -0.7, 'camelhair'], ['hiram', CENTRE - 14.3, -1.1, 'azure'], ['sheba', CENTRE - 15.6, -0.7, 'lilac'], ['cushite', CENTRE - 16.9, -1.1, 'saffron']], { sp: 3.4 }); ['goldvessel', 'spicejars', 'gemchest'].forEach((art, index) => holding(guests[index + 1], art, { dx: 0, dy: 0.72, scale: 0.44 })); king.face('down'); standBy(CENTRE); return { king, guests }; });
  await tell(9, 11, { '住在曠野的': () => { court.guests.forEach((guest, index) => bg(walkTo(guest, CENTRE + (P2() ? 0.2 : 1) - index * (P2() ? 1 : 1.5), guest.p.z).then(() => { if (!index) guest.face('bow'); }))); play('step'); }, '舔土': 'low', '他施和海島': () => { play('horn'); }, '示巴和西巴': () => { glint(court.guests[2].p.x, 1.8, -0.4, '#ffe08a', 24); play('chime'); }, '都要叩拜他': () => { poses(court.guests, 'bow'); play('drum'); }, '都要事奉他': () => { tune([0, 2, 4, 5, 7]); } }, { hold: 1.4, endHold: 3.2 }); await close();
}

async function preciousInHisSight() {
  // 王從寶座走下來，到城門口窮乏人那裡
  cityGate({ ...SKY.dusk, stars: 0.1, place: 'bethlehem' }, { centre: CENTRE + (P2() ? 0.4 : 2), elders: 0, extras: false, bench: 99, z: -5.2, mood: 'strings' }); const king = cast('所羅門', CENTRE + (P2() ? 3.6 : 6), { z: -0.8, sp: 1.6 }), poor = people([['widow', CENTRE - (P2() ? 1.4 : 2), -0.7, 'sack'], ['boy', CENTRE - (P2() ? 0.6 : 1), -0.5, 'ash', 0.7], ['leper', CENTRE - (P2() ? 2.5 : 3.3), -0.9, 'dim'], ['elder', CENTRE - (P2() ? 3.4 : 4.5), -0.7, 'coat']]), light = heaven(CENTRE - (P2() ? 1 : 1.6), { z: -2, rest: 0.001, width: 0.9 }), foe = shades([['officer', CENTRE + 0.8, -1.2, 'iron']], { colour: '#847c9c' })[0]; poses(poor, 'glum'); foe.face('side', true); king.face('side', true); await arrive(CENTRE, '走到城門口的窮乏人那裡');
  await tell(12, 13, { '窮乏人呼求': () => { poses(poor, 'pray'); play('heart'); }, '他要搭救': () => { bg(walkTo(king, CENTRE + (P2() ? 0.8 : 1), -0.7, true)); play('step'); bg(walkTo(foe, CENTRE + 14, -1.4)); }, '憐恤貧寒': () => { bg(light.to(0.8, 2)); play('light'); poses(poor, 'up'); }, '窮苦人的性命': 'harp' }, { hold: 1 });
  await tell(14, 15, { '脫離欺壓': 'horn', '看為寶貴': () => { poor.forEach((person, index) => later(index * 0.3, () => { glint(person.p.x, 1.6, -0.3, '#ffe2a0', 18); play('chime'); })); }, '示巴的金子': () => { const gift = new Actor('goldchest', CENTRE + 0.1, 0.1, { scale: 0.5, birth: 0.001 }); bg(gift.birth(0.6)); play('thud'); }, '終日稱頌他': () => { cheer(poor, CENTRE); tune([0, 2, 4, 5, 7]); skyTo('gold', 4); } }, { hold: 1.8, endHold: 3.6 }); await close();
}

async function grainOnTheMountaintops() {
  // 山頂上也長滿了麥子，風一吹像黎巴嫩的樹林
  openGround({ ...SKY.harvest, place: 'foothill' }, { mood: 'light', hill: 1.6, grass: 460, flowers: 0.6, trees: [] }); const slopes = (P2() ? [[-3.2, 0.6], [3.4, 0.72]] : [[-8, 0.9], [0.6, 1.1], [8.4, 0.86]]).map(([dx, scale]) => new Actor('hillrock', CENTRE + dx, -9, { scale, sink: 0.3, shadow: false })), crowns = slopes.flatMap(slope => { const size = (P2() ? [0.6, 0.72] : [0.9, 1.1, 0.86])[slopes.indexOf(slope)], steps = P2() ? [-1.1, 0, 1.1] : [-3, -2, -1, 0, 1, 2, 3]; return steps.map((dx, i) => new Actor('wheat:' + (1 + i % 3), slope.p.x + dx, -8.9 + i % 2 * 0.05, { y: slope.p.y + 8.8 * size - Math.abs(dx) * 1.21 - 1.1, scale: 0.5, sink: 0, shadow: false, birth: 0.001 })); }), field = wheatRows(CENTRE - (P2() ? 6 : 12), CENTRE + (P2() ? 6 : 12), { z: -2.8, rows: 2 }), folk = people([['father', CENTRE - (P2() ? 1.6 : 2.4), -0.6, 'ochre'], ['mother', CENTRE - 0.5, -0.8, 'teal'], ['girl', CENTRE + 0.5, -0.4, 'rose', 0.7], ['elder', CENTRE + (P2() ? 1.7 : 2.6), -0.7, 'wool']]); poses(folk, 'up'); await arrive(CENTRE, '走到山腳下的麥田', { up: [5.2, 4.2], reach: [6.6, 11.6, 10] });
  await tell(16, 16, { '五穀必然茂盛': () => { crowns.forEach((stand, index) => later(index * 0.12, () => { bg(stand.birth(0.8)); play('pop'); })); play('rise'); }, '所結的穀實要響動': () => { chaffWind(CENTRE, { seconds: 4, rate: 50 }); play('wind'); [...field, ...crowns].forEach((stand, index) => { onUpdate(() => { stand.mesh.rotation.z = Math.sin(G.time * 2.2 + stand.p.x * 0.6 + index * 0.02) * 0.07; }); }); }, '如地上的草': () => { petals(20, CENTRE, 16); play('chime'); } }, { hold: 1.6 });
  await tell(17, 17, { '存到永遠': () => { skyTo('morning', 4); sunrise(5); play('light'); }, '因他蒙福': () => { cheer(folk, CENTRE); play('drum'); }, '稱他有福': () => { tune([0, 2, 4, 5, 7, 9]); } }, { hold: 1.6, endHold: 3.6 }); await close();
}

async function gloryFillsTheEarth() {
  // 卷二的末了：光從一個人那裡往四面鋪滿全地，全地的人說阿們
  openGround({ ...SKY.night, stars: 1.2, place: 'goodland' }, { mood: 'psalm', hill: 0.9, grass: 620, flowers: 0.8, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const old = cast('年老的大衛', CENTRE, { z: -0.9 }), folk = people(Array.from({ length: P2() ? 6 : 12 }, (_, index) => { const side = index % 2 ? 1 : -1, slot = Math.floor(index / 2); return [['elder', 'egyptw', 'mother', 'cushite', 'youth', 'merchant', 'widow', 'father', 'woman', 'philistine', 'boy', 'girl'][index], CENTRE + side * (1.4 + slot * (P2() ? 1 : 1.24)), -0.8 - slot % 2 * 0.5, ['wool', 'linen', 'teal', 'saffron', 'moss', 'purple', 'dim', 'ochre', 'rose', 'crimson', 'clay', 'sky'][index], index > 9 ? 0.72 : 1]; })), harp = strings({ count: P2() ? 9 : 13, centre: CENTRE, wide: P2() ? 9 : 19, low: 0.9, high: P2() ? 16 : 12, z: -5, thick: 0.05, fine: 1, dim: '#b89868' }), glory = farLights(1200), light = heaven(CENTRE, { z: -4, rest: 0.1, width: 1 }); old.face('harp'); poses(folk, 'down'); await arrive(CENTRE, '走到老人和眾人中間', { up: [5.4, 4.3], reach: [6.7, 11.8, 10.2] });
  await tell(18, 18, { '獨行奇事': () => { play('star'); harp.sweepAll(); }, '是應當稱頌的': () => { poses(folk, 'up'); play('horn'); tune([0, 2, 4, 5, 7]); } }, { hold: 1.2 });
  await tell(19, 19, { '他榮耀的名': () => { bg(light.to(0.9, 2)); play('light'); }, '榮耀充滿全地': () => { const count = P2() ? 420 : 900; for (let i = 0; i < count; i++) { const turn = i * 2.4, wide = Math.sqrt(i / count); glory.add(CENTRE + Math.cos(turn) * wide * (P2() ? 7 : 16), 0.9 + wide * wide * 0.6 + (i % 7) * 0.05, -2.6 + Math.sin(turn) * wide * 5 - wide * 2, i % 5 ? '#ffe2a0' : '#ffffff', G.time + wide * 3, 0.1 + i % 4 * 0.03); } skyTo('glory', 6); play('rise'); play('horn'); }, '阿們！阿們': () => { poses(folk, 'pray'); play('drum'); cheer(folk, CENTRE); harp.uniforms.sweep.value = 0; harp.sweepAll(); tune([0, 2, 4, 5, 7, 9, 11, 12]); petals(50, CENTRE, 20); flock('dove', 9, { y: 8, z: -8 }); } }, { hold: 2.8 });
  await tell(20, 20, { '耶西的兒子': () => { old.face('down'); play('harp'); }, '祈禱完畢': () => { old.face('pray'); tune([7, 5, 4, 2, 0], 0.4); glint(CENTRE, 2, -0.6, '#ffe2a0', 40); } }, { hold: 2.4, endHold: 6 }); await close(2.4);
}

export const SCENES = [endowTheKingWithJustice, rainOnTheMownGrass, fromSeaToSea, preciousInHisSight, grainOnTheMountaintops, gloryFillsTheEarth];
