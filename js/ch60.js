// 詩篇第六十篇：地震動、崩裂；把旌旗賜給敬畏你的人
import { Actor, P2, bg, glint, later, petals, play } from './kit.js';
import { stirDust, way } from './psalmland.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { crackInGround } from './psalmstage.js';
import { israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, sway, tell } from './narrate.js';
import { heaven } from './actors.js';
import { mapOfCanaan } from './landmap.js';
import { cheer, openGround } from './kingdom.js';
import { army, quake } from './battle.js';

const CENTRE = 10.4;

async function heThatShookTheEarth() {
  // 地裂開一道口子，人站不穩；再慢慢合起來
  openGround({ ...SKY.dust, place: 'dust' }, { mood: 'war', hill: 0.9, grass: 60, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:3']], sun: null }); const crack = crackInGround(CENTRE + 0.3, 0.75), troops = army('israel', P2() ? 4 : 7, CENTRE - (P2() ? 2.2 : 4), { spacing: P2() ? 1.4 : 1.4, z: -1.2, rows: 1 }), light = heaven(CENTRE, { z: -2.8, rest: 0.001, width: 1 }); poses(troops, 'glum'); await arrive(CENTRE, '走到鹽谷的軍兵那裡');
  await tell(1, 1, { '攻擊以東': 'drum', '作這金詩': 'harp', '丟棄了我們': () => { play('low'); play('wind'); }, '使我們復興': () => { poses(troops, 'pray'); play('horn'); } }, { hold: 1 });
  await tell(2, 2, { '使地震動': () => { quake(0.34, 3); play('rumble'); tremble(troops, 0.14); }, '而且崩裂': () => { crack.open(1); stirDust(CENTRE, 40, 9); play('crash'); }, '將裂口醫好': () => { bg(light.to(0.8, 2)); play('light'); crack.heal(2.6); }, '因為地搖動': () => { quake(0.12, 1.4); } }, { hold: 1.8 });
  await tell(3, 3, { '遇見艱難': () => { poses(troops, 'glum'); play('low'); }, '東倒西歪': () => { sway(troops, 0.16, 3); play('creak'); } }, { hold: 1.2, endHold: 3 }); await close();
}

async function aBannerForTheTruth() {
  // 旌旗一面一面揚起來；再從高處看地圖，一個一個地方亮
  openGround({ ...SKY.gold, place: 'ephraimhills' }, { mood: 'psalm', hill: 1.1, grass: 460, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const banners = (P2() ? [-2.8, 0, 2.8] : [-5.6, -2.8, 0, 2.8, 5.6]).map((dx, index) => new Actor('banner:' + ['r', 'b', 'g'][index % 3], CENTRE + dx, -2.8, { scale: 1.05, birth: 0.001 })), folk = israelites(P2() ? 5 : 9, CENTRE - (P2() ? 2.2 : 4.6), { z: -1.1, spacing: 1.14 }), light = heaven(CENTRE, { z: -3.4, rest: 0.2, width: 1 }); poses(folk, 'down'); await arrive(CENTRE, '走到旌旗下面');
  await tell(4, 5, { '把旌旗賜給': () => { play('horn'); banners.forEach((flag, index) => later(index * 0.4, () => { bg(flag.birth(0.8)); play('wind'); })); poses(folk, 'up'); }, '為真理揚起來': () => { cheer(folk, CENTRE); bg(light.to(0.8, 2)); play('drum'); }, '用右手拯救我們': () => { poses(folk, 'pray'); play('light'); }, '所親愛的人得救': () => { tune([0, 2, 4, 5]); } }, { hold: 1, endHold: 1 });
  const map = await changeScene(() => mapOfCanaan([[35.4, 31.66]], { reach: P2() ? 9 : 13, sky: { ...SKY.gold }, mood: 'psalm', lift: 0.6 }), { dark: 0.4 }); const show = (name, lon, lat, colour = '#ffe2a0') => { map.name(name, lon, lat, 1.4); map.shine([[lon, lat]], colour); play('chime'); };
  await tell(6, 6, { '指著他的聖潔說': () => { play('horn'); map.shine([[35.23, 31.78]], '#fff6d8'); }, '分開示劍': () => show('示劍', 35.18, 32.25), '丈量疏割谷': () => show('疏割谷', 35.75, 32.22) });
  await tell(7, 7, { '基列是我的': () => show('基列', 35.95, 31.95), '瑪拿西也是': () => show('瑪拿西', 35.1, 32.6), '以法蓮是': () => show('以法蓮', 35.05, 32), '猶大是我的杖': () => show('猶大', 35.05, 31.5) });
  await tell(8, 8, { '摩押是我的': () => show('摩押', 35.85, 31.3, '#a8d8ff'), '向以東拋鞋': () => show('以東', 35.5, 30.95, '#ffb890'), '非利士啊': () => show('非利士', 34.65, 31.65, '#d8c0ff') }, { hold: 2, endHold: 3 }); await close();
}

async function throughGodWeShallDoValiantly() {
  // 以東的堅固城在山崖中間；軍兵靠自己走不進去，光在前面領路
  openGround({ ...SKY.dusk, stars: 0.1, place: 'seir' }, { mood: 'hold', hill: 1.4, grass: 100, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); const fort = new Actor('strongtower', CENTRE + (P2() ? 2.4 : 5), -4.6, { scale: P2() ? 0.62 : 0.76 }), gates = new Actor('citywall:gate', CENTRE + (P2() ? 2.4 : 5), -3.6, { scale: 0.86, shadow: false }), troops = army('israel', P2() ? 4 : 7, CENTRE - (P2() ? 3.2 : 5), { spacing: P2() ? 0.95 : 1.1, z: -0.9, rows: 2 }), road = way(t => [CENTRE - (P2() ? 3 : 5) + t * (P2() ? 5.4 : 10), 0.2 - t * 3.2 + Math.sin(t * 6) * 0.2], { wide: 1.3, shown: 0, gold: '#ffe49c' }), light = heaven(CENTRE + (P2() ? 0.4 : 1.4), { z: -2.2, rest: 0.001, width: 0.9 }); void fort; void gates; poses(troops, 'up'); await arrive(CENTRE, '走到以東的山崖前面', { up: [4.4, 3.5] });
  await tell(9, 10, { '領我進堅固城': () => { poses(troops, 'side'); play('horn'); }, '引我到以東地': 'step', '不是丟棄了': () => { poses(troops, 'glum'); play('low'); }, '軍兵同去嗎': 'wind' }, { hold: 1 });
  await tell(11, 11, { '求你幫助我們': () => { poses(troops, 'pray'); play('harp'); }, '人的幫助是枉然的': () => { troops.slice(0, 2).forEach(person => person.weapon && glint(person.p.x + 0.4, 1.6, -0.6, '#c0c8d8', 6)); play('clang'); play('low'); } });
  await tell(12, 12, { '我們倚靠': () => { bg(light.to(1.1, 2)); play('light'); skyTo('gold', 3); poses(troops, 'up'); }, '施展大能': () => { bg(road.unroll(1, 2)); bg(road.lit(1, 2)); troops.forEach(person => bg(walkTo(person, person.p.x + (P2() ? 1.6 : 2.6), person.p.z - 0.6))); play('drum'); play('horn'); quake(0.1, 2); }, '踐踏我們敵人': () => { cheer(troops, CENTRE); tune([0, 2, 4, 5, 7, 9]); petals(28, CENTRE, 16); } }, { hold: 2.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [heThatShookTheEarth, aBannerForTheTruth, throughGodWeShallDoValiantly];
