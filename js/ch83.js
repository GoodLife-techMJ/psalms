// 詩篇第八十三篇：求你不要靜默；使他們知道你是全地以上的至高者
import { Actor, P2, bg, fire, flock, glint, later, people, petals, play, tween, vanish, wind } from './kit.js';
import { backAway, chaffWind, sunrise, way } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { bonfire } from './town.js';
import { mapOfCanaan } from './landmap.js';
import { openGround, rainfall } from './kingdom.js';
import { bolt } from './citadel.js';
import { whirlwind } from './prophets.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function theyMakeACovenantAgainstYou() {
  // 營火旁彼此商議的影子；地圖上，四圍的國名一個一個亮起來
  openGround({ ...SKY.night, stars: 0.6, place: 'arabia' }, { mood: 'war', hill: 0.8, grass: 60, trees: [[-10, -6, 'rock:1'], [29, -6, 'palm']] }); (P2() ? [-3.4, 3.6] : [-7, 6.6]).forEach((dx, index) => new Actor('tent:' + (2 + index), CENTRE + dx, -3.4, { scale: 0.8 })); bonfire(CENTRE + 0.6, -1.4, 0.8); const plotters = shades((P2() ? [-1.6, -0.5, 1.8, 2.9] : [-3.4, -2, -0.8, 2, 3.2, 4.6]).map((dx, index) => [['edomking', 'merchant', 'philistine', 'northking', 'officer', 'cushite'][index], CENTRE + dx, -1.1 - index % 2 * 0.3, ['crimson', 'plum', 'iron', 'purple', 'ash', 'saffron'][index]]), { colour: '#a89cb0' }); plotters.forEach(person => person.face('side', person.p.x > CENTRE + 0.6)); await arrive(CENTRE, '走到夜裡的營火旁邊');
  await tell(1, 2, { '（亞薩的詩歌': 'harp', '求你不要靜默': 'horn', '不要不作聲': 'breath', '你的仇敵喧嚷': () => { play('say3'); play('roar'); poses(plotters, 'up'); }, '抬起頭來': 'say5' });
  await tell(3, 4, { '彼此商議': () => { plotters.forEach(person => person.face('side', person.p.x > CENTRE + 0.6)); play('say2'); }, '將他們剪滅': () => { play('drum'); tremble(plotters, 0.08); }, '不再被人記念': () => { play('low'); poses(plotters, 'up'); } }, { hold: 1 });
  const map = await changeScene(() => mapOfCanaan([[35.35, P2() ? 31.4 : 31.12]], { reach: P2() ? 10 : 15, sky: { ...SKY.dusk }, mood: 'war', lift: 0.8 }), { dark: 0.3 });
  const flash = (list, gap = 0.7) => list.forEach(([text, lon, lat], index) => later(index * gap, () => { map.flash(text, lon, lat, 7); map.shine([[lon, lat]], '#ff8a50', true); play('drum'); }));
  await tell(5, 6, { '同心商議': () => { map.shine([[35.23, 31.78]], '#ffe2a0', true); play('chime'); }, '住帳棚的以東人': () => flash([['以東', 35.45, 30.75], ['以實瑪利', 36, 30.9]]), '摩押和夏甲人': () => flash([['摩押', 35.75, 31.35], ['夏甲', 36, 31.98]]) }, { hold: 1.8 });
  await tell(7, 7, { '迦巴勒': () => flash([['迦巴勒', 35.62, 31.02], ['亞捫', 35.85, 31.72]]), '亞瑪力': () => flash([['亞瑪力', 34.72, 30.86], ['非利士', 34.62, 31.6]]), '泰爾的居民': () => { bg(map.lookAt(35.35, P2() ? 32.9 : 32.7, 2.4)); later(1.2, () => flash([['泰爾', 35.2, 33.27]])); } }, { hold: 1.8 });
  await tell(8, 8, { '亞述也與他們連合': () => { flash([['亞述', 35.95, 33.4]]); play('rumble'); }, '作羅得子孫': 'low' }, { hold: 1.8, endHold: 1 }); await close();
}

