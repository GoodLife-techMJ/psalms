// 詩篇第七十七篇：我想起我夜間的歌曲；你的道在海中，你的腳蹤無人知道
import { Actor, P2, bg, flock, flocks, glint, later, people, petals, play, tween } from './kit.js';
import { sunrise } from './psalmland.js';
import { lineUp, moonPhases, nightRoom, sitOn, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse } from './visions.js';
import { cast, heaven, holding } from './actors.js';
import { openGround, rainfall } from './kingdom.js';
import { bolt } from './citadel.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';
import { pilgrims } from './sanctuary.js';

const CENTRE = 10.4;

async function mySoulRefusedComfort() {
  // 夜裡的房間：躺下、坐起、走到窗邊，怎麼樣都不能閉眼
  const room = nightRoom(CENTRE, { mood: 'grief', extras: false, lamp: P2() ? -2.6 : -3.4, dim: 0.8, bright: 12 }), man = cast('亞薩', CENTRE - 0.4, { z: -0.7 }); new Actor('oillamp', CENTRE - (P2() ? 1.4 : 1.8), -0.9, { scale: 0.7 }); man.face('glum'); await arrive(CENTRE, '走進夜裡的房間');
  await tell(1, 1, { '（亞薩的詩': 'harp', '發聲呼求': () => { man.face('pray'); play('breath'); }, '必留心聽我': 'heart' });
  await tell(2, 3, { '在患難之日': () => { man.face('glum'); play('low'); }, '不住地舉手禱告': () => { man.face('up'); play('harp'); }, '不肯受安慰': () => { man.face('bow'); play('low'); room.flame.to(0.5, 2); }, '就煩躁不安': () => { bg(walkTo(man, CENTRE - (P2() ? 1.2 : 2), -0.7).then(() => walkTo(man, CENTRE + 0.4, -0.7)).then(() => man.face('glum'))); play('step'); }, '心便發昏': 'heart' }, { hold: 1 });
  await tell(4, 4, { '不能閉眼': () => { bg(walkTo(man, room.cot.p.x, -1.5).then(() => sitOn(man, room.cot))); play('step'); }, '煩亂不安': 'heart', '不能說話': () => { room.flame.to(0.28, 2); play('breath'); } }, { hold: 1.8, endHold: 3 }); await close();
}

