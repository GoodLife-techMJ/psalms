// 詩篇第四十四篇：列祖述說的事；我們卻沒有忘記你
import { Actor, Beast, P2, R, bg, glint, later, people, petals, play, tween, tweenEnv } from './kit.js';
import { backAway, stirDust, way } from './psalmland.js';
import { poses, shadeBeasts, shades, skyTo, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, sway, tell } from './narrate.js';
import { glimpse } from './visions.js';
import { heaven } from './actors.js';
import { bonfire } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { lampFor } from './citadel.js';
import { army, quake } from './battle.js';

const CENTRE = 10.4;

async function ourFathersToldUs() {
  // 火堆旁，祖父說從前的事；天上用光畫出葡萄樹、城
  openGround({ ...SKY.night, stars: 1, place: 'ephraimhills' }, { mood: 'strings', hill: 0.9, grass: 420, trees: [[-10, -6, 'oak'], [29, -6, 'fig']] }); bonfire(CENTRE - 0.2, -1.4, 0.8); const teller = people([['elder', CENTRE - (P2() ? 1.9 : 2.4), -1.2, 'wool']])[0], children = people([['boy', CENTRE + 1.2, -0.7, 'clay', 0.72], ['girl', CENTRE + 2.1, -0.9, 'rose', 0.7], ['youth', CENTRE + (P2() ? 3 : 3.2), -1.3, 'moss'], ['mother', CENTRE - (P2() ? 3.2 : 4), -1.5, 'teal']]); teller.face('sit'); poses(children, 'sit'); await arrive(CENTRE, '走到火堆旁邊', { up: [4.8, 3.8], reach: [6.4, 11.2, 9.4] });
  await tell(1, 1, { '在古時': () => { play('fire'); play('say2'); }, '我們親耳聽見了': () => { poses(children, 'up'); play('harp'); }, '述說過': () => { teller.face('up'); play('say4'); } });
  await tell(2, 2, { '趕出外邦人': () => { glimpse('swordblade', CENTRE - (P2() ? 2.6 : 5), P2() ? 7 : 6.2, { size: 1.4 }); play('horn'); }, '栽培了我們列祖': () => { glimpse('cluster', CENTRE + (P2() ? 1.6 : 1), P2() ? 7 : 6.2, { size: 1.8, colour: '#c8b0ff', seconds: 5 }); play('chime'); }, '發達': () => { play('star'); } }, { hold: 1 });
  await tell(3, 3, { '不是靠自己的刀劍': () => { play('clang'); teller.face('side'); }, '乃是靠你的右手': () => { const beam = heaven(CENTRE, { z: -5, rest: 0.001, width: 1.2 }); bg(beam.to(0.9, 2.4)); play('light'); play('horn'); }, '你喜悅他們': () => { poses(children, 'pray'); petals(18, CENTRE, 12); tune([0, 2, 4, 7]); } }, { hold: 1.6, endHold: 3.4 }); await close();
}

