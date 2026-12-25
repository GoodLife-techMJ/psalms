// 詩篇第五十八篇：你們默然不語，真合公義嗎；在地上果有施行判斷的上帝
import { Actor, P2, bg, fire, glint, later, people, petals, play, tween, vanish } from './kit.js';
import { chaffWind, way } from './psalmland.js';
import { poses, shadeBeasts, shades, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cityGate } from './town.js';
import { wheatRows } from './land.js';
import { openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function doYouJudgeUprightly() {
  // 坐堂的人不作聲；天平一邊壓著短刀
  cityGate({ ...SKY.gold, place: 'nodcity' }, { centre: CENTRE + (P2() ? 1 : 3), elders: 0, extras: false, bench: 99, z: -5.6, mood: 'war' }); const judges = shades((P2() ? [0.6, 2, 3.4] : [1, 2.8, 4.6]).map((dx, index) => [['counsellor', 'prince', 'elder'][index], CENTRE + dx, -1.9, ['plum', 'purple', 'ash'][index], 1.06]), { colour: '#a49cb8' }), benches = judges.map(person => new Actor('elderbench', person.p.x, -2, { scale: 0.7 })), widow = people([['widow', CENTRE - (P2() ? 2.4 : 3.4), -0.7, 'sack'], ['boy', CENTRE - (P2() ? 1.7 : 2.5), -0.5, 'ash', 0.7]]), scales = new Actor('balance:0', CENTRE - (P2() ? 0.6 : 0.8), -2.2, { scale: P2() ? 0.36 : 0.44 }); void benches; poses(judges, 'sit'); poses(widow, 'up'); await arrive(CENTRE, '走到城門口的審判座前');
  await tell(1, 1, { '（大衛的金詩': 'harp', '默然不語': () => { poses(widow, 'pray'); play('low'); }, '施行審判': () => { play('say4'); poses(judges, 'down'); }, '按正直嗎': 'chime' }, { hold: 1 });
  await tell(2, 3, { '心中作惡': 'low', '在地上秤出': () => { scales.setArt('balance:1'); play('creak'); const blade = new Actor('swordblade', scales.p.x - 1.2, -2, { y: 1.6, scale: 0.3, sink: 0, shadow: false }); glint(blade.p.x, 2, -1.8, '#d8e0f0', 12); play('clang'); poses(widow, 'glum'); }, '走錯路': 'step', '說謊話': 'say5' });
  const snake = new Actor('viper', CENTRE + (P2() ? 5.6 : 10), 0, { scale: 0.7, shadow: false }); snake.u.uFlip.value = 1;
  await tell(4, 5, { '蛇的毒氣': () => { bg(tween(5, t => { snake.p.x = CENTRE + (P2() ? 5.6 : 10) - t * (P2() ? 4 : 7.6); snake.p.z = Math.sin(t * 14) * 0.12; }, t => t)); play('wind'); }, '塞耳的聾虺': () => { play('low'); }, '不聽行法術': () => { play('flute'); }, '也是不聽': () => { poses(judges, 'side'); play('say3'); } }, { endHold: 3.4 }); await close();
}

async function likeRunningWaters() {
  // 急流衝過去就乾了；箭頭斷在地上；旋風把荊棘和火一起颳走
  openGround({ ...SKY.storm, place: 'wadi' }, { mood: 'war', hill: 1.2, grass: 120, trees: [[-10, -6, 'broomtree'], [29, -6, 'rock:2']], sun: null }); const torrent = way(t => [CENTRE - (P2() ? 7 : 14) + t * (P2() ? 14 : 28), -2.4 + Math.sin(t * 7) * 0.4], { wide: 1.8, shown: 0, colour: '#2c6890', gold: '#a8dcf0' }), man = cast('大衛', CENTRE - (P2() ? 1.4 : 2), { z: -0.5 }), lion = shadeBeasts('lion', [[CENTRE + (P2() ? 3 : 4.6), -1.6]], { scale: 0.96, colour: '#3c2c44', prowl: 0.3 }), archer = shades([['soldier', CENTRE + (P2() ? 1.8 : 3), -0.9, 'iron']], { colour: '#8c84a4' })[0]; man.face('up'); archer.face('side', true); await arrive(CENTRE, '走到乾河床旁邊');
  await tell(6, 6, { '敲碎他們口中的牙': () => { bolt(CENTRE + (P2() ? 3 : 6), { z: -8 }); play('thunder'); play('crack'); }, '少壯獅子': () => { play('roar'); lion.flee(10, 2.6); quake(0.12, 1.2); } });
  await tell(7, 7, { '如急流的水': () => { bg(torrent.unroll(1, 1.6)); bg(torrent.lit(0.6, 1)); play('bigsplash'); later(2.6, () => { bg(torrent.vanish(1, 2)); play('wind'); }); }, '瞅準射箭': () => { archer.face('side', true); play('creak'); }, '彷彿砍斷': () => { [0, 1, 2].forEach(i => { const arrow = new Actor('arrow', CENTRE + 0.4 + i * 0.6, -0.3 + i * 0.1, { scale: 0.34, shadow: false }); arrow.mesh.rotation.z = -0.4 + i * 0.5; }); play('crack'); archer.face('glum'); } }, { hold: 1 });
  await tell(8, 8, { '像蝸牛消化': () => { bg(vanish(archer, 3)); play('low'); }, '未見天日': 'wind' });
  const thorns = new Actor('thornbush', CENTRE + (P2() ? 1.6 : 2.4), -1.4, { scale: 0.8, birth: 0.001 }), pot = new Actor('pot', CENTRE + (P2() ? 1.6 : 2.4), -1.2, { y: 1.5, scale: 0.8, sink: 0, shadow: false, birth: 0.001 }), blaze = fire(CENTRE + (P2() ? 1.6 : 2.4), -1.3, 0.8, 0.8, 0);
  await tell(9, 9, { '用荊棘燒火': () => { bg(thorns.birth(0.6)); bg(pot.birth(0.6)); bg(tween(1, t => { blaze.k = t; })); play('crackle'); }, '用旋風': () => { chaffWind(CENTRE, { seconds: 4, rate: 90 }); play('wind'); play('roar'); }, '一齊颳去': () => { const x = thorns.p.x, y = thorns.p.y; bg(tween(1, t => { blaze.k = 1 - t; })); bg(tween(2.4, t => { const turn = t * 9; [[thorns, 0.9, 0], [pot, 0.7, 2]].forEach(([thing, wide, phase]) => { thing.p.x = x + Math.cos(turn + phase) * wide * t + t * t * 9; thing.p.y = y + t * t * 7; thing.mesh.rotation.z = turn; }); }).then(() => { thorns.mesh.visible = false; pot.mesh.visible = false; })); play('crash'); } }, { hold: 1.8, endHold: 3 }); await close();
}

async function thereIsAGodWhoJudges() {
  openGround({ ...SKY.dawn, place: 'fields' }, { mood: 'light', hill: 0.8, grass: 620, flowers: 0.6, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); const scales = new Actor('balance:1', CENTRE, -2.6, { scale: P2() ? 0.5 : 0.62 }), light = heaven(CENTRE, { z: -3.4, rest: 0.2, width: 0.9 }), folk = people([['widow', CENTRE - (P2() ? 1.6 : 2.4), -0.7, 'sky'], ['boy', CENTRE - (P2() ? 2.4 : 3.3), -0.4, 'clay', 0.7], ['elder', CENTRE + (P2() ? 1.6 : 2.4), -0.8, 'wool'], ['youth', CENTRE + (P2() ? 2.6 : 3.6), -0.6, 'moss']]), wheat = wheatRows(CENTRE - (P2() ? 6 : 11), CENTRE + (P2() ? 6 : 11), { z: -4.2, rows: 2 }); void wheat; poses(folk, 'down'); await arrive(CENTRE, '走到田邊的人那裡');
  await tell(10, 10, { '仇敵遭報': 'low', '洗腳': () => { play('splash'); play('drum'); } });
  await tell(11, 11, { '義人誠然有善報': () => { scales.setArt('balance:0'); play('creak'); poses(folk, 'up'); tune([0, 2, 4, 5, 7]); petals(26, CENTRE, 16); }, '施行判斷的': () => { bg(light.to(1.1, 2.4)); play('light'); play('horn'); poses(folk, 'pray'); tune([4, 7, 9, 12]); } }, { hold: 2, endHold: 5 }); await close(1.8);
}

export const SCENES = [doYouJudgeUprightly, likeRunningWaters, thereIsAGodWhoJudges];
