// 詩篇第一百零八篇：神啊，我心堅定；我自己要極早醒起
import { Actor, P2, beam, bg, flock, glint, later, men, people, petals, play, tween } from './kit.js';
import { sunrise } from './psalmland.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { strings } from './psaltery.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { mapOfCanaan } from './landmap.js';
import { openGround } from './kingdom.js';

const CENTRE = 10.4;

async function iWillAwakeTheDawn() {
  // 天還是黑的，琴聲先醒來；弦一條一條亮，太陽跟著上來，光高過天
  openGround({ ...SKY.night, stars: 1.2, place: 'laish' }, { mood: 'strings', hill: 1, grass: 560, flowers: 0.4, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']], sun: null }); const singer = cast('大衛', CENTRE, { z: -0.7 }), light = heaven(CENTRE, { z: -5, rest: 0.001, width: 1.6 }), rays = strings({ count: 10, centre: CENTRE, wide: P2() ? 8 : 17, low: 2, high: P2() ? 14 : 10, z: -7 }); singer.face('sit'); await arrive(CENTRE, '走到天還沒亮的山坡', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(1, 2, { '（大衛的詩歌': 'harp', '我心堅定': () => { singer.face('up'); play('heart'); }, '要唱詩歌頌': () => { singer.face('harp'); tune([0, 2, 4]); }, '當醒起': () => { for (let i = 0; i < 10; i++) later(i * 0.16, () => { rays.pluck?.(i); play('star'); }); }, '極早醒起': () => { skyTo('dawn', 3); sunrise(4); play('light'); } }, { hold: 1.4 });
  await tell(3, 4, { '在萬民中稱謝': () => { singer.face('up'); play('horn'); tune([0, 2, 4, 5]); }, '大過諸天': () => { bg(light.to(0.7, 2)); play('rise'); }, '達到穹蒼': () => { glint(CENTRE, 8, -5, '#fff4c8', 60); play('chime'); } }, { hold: 0.8 });
  await tell(5, 6, { '高過全地': () => { bg(light.to(1, 2)); play('light'); flock('dove', 7, { y: 8, z: -8 }); }, '用右手拯救': () => { singer.face('pray'); play('heart'); }, '所親愛的人得救': () => { petals(22, CENTRE, 18); tune([0, 4, 7]); } }, { hold: 2, endHold: 1 }); await close();
}

async function whoWillLeadMeIntoTheFortifiedCity() {
  // 展開的地圖上，地名一個一個亮；最後站在堅固的城門前，光走在前面
  openGround({ ...SKY.dawn, place: 'shechem' }, { mood: 'war', hill: 1, grass: 520, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const king = cast('大衛', CENTRE, { z: -0.7 }), light = heaven(CENTRE, { z: -2.4, rest: 0.001, width: 0.9 }); king.face('pray'); await arrive(CENTRE, '走到大衛旁邊');
  await tell(7, 7, { '聖潔說': () => { bg(light.to(0.8, 1.6)); play('light'); play('horn'); }, '我要歡樂': () => { king.face('up'); tune([0, 2, 4]); }, '丈量疏割谷': 'chime' }, { hold: 0.8 });
  const map = await changeScene(() => { const land = mapOfCanaan([[35.4, 32]], { sky: { ...SKY.gold }, mood: 'war', reach: P2() ? 13 : 22, lift: 0.6 }); return land; });
  const mark = (name, lon, lat, sound = 'chime') => () => { map.name(name, lon, lat); map.shine([[lon, lat]]); play(sound); };
  await tell(8, 9, { '基列是我的': mark('基列', 35.8, 32.35), '瑪拿西是我的': mark('瑪拿西', 35.35, 32.5), '以法蓮是護衛': mark('以法蓮', 35.2, 32.05, 'horn'), '猶大是我的杖': mark('猶大', 35.05, 31.6, 'horn'), '摩押是我的': mark('摩押', 35.85, 31.2), '向以東拋鞋': mark('以東', 35.55, 30.5, 'thud'), '因勝非利士': mark('非利士', 34.6, 31.7, 'drum') }, { hold: 1.8 });
  const gate = await changeScene(() => { openGround({ ...SKY.dusk, place: 'seir' }, { mood: 'war', hill: 0.9, grass: 120, trees: [[-10, -6, 'rock:1'], [29, -6, 'rock:2']] }); const wall = new Actor('greatgate', CENTRE + (P2() ? 1.6 : 3.4), -4, { scale: P2() ? 0.62 : 0.8 }), leaves = [-1, 1].map(side => { const leaf = new Actor('gateleaves', wall.p.x + side * (P2() ? 0.58 : 0.76), -3.9, { scale: P2() ? 0.32 : 0.42, shadow: false }); leaf.side = side; return leaf; }), beam = heaven(wall.p.x, { z: -5, rest: 0.001, width: 1.2 }), leader = cast('大衛', CENTRE - (P2() ? 1.4 : 1.6), { z: -0.7 }), men = people((P2() ? [-2.6] : [-3, -4.2]).map((dx, index) => [['soldier', 'officer'][index], CENTRE + dx, -1, ['moss', 'iron'][index]])); leader.face('side'); poses(men, 'side'); standBy(CENTRE); return { leaves, beam, leader, men, wall }; });
  await tell(10, 11, { '領我進堅固城': () => { gate.leader.face('up'); play('low'); }, '引我到以東地': 'wind', '丟棄了我們': () => { gate.leader.face('glum'); poses(gate.men, 'glum'); play('breath'); } }, { hold: 0.6 });
  await tell(12, 13, { '求你幫助我們': () => { gate.leader.face('pray'); play('heart'); }, '是枉然的': 'low', '施展大能': () => { bg(gate.beam.to(1, 2)); play('light'); play('horn'); gate.leaves.forEach(leaf => { const from = leaf.p.x; bg(tween(2, t => { leaf.p.x = from + leaf.side * t * (P2() ? 0.8 : 1.1); leaf.mesh.scale.x = 1 - t * 0.7; })); }); play('creak'); skyTo('dawn', 3); }, '就是他': () => { gate.leader.face('up'); poses(gate.men, 'up'); tune([0, 4, 7, 12]); petals(20, CENTRE, 16); } }, { hold: 2.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [iWillAwakeTheDawn, whoWillLeadMeIntoTheFortifiedCity];
