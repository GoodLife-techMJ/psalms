// 詩篇第四十六篇：上帝是我們的避難所；有一道河使上帝的城歡喜
import { Actor, P2, bg, fire, flock, glint, later, people, petals, play, ripple, tween } from './kit.js';
import { shieldOfLight, stirDust, sunrise } from './psalmland.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { cityWithRiver } from './psalmstage.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { greatSea } from './wonders.js';
import { quake, smokeColumn } from './battle.js';

const CENTRE = 10.4;

async function thoughTheMountainsFall() {
  // 山往海裡倒，水翻騰，磐石上的人仍站著
  const sea = greatSea({ ...SKY.storm }, { mood: 'flood', near: -1.2, centre: CENTRE }), peaks = (P2() ? [[-3, -9, 0.62], [3.2, -10, 0.74]] : [[-8, -9.4, 0.94], [1, -12, 1.1], [8.6, -9.8, 0.9]]).map(([dx, z, scale]) => new Actor('hillrock', CENTRE + dx, z, { y: -0.6, scale, sink: 0, shadow: false })), folk = people([['elder', CENTRE - (P2() ? 1.7 : 2.2), 0.6, 'wool'], ['mother', CENTRE - 0.7, 0.8, 'teal'], ['boy', CENTRE + 0.1, 1, 'clay', 0.7], ['youth', CENTRE + 1.1, 0.6, 'moss']]), light = heaven(CENTRE - 0.6, { z: -0.4, rest: 0.4, width: 0.8 }); poses(folk, 'down'); await arrive(CENTRE, '走到海邊的人那裡', { lane: 2.1, up: [4.4, 3.6], pitch: 12 });
  await tell(1, 1, { '是我們的避難所': () => { bg(light.to(1, 2)); shieldOfLight({ p: { x: CENTRE - 0.4, y: 0.8, z: 0.4 } }, { size: P2() ? 4.6 : 5.4 }).to(0.6, 2); play('light'); }, '是我們的力量': 'horn', '隨時的幫助': () => { poses(folk, 'up'); play('harp'); } });
  await tell(2, 3, { '地雖改變': () => { quake(0.3, 2.6); play('rumble'); }, '搖動到海心': () => { peaks.forEach((peak, index) => later(index * 0.5, () => { play('crash'); bg(tween(3.4, t => { peak.p.y = -0.6 - t * t * 7; peak.mesh.rotation.z = (index % 2 ? 1 : -1) * t * 0.22; }).then(() => { peak.mesh.visible = false; })); later(1.4, () => { play('bigsplash'); for (let i = 0; i < 5; i++) glint(peak.p.x - 2 + i, 1.4 + i % 2, peak.p.z + 1, '#d8f0ff', 20); }); })); }, '匉訇翻騰': () => { sea.rise(1.1, 2.2); play('roar'); }, '戰抖': () => { quake(0.2, 2); }, '也不害怕': () => { poses(folk, 'up'); light.pulse(1.3); play('horn'); sea.rise(0.5, 3); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function thereIsARiver() {
  // 河的分汊流過城；天一亮，城還在
  openGround({ ...SKY.night, stars: 0.7, place: 'goodland' }, { mood: 'still', hill: 0.3, grass: 520, flowers: 0.4, trees: P2() ? [[-10, -6, 'fig'], [29, -6, 'fig']] : [[-1, -6, 'fig'], [22.4, -6, 'olive']] }); const city = cityWithRiver(CENTRE, -10), folk = people([['elder', CENTRE - (P2() ? 2.6 : 4.4), -0.7, 'wool'], ['mother', CENTRE + (P2() ? 2.4 : 4), -0.8, 'rose'], ['girl', CENTRE + (P2() ? 3.3 : 5), -0.5, 'saffron', 0.7]]); poses(folk, 'up'); await arrive(CENTRE, '走到城外的河邊', { up: [4.8, 3.8], reach: [6.6, 11.6, 9.8] });
  await tell(4, 4, { '有一道河': () => { city.flow(3); play('light'); }, '這河的分汊': () => { ripple(CENTRE - 2, -2); play('splash'); }, '的城歡喜': () => { tune([0, 2, 4, 5, 7]); petals(20, CENTRE, 14); }, '居住的聖所': () => { city.hill.shine(2); play('chime'); } }, { hold: 1.8 });
  await tell(5, 5, { '城必不動搖': () => { quake(0.16, 1.4); play('low'); }, '到天一亮': () => { skyTo('dawn', 3); sunrise(5); play('bird'); }, '必幫助這城': () => { play('horn'); city.streams.forEach(stream => bg(stream.lit(0.95, 2))); } }, { hold: 1 });
  await tell(6, 7, { '外邦喧嚷': () => { play('drum'); play('say5'); quake(0.12, 1.4); }, '發聲，地便鎔化': () => { bolt(CENTRE + (P2() ? 4 : 9), { z: -9 }); play('thunder'); }, '與我們同在': () => { poses(folk, 'pray'); skyTo('morning', 4); play('light'); }, '是我們的避難所': () => { tune([0, 4, 7]); flock('dove', 6, { y: 8, z: -8 }); } }, { endHold: 1 }); await close();
}

async function beStillAndKnow() {
  // 折了的弓、斷了的槍、燒著的戰車，火滅了以後田裡長出花來
  openGround({ ...SKY.dusk, stars: 0.1, place: 'jezreel' }, { mood: 'strings', hill: 0.8, grass: 420, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const chariots = (P2() ? [[2, -2]] : [[2.8, -2.2], [6, -3]]).map(([dx, z], index) => { const car = new Actor('chariot', CENTRE + dx, z, { scale: 0.8 }); car.mesh.rotation.z = index ? -0.16 : 0.18; return car; }), spears = [[-3.4, -1.4, 0.7], [-2.2, -1.9, -0.9], [-4.4, -2.1, 1.1]].slice(0, P2() ? 2 : 3).map(([dx, z, turn]) => { const spear = new Actor('spear', CENTRE + dx, z, { scale: 0.8, shadow: false }); spear.mesh.rotation.z = turn; return spear; }), folk = people([['elder', CENTRE - 1, -0.6, 'wool'], ['mother', CENTRE, -0.8, 'teal'], ['boy', CENTRE + 0.8, -0.4, 'clay', 0.7]]), light = heaven(CENTRE, { z: -3.4, rest: 0.001, width: 1 }), flames = chariots.map(car => fire(car.p.x + 0.6, car.p.z + 0.2, 1, 1, 0)); poses(folk, 'up'); await arrive(CENTRE, '走到打過仗的田裡');
  await tell(8, 9, { '你們來看': () => { poses(folk, 'side'); play('wind'); }, '使地怎樣荒涼': () => { stirDust(CENTRE, 26, 12); play('low'); }, '止息刀兵': () => { play('horn'); bg(light.to(0.6, 2)); }, '折弓、斷槍': () => { play('crack'); spears.forEach(spear => { glint(spear.p.x, 1, spear.p.z, '#ffe2a0', 12); bg(tween(0.5, t => { spear.mesh.scale.y = 1 - t * 0.5; })); }); }, '焚燒在火中': () => { play('fire'); play('crackle'); flames.forEach((flame, index) => { bg(tween(1.4, t => { flame.k = t; })); smokeColumn(chariots[index].p.x, -2.4, { y: 2.6, rate: 24, strength: 0.8 }); }); } }, { hold: 1.8 });
  const field = await changeScene(() => { openGround({ ...SKY.dawn, place: 'jezreel' }, { mood: 'still', hill: 0.8, grass: 900, flowers: 1.6, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const glory = heaven(CENTRE, { z: -3.4, rest: 0.5, width: 1.1 }), crowd = people((P2() ? [-2.4, -1.2, 0, 1.2, 2.4] : [-4.6, -3, -1.5, 0, 1.5, 3, 4.6]).map((dx, index) => [['mother', 'elder', 'youth', 'boy', 'woman', 'father', 'girl'][index], CENTRE + dx, -0.7 - index % 2 * 0.4, ['teal', 'wool', 'moss', 'clay', 'rose', 'ochre', 'saffron'][index], [3, 6].includes(index) ? 0.7 : 1])); poses(crowd, 'sit'); standBy(CENTRE); return { glory, crowd }; });
  await tell(10, 10, { '你們要休息': () => { play('bird'); play('wind'); }, '要知道我是': () => { bg(field.glory.to(1.2, 3)); play('light'); poses(field.crowd, 'up'); }, '遍地上也被尊崇': () => { poses(field.crowd, 'pray'); tune([0, 2, 4, 7]); } }, { hold: 1.8 });
  await tell(11, 11, { '與我們同在': () => { flock('dove', 7, { y: 7, z: -8 }); play('harp'); }, '是我們的避難所': () => { petals(30, CENTRE, 16); tune([0, 4, 7, 9, 12]); } }, { endHold: 1 }); await close(1.8);
}

export const SCENES = [thoughTheMountainsFall, thereIsARiver, beStillAndKnow];
