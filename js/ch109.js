// 詩篇第一百零九篇：他們以恨報愛，但我專心祈禱；他必站在窮乏人的右邊
import { Actor, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { poses, shades, skyTo, tears, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cheer, gloomAround, openGround } from './kingdom.js';

const CENTRE = 10.4;

async function aLyingTongue() {
  // 影子圍成半圈說話，話像灰色的煙飄過來；中間的人不回嘴，一直禱告
  openGround({ ...SKY.dusk, stars: 0.1, place: 'zoar' }, { mood: 'grief', hill: 0.8, grass: 120, trees: [[-10, -6, 'rock:1'], [29, -6, 'broomtree']], sun: null }); const man = cast('逃難的大衛', CENTRE, { z: -0.6 }), ring = shades((P2() ? [-2.4, -1.3, 1.3, 2.4] : [-3.4, -2.2, 2.2, 3.4, 4.6]).map((dx, index) => [['counsellor', 'merchant', 'prince', 'man', 'officer'][index], CENTRE + dx, -1.6 - (index % 2) * 0.3, ['plum', 'purple', 'crimson', 'dim', 'iron'][index]])), light = heaven(CENTRE, { z: -2.4, rest: 0.001, width: 0.7 }); ring.forEach(person => person.face('side', person.p.x > CENTRE)); man.face('glum'); await arrive(CENTRE, '走到被人圍著的人旁邊');
  const words = () => { ring.forEach((person, index) => later(index * 0.2, () => { play('say' + (1 + index % 6)); for (let i = 0; i < 6; i++) later(i * 0.1, () => glint(person.p.x + (CENTRE - person.p.x) * i / 6, 2.2 + Math.sin(i) * 0.2, -0.8, '#5c5068', 5)); })); };
  await tell(1, 3, { '（大衛的詩': 'harp', '不要閉口不言': () => { man.face('up'); play('breath'); }, '張開攻擊我': words, '他們圍繞我': () => { ring.forEach(person => bg(walkTo(person, CENTRE + (person.p.x - CENTRE) * 0.78, person.p.z).then(() => person.face('side', person.p.x > CENTRE)))); play('step'); }, '無故地攻打我': 'low' }, { hold: 0.8 });
  await tell(4, 5, { '以報我愛': words, '專心祈禱': () => { man.face('pray'); play('heart'); bg(light.to(0.7, 2)); play('light'); }, '以恨報愛': () => { play('low'); play('breath'); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function heGaveEveryBitterWordToGod() {
  // 夜裡，他一個人把心裡最重的話都說出來；每一句都變成一點灰，往上飛進光裡，就不在他手上了
  openGround({ ...SKY.deepnight, stars: 0.6, place: 'burnt' }, { mood: 'grief', hill: 0.6, grass: 30, trees: [], sun: null }); const man = cast('逃難的大衛', CENTRE - (P2() ? 1 : 1.6), { z: -0.6 }), light = heaven(CENTRE + (P2() ? 0.8 : 1.2), { z: -4, rest: 0.34, width: 1 }), cloak = new Actor('mantle', CENTRE + (P2() ? 1.6 : 2.8), -1, { scale: 1, birth: 0.001 }); cloak.mat.color.set('#40364c'); man.face('sit'); await arrive(CENTRE, '走到一個人的夜裡', { up: [4.6, 3.8], reach: [6.4, 11.2, 9.4] });
  let said = 0; const giveUp = () => { const from = [man.p.x + 0.3, 2.2], goal = [CENTRE + (P2() ? 0.8 : 1.2), P2() ? 8 : 6.4], mote = new Actor('ash', from[0], -1, { y: from[1], scale: 0.5, sink: 0, shadow: false }); said += 1; mote.mat.transparent = true; const bend = said % 2 ? 1.2 : -1; play('breath'); bg(tween(3.4, t => { mote.p.x = from[0] + (goal[0] - from[0]) * t + Math.sin(t * Math.PI) * bend; mote.p.y = from[1] + (goal[1] - from[1]) * t; mote.mat.opacity = 1 - t * t; }).then(() => { mote.mesh.visible = false; glint(goal[0], goal[1], -3.6, '#ffe2a0', 10); })); };
  await tell(6, 10, { '惡人轄制他': () => { man.face('glum'); play('low'); giveUp(); }, '擔當罪名': giveUp, '年日短少': giveUp, '兒女為孤兒': () => { giveUp(); tears(man, 4, 5); }, '出來求食': giveUp }, { hold: 0.4 });
  await tell(11, 15, { '牢籠他': giveUp, '施恩': giveUp, '後人斷絕': giveUp, '被耶和華記念': giveUp, '名號斷絕': () => { giveUp(); man.face('bow'); play('low'); } }, { hold: 0.6 });
  await tell(16, 20, { '不想施恩': 'breath', '他愛咒罵': 'say5', '當衣服穿上': () => { bg(cloak.birth(1)); play('low'); }, '如水進他裡面': 'splash', '遮身的衣服': () => { gloomAround(cloak, 0.6); play('wind'); }, '所受的報應': () => { bg(light.to(0.9, 2)); play('light'); bg(tween(2.4, t => { cloak.mat.transparent = true; cloak.mat.opacity = 1 - t; }).then(() => { cloak.mesh.visible = false; })); man.face('pray'); play('harp'); } }, { hold: 2, endHold: 1 }); await close();
}

async function likeAShadowThatLengthens() {
  // 太陽快下山，影子拉得很長；蝗蟲被風抖掉；沒有吃東西的人坐在路邊
  openGround({ ...SKY.ember, place: 'aramdry' }, { mood: 'strings', hill: 0.7, grass: 60, trees: [[-10, -6, 'broomtree'], [29, -6, 'rock:2']] }); const man = cast('逃難的大衛', CENTRE + 0.4, { z: -0.7 }), passers = shades((P2() ? [8] : [9, 10.4]).map((dx, index) => [['merchant', 'counsellor'][index], CENTRE + dx, -1.4, ['plum', 'dim'][index]])); man.face('sit'); await arrive(CENTRE, '走到路邊坐著的人旁邊');
  await tell(21, 22, { '為你的名恩待我': () => { man.face('pray'); play('heart'); }, '困苦窮乏': 'low', '內心受傷': () => { man.face('glum'); play('breath'); } }, { hold: 0.6 });
  await tell(23, 25, { '如日影': () => { skyTo('dusk', 4, { stars: 0.4 }); play('wind'); }, '如蝗蟲被抖出來': () => { for (let i = 0; i < 8; i++) later(i * 0.12, () => { const bug = new Actor('locust', man.p.x, -0.6, { y: 1.6, scale: 0.5, sink: 0, shadow: false }), side = i % 2 ? 1 : -1; bg(tween(2, t => { bug.p.x = man.p.x + side * t * (3 + i * 0.4); bug.p.y = 1.6 + Math.sin(t * 3) * 1.4; }).then(() => { bug.mesh.visible = false; })); }); play('bees'); }, '膝骨軟弱': () => { man.face('sit'); play('low'); }, '看見我便搖頭': () => { passers.forEach(person => bg(walkTo(person, CENTRE - 16, person.p.z))); play('step'); later(1.6, () => play('say3')); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function heStandsAtTheRightHandOfTheNeedy() {
  // 他的右邊站著一道光；別人的外袍掉在地上，他站起來，在眾人中間開口唱
  openGround({ ...SKY.dawn, place: 'judea' }, { mood: 'psalm', hill: 0.9, grass: 420, flowers: 0.4, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const man = cast('逃難的大衛', CENTRE - (P2() ? 0.4 : 0.6), { z: -0.7 }), light = heaven(CENTRE + (P2() ? 0.7 : 0.8), { z: -0.9, rest: 0.001, width: 0.5 }), foes = shades((P2() ? [2.8] : [3.6, 4.8]).map((dx, index) => [['prince', 'counsellor'][index], CENTRE + dx, -1.2, ['crimson', 'plum'][index]])); man.face('glum'); foes.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到天亮的地方');
  await tell(26, 27, { '求你幫助我': () => { man.face('pray'); play('heart'); }, '這是你的手': () => { bg(light.to(0.9, 2)); play('light'); play('horn'); } }, { hold: 0.8 });
  await tell(28, 29, { '任憑他們咒罵': 'say4', '惟願你賜福': () => { glint(man.p.x, 2.6, -0.4, '#ffe2a0', 30); play('chime'); man.face('up'); }, '必蒙羞': () => { poses(foes, 'glum'); play('low'); }, '遮身': () => { foes.forEach(person => bg(walkTo(person, CENTRE + 16, person.p.z))); play('step'); } }, { hold: 0.8 });
  const crowd = people((P2() ? [1.9, 2.9] : [2.2, 3.4, 4.6, 5.8]).map((dx, index) => [['mother', 'elder', 'youth', 'widow'][index], CENTRE + dx + 11, -0.9, ['teal', 'wool', 'moss', 'sack'][index]]), { sp: 3.2 });
  await tell(30, 31, { '極力稱謝': () => { crowd.forEach(person => bg(walkTo(person, person.p.x - 11, person.p.z).then(() => person.face('up')))); play('step'); man.face('harp'); tune([0, 2, 4, 5]); }, '窮乏人的右邊': () => { bg(light.to(1.1, 1.6)); play('light'); }, '救他脫離': () => { man.face('up'); cheer([man, ...crowd], CENTRE); flock('dove', 6, { y: 8, z: -8 }); petals(24, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [aLyingTongue, heGaveEveryBitterWordToGod, likeAShadowThatLengthens, heStandsAtTheRightHandOfTheNeedy];
