// 詩篇第五十二篇：舌頭好像剃頭刀；我像上帝殿中的青橄欖樹
import { Actor, P2, R, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { chaffWind, stirDust } from './psalmland.js';
import { poses, shades, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { quake } from './battle.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function tongueLikeARazor() {
  // 多益在掃羅面前告狀，話像刀片飛出去
  openGround({ ...SKY.bronze, place: 'gilead' }, { mood: 'war', hill: 0.9, grass: 320, trees: [[CENTRE - 17, -5, 'oak'], [CENTRE + (P2() ? 2.8 : 4.4), -3.4, 'tamarisk']], sun: null }); const seat = CENTRE + (P2() ? 2 : 3), king = cast('掃羅王', seat, { z: -1.6 }), teller = shades([['officer', CENTRE - 0.4, -0.9, 'plum', 1.04]], { colour: '#94809c' })[0], guards = people([['soldier', seat + 1.1, -1.9, 'iron'], ['soldier', seat - 1.1, -1.9, 'ash']]); king.face('sit'); teller.face('side'); void guards; await arrive(CENTRE, '走到樹下告狀的人那裡');
  const blades = count => { for (let i = 0; i < count; i++) later(i * 0.3, () => { const blade = new Actor('razor', teller.p.x + 0.6, -0.6, { y: 1.9, scale: 0.5, sink: 0, shadow: false }), high = 1.9 + R() * 1.4; bg(tween(1.2, t => { blade.p.x = teller.p.x + 0.6 + t * (P2() ? 4.4 : 7); blade.p.y = 1.9 + (high - 1.9) * t; blade.mesh.rotation.z = t * 7; }, t => t).then(() => blade.remove())); play('star'); }); };
  await tell(1, 1, { '以東人多益': () => { teller.face('side'); play('say3'); }, '到了亞希米勒家': () => { king.face('up'); play('low'); }, '作這訓誨詩': 'harp', '以作惡自誇': () => { teller.face('up'); play('say5'); }, '是常存的': () => { const light = heaven(CENTRE - (P2() ? 2.4 : 3.6), { z: -4, rest: 0.001, width: 0.9 }); bg(light.to(0.8, 2)); play('light'); } }, { hold: 1 });
  await tell(2, 4, { '好像剃頭刀': () => { blades(4); play('clang'); }, '愛惡勝似愛善': 'low', '愛說謊': () => { blades(3); play('say2'); }, '詭詐的舌頭': () => { teller.face('side'); play('say5'); }, '毀滅的話': () => { blades(5); play('clang'); play('wind'); } }, { hold: 1, endHold: 3.2 }); await close();
}

async function pluckedFromTheTent() {
  // 一陣大風把帳棚連根拔走；財物散在地上
  openGround({ ...SKY.storm, place: 'arabia' }, { mood: 'war', hill: 1.2, grass: 90, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); const camp = new Actor('tent:3', CENTRE + (P2() ? 1.4 : 2.2), -2.2, { scale: 0.86 }), boaster = shades([['officer', CENTRE + (P2() ? 0.4 : 0.9), -1, 'plum']], { colour: '#94809c' })[0], tree = new Actor('baretree:1', CENTRE + (P2() ? 3.8 : 6), -2.6, { scale: 0.7 }), hoard = [[-0.6, 'goldheap:2'], [0.7, 'goldchest']].map(([dx, art]) => new Actor(art, CENTRE + (P2() ? 2 : 3) + dx, -0.6, { scale: 0.52 })), righteous = people([['elder', CENTRE - (P2() ? 1.6 : 2.4), -0.8, 'wool'], ['mother', CENTRE - (P2() ? 2.5 : 3.6), -1, 'teal'], ['youth', CENTRE - (P2() ? 3.3 : 4.6), -0.7, 'moss']]); boaster.face('up'); poses(righteous, 'side'); await arrive(CENTRE, '走到帳棚旁邊');
  await tell(5, 5, { '也要毀滅你': () => { bolt(CENTRE + (P2() ? 3 : 8), { z: -9 }); play('thunder'); boaster.face('glum'); }, '從你的帳棚中抽出': () => { chaffWind(CENTRE, { seconds: 5, rate: 90 }); play('wind'); play('creak'); const x = camp.p.x, y = camp.p.y; bg(tween(2.6, t => { camp.p.x = x + t * t * 13; camp.p.y = y + t * t * 6; camp.mesh.rotation.z = -t * t * 1.3; }).then(() => { camp.mesh.visible = false; })); bg(walkTo(boaster, CENTRE + 13, -1)); }, '從活人之地將你拔出': () => { const y = tree.p.y; play('crack'); bg(tween(2, t => { tree.p.y = y + t * t * 7; tree.mesh.rotation.z = -t * 0.9; tree.p.x += t * 0.05; }).then(() => { tree.mesh.visible = false; })); stirDust(tree.p.x, 24, 3); quake(0.14, 1.4); } }, { hold: 1.6, endHold: 1 });
  await tell(6, 7, { '看見而懼怕': () => { poses(righteous, 'up'); play('low'); }, '不以　神為他力量': 'say4', '豐富的財物': () => { hoard.forEach(item => { glint(item.p.x, 1, -0.4, '#ffe08a', 12); }); play('chime'); }, '邪惡上堅立': () => { play('thud'); hoard.forEach((item, index) => { bg(tween(0.8, t => { item.mesh.rotation.z = (index ? -1 : 1) * t * 0.5; })); }); stirDust(CENTRE + 3, 20, 3); } }, { endHold: 3.4 }); await close();
}

async function greenOliveTree() {
  // 殿的院子裡，青橄欖樹從小長到大
  const yard = sanctuary({ ...SKY.morning, place: 'moriah' }, { centre: CENTRE + (P2() ? 1 : 2), altarX: CENTRE + (P2() ? 3.8 : 7), priests: 0, mood: 'light' }), spot = CENTRE - (P2() ? 1.9 : 3), tree = new Actor('tree:olive:3', spot, -2, { scale: 0.34, sway: 0.02 }), man = cast('大衛', CENTRE - 0.2, { z: -0.6 }), folk = people([['elder', CENTRE + 13, -0.8, 'wool'], ['mother', CENTRE + 14.2, -0.5, 'rose'], ['boy', CENTRE + 15.2, -0.4, 'clay', 0.7]], { sp: 3 }); man.face('side', true); await arrive(CENTRE, '走到殿裡的橄欖樹下');
  await tell(8, 8, { '青橄欖樹': () => { bg(tween(4, t => { tree.mesh.scale.setScalar(1 + t * 1.5); })); play('chime'); play('rise'); later(1.6, () => glint(spot, 3.4, -1.8, '#c8f0a0', 34)); bg(yard.glory.to(0.8, 3)); play('light'); }, '的慈愛': () => { man.face('up'); tune([0, 2, 4, 5, 7]); } }, { hold: 2 });
  await tell(9, 9, { '要稱謝你': () => { holding(man, 'lyre', { dx: 0.4, dy: 0.62, scale: 0.56 }); tune([4, 5, 7, 9]); }, '在你聖民面前': () => { folk.forEach((person, index) => bg(walkTo(person, CENTRE + (P2() ? 1 : 1.4) + index * (P2() ? 1 : 1.3), person.p.z, true).then(() => person.face('up')))); play('step'); }, '這名本為美好': () => { flock('dove', 6, { y: 7, z: -8 }); petals(28, CENTRE, 16); play('chime'); tune([7, 9, 12]); } }, { hold: 1.6, endHold: 4.8 }); await close(1.8);
}

export const SCENES = [tongueLikeARazor, pluckedFromTheTent, greenOliveTree];
