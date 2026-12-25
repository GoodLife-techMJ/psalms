// 詩篇第一百零三篇：我的心哪，你要稱頌耶和華，不可忘記他的一切恩惠
import { Actor, Beast, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { chaffWind, stirDust, sunrise } from './psalmland.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { glide, growUp } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { village } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { farLights } from './battle.js';

const CENTRE = 10.4;

async function forgetNotAllHisBenefits() {
  // 天剛亮的窗邊，大衛一件一件數；每數一件，身邊就亮起一顆光；鷹飛上天
  openGround({ ...SKY.dawn, place: 'ephrath' }, { mood: 'psalm', hill: 1, grass: 560, flowers: 0.6, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const man = cast('年老的大衛', CENTRE, { z: -0.7 }), wide = P2() ? 1 : 1.5, gifts = ['gold', 'green', 'rose', 'blue', 'gold'].map((colour, index) => orbOfLight(CENTRE + (index - 2) * wide, (P2() ? 3.7 : 3.4) - Math.abs(index - 2) * 0.5, -1, { colour, size: 0.44 })), light = heaven(CENTRE, { z: -2.8, rest: 0.001, width: 0.9 }); man.face('harp'); await arrive(CENTRE, '走到天剛亮的山坡', { up: [4.6, 3.8], reach: [6.5, 11.4, 9.6] });
  const count = index => { bg(gifts[index].show(0.6)); play('chime'); };
  await tell(1, 2, { '（大衛的詩': 'harp', '也要稱頌': () => { man.face('up'); play('heart'); tune([0, 2, 4]); }, '一切恩惠': () => { play('light'); bg(light.to(0.4, 2)); } }, { hold: 0.8 });
  await tell(3, 4, { '一切罪孽': () => count(0), '一切疾病': () => count(1), '脫離死亡': () => count(2), '為你的冠冕': () => { count(3); const crown = new Actor('goldcrown', CENTRE, -0.6, { y: 4, scale: 0.4, sink: 0, shadow: false, birth: 0.001 }); crown.u.uLit.value = 0.4; bg(crown.birth(0.4)); bg(tween(1.6, t => { crown.p.y = 4 - t * 1.6; }).then(() => { glint(CENTRE, 2.6, -0.4, '#ffe2a0', 24); later(1.4, () => bg(tween(1, t => { crown.u.uBirth.value = Math.max(0.001, 1 - t); }))); })); } }, { hold: 1.2 });
  await tell(5, 5, { '得以知足': () => count(4), '如鷹返老還童': () => { man.kind = 'youth'; man.look('up', false); glint(CENTRE, 1.4, -0.4, '#ffffff', 44); glide('greateagle', [CENTRE - (P2() ? 6 : 10), 3, -4], [CENTRE + (P2() ? 5 : 9), P2() ? 10 : 8, -6], { seconds: 5, scale: P2() ? 0.4 : 0.5 }); play('rise'); play('wind'); tune([4, 7, 9]); } }, { hold: 3, endHold: 1 }); await close();
}

async function asFarAsTheEastIsFromTheWest() {
  // 受屈的人站直了；黑色的重擔往西邊飄走，太陽從東邊升起；父親抱住跑來的孩子
  openGround({ ...SKY.dusk, stars: 0.3, place: 'urland' }, { mood: 'strings', hill: 0.7, grass: 420, trees: [[-10, -6, 'palm'], [29, -6, 'palm']], sun: null }); const folk = people((P2() ? [-1.6, 0, 1.6] : [-3, -1, 1, 3]).map((dx, index) => [['widow', 'father', 'youth', 'elder'][index], CENTRE + dx, -0.8, ['sack', 'coat', 'ash', 'dim'][index]])), loads = folk.map(person => { const load = new Actor('bundle', person.p.x - 0.3, -0.9, { y: 1.5, scale: 0.9, sink: 0, shadow: false }); load.mat.color.set('#5c5070'); return load; }), light = heaven(CENTRE, { z: -4, rest: 0.001, width: 1.5 }); poses(folk, 'glum'); await arrive(CENTRE, '走到背著重擔的人中間');
  await tell(6, 7, { '受屈的人伸冤': () => { poses(folk, 'side'); play('horn'); bg(light.to(0.5, 2)); }, '使摩西知道': 'chime', '曉得他的作為': 'light' });
  await tell(8, 10, { '有憐憫，有恩典': () => { bg(light.to(0.9, 2)); play('light'); play('harp'); }, '也不永遠懷怒': 'breath', '沒有按我們的罪過': () => { poses(folk, 'pray'); play('heart'); } }, { hold: 0.8 });
  await tell(11, 12, { '天離地': () => { skyTo('night', 1.6, { stars: 1.4 }); play('star'); poses(folk, 'up'); }, '東離西有多遠': () => { skyTo('dawn', 2); sunrise(3); play('horn'); }, '離我們也有多遠': () => { loads.forEach((load, index) => { const from = [load.p.x, load.p.y]; later(index * 0.2, () => bg(tween(4, t => { load.p.x = from[0] - t * t * 22; load.p.y = from[1] + t * 5; load.mesh.scale.setScalar(1 - t * 0.6); }).then(() => { load.mesh.visible = false; }))); }); play('wind'); play('rise'); cheer(folk, CENTRE); tune([0, 2, 4, 5, 7]); } }, { hold: 2.6 });
  const family = await changeScene(() => { village({ ...SKY.gold, place: 'dothan' }, { start: CENTRE - 14, well: null, spacing: 5.4, mood: 'rest' }); const father = people([['father', CENTRE, -0.7, 'ochre']])[0], children = people([['boy', CENTRE - 8, -0.6, 'clay', 0.7], ['girl', CENTRE + 9, -0.6, 'rose', 0.7]], { sp: 3 }); father.face('down'); standBy(CENTRE); return { father, children }; });
  await tell(13, 14, { '憐恤他的兒女': () => { bg(walkTo(family.children[0], CENTRE - 0.8, -0.6).then(() => family.children[0].face('side'))); bg(walkTo(family.children[1], CENTRE + 0.8, -0.6).then(() => family.children[1].face('side', true))); play('step'); later(2, () => { glint(CENTRE, 1.6, -0.3, '#ffd0c0', 24); play('heart'); }); }, '敬畏他的人': 'light', '我們的本體': 'breath', '不過是塵土': () => { stirDust(CENTRE, 14, 3); play('harp'); } }, { hold: 2, endHold: 1 }); await close();
}

async function likeAFlowerOfTheField() {
  // 滿地的花開了；風一吹就沒有了；同一個地方，一代一代的人仍然站著
  openGround({ ...SKY.morning, place: 'twomountains' }, { mood: 'pipe', hill: 1, grass: 700, flowers: 0.001, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']] }); const flowers = Array.from({ length: P2() ? 14 : 28 }, (_, index) => { const flower = new Actor('fieldflower', CENTRE - (P2() ? 4.4 : 8.6) + index * (P2() ? 0.68 : 0.64), [-3, -2, -1.4, 0.1][index % 4], { scale: 0.8, sway: 0.04 }); flower.mesh.visible = false; return flower; }), child = people([['girl', CENTRE - (P2() ? 1 : 1.6), -0.7, 'rose', 0.74]])[0]; child.face('side'); await arrive(CENTRE, '走到野地裡');
  await tell(15, 16, { '如草一樣': () => { play('breath'); child.face('down'); }, '如野地的花': () => { flowers.forEach((flower, index) => later(index * 0.05, () => bg(growUp(flower, 1)))); play('pop'); play('chime'); child.face('up'); petals(16, CENTRE, 14); }, '經風一吹': () => { play('wind'); chaffWind(CENTRE); flowers.forEach((flower, index) => later(index * 0.04, () => bg(tween(1.2, t => { flower.mesh.rotation.z = -t * 1.3; flower.p.x += t * 0.12; flower.p.y += t * 0.03; flower.mat.transparent = true; flower.mat.opacity = 1 - t; }).then(() => { flower.mesh.visible = false; })))); child.face('glum'); }, '不再認識它': 'low' }, { hold: 1.6 });
  const line = people((P2() ? [0.4, 1.6, 2.8] : [0.2, 1.6, 3, 4.4]).map((dx, index) => [['mother', 'father', 'elder', 'elder'][index], CENTRE + 13 + dx, -0.8, ['teal', 'ochre', 'wool', 'linen'][index]]), { sp: 3.4 }), light = heaven(CENTRE + 0.6, { z: -4, rest: 0.001, width: 1.6 });
  await tell(17, 18, { '從亙古到永遠': () => { line.forEach(person => bg(walkTo(person, person.p.x - 13, person.p.z).then(() => person.face('up')))); play('step'); bg(light.to(0.9, 2)); play('light'); }, '子子孫孫': () => { child.face('up'); play('heart'); tune([0, 2, 4, 7]); }, '而遵行的人': () => { cheer([child, ...line], CENTRE); petals(16, CENTRE, 14); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function blessTheLordAllHisWorks() {
  // 天上的寶座；一圈一圈的光；地上的人和活物，最後是他自己
  openGround({ ...SKY.night, stars: 1.6, place: 'highland' }, { mood: 'psalm', hill: 1, grass: 560, flowers: 0.5, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']] }); const man = cast('年老的大衛', CENTRE, { z: -0.6 }), high = P2() ? 6.6 : 5.2, seat = new Actor('throne', CENTRE, -9, { y: high, scale: P2() ? 0.8 : 0.96, sink: 0, shadow: false, birth: 0.001 }), light = heaven(CENTRE, { z: -8, rest: 0.001, width: 1.3 }), lights = farLights(P2() ? 90 : 150), folk = people((P2() ? [-1.6, 1.6] : [-2.6, -1.3, 1.3, 2.6]).map((dx, index) => [['mother', 'father', 'elder', 'youth'][index], CENTRE + dx, -0.9, ['teal', 'ochre', 'wool', 'moss'][index]])); (P2() ? [['sheep', -3.2], ['deer', 3.2]] : [['sheep', -6.4], ['lion', -4.4], ['deer', 4.4], ['donkey', 6.6]]).forEach(([kind, dx]) => { const beast = new Beast(kind, CENTRE + dx, -1.8, { s: 0.8, flip: dx > 0 }); beast.t = 999; }); seat.u.uLit.value = 0.3; man.face('up'); poses(folk, 'down'); await arrive(CENTRE, '走到星空下的山上', { up: [5.2, 4.2], reach: [6.6, 11.6, 10] });
  const ring = (amount, radius) => { for (let i = 0; i < amount; i++) { const angle = i / amount * Math.PI * 2; lights.add(CENTRE + Math.cos(angle) * radius * (P2() ? 0.8 : 1.5), high + 2.4 + Math.sin(angle) * radius * 0.66, -9.6, i % 3 ? '#cfe0ff' : '#ffe2a0', i * 0.03, 0.2); } };
  await tell(19, 19, { '立定寶座': () => { bg(seat.birth(1.6)); bg(light.to(0.6, 2)); play('light'); play('horn'); }, '統管萬有': () => { tune([0, 4, 7]); } }, { hold: 1 });
  await tell(20, 21, { '大能的天使': () => { ring(P2() ? 24 : 36, 2.6); play('star'); play('chime'); }, '作他的諸軍': () => { ring(P2() ? 34 : 52, 4); play('star'); tune([2, 5, 9]); } }, { hold: 1 });
  await tell(22, 22, { '一切被他造的': () => { skyTo('dawn', 4); poses(folk, 'up'); play('sheep'); play('bird'); flock('dove', 7, { y: 8, z: -8 }); }, '我的心哪': () => { man.face('pray'); play('heart'); glint(CENTRE, 1.4, -0.3, '#ffe2a0', 30); }, '你要稱頌耶和華！': () => { later(1.2, () => { man.face('up'); cheer([man, ...folk], CENTRE); petals(26, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); }); } }, { hold: 3.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [forgetNotAllHisBenefits, asFarAsTheEastIsFromTheWest, likeAFlowerOfTheField, blessTheLordAllHisWorks];
