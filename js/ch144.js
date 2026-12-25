// 詩篇第一百四十四篇（大衛的詩）：耶和華我的磐石；有耶和華為他們的上帝，這百姓便為有福
import { Actor, Beast, P2, bg, glint, later, people, petals, play, tween } from './kit.js';
import { chaffWind, shieldOfLight } from './psalmland.js';
import { highRock, poses, shades, skyTo, tune, volley } from './psalmthings.js';
import { growUp } from './psalmseasons.js';
import { strings } from './psaltery.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { village } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { harpNotes } from './elah.js';
import { bolt } from './citadel.js';
import { greatSea } from './wonders.js';
import { quake, smokeColumn } from './battle.js';

const CENTRE = 10.4;

async function blessedBeTheLordMyRock() {
  // 大衛站在大磐石上，手裡的甩石機弦轉了一圈；雲的影子從地上滑過去，一下子就不見了
  openGround({ ...SKY.gold, place: 'jezreel' }, { mood: 'march', hill: 1, grass: 520, flowers: 0.4, trees: [[-10, -6, 'olive'], [29, -6, 'cypress']] }); const rock = highRock(CENTRE + (P2() ? 0.6 : 0.8), -2.2, { scale: P2() ? 0.7 : 0.9 }), david = cast('大衛', CENTRE + (P2() ? 0.6 : 0.8), { z: -0.7 }), men = people((P2() ? [-1.6, 3] : [-2.4, -1.2, 3.2, 4.4]).map((dx, index) => [['soldier', 'youth', 'soldier', 'man'][index], CENTRE + dx, -0.8, ['coat', 'moss', 'iron', 'ochre'][index]])), guard = shieldOfLight(david, { size: 3.4, daylight: true }); glint(CENTRE, rock.top, -2, '#ffe2a0', 6); david.face('side'); await arrive(CENTRE, '走到大磐石旁邊');
  await tell(1, 2, { '（大衛的': 'harp', '我的磐石': () => { david.face('up'); play('thud'); glint(CENTRE + 0.8, 2.4, -1.8, '#ffe2a0', 30); }, '教導我的手': () => { david.face('side'); play('wind'); play('clang'); }, '我的盾牌': () => { bg(guard.to(0.9, 1.4)); }, '服在我以下': () => { poses(men, 'bow'); play('drum'); } }, { hold: 0.8 });
  const shadow = (P2() ? [-7, -9.4] : [-13, -16.4]).map((dx, index) => new Actor('cloud:' + (1 + index), CENTRE + dx, -3, { y: P2() ? 5.4 : 4.8, scale: 0.8, sink: 0, shadow: true }));
  await tell(3, 4, { '人算甚麼': () => { bg(guard.to(0, 1)); poses(men, 'up'); david.face('glum'); play('breath'); }, '顧念他': 'heart', '一口氣': () => { play('breath'); chaffWind(CENTRE); }, '如同影兒': () => { shadow.forEach(cloud => { const from = cloud.p.x; bg(tween(6, t => { cloud.p.x = from + t * (P2() ? 18 : 34); }, t => t)); }); play('wind'); tune([4, 2, 0]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function bowYourHeavensAndComeDown() {
  // 天垂下來，山冒著煙，閃電像箭；光從上面伸下來，把人從大水裡拉上岸；然後是十條弦的新歌
  openGround({ ...SKY.storm, place: 'horeb' }, { mood: 'war', hill: 0.8, grass: 60, flowers: 0, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); const mount = new Actor('mountain:horeb', CENTRE + (P2() ? 1.6 : 4), -13, { scale: P2() ? 0.5 : 0.86, shadow: false }), david = cast('大衛', CENTRE - (P2() ? 1.4 : 1.6), { z: -0.6 }), smoke = smokeColumn(mount.p.x, -12.6, { y: P2() ? 4.6 : 7.4, rate: 26, height: 0.8, size: 0.14, colour: '#a89c98' }); david.face('pray'); await arrive(CENTRE, '走到山腳下', { up: [4.6, 3.8], reach: [6.4, 11.4, 9.8] });
  await tell(5, 6, { '使天下垂': () => { play('low'); play('rumble'); skyTo('ash', 1.6); }, '山就冒煙': () => { bg(smoke.to(1, 1.2)); quake(0.2, 2); play('roar'); }, '發出閃電': () => { bolt(CENTRE + (P2() ? 2.4 : 6), { z: -11 }); play('thunder'); later(0.9, () => { bolt(CENTRE - (P2() ? 3 : 7), { z: -11 }); play('crack'); }); }, '射出你的箭': () => { volley([CENTRE + (P2() ? 2 : 5), 9, -8], [CENTRE + (P2() ? 5 : 12), 2, -5], 5); } }, { hold: 1 });
  const flood = await changeScene(() => { const sea = greatSea({ ...SKY.storm }, { mood: 'flood', near: -1.2, centre: CENTRE }), man = cast('大衛', CENTRE + 0.4, { z: 0.3 }), light = heaven(CENTRE + 0.4, { z: -1, rest: 0.001, width: 1 }), liars = shades((P2() ? [3.4] : [4.8, 6.2]).map((dx, index) => [['philistine', 'philistineB'][index], CENTRE + dx, 0.3, ['iron', 'crimson'][index]])); sea.rise(1.1, 0.3); man.face('glum'); liars.forEach(person => person.face('side', true)); standBy(CENTRE, { lane: 2, up: [4.4, 3.6], pitch: 12 }); return { sea, man, light, liars }; });
  await tell(7, 8, { '從上伸手': () => { bg(flood.light.to(1, 1.6)); play('light'); flood.man.face('up'); }, '出離大水': () => { flood.sea.rise(0.1, 2); play('bigsplash'); }, '他們的口說謊話': () => { flood.liars.forEach((person, index) => { person.face('up'); later(index * 0.4, () => play('say' + (4 + index))); }); }, '假誓': 'low' }, { hold: 1 });
  const song = await changeScene(() => { openGround({ ...SKY.night, stars: 1.4, place: 'hebron' }, { mood: 'psalm', hill: 1, grass: 620, flowers: 0.7, trees: [[-10, -6, 'olive'], [29, -6, 'fig']], sun: null }); const wires = strings({ count: 10, centre: CENTRE, wide: P2() ? 8.4 : 16, low: 1.6, high: P2() ? 9 : 8, z: -4, thick: 0.1, fine: 0.7, dim: '#e0c088', power: 1.6 }), man = cast('大衛', CENTRE + 0.2, { z: -0.6 }); man.face('harp'); standBy(CENTRE); return { wires, man }; });
  await tell(9, 11, { '唱新歌': () => { play('harp'); harpNotes(song.man); }, '十弦瑟': () => { [0, 2, 4, 5, 7, 9, 7, 5, 8, 9].forEach((string, index) => later(index * 0.28, () => song.wires.pluck(string))); }, '拯救君王的': 'horn', '求你救拔我': () => { song.man.face('pray'); play('heart'); }, '說謊話': 'low' }, { hold: 1.8, endHold: 1 }); await close();
}

async function happyAreThePeople() {
  // 兒子像小樹長高，女兒像殿裡的柱子；倉裡滿滿的，羊滿山坡，牛馱著糧食；街上聽不見哭聲
  openGround({ ...SKY.morning, place: 'bethlehem' }, { mood: 'pipe', hill: 1, grass: 660, flowers: 1, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const sons = people((P2() ? [-1.9] : [-2.6, -1.2]).map((dx, index) => [['youth', 'boy'][index], CENTRE + dx, -0.6, ['moss', 'clay'][index], [0.9, 0.8][index]])), daughters = people((P2() ? [1.5] : [1.6, 3.2]).map((dx, index) => [['maid', 'girl'][index], CENTRE + dx, -0.6, ['rose', 'lilac'][index], [0.9, 0.8][index]])), saplings = sons.map((son, index) => { const tree = new Actor('tree:olive:' + (2 + index), son.p.x - 0.1, -2, { scale: 0.5, sway: 0.02 }); tree.mesh.visible = false; return tree; }), pillars = daughters.map(girl => { const pillar = new Actor('templepillar', girl.p.x, -2.2, { scale: 0.34 }); pillar.mesh.visible = false; return pillar; }); await arrive(CENTRE, '走到長大的孩子中間');
  await tell(12, 12, { '好像樹栽子': () => { saplings.forEach(tree => bg(growUp(tree, 1.6))); sons.forEach(son => son.face('up')); play('pop'); }, '如同殿角石': () => { pillars.forEach(pillar => bg(growUp(pillar, 1.4))); daughters.forEach(girl => girl.face('up')); play('chime'); tune([0, 2, 4]); } }, { hold: 1.4 });
  const farm = await changeScene(() => { openGround({ ...SKY.harvest, place: 'fields' }, { mood: 'pipe', hill: 1, grass: 660, flowers: 0.8, trees: [[-10, -6, 'fig'], [29, -6, 'oak']] }); (P2() ? [-1.4, -0.4, 0.6] : [-2.2, -1.2, -0.2, 0.8]).forEach((dx, index) => { new Actor('sack:1', CENTRE + dx, -1.9, { scale: 0.7 }); if (index % 2) new Actor('basketwide', CENTRE + dx, -1.1, { scale: 0.5 }); }); const sheep = Array.from({ length: P2() ? 5 : 10 }, (_, index) => { const ewe = new Beast('sheep', CENTRE + (P2() ? 1.4 + index * 0.9 : 2 + index * 1.05), -2.4 - index % 3 * 0.7, { s: 0.62 + index % 2 * 0.1, flip: index % 2 === 0 }); ewe.t = 999; ewe.a.mesh.visible = false; return ewe; }), ox = new Beast('ox', CENTRE + 14, -0.5, { s: 0.8, flip: true }), driver = people([['father', CENTRE + 15.8, -0.5, 'ochre']], { sp: 2 })[0]; ox.t = 999; standBy(CENTRE); return { sheep, ox, driver }; });
  await tell(13, 14, { '倉盈滿': () => { glint(CENTRE - 1, 1.6, -1, '#ffe2a0', 24); play('chime'); }, '孳生千萬': () => { farm.sheep.forEach((ewe, index) => later(index * 0.16, () => { ewe.a.mesh.visible = true; glint(ewe.p.x, 1.2, ewe.p.z + 0.2, '#ffffff', 5); if (index % 3 === 0) play('sheep'); })); }, '馱著滿馱': () => { farm.ox.a.anim = true; const from = farm.ox.p.x; bg(tween(4, t => { farm.ox.p.x = from - 12.4 * t; }, t => t).then(() => { farm.ox.a.anim = false; })); bg(walkTo(farm.driver, CENTRE + 3.4, -0.5)); play('step'); }, '沒有哭號': 'heart' }, { hold: 1.4 });
  const town = await changeScene(() => { village({ ...SKY.dusk, stars: 0.4, place: 'nodcity' }, { start: CENTRE - 14, well: CENTRE + (P2() ? 3.4 : 5), spacing: 5, mood: 'psalm' }); const folk = people((P2() ? [-1.9, -0.8, 0.3, 1.4] : [-2.6, -1.4, -0.2, 1, 2.2]).map((dx, index) => [['mother', 'boy', 'father', 'girl', 'elder'][index], CENTRE + dx, -0.6, ['teal', 'clay', 'ochre', 'rose', 'wool'][index], index % 2 ? 0.72 : 1])), light = heaven(CENTRE, { z: -4, rest: 0.001, width: 2 }); standBy(CENTRE); return { folk, light }; });
  await tell(15, 15, { '便為有福！': () => { cheer(town.folk, CENTRE); play('horn'); play('drum'); }, '這百姓': () => { bg(town.light.to(0.8, 2)); play('light'); petals(26, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [blessedBeTheLordMyRock, bowYourHeavensAndComeDown, happyAreThePeople];
