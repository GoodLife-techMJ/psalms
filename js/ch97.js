// 詩篇第九十七篇：密雲和幽暗在他的四圍；散布亮光是為義人，預備喜樂是為正直人
import { Actor, P2, bg, fire, flock, glint, later, people, petals, play, tween } from './kit.js';
import { shieldOfLight, stirDust, sunrise } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { furrows } from './psalmstage.js';
import { growUp, meltLikeWax } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { cityGate } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { dance } from './choir.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function cloudsAndThickDarkness() {
  // 海島上的人抬頭；密雲四合，中間透出光；火在前面走，閃電，山像蠟熔化；最後雲開了
  openGround({ ...SKY.storm, place: 'south' }, { mood: 'war', hill: 0.8, grass: 460, trees: [[-10, -6, 'palm'], [29, -6, 'palm']], sun: null }); const folk = people((P2() ? [-1.8, -0.6, 0.6, 1.8] : [-3, -1.8, -0.6, 0.6, 1.8, 3]).map((dx, index) => [['father', 'mother', 'boy', 'elder', 'girl', 'merchant'][index], CENTRE + dx, -0.7, ['ochre', 'teal', 'clay', 'wool', 'rose', 'plum'][index], index === 2 || index === 4 ? 0.74 : 1])), clouds = (P2() ? [-4, -2, 2, 4] : [-10, -6.6, -3.4, 3.4, 6.6, 10]).map((dx, index) => new Actor('stormcloud', CENTRE + dx * 2.2, -9 - index % 2, { y: (P2() ? 6 : 4.8) + index % 2 * 1.3, scale: P2() ? 0.5 : 0.62, sink: 0, shadow: false })), peaks = (P2() ? [['nebo', -2.6, 0.34], ['horeb', 2.7, 0.36]] : [['nebo', -7, 0.5], ['horeb', 7, 0.52]]).map(([name, dx, scale]) => new Actor('mountain:' + name, CENTRE + dx, -13, { scale, shadow: false })), light = heaven(CENTRE, { z: -9.4, rest: 0.001, width: 1.6 }); poses(folk, 'up'); await arrive(CENTRE, '走到海島上的人中間', { up: [4.8, 4], reach: [6.6, 11.6, 9.8] });
  await tell(1, 2, { '耶和華作王': () => { play('horn'); }, '願眾海島歡喜': () => { cheer(folk, CENTRE); play('drum'); }, '密雲和幽暗': () => { clouds.forEach(cloud => { const from = cloud.p.x, to = CENTRE + (cloud.p.x - CENTRE) / 2.2; bg(tween(2.4, t => { cloud.p.x = from + (to - from) * t; })); }); play('rumble'); poses(folk, 'up'); }, '他寶座的根基': () => { bg(light.to(0.9, 2)); play('light'); } }, { hold: 1.2 });
  await tell(3, 5, { '有烈火': () => { const count = P2() ? 5 : 9; for (let i = 0; i < count; i++) later(i * 0.2, () => { const flame = fire(CENTRE + (i - (count - 1) / 2) * (P2() ? 1.9 : 2.1), -7, 1.2, 1.3, 0); bg(tween(0.5, t => { flame.k = t; })); later(4 + i * 0.1, () => bg(tween(1.6, t => { flame.k = 1 - t; }))); }); play('fire'); }, '他的閃電': () => { [-3, 3, 0].forEach((dx, index) => later(index * 0.4, () => { bolt(CENTRE + dx * (P2() ? 1 : 2.2), { z: -10 }); play('thunder'); })); quake(0.2, 2); poses(folk, 'bow'); }, '便消化如蠟': () => { peaks.forEach((peak, index) => later(index * 0.4, () => meltLikeWax(peak, 3))); play('low'); play('rumble'); } }, { hold: 1.8 });
  await tell(6, 6, { '諸天表明': () => { clouds.forEach(cloud => { const from = cloud.p.x; bg(tween(2.4, t => { cloud.p.x = from + (from < CENTRE ? -14 : 14) * t; })); }); skyTo('glory', 3); play('chime'); }, '看見他的榮耀': () => { poses(folk, 'up'); bg(light.to(0.7, 2)); tune([0, 4, 7, 12]); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function zionHearsAndIsGlad() {
  // 一排偶像自己垂下頭倒了；錫安的女子聽見，打著手鼓跳起舞來
  openGround({ ...SKY.dusk, stars: 0.3, place: 'philistia' }, { mood: 'hold', hill: 0.7, grass: 360, trees: [[-10, -6, 'palm'], [29, -6, 'palm']], sun: null }); const idols = (P2() ? [-2.2, 0.2, 2.6] : [-4.6, -1.6, 1.4, 4.4]).map((dx, index) => new Actor(['idol', 'bedidol', 'asherah', 'baal'][index], CENTRE + dx, -2.2, { scale: 0.76 })), crowd = shades((P2() ? [-1, 1.4] : [-3, 0, 3]).map((dx, index) => [['philistine', 'merchant', 'woman'][index], CENTRE + dx, -0.8, ['crimson', 'plum', 'rose'][index]]), { colour: '#a49ca8' }); poses(crowd, 'bow'); await arrive(CENTRE, '走到偶像前面');
  await tell(7, 7, { '雕刻的偶像': 'low', '都蒙羞愧': () => { idols.forEach((idol, index) => later(index * 0.4, () => { bg(tween(0.9, t => { idol.mesh.rotation.z = (index % 2 ? 1 : -1) * t * t * 1.45; }).then(() => { play('thud'); stirDust(idol.p.x, 20, 2); })); })); poses(crowd, 'glum'); }, '你們都當拜他': () => { poses(crowd, 'pray'); play('horn'); skyTo('dawn', 3); } }, { hold: 1.6 });
  const zion = await changeScene(() => { cityGate({ ...SKY.gold, place: 'salem' }, { centre: CENTRE + (P2() ? 0.6 : 1.4), elders: 0, extras: false, bench: 99, mood: 'psalm' }); const women = people((P2() ? [-2, -0.8, 0.5, 1.8] : [-3.6, -2.3, -1, 0.4, 1.8, 3.2]).map((dx, index) => [['maid', 'girl', 'mother', 'lady', 'maid', 'girl'][index], CENTRE + dx, -0.7 - index % 2 * 0.3, ['rose', 'saffron', 'teal', 'lilac', 'turquoise', 'sky'][index], index % 5 === 1 || index === 5 ? 0.76 : 1])); women.forEach((person, index) => index % 2 === 0 && holding(person, 'timbrel', { dx: 0.36, dy: 1, scale: 0.6 })); poses(women, 'side'); standBy(CENTRE); return women; });
  await tell(8, 9, { '就歡喜': () => { poses(zion, 'up'); play('horn'); }, '也都快樂': () => { dance(zion); play('drum'); tune([0, 2, 4, 5, 7]); petals(22, CENTRE, 16); }, '超乎全地': () => { sunrise(3); play('light'); }, '遠超萬神之上': () => { cheer(zion, CENTRE); tune([4, 7, 9]); } }, { hold: 1.6, endHold: 1 }); await close();
}

async function lightIsSown() {
  // 一個人在黃昏的犁溝裡撒種，撒的是光；夜裡，光從土裡長出來
  openGround({ ...SKY.dusk, stars: 0.5, place: 'dryfarm' }, { mood: 'still', hill: 0.7, grass: 200, flowers: 0.001, trees: [[-10, -6, 'olive'], [29, -6, 'fig']], sun: null }); furrows(CENTRE, { rows: 4, z0: -3.6 }); const sower = people([['father', CENTRE - (P2() ? 3 : 5.4), -1, 'ochre']], { sp: 1.5 })[0], watchers = people((P2() ? [2.4, 3.4] : [4.4, 5.6, 6.6]).map((dx, index) => [['widow', 'boy', 'elder'][index], CENTRE + dx, -0.6, ['sack', 'clay', 'wool'][index], index === 1 ? 0.72 : 1])), spots = Array.from({ length: P2() ? 14 : 26 }, (_, index) => ({ x: CENTRE - (P2() ? 3.8 : 7.6) + index % (P2() ? 7 : 13) * 1.2 + (index % 2) * 0.3, z: index < (P2() ? 7 : 13) ? -2.9 : -1.7 })), sprouts = spots.map(({ x, z }) => { const sprout = new Actor('lightsprout:0', x, z, { scale: 0.8, sway: 0.02 }); sprout.u.uLit.value = 0.8; sprout.mesh.visible = false; return sprout; }); holding(sower, 'basketwide', { dx: 0.1, dy: 0.5, scale: 0.44 }); poses(watchers, 'glum'); await arrive(CENTRE, '走到黃昏的田邊');
  await tell(10, 10, { '恨惡罪惡': 'low', '保護聖民': () => { const ring = shieldOfLight(watchers[0], { size: 3 }); ring.to(0.8, 1.4); later(5, () => ring.to(0, 1.6)); play('light'); }, '搭救他們': () => { poses(watchers, 'up'); play('horn'); } }, { hold: 0.8 });
  await tell(11, 11, { '散布亮光': () => { sower.face('side'); bg(walkTo(sower, CENTRE + (P2() ? 1.2 : 2.6), -1)); play('step'); for (let i = 0; i < 22; i++) later(i * 0.14, () => { glint(sower.p.x + 0.5, 1.4 - i % 3 * 0.3, -1 - i % 4 * 0.5, '#ffe08a', 6); if (i % 4 === 0) play('chime'); }); }, '預備喜樂': () => { skyTo('night', 2, { stars: 0.8 }); sprouts.forEach((sprout, index) => later(0.6 + index * 0.08, () => { bg(growUp(sprout, 0.8)); if (index % 4 === 0) play('pop'); later(1, () => sprout.setArt('lightsprout:1')); later(2, () => { sprout.setArt('lightsprout:2'); glint(sprout.p.x, 1.8, sprout.p.z + 0.1, '#ffe8a8', 5); }); })); } }, { hold: 3.4 });
  await tell(12, 12, { '靠耶和華歡喜': () => { cheer([sower, ...watchers], CENTRE); tune([0, 2, 4, 5, 7]); play('drum'); }, '可記念的聖名': () => { poses([sower, ...watchers], 'up'); skyTo('dawn', 5); flock('dove', 6, { y: 8, z: -8 }); petals(26, CENTRE, 18, ['#ffe08a', '#fff0b8', '#ffd060']); tune([4, 7, 9, 12]); } }, { hold: 2.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [cloudsAndThickDarkness, zionHearsAndIsGlad, lightIsSown];