async function mySongInTheNight() {
  // 月亮走過一輪又一輪；一個一個的問題，遠處的燈一盞一盞暗下去
  openGround({ ...SKY.night, stars: 0.9, place: 'bethlehem' }, { mood: 'strings', hill: 1, grass: 460, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); new Actor('rock:1', CENTRE + 0.1, -0.9, { scale: 0.6 }); const man = cast('亞薩', CENTRE, { z: -0.62 }), moon = moonPhases(CENTRE + (P2() ? 1.8 : 5), P2() ? 9.6 : 7.6), town = (P2() ? [-3.6, -2.2, 2, 3.4] : [-7.6, -5, -2.8, 3, 5.4, 7.8]).map((dx, index) => { const lamp = orbOfLight(CENTRE + dx, 1.3 + index % 2 * 0.3, -5.4, { colour: 'gold', size: 0.3 }); bg(lamp.show(0.4)); return lamp; }); man.face('harp'); await arrive(CENTRE, '走到夜裡彈琴的人旁邊', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(5, 6, { '追想古時之日': () => { bg(moon.pass(1, 0.4)); play('star'); }, '夜間的歌曲': () => { tune([0, 3, 5, 7]); }, '捫心自問': () => { man.face('glum'); play('heart'); } }, { hold: 1 });
  const dim = (from, to) => town.slice(from, to).forEach((lamp, index) => later(index * 0.7, () => { bg(lamp.fade(1)); play('low'); }));
  await tell(7, 9, { '永遠丟棄我': () => dim(0, P2() ? 1 : 2), '永遠窮盡': () => dim(P2() ? 1 : 2, P2() ? 2 : 3), '忘記開恩': () => dim(P2() ? 2 : 3, P2() ? 3 : 5), '止住他的慈悲嗎': () => { man.face('up'); play('breath'); play('wind'); } }, { hold: 1.4, endHold: 3 }); await close();
}

async function wondersOfOld() {
  // 轉念的那一刻：天邊有光；想起方舟、眾星、荊棘、羊羔
  openGround({ ...SKY.night, stars: 0.6, place: 'highland' }, { mood: 'hold', hill: 0.9, grass: 620, flowers: 0.5, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']] }); const man = cast('亞薩', CENTRE, { z: -0.7 }), light = heaven(CENTRE, { z: -3.4, rest: 0.001, width: 0.9 }); man.face('glum'); await arrive(CENTRE, '走到山坡上的人身邊', { up: [4.6, 3.8], reach: [6.5, 11.4, 9.6] });
  const high = P2() ? 5.4 : 4.2, wide = P2() ? 2.2 : 4;
  await tell(10, 12, { '這是我的懦弱': 'low', '但我要追念': () => { man.face('up'); skyTo('dawn', 6); bg(light.to(0.6, 3)); play('light'); play('harp'); }, '耶和華所行的': () => { glimpse('star', CENTRE - wide, high, { size: 1.7, seconds: 7 }); play('star'); }, '古時的奇事': () => { glimpse('lamb', CENTRE, high + 0.6, { size: 2, seconds: 6 }); play('chime'); }, '默念你的作為': () => { glimpse('partedsea', CENTRE + wide, high, { size: 2.4, seconds: 6 }); play('bigsplash'); } }, { hold: 1.4 });
  const folk = pilgrims(P2() ? 4 : 7, CENTRE - 16, { z: -1.7, spacing: 1.2, speed: 2.6 });
  await tell(13, 15, { '是潔淨的': () => { bg(light.to(0.9, 2)); play('light'); }, '你是行奇事的': 'horn', '彰顯你的能力': () => { tune([0, 2, 4, 7]); }, '贖了你的民': () => { lineUp(folk, CENTRE + 0.4, P2() ? 1.3 : 1.24, { then: 'up' }); play('step'); play('drum'); }, '雅各和約瑟': () => { man.face('pray'); play('heart'); petals(16, CENTRE, 14); } }, { hold: 1, endHold: 1 }); await close();
}

async function yourWayWasInTheSea() {
  // 海看見就驚惶；雲、雷、箭；水中留下一行腳蹤，隨後不見了；百姓像羊群走上岸
  const sea = greatSea({ ...SKY.storm }, { mood: 'flood', near: -1.2, centre: CENTRE }), rain = rainfall(); sea.rise(0.5, 0.4); await arrive(CENTRE, '走到海邊', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(16, 18, { '諸水見你': () => { sea.rise(1, 2); play('bigsplash'); }, '深淵也都戰抖': () => { quake(0.18, 2.4); play('rumble'); }, '雲中倒出水來': () => { bg(rain.fall(1, 1)); play('rain'); }, '你的箭也飛行': () => { [-3, 2.6, 0.4].forEach((dx, index) => later(index * 0.5, () => { bolt(CENTRE + dx * (P2() ? 1 : 2.2), { z: -10 }); play('thunder'); })); }, '雷聲在旋風中': 'thunder', '電光照亮世界': () => { bolt(CENTRE - (P2() ? 1.4 : 3), { z: -9 }); play('thunder'); quake(0.2, 2); } }, { hold: 1 });
  await tell(19, 19, { '你的道在海中': () => { bg(rain.fall(0, 2)); sea.rise(0.1, 3); skyTo('dawn', 5); play('light'); }, '你的腳蹤': () => { for (let i = 0; i < 9; i++) later(i * 0.36, () => { const t = i / 8, x = CENTRE - (P2() ? 3.4 : 6) + t * (P2() ? 6.4 : 11.4), z = -2 - t * 2.4, mark = new Actor('puddle', x, z + (i % 2 ? 0.16 : -0.16), { y: 0.05, scale: 0.34, sink: 0, shadow: false }); mark.u.uLit.value = 0.9; mark.mat.color.set('#ffe8a8'); glint(x, 0.4, z + 0.2, '#ffe2a0', 7); play('step'); bg(tween(1.2, () => {}).then(() => tween(1.6, s => { mark.mat.opacity = 1 - s; mark.mat.transparent = true; mark.p.y = 0.05 - s * 0.6; })).then(() => { mark.mesh.visible = false; })); }); }, '無人知道': 'wind' }, { hold: 3 });
  await changeScene(() => { openGround({ ...SKY.dawn, place: 'elim' }, { mood: 'psalm', hill: 0.8, grass: 420, flowers: 0.3, trees: [[-10, -6, 'palm'], [29, -6, 'palm']] }); const leaders = people([['elder', CENTRE + (P2() ? 2.4 : 5), -0.9, 'wool'], ['priest', CENTRE + (P2() ? 3.4 : 6.2), -1.1, 'linen']], { sp: 1.2 }), folk = pilgrims(P2() ? 5 : 8, CENTRE - 9, { z: -0.8, spacing: 1.15, speed: 2.4 }); holding(leaders[0], 'staff', { dx: 0.46, dy: 0, scale: 0.88 }); flocks(P2() ? 4 : 8, CENTRE - (P2() ? 1 : 2), -2.6, P2() ? 2.6 : 5, { d: 1.2 }); later(0.6, () => { lineUp(folk, CENTRE - (P2() ? 0.7 : 0.2), P2() ? 0.94 : 1.04, { then: 'side' }); play('step'); play('sheep'); }); standBy(CENTRE); });
  await tell(20, 20, { '摩西和亞倫的手': () => { play('horn'); }, '引導你的百姓': () => { sunrise(3); play('light'); }, '好像羊群一般': () => { play('sheep'); flock('dove', 6, { y: 8, z: -8 }); petals(22, CENTRE, 16); tune([0, 2, 4, 5, 7]); } }, { hold: 2, endHold: 5 }); await close(1.8);
}

export const SCENES = [mySoulRefusedComfort, mySongInTheNight, wondersOfOld, yourWayWasInTheSea];
