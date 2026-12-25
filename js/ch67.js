// 詩篇第六十七篇：願上帝用臉光照我們；地已經出了土產
import { Actor, P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { arcOfLight, sunrise, way } from './psalmland.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { grainField, reapers } from './land.js';
import { cheer, openGround } from './kingdom.js';

const CENTRE = 10.4;

async function makeHisFaceShine() {
  // 天沒亮時一群人站在山崗上；光一層一層照到臉上，再從這裡往各地鋪路
  openGround({ ...SKY.night, stars: 0.6, place: 'ridge' }, { mood: 'psalm', hill: 1, grass: 520, flowers: 0.4, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const folk = people((P2() ? [-2.4, -1.2, 0, 1.2, 2.4] : [-4.6, -3.1, -1.6, 0, 1.6, 3.1, 4.6]).map((dx, index) => [['elder', 'mother', 'boy', 'father', 'widow', 'youth', 'woman'][index], CENTRE + dx, -0.8 - index % 2 * 0.4, ['wool', 'teal', 'clay', 'ochre', 'dim', 'moss', 'rose'][index], index === 2 ? 0.7 : 1])), light = heaven(CENTRE, { z: -5, rest: 0.001, width: 1.6 }), roads = [-1, 0, 1].map((side, index) => way(t => [CENTRE + side * t * (P2() ? 5 : 11) + Math.sin(t * 5 + index) * 0.3, -1.6 - t * (side ? 6 : 11)], { wide: 0.9, shown: 0, y: 0.03 + index * 0.01, gold: '#ffe49c' })); poses(folk, 'glum'); await arrive(CENTRE, '走到等天亮的人群裡', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(1, 1, { '（一篇詩歌': 'harp', '憐憫我們': () => { poses(folk, 'pray'); play('heart'); }, '用臉光照我們': () => { skyTo('dawn', 4); sunrise(6); bg(light.to(0.9, 3)); play('light'); poses(folk, 'up'); folk.forEach((person, index) => later(index * 0.2, () => glint(person.p.x, 1.9, -0.4, '#fff0c0', 8))); } }, { hold: 1.6 });
  await tell(2, 3, { '得知你的道路': () => { roads.forEach((road, index) => later(index * 0.4, () => { bg(road.unroll(1, 2)); bg(road.lit(1, 2)); })); play('wind'); play('horn'); }, '你的救恩': 'chime', '願列邦稱讚你': () => { const nations = people([['egyptw', CENTRE + 13, -1.8, 'linen'], ['cushite', CENTRE + 14.4, -2.1, 'saffron'], ['philistine', CENTRE - 13, -1.8, 'crimson'], ['merchant', CENTRE - 14.4, -2.1, 'purple']], { sp: 3.4 }); nations.forEach((person, index) => bg(walkTo(person, CENTRE + (P2() ? [1.8, 3.2, -1.8, -3.2] : [3.8, 5.6, -3.8, -5.6])[index], person.p.z, index < 2).then(() => person.face('up')))); play('step'); }, '願萬民都稱讚你': () => { cheer(folk, CENTRE); tune([0, 2, 4, 5, 7]); } }, { hold: 1.6, endHold: 3.6 }); await close();
}

async function theEarthHasYielded() {
  // 滿地的收成：麥、葡萄、無花果；歌從四面來
  grainField({ ...SKY.harvest }, { mood: 'light', wheat: [[-10, 34]] }); const crops = [['basketwide', -3.4, 0.62], ['sheaf', -2.2, 0.7], ['cluster', 2, 0.8], ['figs', 3.1, 0.8], ['pomegranates', 4.2, 0.8]].map(([art, dx, size]) => new Actor(art, CENTRE + dx * (P2() ? 0.8 : 1.3), 0.1, { scale: size, birth: 0.001 })), workers = reapers([[CENTRE - (P2() ? 1.6 : 2.4), -0.9], [CENTRE, -1.1], [CENTRE + (P2() ? 1.6 : 2.4), -0.8], [CENTRE + (P2() ? 2.9 : 4.6), -1.1]]), light = heaven(CENTRE, { z: -5, rest: 0.2, width: 1.4 }); await arrive(CENTRE, '走進收成的田裡');
  await tell(4, 4, { '快樂歡呼': () => { play('drum'); play('flute'); petals(20, CENTRE, 16); }, '按公正審判萬民': 'horn', '引導世上的萬國': () => { bg(light.to(0.7, 2)); play('light'); } });
  await tell(5, 6, { '願萬民都稱讚你': () => { tune([4, 5, 7, 9, 7]); }, '出了土產': () => { crops.forEach((crop, index) => later(index * 0.3, () => { bg(crop.birth(0.6)); play('pop'); glint(crop.p.x, 1.2, 0.2, '#ffe08a', 8); })); }, '賜福與我們': 'chime' }, { hold: 1.4 });
  await tell(7, 7, { '賜福與我們': () => { bg(light.to(1.1, 2)); play('light'); }, '地的四極': () => { (P2() ? [-5, 5] : [-11, 11]).forEach(dx => arcOfLight([CENTRE, 5, -9], [CENTRE + dx, 1, -9], { high: 2, seconds: 2 })); play('horn'); }, '都要敬畏他': () => { workers.forEach(worker => { worker.halted = true; worker.to = null; worker.face('pray'); }); flock('dove', 7, { y: 8, z: -8 }); petals(34, CENTRE, 18); tune([0, 2, 4, 5, 7, 9, 12]); } }, { hold: 2, endHold: 5 }); await close(1.8);
}

export const SCENES = [makeHisFaceShine, theEarthHasYielded];
