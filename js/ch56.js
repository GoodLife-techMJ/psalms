// 詩篇第五十六篇：求你把我眼淚裝在你的皮袋裡
import { Actor, P2, bg, glint, later, lerp, people, petals, play } from './kit.js';
import { backAway, shieldOfLight, way } from './psalmland.js';
import { poses, shades, tears, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { philistineGate } from './philistia.js';
import { openGround } from './kingdom.js';
import { bolt } from './citadel.js';

const CENTRE = 10.4;

async function whenIAmAfraid() {
  // 迦特的城門口，非利士人圍上來
  philistineGate({ ...SKY.bronze }, { centre: CENTRE, mood: 'war' }); const man = cast('逃難的大衛', CENTRE, { z: -0.7 }), guards = people((P2() ? [[-2.4, -1.4], [2.4, -1.3], [-3.4, -0.9], [3.5, -0.9]] : [[-3, -1.4], [3, -1.3], [-4.4, -0.9], [4.4, -0.9], [-5.8, -1.4], [5.8, -1.3]]).map(([dx, z], index) => [['philistine', 'philistineB'][index % 2], CENTRE + dx, z, ['clay', 'iron', 'crimson'][index % 3]]), { sp: 0.9 }), light = heaven(CENTRE, { z: -1.8, rest: 0.001, width: 0.6 }); guards.forEach((guard, index) => { guard.face('side', index % 2 === 1); holding(guard, 'spear', { dx: 0.4, dy: 0.14, scale: 0.8 }); }); man.face('glum'); await arrive(CENTRE, '走到迦特的城門口');
  await tell(1, 2, { '在迦特拿住大衛': () => { guards.forEach(guard => bg(walkTo(guard, guard.p.x + (guard.p.x < CENTRE ? 0.7 : -0.7), guard.p.z, guard.p.x > CENTRE))); play('drum'); }, '無聲鴿': 'bird', '憐憫我': () => { man.face('pray'); play('harp'); }, '終日攻擊': 'step', '逞驕傲': 'say5' });
  await tell(3, 4, { '我懼怕的時候': () => { tremble([man], 0.1); play('heart'); }, '要倚靠你': () => { man.face('up'); bg(light.to(0.9, 2)); play('light'); }, '讚美他的話': () => { tune([0, 2, 4]); }, '必不懼怕': () => { man.face('down'); play('horn'); shieldOfLight(man, { size: 4 }).to(0.7, 1.4); }, '血氣之輩': () => { guards.forEach(guard => guard.face('down')); play('low'); } }, { hold: 1, endHold: 3.4 }); await close();
}

async function tearsInYourBottle() {
  // 夜裡走了又走，眼淚一滴一滴飛進皮袋，冊子也記了下來
  openGround({ ...SKY.deepnight, stars: 1, place: 'philistia' }, { mood: 'strings', hill: 0.9, grass: 260, trees: [[-10, -6, 'palm'], [29, -6, 'olive']] }); const man = cast('逃難的大衛', CENTRE - (P2() ? 1.8 : 2.8), { z: -0.7 }), lurkers = shades([['officer', CENTRE + (P2() ? 2.4 : 4.4), -2.6], ['scoundrel', CENTRE + (P2() ? 3.3 : 5.6), -2.9], ['soldier', CENTRE + (P2() ? 4.2 : 6.8), -2.5]]), bottle = new Actor('winebag', CENTRE + 0.2, -1, { y: P2() ? 5 : 4.2, scale: 0.62, sink: 0, shadow: false, birth: 0.001 }), book = new Actor('openscroll', CENTRE + (P2() ? 2 : 3.4), -3.2, { y: P2() ? 5.4 : 4, scale: P2() ? 0.4 : 0.48, sink: 0, shadow: false, birth: 0.001 }); bottle.u.uLit.value = 0.8; book.u.uLit.value = 0.85; poses(lurkers, 'side', () => true); man.face('side'); await arrive(CENTRE, '走到夜裡趕路的人身邊', { up: [4.4, 3.5] });
  await tell(5, 6, { '顛倒我的話': 'say3', '都是要害我': 'low', '埋伏窺探': () => { play('step'); poses(lurkers, 'down'); }, '等候要害': () => { play('heart'); man.face('glum'); } });
  await tell(7, 7, { '因罪孽逃脫': 'low', '求你在怒中': () => { bolt(CENTRE + (P2() ? 4 : 9), { z: -9 }); play('thunder'); poses(lurkers, 'bow'); } });
  const drops = count => { for (let i = 0; i < count; i++) later(i * 0.26, () => { const x = man.p.x + 0.1; for (let j = 0; j < 12; j++) later(j * 0.09, () => { const t = j / 11; glint(lerp(x, bottle.p.x, t), lerp(2, bottle.p.y + 1.9, t) + Math.sin(t * Math.PI) * 1.1, -0.8, '#b8e4ff', 1); }); }); };
  await tell(8, 8, { '我幾次流離': () => { man.face('side'); bg(walkTo(man, CENTRE - 1.4, -0.7).then(() => man.face('glum'))); play('step'); }, '把我眼淚': () => { bg(bottle.birth(1)); tears(man, 6, 10); drops(10); play('chime'); }, '裝在你的皮袋裡': () => { play('splash'); glint(bottle.p.x, bottle.p.y + 1, -0.8, '#c8ecff', 34); play('light'); }, '記在你冊子上': () => { bg(book.birth(1.2)); play('scribble'); man.face('up'); } }, { hold: 2.6, endHold: 4.4 }); await close();
}

async function inTheLightOfLife() {
  // 仇敵退後；腳下的路一段一段亮起來
  openGround({ ...SKY.dawn, place: 'vineland' }, { mood: 'light', hill: 0.8, grass: 620, flowers: 0.6, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const path = way(t => [CENTRE - (P2() ? 5 : 8) + t * (P2() ? 11 : 18), -0.3 - Math.sin(t * 5) * 0.4], { wide: 1.4, colour: '#b89464', gold: '#ffe6a0' }), man = cast('大衛', CENTRE - (P2() ? 2 : 3), { z: -0.5, sp: 1.3 }), foes = shades([['officer', CENTRE + (P2() ? 2 : 3), -1.2], ['scoundrel', CENTRE + (P2() ? 3 : 4.3), -0.9], ['soldier', CENTRE + (P2() ? 3.9 : 5.6), -1.3]]), light = heaven(CENTRE + (P2() ? 1.4 : 2), { z: -2, rest: 0.2, width: 0.9 }); poses(foes, 'side', () => true); man.face('up'); await arrive(CENTRE, '走到大衛的路上');
  await tell(9, 11, { '轉身退後': () => { backAway(foes, CENTRE - 20, 11, 3.4); play('horn'); }, '這是我所知道的': 'chime', '讚美他的話': () => { man.face('harp'); tune([0, 2, 4, 5, 7]); }, '11:必不懼怕': () => { man.face('up'); play('horn'); } });
  await tell(12, 13, { '所許的願': () => { man.face('pray'); play('harp'); }, '感謝祭': () => { petals(20, CENTRE, 14); }, '救我的命脫離死亡': () => { bg(light.to(0.9, 2)); play('light'); }, '不跌倒': () => { bg(path.lit(1, 2.4)); play('chime'); }, '在生命光中行': () => { bg(walkTo(man, CENTRE + (P2() ? 1.4 : 2), -0.6).then(() => man.face('up'))); play('step'); tune([4, 7, 9, 12]); glint(CENTRE + 1.6, 2, -0.8, '#fff0c0', 40); } }, { hold: 2.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [whenIAmAfraid, tearsInYourBottle, inTheLightOfLife];
