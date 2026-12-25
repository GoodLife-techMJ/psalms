// 詩篇第二十五篇：將你的路教訓我；岔路口，只有一條亮起來
import { Actor, G, P, P2, bg, glint, glow, later, lerp, onUpdate, people, petals, play, tween } from './kit.js';
import { backAway, shieldOfLight, sunrise, way } from './psalmland.js';
import { poses, shades, skyTo, tears, tune } from './psalmthings.js';
import { israelites, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';

const CENTRE = 10.4;
const START = { pitch: 25, up: [2.35, 1], reach: [6, 10, 8.4], lane: 1 };

async function teachMeYourPaths() {
  openGround({ ...SKY.dawn, place: 'shechem' }, { mood: 'strings', hill: 0.7, grass: 420, flowers: 0.2, trees: [[-10, -6.6, 'oak'], [29, -6.4, 'olive']] }); const david = cast('大衛', CENTRE - 0.6, { z: 0.6 }), roads = [[-3.6, -7, 1.6], [0.4, -8.4, -1.2], [5.6, -6.4, -1.8]].map(([dx, z, bow], index) => way(t => [CENTRE - 0.6 + dx * t * (P2() ? 0.72 : 1.2) + Math.sin(t * Math.PI) * bow * 0.5, 0.4 + z * t], { wide: 1, shown: 1, y: 0.02 + index * 0.012 })); david.face('up'); await arrive(CENTRE, '走到岔路口', START);
  await tell(1, 3, { '我的心仰望你': () => { david.face('pray'); play('harp'); }, '不要叫我羞愧': 'low', '凡等候你的': 'chime', '無故行奸詐的': 'wind' });
  await tell(4, 5, { '求你將你的道': () => { david.face('up'); play('light'); }, '將你的路教訓我': () => { bg(roads[1].lit(1, 2.4)); play('chime'); }, '以你的真理引導我': () => { [roads[0], roads[2]].forEach(road => bg(road.vanish(0.8, 2.4))); bg(walkTo(david, CENTRE - 0.7, -1.4).then(() => david.face('up'))); play('step'); }, '我終日等候你': () => { skyTo('gold', 3); play('harp'); } }, { hold: 1 });
  await tell(6, 7, { '憐憫和慈愛': 'harp', '幼年的罪愆': () => { david.face('glum'); play('low'); }, '你的恩惠': () => { david.face('pray'); glint(david.p.x, 2.2, -1.2, '#ffe2a0', 24); play('light'); } }, { endHold: 3 }); await close();
}

async function heWillInstruct() {
  // 一點光走在前面，後面跟著低著頭的人
  openGround({ ...SKY.gold, place: 'jezreel' }, { mood: 'psalm', hill: 0.5, grass: 520, flowers: 0.3, trees: [[-10, -6.8, 'fig'], [30, -6.6, 'olive']] }); const road = way(t => [CENTRE - 15 + 34 * t, -0.9 - Math.sin(t * Math.PI * 1.4) * 1.6], { wide: 1.5, shown: 1 }), guide = { x: CENTRE - 2.4, k: 0.8 }, walkers = people([['traveler', CENTRE - (P2() ? 3.6 : 5), -1.9, 'ash'], ['widow', CENTRE - (P2() ? 4.6 : 6.4), -1.7, 'dim'], ['elder', CENTRE - (P2() ? 5.6 : 7.8), -1.9, 'wool']], { sp: 1.2 }), house = new Actor('tent:2', CENTRE + (P2() ? 3.2 : 6), -4.6, { scale: 0.9, birth: 0.001 }); let next = 0; onUpdate(dt => { next -= dt; if (next > 0) return; next = 0.09; P().emit({ x: guide.x + Math.sin(G.time * 2) * 0.12, y: 2.1 + Math.sin(G.time * 1.6) * 0.24, z: -1.6, vy: 0.2, life: 1, size: 0.13, color: '#ffe08a', bright: 1.6 }); }); glow(CENTRE, 2.4, -1, () => guide.k, { c: '#ffe2a0', dist: 7, k: 16 }); poses(walkers, 'glum'); await arrive(CENTRE, '走到路旁邊', { pitch: 19, up: [2.8, 1.8], lane: 1.5 });
  const on = (dx, seconds) => { const from = guide.x; bg(tween(seconds, t => { guide.x = lerp(from, CENTRE + dx, t); }, t => t)); walkers.forEach((person, index) => bg(walkTo(person, CENTRE + dx - 1.4 - index * (P2() ? 1 : 1.4), person.p.z))); play('step'); };
  await tell(8, 10, { '良善正直的': () => { bg(road.lit(0.9, 3)); play('light'); }, '指示罪人走正路': () => { walkers[0].face('up'); on(-0.6, 3); }, '引領謙卑人': () => on(0.6, 3), '誠實待他': 'harp' });
  await tell(11, 12, { '赦免我的罪': () => { walkers[0].face('bow'); play('low'); later(1.6, () => { glint(walkers[0].p.x, 1.8, -1.6, '#ffe2a0', 24); walkers[0].face('up'); play('light'); }); }, '當選擇的道路': () => on(1.8, 2.6) }, { hold: 0.8 });
  await tell(13, 14, { '安然居住': () => { bg(house.birth(1.4)); play('chime'); }, '承受地土': () => { petals(20, CENTRE, 14); }, '親密': () => { walkers.forEach(person => person.face('down')); play('harp'); tune(); }, '自己的約': 'light' }, { endHold: 3 }); await close();
}

async function outOfTheNet() {
  openGround({ ...SKY.dusk, stars: 0.3, place: 'negev' }, { mood: 'grief', hill: 1, grass: 110, trees: [[-8, -5.6, 'rock:2'], [25, -5.8, 'broomtree']] }); const net = new Actor('huntnet:1', CENTRE, -0.2, { scale: P2() ? 0.62 : 0.72, sink: 0.1, shadow: false }), david = cast('大衛', CENTRE, { z: -0.6 }), foes = shades([['officer', CENTRE - (P2() ? 4 : 6.4), -3], ['officer', CENTRE + (P2() ? 3.4 : 5), -3], ['officer', CENTRE + (P2() ? 4.4 : 6.4), -3.4], ['prince', CENTRE - (P2() ? 3 : 5), -3.4, 'purple']], { hidden: true }), light = heaven(CENTRE, { z: -1.6, rest: 0.001, width: 0.5 }); david.face('up'); await arrive(CENTRE, '走到網子旁邊');
  await tell(15, 17, { '時常仰望耶和華': () => { david.face('pray'); play('harp'); }, '從網裡拉出來': () => { bg(light.to(0.8, 1.6)); play('light'); const from = net.p.y; bg(tween(2, t => { net.p.y = from - t * 1.6; net.u.uBirth.value = Math.max(0.001, 1 - t); })); glint(CENTRE, 1.2, 0, '#ffe2a0', 30); }, '孤獨困苦': () => { david.face('sit'); play('low'); tears(david, 4); }, '愁苦甚多': 'wind' }, { hold: 1.2 });
  await tell(18, 20, { '赦免我一切的罪': () => { david.face('pray'); light.pulse(1.1); }, '察看我的仇敵': () => { foes.appear(1.2); poses(foes, 'down'); play('low'); }, '保護我的性命': () => { shieldOfLight(david, { size: 3.8 }).to(0.9, 1.4); play('light'); backAway(foes, CENTRE, 7, 3); }, '我投靠你': 'chime' });
  const all = await changeScene(() => { openGround({ ...SKY.dawn, place: 'ridge' }, { mood: 'psalm', hill: 0.8, grass: 520, flowers: 0.3, trees: [[-1, -6, 'oak'], [22, -6, 'oak']] }); const crowd = israelites(P2() ? 7 : 12, CENTRE - (P2() ? 3.6 : 6), { z: -1.4, spacing: 1.05 }), man = cast('大衛', CENTRE, { z: -0.4 }), glory = heaven(CENTRE, { z: -4, rest: 0.4, width: 0.8 }); poses(crowd, 'glum'); standBy(CENTRE); return { crowd, man, glory }; });
  await tell(21, 22, { '等候你': () => { all.man.face('up'); sunrise(5); play('harp'); }, '救贖以色列': () => { bg(all.glory.to(0.9, 2)); poses(all.crowd, 'up'); play('horn'); }, '一切的愁苦': () => { poses(all.crowd, 'pray'); petals(24, CENTRE, 16); play('light'); } }, { endHold: 4 }); await close(1.8);
}

export const SCENES = [teachMeYourPaths, heWillInstruct, outOfTheNet];
