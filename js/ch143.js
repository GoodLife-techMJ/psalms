// 詩篇第一百四十三篇（大衛的詩）：我的心渴想你，如乾旱之地盼雨一樣
import { Actor, P2, bg, petals, play, tween } from './kit.js';
import { shieldOfLight, sunrise, way } from './psalmland.js';
import { shades, skyTo, tears, tune } from './psalmthings.js';
import { selah } from './psaltery.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cheer, gloomAround, openGround, rainfall } from './kingdom.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function likeAParchedLand() {
  // 裂開的乾地上，一個人被推倒坐在暗處；他想起從前的海和山，舉起手；天上來了一片雲，落下第一陣雨
  openGround({ ...SKY.scorch, place: 'dryfarm' }, { mood: 'grief', hill: 0.8, grass: 20, flowers: 0, trees: [[-10, -6, 'rock:1'], [29, -6, 'broomtree']] }); const david = cast('大衛', CENTRE - 0.4, { z: -0.5 }), foe = shades([['soldier', CENTRE + (P2() ? 2.4 : 3.4), -0.9, 'iron']])[0], cracks = (P2() ? [-2.2, 1.6] : [-6, -1.8, 2.6, 7]).map((dx, index) => new Actor('groundcrack', CENTRE + dx, -2.4 + index % 2 * 0.6, { y: 0.78, scale: 0.5, sink: 0, shadow: false })), rain = rainfall(); foe.face('side', true); david.face('pray'); await arrive(CENTRE, '走到很久沒有下雨的地方');
  await tell(1, 2, { '（大衛的': 'harp', '聽我的禱告': () => { play('breath'); }, '不要審問': () => { david.face('bow'); play('low'); } }, { hold: 0.6 });
  await tell(3, 4, { '打倒在地': () => { play('thud'); quake(0.06, 0.6); david.face('sit'); }, '幽暗之處': () => { skyTo('ash', 2); gloomAround(david, 0.8); }, '悽慘': () => { tears(david, 3, 5); play('breath'); } }, { hold: 0.8 });
  await tell(5, 6, { '追想古時': () => { bg(walkTo(foe, CENTRE + 16, -0.9)); david.face('up'); skyTo('dusk', 2.4, { stars: 0.8 }); play('harp'); }, '你手的工作': () => { play('star'); tune([4, 7, 9]); }, '向你舉手': () => { cheer([david], CENTRE); play('heart'); }, '盼雨一樣': () => { bg(rain.fall(0.6, 1.6)); play('rain'); cracks.forEach(crack => bg(tween(4, t => { crack.mat.transparent = true; crack.mat.opacity = 1 - t * 0.8; }))); }, '細拉': () => selah() }, { hold: 1.8, endHold: 1 }); await close();
}

async function leadMeOnLevelGround() {
  // 清晨還沒來，他在坑口邊發抖；第一道光照進來，他看見一條平平的路，沿著路一直走到寬闊的地方
  openGround({ ...SKY.deepnight, stars: 1, place: 'shur' }, { mood: 'still', hill: 0.7, grass: 80, flowers: 0, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); const david = cast('大衛', CENTRE - (P2() ? 1.2 : 1.6), { z: -0.4 }), road = way(t => [CENTRE - (P2() ? 1.2 : 1.6) + t * (P2() ? 8 : 17), 0.6], { wide: 1.1, shown: 0, colour: '#b89058', gold: '#ffe8a8' }), hiding = shieldOfLight(david, { size: 3.4 }); david.face('glum'); await arrive(CENTRE, '天亮以前，走到曠野');
  await tell(7, 8, { '速速應允我': () => { david.face('pray'); play('breath'); }, '心神耗盡': () => { david.face('bow'); play('low'); }, '清晨': () => { skyTo('dawn', 3); sunrise(4); play('light'); david.face('up'); play('rise'); }, '當行的路': () => { bg(road.unroll(1, 2.4)); bg(road.lit(0.8, 2.4)); play('step'); tune([0, 2, 4]); } }, { hold: 1.2 });
  await tell(9, 10, { '往你那裡藏身': () => { bg(hiding.to(0.8, 1.4)); }, '指教我': () => { david.face('pray'); play('heart'); }, '平坦之地': () => { bg(hiding.to(0, 1)); bg(walkTo(david, CENTRE + (P2() ? 1 : 1.6), 0).then(() => david.face('side'))); play('step'); tune([0, 2, 4, 7]); } }, { hold: 1.2 });
  const plain = await changeScene(() => { openGround({ ...SKY.gold, place: 'goodland' }, { mood: 'psalm', hill: 0.5, grass: 700, flowers: 1, trees: [[-10, -6, 'oak'], [29, -6, 'fig']] }); const man = cast('大衛', CENTRE - 13, { z: -0.2, sp: 3.4 }), light = heaven(CENTRE + 0.4, { z: -2, rest: 0.001, width: 1.2 }); standBy(CENTRE); return { man, light }; });
  await tell(11, 12, { '將我救活': () => { bg(walkTo(plain.man, CENTRE + 0.4, -0.4).then(() => plain.man.face('up'))); play('step'); play('light'); }, '從患難中': () => { bg(plain.light.to(0.9, 2)); play('horn'); }, '剪除我的仇敵': 'low', '你的僕人': () => { plain.man.face('pray'); play('heart'); petals(22, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [likeAParchedLand, leadMeOnLevelGround];
