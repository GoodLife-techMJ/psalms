// 詩篇第五十四篇：西弗人來告訴掃羅；上帝是幫助我的
import { Actor, P2, bg, flock, glint, petals, play, vanish } from './kit.js';
import { arcOfLight, shieldOfLight } from './psalmland.js';
import { heightOf, highRock, lineUp, poses, shades, skyTo, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { bolt } from './citadel.js';

const CENTRE = 10.4;

async function strangersRiseAgainstMe() {
  // 山脊上的西弗人往下指；大衛躲在大石頭後面
  openGround({ ...SKY.bronze, place: 'moabhighland' }, { mood: 'war', hill: 1.5, grass: 120, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); const ledge = highRock(CENTRE + (P2() ? 2.4 : 4), -3.2, { scale: P2() ? 0.66 : 0.84, kind: 2 }), informers = shades([['scoundrel', ledge.p.x - 0.6, -3, 'coat'], ['elder', ledge.p.x + 0.6, -3, 'dim']], { colour: '#8c84a4' }), man = cast('逃難的大衛', CENTRE - (P2() ? 1.4 : 2), { z: -0.8 }), cover = new Actor('rock:3', CENTRE - (P2() ? 0.5 : 0.9), -0.7, { scale: 0.9 }), hunters = shades(Array.from({ length: P2() ? 3 : 5 }, (_, index) => [['officer', 'soldier'][index % 2], CENTRE + 13 + index * 1.2, -1.2 - index % 2 * 0.4, 'iron'])); void cover; informers.forEach(person => heightOf(person, ledge.top)); poses(informers, 'side', () => true); man.face('down'); await arrive(CENTRE, '走到躲藏的人身邊', { up: [4.2, 3.3] });
  await tell(1, 2, { '（西弗人來對掃羅說': () => { poses(informers, 'side'); play('say3'); }, '在我們那裡藏身': () => { poses(informers, 'side', () => true); play('low'); }, '作這訓誨詩': 'harp', '以你的名救我': () => { man.face('pray'); play('heart'); }, '為我伸冤': 'horn', '口中的言語': () => { man.face('up'); play('say4'); } });
  await tell(3, 3, { '外人起來攻擊我': () => { lineUp(hunters, CENTRE + (P2() ? 2.8 : 4), P2() ? 1 : 1.2, { then: 'side', left: true }); play('drum'); play('step'); }, '強暴人尋索': () => { man.face('glum'); tremble([man], 0.08); play('heart'); }, '眼中沒有': 'say5' }, { hold: 1.4, endHold: 1 }); await close();
}

async function upholderOfMyLife() {
  openGround({ ...SKY.night, stars: 0.6, place: 'machpelah' }, { mood: 'psalm', hill: 0.8, grass: 360, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const man = cast('逃難的大衛', CENTRE, { z: -0.7 }), light = heaven(CENTRE, { z: -2, rest: 0.001, width: 0.7 }), foes = shades([['officer', CENTRE - (P2() ? 2.8 : 4.2), -1.4], ['soldier', CENTRE - (P2() ? 3.8 : 5.6), -1], ['officer', CENTRE + (P2() ? 2.8 : 4.2), -1.4], ['soldier', CENTRE + (P2() ? 3.8 : 5.6), -1]]); poses(foes, 'side', index => index > 1); man.face('pray'); await arrive(CENTRE, '走到大衛身邊');
  await tell(4, 4, { '是幫助我的': () => { bg(light.to(1, 2)); play('light'); play('horn'); }, '是扶持我命的': () => { arcOfLight([CENTRE - 1.8, 0.8, -0.6], [CENTRE + 1.8, 0.8, -0.6], { high: 2.8, seconds: 1.6 }); shieldOfLight(man, { size: 4.2 }).to(0.7, 2); man.face('up'); play('chime'); } }, { hold: 1.6 });
  await tell(5, 5, { '報應我仇敵': () => { poses(foes, 'glum'); play('low'); }, '憑你的誠實': () => { bolt(CENTRE + (P2() ? 4 : 9), { z: -9 }); play('thunder'); }, '滅絕他們': () => { bg(Promise.all([...foes].map(foe => vanish(foe, 2.4)))); play('wind'); skyTo('dawn', 4); } }, { hold: 1.2, endHold: 3.4 }); await close();
}

async function freewillOffering() {
  // 自己甘心拿來的果子和細麵，放在石頭上
  openGround({ ...SKY.gold, place: 'bethel' }, { mood: 'light', hill: 0.9, grass: 560, flowers: 0.6, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); const stone = new Actor('altar', CENTRE + (P2() ? 1.2 : 1.6), -1.8, { scale: 0.86 }), man = cast('大衛', CENTRE - (P2() ? 1.6 : 2.4), { z: -0.7 }), gift = holding(man, 'basketwide', { dx: 0.1, dy: 0.7, scale: 0.42 }), light = heaven(stone.p.x, { z: -2.4, rest: 0.2, width: 0.7 }); man.face('side'); await arrive(CENTRE, '走到祭壇旁邊');
  await tell(6, 6, { '甘心祭獻給你': () => { bg(walkTo(man, stone.p.x - 1.2, -0.7).then(() => { gift.drop(); new Actor('basketwide', stone.p.x, -1.4, { y: 2.4, scale: 0.44, sink: 0, shadow: false }); man.face('up'); play('thud'); glint(stone.p.x, 3, -1.2, '#ffe2a0', 30); })); play('step'); }, '稱讚你的名': () => { bg(light.to(0.9, 2)); play('light'); tune([0, 2, 4, 5, 7]); }, '本為美好': 'chime' }, { hold: 1.4 });
  await tell(7, 7, { '把我救出來': () => { man.face('harp'); tune([4, 5, 7, 9]); flock('dove', 6, { y: 7, z: -8 }); }, '仇敵遭報': () => { man.face('pray'); petals(24, CENTRE, 14); play('harp'); } }, { hold: 1.4, endHold: 4.6 }); await close(1.8);
}

export const SCENES = [strangersRiseAgainstMe, upholderOfMyLife, freewillOffering];
