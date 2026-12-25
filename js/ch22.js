// 詩篇第二十二篇：為甚麼離棄我；四面都是野獸的影子；後來，在大會中讚美
import { Actor, P2, R, baby, bg, glint, later, people, petals, play, tween } from './kit.js';
import { moonByNight, shieldOfLight, stirDust, sunrise } from './psalmland.js';
import { poses, shadeBeasts, shades, skyTo, tears, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, sway, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { home, village } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { lampFor } from './citadel.js';
import { quake } from './battle.js';
import { feast } from './sanctuary.js';
import { assembly } from './gathering.js';

const CENTRE = 10.4;

async function whyHaveYouForsakenMe() {
  // 一個人在很大的曠野裡，白天喊，夜裡也喊
  openGround({ ...SKY.scorch, place: 'paran' }, { mood: 'grief', hill: 0.8, grass: 40, flowers: 0, trees: [] }); moonByNight(); const man = cast('逃難的大衛', CENTRE, { z: -0.6 }), elders = shades([['abraham', CENTRE - (P2() ? 3.2 : 5), -3.4, 'wool'], ['noah', CENTRE - (P2() ? 2 : 3.4), -3.7, 'clay'], ['samuelold', CENTRE + (P2() ? 2.2 : 3.6), -3.7, 'wool'], ['judge', CENTRE + (P2() ? 3.3 : 5.2), -3.4, 'wool']], { hidden: true, colour: '#e8dcb8' }); man.face('up'); await arrive(CENTRE, '走到一個人身邊', { reach: [6.6, 11.4, 9.6], up: [4.6, 3.8] });
  await tell(1, 2, { '為甚麼離棄我': () => { man.face('pray'); play('low'); }, '遠離不救我': 'wind', '唉哼的言語': () => { man.face('glum'); tears(man, 5); }, '白日呼求': () => { man.face('pray'); play('breath'); }, '夜間呼求': () => { skyTo('deepnight', 2.6, { stars: 1.2 }); play('low'); }, '並不住聲': () => { man.face('up'); play('harp'); } }, { hold: 1.4 });
  await tell(3, 5, { '你是聖潔的': () => { play('light'); skyTo('deepnight', 2, { stars: 1.8 }); }, '讚美為寶座': 'horn', '我們的祖宗': () => { elders.appear(1.6); play('harp'); }, '便解救他們': () => { poses(elders, 'up'); glint(CENTRE, 5, -3, '#ffe2a0', 26); }, '就不羞愧': 'chime' }, { endHold: 3 }); await close();
}

async function scornedByMen() {
  village({ ...SKY.dusk, stars: 0.1, hemiI: 1.1 }, { place: 'ephrath', mood: 'grief', well: null, sun: null }); const man = cast('逃難的大衛', CENTRE, { z: -0.8 }), mockers = shades([['prince', CENTRE - (P2() ? 3.3 : 4.6), -0.8, 'plum'], ['scoundrel', CENTRE - (P2() ? 2.2 : 3), -1.3], ['woman', CENTRE + (P2() ? 2.2 : 2.8), -1.3], ['counsellor', CENTRE + (P2() ? 3.3 : 4.2), -0.8, 'crimson'], ['officer', CENTRE + (P2() ? 4.2 : 5.6), -1.4]], { colour: '#a49cb4' }); man.face('glum'); mockers.forEach((person, index) => person.face('side', index > 1)); await arrive(CENTRE, '走進圍著他的人群');
  await tell(6, 8, { '我是蟲': () => { man.face('bow'); play('low'); }, '眾人羞辱': 'say3', '都嗤笑我': () => { sway(mockers, 0.06, 7); play('say5'); }, '撇嘴搖頭': 'say3', '可以救他吧': () => { poses(mockers, 'up'); play('say6'); }, '搭救他吧': 'say3' }, { endHold: 1.2 });
  const cradle = await changeScene(() => { home({ hemiI: 0.9, keyI: 0.8 }, { centre: CENTRE, table: false, family: false, mood: 'rest', door: 22, lamps: [CENTRE - 3, CENTRE + 4] }); new Actor('rug', CENTRE, -1.8, { sink: 0.62, shadow: false }); const mother = people([['mother', CENTRE, -1.1, 'teal']])[0], light = heaven(CENTRE, { z: -2.6, rest: 0.4, width: 0.4 }); mother.face('down'); baby(mother, 'boy'); standBy(CENTRE); return { mother, light }; }, { tint: '#3c2814' });
  await tell(9, 10, { '出母腹的': 'heart', '在母懷裡': () => { play('harp'); sway([cradle.mother], 0.05, 1.6); }, '交在你手裡': () => { cradle.light.pulse(1.1); }, '你就是我的': () => { cradle.mother.face('up'); play('chime'); } }, { endHold: 2 });
  const alone = await changeScene(() => { openGround({ ...SKY.night, stars: 0.4, place: 'paran', hemiI: 0.74, keyI: 0.72 }, { mood: 'grief', hill: 0.8, grass: 40, flowers: 0, trees: [] }); const person = cast('逃難的大衛', CENTRE, { z: -0.6 }); person.face('up'); standBy(CENTRE, { reach: [6.8, 12, 10], up: [4.8, 4] }); return person; });
  await tell(11, 11, { '不要遠離我': () => { alone.face('pray'); play('low'); }, '急難臨近': 'thunder', '沒有人幫助我': () => { alone.face('glum'); play('wind'); } }, { endHold: 3 }); await close();
}

async function surrounded() {
  // 公牛、獅子、犬類，都只有影子；人蜷在中間
  openGround({ ...SKY.ash, place: 'paran', hemiI: 0.72, keyI: 0.68 }, { mood: 'war', hill: 0.8, grass: 40, flowers: 0, trees: [[0, -5.6, 'rock:2'], [21, -5.6, 'rock:3']], sun: null }); const man = cast('逃難的大衛', CENTRE, { z: -0.7 }), bulls = shadeBeasts('ox', P2() ? [[CENTRE - 4, -2.2], [CENTRE + 4, -2.2], [CENTRE + 2.4, -3.6]] : [[CENTRE - 6, -2], [CENTRE - 3.6, -3.4], [CENTRE + 3.8, -3.4], [CENTRE + 6.2, -2]], { scale: 1.2 }); man.face('glum'); await arrive(CENTRE, '走到他身邊');
  await tell(12, 13, { '公牛圍繞我': () => { bulls.closeIn(0.3, 3); play('rumble'); }, '巴珊大力': () => { quake(0.16, 2); play('roar'); }, '抓撕吼叫': 'roar' });
  await tell(14, 15, { '如水被倒出來': () => { man.face('bow'); play('splash'); bg(tween(2.4, () => { if (R() < 0.5) glint(man.p.x, 1, -0.4, '#8cc4f0', 1); })); }, '如蠟鎔化': 'low', '如同瓦片': () => { play('crack'); [-0.9, 0.8, 1.5].forEach((dx, index) => new Actor('clayjar:1', CENTRE + dx, 0.2 + index % 2 * 0.3, { scale: 0.44, shadow: false })); }, '死地的塵土': () => { stirDust(CENTRE, 40, 5); play('wind'); } });
  bulls.flee(6, 1.6); const pack = shadeBeasts('wolf', P2() ? [[CENTRE - 3.6, -1.8], [CENTRE + 3.6, -1.8], [CENTRE - 2.2, -3.2]] : [[CENTRE - 5, -1.6], [CENTRE - 3, -3], [CENTRE + 3.4, -3], [CENTRE + 5.4, -1.6]], { scale: 0.92 }), casters = shades([['soldier', CENTRE + (P2() ? 2 : 3), -2.4], ['officer', CENTRE + (P2() ? 3.2 : 4.4), -2.7]], { hidden: true });
  await tell(16, 18, { '犬類圍著我': () => { pack.closeIn(0.35, 2.4); play('low'); }, '惡黨環繞我': 'drum', '我的手': () => { man.face('glum'); play('heart'); }, '都能數過': 'heart', '瞪著眼看我': () => { casters.appear(1); poses(casters, 'down'); }, '分我的外衣': () => { new Actor('garment', CENTRE + (P2() ? 2.5 : 3.6), -1.5, { scale: 0.62, shadow: false }); play('creak'); }, '拈鬮': () => { new Actor('lotjar', CENTRE + (P2() ? 3.3 : 4.8), -1.7, { scale: 0.44 }); play('clang'); } }, { endHold: 3 }); await close();
}

async function comeQuickly() {
  openGround({ ...SKY.night, stars: 0.3, place: 'paran', hemiI: 0.7, keyI: 0.68 }, { mood: 'strings', hill: 0.8, grass: 60, trees: [] }); const man = cast('逃難的大衛', CENTRE, { z: -0.7 }), pack = shadeBeasts('wolf', [[CENTRE - (P2() ? 3.6 : 5), -1.8], [CENTRE + (P2() ? 3.6 : 5), -1.6]]), lion = shadeBeasts('lion', [[CENTRE + (P2() ? 2.4 : 3.2), -3.2], [CENTRE - (P2() ? 2.2 : 3), -3.4]]), light = heaven(CENTRE, { z: -1.8, rest: 0.001, width: 0.7 }), ring = shieldOfLight(man, { size: 4 }); man.face('pray'); await arrive(CENTRE, '走到他身邊');
  await tell(19, 21, { '不要遠離我': 'low', '快來幫助我': () => { man.face('up'); play('horn'); }, '脫離刀劍': 'clang', '脫離犬類': () => { pack.closeIn(0.3, 1.6); play('low'); }, '獅子的口': () => { lion.closeIn(0.3, 1.4); play('roar'); }, '你已經應允我': () => { bg(light.to(1.1, 1)); ring.to(1, 1); play('light'); skyTo('dawn', 3); sunrise(5); }, '野牛的角': () => { pack.flee(); lion.flee(); play('horn'); man.face('pray'); } }, { hold: 1.2, endHold: 4 }); await close();
}

async function inTheCongregation() {
  openGround({ ...SKY.morning, place: 'moriah' }, { mood: 'psalm', hill: 1, grass: 560, flowers: 0.4, trees: [[-10, -5.8, 'olive'], [29, -5.8, 'olive']] }); const man = cast('大衛', CENTRE, { z: -0.9, scale: 1.06 }), crowd = assembly(P2() ? 12 : 22, CENTRE, { standing: true, inner: 1.7 }), light = heaven(CENTRE, { z: -3.4, rest: 0.3, width: 0.6 }); man.face('down'); await arrive(CENTRE, '走進大會');
  await tell(22, 24, { '我的弟兄': () => { man.face('side'); play('harp'); }, '在會中我要讚美你': () => { man.face('pray'); play('horn'); }, '敬畏耶和華的人': () => { poses(crowd, 'up'); }, '雅各的後裔': () => { cheer(crowd, CENTRE); }, '懼怕他': () => { poses(crowd, 'bow'); play('low'); }, '受苦的人': () => { bg(light.to(0.9, 2)); play('light'); }, '他就垂聽': () => { poses(crowd, 'up'); play('harp'); } });
  await tell(25, 26, { '從你而來的': 'chime', '還我的願': () => { man.face('bow'); play('harp'); }, '必吃得飽足': () => { feast(CENTRE, -1.7, P2() ? 1 : 3); }, '必讚美他': () => { petals(24, CENTRE, 15); }, '永遠活著': () => { cheer(crowd, CENTRE); tune(); } }, { endHold: 3.6 }); await close();
}

async function allTheEndsOfTheEarth() {
  // 四方的人往中間走來；最後，燈一個傳一個，傳給將要生的民
  openGround({ ...SKY.gold, place: 'ridge' }, { mood: 'light', hill: 0.8, grass: 520, flowers: 0.3, trees: [[-11, -6, 'oak'], [30, -6, 'oak']] }); const kinds = [['cushite', 'sun'], ['envoy', 'coloured'], ['pharaoh', 'linen'], ['sheba', 'turquoise'], ['assyrian', 'crimson'], ['philistine', 'teal'], ['persian', 'saffron'], ['sailor', 'sky']].slice(0, P2() ? 6 : 8), nations = people(kinds.map(([kind, garb], index) => [kind, CENTRE + (index % 2 ? 1 : -1) * (12 + index * 0.8), -0.8 - index % 3 * 0.6, garb]), { sp: 3 }), light = heaven(CENTRE, { z: -4, rest: 0.5, width: 0.9 }); await arrive(CENTRE, '走到光的前面');
  await tell(27, 29, { '地的四極': () => { nations.forEach((person, index) => { const slot = Math.floor(index / 2), side = index % 2 ? 1 : -1; bg(walkTo(person, CENTRE + side * (1 + slot * (P2() ? 1.3 : 1.6)), person.p.z, side > 0).then(() => person.face('up'))); }); play('horn'); }, '你面前敬拜': () => { later(1.4, () => poses(nations, 'bow')); }, '國權是耶和華的': () => { light.pulse(1.5); }, '一切豐肥的人': 'chime', '下到塵土中': 'low', '在他面前下拜': () => { poses(nations, 'bow'); play('harp'); } });
  const line = await changeScene(() => { openGround({ ...SKY.dusk, stars: 0.5, place: 'ridge' }, { mood: 'psalm', hill: 0.8, grass: 420, trees: [[-1, -6, 'oak'], [22, -6, 'oak']] }); const row = people([['elder', 0, -0.7, 'wool'], ['father', 0, -0.9, 'ochre'], ['mother', 0, -0.7, 'teal'], ['youth', 0, -0.9, 'sky'], ['girl', 0, -0.6, 'rose', 0.74], ['boy', 0, -0.6, 'moss', 0.6]].map(([kind, , z, garb, scale], index) => [kind, CENTRE + (index - 2.5) * (P2() ? 1.4 : 1.9), z, garb, scale || 1])), lamps = row.map(person => lampFor(person, { strength: 0 })); poses(row, 'side'); standBy(CENTRE); return { row, lamps }; });
  await tell(30, 31, { '必有後裔': () => { line.lamps.forEach((lamp, index) => later(index * 1.05, () => { bg(tween(0.8, t => { lamp.k = t; })); play('chime'); line.row[index].face('down'); })); }, '傳與後代': 'harp', '將要生的民': () => { skyTo('night', 4, { stars: 1.4 }); play('star'); }, '是他所行的': () => { poses(line.row, 'up'); play('light'); tune(); } }, { endHold: 5.6 }); await close(2);
}

export const SCENES = [whyHaveYouForsakenMe, scornedByMen, surrounded, comeQuickly, inTheCongregation, allTheEndsOfTheEarth];