async function asAtTheRiverKishon() {
  // 基順河：大雨、河水漲起來，鐵車陷在泥裡動不了
  openGround({ ...SKY.storm, place: 'jezreel' }, { mood: 'flood', hill: 0.7, grass: 420, trees: [[-10, -6, 'olive'], [29, -6, 'olive']], sun: null }); const river = way(t => [CENTRE - (P2() ? 8 : 16) + t * (P2() ? 16 : 32), -1.2 + Math.sin(t * 7) * 0.4], { wide: 3.4, shown: 1, colour: '#4c6470', gold: '#a8c8d8' }), rain = rainfall(), carts = (P2() ? [-0.4, 2.8] : [-3, 1.4, 5.4]).map((dx, index) => { const wagon = new Actor('chariot', CENTRE + dx + 14, -1.4 - index % 2 * 0.5, { scale: 0.86 }); wagon.home = CENTRE + dx; return wagon; }), drivers = shades(carts.map((wagon, index) => [['soldier', 'officer', 'soldier'][index], wagon.p.x - 0.9, wagon.p.z + 0.3, 'iron'])); drivers.forEach(person => person.face('side', true)); await arrive(CENTRE, '走到基順河邊');
  await tell(9, 9, { '如待米甸': 'low', '如在基順河': () => { bg(rain.fall(1.2, 1)); play('rain'); play('rumble'); carts.forEach((wagon, index) => { const from = wagon.p.x; bg(tween(3, t => { wagon.p.x = from + (wagon.home - from) * t; drivers[index].p.x = wagon.p.x - 0.9; }).then(() => tween(2, t => { wagon.mesh.rotation.z = (index % 2 ? 1 : -1) * t * 0.16; wagon.p.y -= 0.004; }))); }); }, '西西拉和耶賓': () => { bg(river.lit(0.5, 1.6)); play('bigsplash'); bolt(CENTRE - (P2() ? 3 : 7), { z: -10 }); play('thunder'); } }, { hold: 2.4 });
  await tell(10, 11, { '在隱‧多珥滅亡': () => { poses(drivers, 'glum'); quake(0.14, 1.4); play('crack'); }, '他們的首領': () => { drivers.forEach((person, index) => bg(walkTo(person, CENTRE + 16 + index, 0.2))); play('step'); }, '他們的王子': () => { const crown = new Actor('goldcrown', CENTRE + 0.6, 0.2, { scale: 0.5, shadow: false }); crown.mesh.rotation.z = -0.6; play('clang'); } }, { hold: 1 });
  await tell(12, 12, { '要得　神的住處': 'say5', '作為自己的產業': () => { bg(rain.fall(0, 2)); skyTo('dusk', 3); play('wind'); play('low'); } }, { hold: 1.4, endHold: 3 }); await close();
}

async function likeWhirlingDust() {
  // 旋風捲過曠野，碎秸滿天；山嶺上的火；雨停了，遠近的人都抬頭看光
  openGround({ ...SKY.dust, place: 'dust' }, { mood: 'war', hill: 0.9, grass: 60, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); const winds = (P2() ? [CENTRE - 2.6, CENTRE + 2.8] : [CENTRE - 6, CENTRE, CENTRE + 6]).map(x => whirlwind(x, { z: -3, colour: '#8c6c48', spark: '#d8b484', bright: 0.42 })), enemy = shades((P2() ? [-1.4, 0, 1.4] : [-3, -1.4, 0.2, 1.8, 3.4]).map((dx, index) => [['soldier', 'officer'][index % 2], CENTRE + dx, -1.2 - index % 2 * 0.4, 'iron'])), flames = (P2() ? [-3.6, 3.6] : [-8, -4.4, 4.4, 8]).map(dx => fire(CENTRE + dx, -6, 1.4, 1.4, 0)); await arrive(CENTRE, '走到起風的曠野', { up: [4.4, 3.6] });
  await tell(13, 15, { '旋風的塵土': () => { winds.forEach((wind, index) => later(index * 0.3, () => wind.to(1, 1))); play('wind'); }, '風前的碎秸': () => { chaffWind(CENTRE); tremble(enemy, 0.14); }, '焚燒樹林': () => { flames.forEach((flame, index) => later(index * 0.3, () => bg(tween(1, t => { flame.k = t; })))); play('fire'); play('crackle'); }, '用狂風追趕': () => { backAway(enemy, CENTRE - 20, 14, 3.4); later(3, () => bg(Promise.all([...enemy].map(person => vanish(person, 0.8))))); play('wind'); chaffWind(CENTRE); }, '用暴雨恐嚇': () => { const rain = rainfall(); bg(rain.fall(1, 1)); play('rain'); later(6, () => bg(rain.fall(0, 2))); flames.forEach(flame => bg(tween(3, t => { flame.k = 1 - t; }))); bolt(CENTRE + (P2() ? 3 : 7), { z: -10 }); play('thunder'); } }, { hold: 1.4 });
  const folk = people((P2() ? [-2.8, -1.4, 0, 1.4, 2.8] : [-5.4, -3.6, -1.8, 0, 1.8, 3.6, 5.4]).map((dx, index) => [['edomking', 'merchant', 'egyptw', 'father', 'philistine', 'lady', 'northking'][index], CENTRE + dx + (dx < 0 ? -12 : 12), -0.8 - index % 2 * 0.4, ['crimson', 'plum', 'linen', 'ochre', 'iron', 'lilac', 'purple'][index]]), { sp: 2.6 }), light = heaven(CENTRE, { z: -4, rest: 0.001, width: 1.6 });
  const gather = () => { folk.forEach(person => bg(walkTo(person, person.p.x + (person.p.x < CENTRE ? 12 : -12), person.p.z).then(() => person.face('glum')))); play('step'); };
  await tell(16, 17, { '滿面羞恥': 'low', '好叫他們尋求': () => { gather(); winds.forEach(wind => wind.to(0, 2)); skyTo('dawn', 5); play('harp'); }, '羞愧驚惶': 'breath' }, { hold: 1 });
  await tell(18, 18, { '惟獨你': () => { poses(folk, 'pray'); bg(light.to(1, 3)); play('light'); }, '名為耶和華的': 'horn', '全地以上的至高者': () => { poses(folk, 'up'); sunrise(3); flock('dove', 6, { y: 8, z: -8 }); petals(26, CENTRE, 18); glint(CENTRE, 5, -4, '#ffe2a0', 40); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [theyMakeACovenantAgainstYou, asAtTheRiverKishon, likeWhirlingDust];