async function notByMyBow() {
  // 弓和刀放在地上，不靠它們
  openGround({ ...SKY.gold, place: 'gilead' }, { mood: 'hold', hill: 1, grass: 420, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const troops = army('israel', P2() ? 5 : 8, CENTRE - (P2() ? 3.6 : 5.6), { spacing: P2() ? 1 : 1.25, z: -1.2, rows: 1 }), foes = shades(Array.from({ length: P2() ? 3 : 5 }, (_, index) => [['officer', 'soldier'][index % 2], CENTRE + (P2() ? 2.6 : 3.6) + index * (P2() ? 1 : 1.2), -1.6 - index % 2 * 0.4])), light = heaven(CENTRE, { z: -3, rest: 0.2, width: 0.8 }); poses(foes, 'side', () => true); await arrive(CENTRE, '走到軍兵那裡');
  await tell(4, 5, { '你是我的王': () => { bg(light.to(0.9, 2)); play('horn'); poses(troops, 'up'); }, '使雅各得勝': 'light', '推倒我們的敵人': () => { poses(foes, 'bow'); quake(0.1, 1); play('thud'); }, '靠你的名': 'horn' });
  await tell(6, 7, { '不靠我的弓': () => { new Actor('bow', CENTRE - 0.7, 0.1, { scale: 0.7, shadow: false }); play('thud'); poses(troops, 'down'); }, '我的刀也不能': () => { new Actor('swordblade', CENTRE + 0.7, 0.1, { scale: 0.62, shadow: false }); play('clang'); }, '惟你救了我們': () => { light.pulse(1.4); poses(troops, 'pray'); }, '使恨我們的人羞愧': () => { backAway(foes, CENTRE, 8, 3); play('wind'); } });
  await tell(8, 8, { '誇耀': () => { cheer(troops, CENTRE); play('drum'); }, '永遠稱謝': () => { tune([0, 2, 4, 5, 7]); } }, { hold: 1, endHold: 1 }); await close();
}

async function likeSheepScattered() {
  // 羊群散在各處；四圍的人搖頭
  openGround({ ...SKY.ash, place: 'shephelah' }, { mood: 'grief', hill: 1.1, grass: 260, trees: [[-10, -6, 'olive'], [29, -6, 'broomtree']], sun: null }); const folk = people([['elder', CENTRE - 1, -0.9, 'wool'], ['mother', CENTRE + 0.1, -0.7, 'dim'], ['boy', CENTRE + 0.9, -0.5, 'clay', 0.7], ['youth', CENTRE - 2, -1.2, 'ash']]), herd = (P2() ? [-2.6, -1.4, 1.8, 2.8] : [-4.6, -3, 2.6, 3.8, 5]).map((dx, index) => new Beast('sheep', CENTRE + dx, -1.8 + index % 2 * 0.8, { s: 0.8, sp: 1.6, flip: dx > 0 })), crowd = shades(Array.from({ length: P2() ? 6 : 10 }, (_, index) => { const side = index % 2 ? 1 : -1, slot = Math.floor(index / 2); return [['merchant', 'counsellor', 'officer', 'scoundrel'][index % 4], CENTRE + side * ((P2() ? 2.4 : 4) + slot * (P2() ? 1 : 1.3)), -2.6 - slot % 2 * 0.5]; }), { hidden: true }); poses(folk, 'glum'); await arrive(CENTRE, '走到受羞辱的人身邊');
  await tell(9, 10, { '丟棄了我們': 'low', '軍兵同去': () => { play('wind'); }, '轉身退後': () => { play('step'); poses(folk, 'side', () => true); }, '任意搶奪': () => { play('drum'); poses(folk, 'glum'); } });
  await tell(11, 12, { '被吃的羊': 'sheep', '分散在列邦中': () => { herd.forEach((sheep, index) => { sheep.sp = 2.4; bg(sheep.go(sheep.p.x < CENTRE ? CENTRE - 14 : CENTRE + 14, sheep.p.z, false)); void index; }); play('sheep'); play('step'); }, '也不賺利': () => { new Actor('silvercup', CENTRE + 1.8, 0.2, { scale: 0.44 }); play('chime'); }, '加添你的資財': 'low' });
  await tell(13, 14, { '鄰國的羞辱': () => { crowd.appear(1); poses(crowd, 'side', index => index % 2 === 1); play('say3'); }, '嗤笑譏刺': 'say5', '作了笑談': 'say2', '向我們搖頭': () => { sway(crowd, 0.09, 6); play('say5'); } });
  await tell(15, 16, { '終日在我面前': 'heart', '將我遮蔽': () => { poses(folk, 'bow'); bg(tweenEnv({ hemiI: 0.42, keyI: 0.3 }, 3)); }, '辱罵毀謗人': 'say3', '報仇人的緣故': 'low' }, { endHold: 3 }); await close();
}

async function weHaveNotForgotten() {
  openGround({ ...SKY.deepnight, stars: 0.6, place: 'steppe' }, { mood: 'strings', hill: 0.8, grass: 240, trees: [[-10, -6, 'broomtree'], [29, -6, 'broomtree']] }); const folk = people([['elder', CENTRE - (P2() ? 1.2 : 1.6), -0.9, 'wool'], ['mother', CENTRE, -0.7, 'teal'], ['youth', CENTRE + (P2() ? 1.1 : 1.4), -1, 'moss'], ['boy', CENTRE + 0.6, -0.4, 'clay', 0.7]]), lamps = folk.slice(0, 3).map(person => lampFor(person, { strength: 0.001 })), jackals = shadeBeasts('wolf', P2() ? [[CENTRE - 3.4, -2.4], [CENTRE + 3.6, -2.2]] : [[CENTRE - 6, -2.4], [CENTRE - 4.4, -3], [CENTRE + 4.6, -2.8], [CENTRE + 6.2, -2.2]], { scale: 0.86 }), road = way(t => [CENTRE - (P2() ? 7 : 14) + t * (P2() ? 14 : 28), 0.2 + Math.sin(t * 6) * 0.25], { wide: 1.2, colour: '#8c7458' }); poses(folk, 'glum'); await arrive(CENTRE, '走到拿著燈的人身邊');
  await tell(17, 18, { '這都臨到': 'low', '沒有忘記你': () => { lamps.forEach((lamp, index) => later(index * 0.5, () => { bg(tween(1, t => { lamp.k = t * 0.8; })); play('chime'); })); poses(folk, 'up'); }, '你的約': 'harp', '我們的心沒有退後': 'heart', '你的路': () => { bg(road.lit(0.7, 2)); play('light'); } }, { hold: 1 });
  await tell(19, 19, { '野狗之處': () => { play('low'); jackals.closeIn?.(CENTRE, 0.8); }, '用死蔭遮蔽我們': () => { bg(tweenEnv({ hemiI: 0.34, keyI: 0.2 }, 2)); poses(folk, 'bow'); play('wind'); } });
  await tell(20, 21, { '忘了　神的名': 'low', '向別神舉手': () => { play('say2'); }, '鑒察這事': () => { play('star'); starFall(); }, '曉得人心裡': () => { poses(folk, 'pray'); folk.forEach(person => glint(person.p.x, 1.4, -0.4, '#ffd0a0', 12)); play('heart'); } });
  await tell(22, 22, { '終日被殺': () => { poses(folk, 'glum'); play('low'); }, '將宰的羊': () => { play('sheep'); lamps.forEach(lamp => bg(tween(2, t => { lamp.k = 0.8 + t * 0.3; }))); } }, { endHold: 3.2 }); await close();
}

const starFall = () => { for (let i = 0; i < 5; i++) later(i * 0.24, () => glint(CENTRE - 4 + i * 2, 7 + R() * 2, -7, '#cfe0ff', 14)); };

async function riseUpAndHelp() {
  // 伏在塵土裡的人向上看；天慢慢亮
  openGround({ ...SKY.mist, place: 'dust' }, { mood: 'grief', hill: 0.8, grass: 60, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); const folk = people([['elder', CENTRE - (P2() ? 2.2 : 3), -1, 'sack'], ['mother', CENTRE - (P2() ? 1 : 1.4), -0.7, 'dim'], ['youth', CENTRE + 0.3, -1, 'ash'], ['widow', CENTRE + (P2() ? 1.5 : 1.8), -0.7, 'dim'], ['boy', CENTRE + (P2() ? 2.5 : 3), -0.6, 'clay', 0.7]]), light = heaven(CENTRE, { z: -2.8, rest: 0.001, width: 0.9 }); poses(folk, 'pray'); await arrive(CENTRE, '走到伏在地上的人身邊');
  await tell(23, 24, { '求你睡醒': () => { folk[0].face('up'); play('horn'); }, '求你興起': () => { play('horn'); play('drum'); }, '為何掩面': () => { poses(folk, 'glum'); play('low'); }, '所受的欺壓': 'wind' });
  await tell(25, 25, { '伏於塵土': () => { poses(folk, 'bow'); stirDust(CENTRE, 26, 7); play('low'); }, '緊貼地面': 'heart' }, { hold: 1.2 });
  await tell(26, 26, { '起來幫助我們': () => { bg(light.to(1, 2.4)); play('light'); play('horn'); skyTo('dawn', 4); poses(folk, 'up'); }, '憑你的慈愛': () => { tune([0, 2, 4, 5, 7]); petals(20, CENTRE, 14); poses(folk, 'pray'); } }, { hold: 2, endHold: 4.8 }); await close(1.8);
}

export const SCENES = [ourFathersToldUs, notByMyBow, likeSheepScattered, weHaveNotForgotten, riseUpAndHelp];
