// 詩篇第九十五篇：來啊，我們要向耶和華歌唱；我們是他草場的羊，是他手下的民
import { Actor, P2, bg, later, petals, play, tween, wait } from './kit.js';
import { daysGoBy, stirDust, sunrise, zionAfar } from './psalmland.js';
import { highRock, poses, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { fishPass, glide } from './psalmseasons.js';
import { israelites, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { pastureLand } from './land.js';
import { cheer, openGround } from './kingdom.js';
import { greatSea, theMine } from './wonders.js';

const CENTRE = 10.4;

async function depthsAndHeights() {
  // 一塊大磐石前的歌聲；接著往下到地的深處，往上到山的高峰，再到海和旱地
  openGround({ ...SKY.morning, place: 'machpelah' }, { mood: 'psalm', hill: 1, grass: 560, flowers: 0.6, trees: [[-10, -6, 'oak'], [29, -6, 'olive']] }); highRock(CENTRE + (P2() ? 1.6 : 3), -3, { scale: P2() ? 0.6 : 0.76 }); const folk = israelites(P2() ? 5 : 8, CENTRE - (P2() ? 2.2 : 4), { z: -0.8, spacing: 1.14 }); poses(folk, 'down'); await arrive(CENTRE, '走到磐石前的人群裡');
  await tell(1, 2, { '來啊，': () => { poses(folk, 'side'); play('horn'); }, '磐石歡呼': () => { cheer(folk, CENTRE); tune([0, 2, 4, 5]); }, '用詩歌向他歡呼': () => { petals(18, CENTRE, 14); play('drum'); tune([4, 5, 7, 9]); } });
  await tell(3, 3, { '為大王': () => { poses(folk, 'bow'); play('horn'); }, '超乎萬神之上': () => { sunrise(2); play('light'); } });
  const deep = await changeScene(() => { theMine({ start: CENTRE - 18, end: CENTRE + 18, mood: 'still', seams: (P2() ? [['gold', -2.4], ['gem', 2.2]] : [['gold', -5], ['gem', 0.4], ['gold', 5.6]]).map(([kind, dx]) => [kind, CENTRE + dx, -1.9]) }); const lamp = orbOfLight(CENTRE, 2.8, -1.4, { colour: 'gold', size: 0.5 }); bg(lamp.show(0.6)); standBy(CENTRE); return { lamp }; });
  await tell(4, 4, { '地的深處': () => { bg(deep.lamp.go(CENTRE - (P2() ? 2.2 : 4.6), 1.9, 1.6).then(() => { deep.lamp.burst(30); return deep.lamp.go(CENTRE + (P2() ? 2 : 5), 1.9, 2); }).then(() => deep.lamp.burst(30))); play('chime'); play('low'); }, '山的高峰': () => { bg(deep.lamp.go(CENTRE, 9, 1.6)); play('rise'); } }, { hold: 0.6 });
  await changeScene(() => { openGround({ ...SKY.dawn, place: 'snowfield' }, { mood: 'still', hill: 1, grass: 0, flowers: 0, trees: [] }); [['nebo', 0, 1], ['horeb', P2() ? 3 : 9, 0.8]].forEach(([name, dx, size], index) => { const peak = new Actor('mountain:' + name, CENTRE + dx, -12 - index, { scale: (P2() ? 0.5 : 0.8) * size, shadow: false }); peak.mat.color.set('#dce8ff'); }); glide('greateagle', [CENTRE - 9, 5, -6], [CENTRE + 10, 7, -7], { seconds: 6, scale: 0.4 }); standBy(CENTRE, { up: [4.6, 3.8], reach: [6.5, 11.4, 9.6] }); later(0.6, () => { play('wind'); tune([0, 4, 7, 12]); }); });
  await wait(3.4);
  const shore = await changeScene(() => { const water = greatSea({ ...SKY.gold }, { mood: 'sea', near: -1.2, centre: CENTRE }); water.rise(0.1, 0.2); standBy(CENTRE, { lane: 2, up: [4.4, 3.6], pitch: 12 }); return water; });
  await tell(5, 5, { '海洋屬他': () => { shore.rise(0.5, 1.6); play('bigsplash'); fishPass(CENTRE - 8, CENTRE + 9); }, '旱地': () => { shore.rise(0.02, 2); play('chime'); tune([0, 2, 4, 7]); petals(16, CENTRE, 14); } }, { hold: 2, endHold: 1 }); await close();
}

async function sheepOfHisHand() {
  // 羊群旁邊，大家一起跪下
  pastureLand({ ...SKY.gold }, { start: CENTRE - 10, sheep: P2() ? 5 : 9, centre: CENTRE + (P2() ? 1 : 2), mood: 'pipe' }); const folk = israelites(P2() ? 4 : 7, CENTRE - (P2() ? 1.8 : 3.6), { z: -0.7, spacing: 1.18 }), light = heaven(CENTRE, { z: -4, rest: 0.001, width: 1.5 }); poses(folk, 'up'); await arrive(CENTRE, '走到草場上的人中間');
  await tell(6, 6, { '來啊，': 'horn', '屈身敬拜': () => { poses(folk, 'bow'); play('low'); }, '面前跪下': () => { poses(folk, 'pray'); bg(light.to(0.8, 2)); play('light'); } }, { hold: 1 });
  await tell(7, 7, { '他草場的羊': () => { play('sheep'); play('flute'); }, '他手下的民': () => { poses(folk, 'up'); play('heart'); tune([0, 2, 4, 5]); }, '今天聽他的話': () => { play('breath'); poses(folk, 'down'); play('harp'); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function todayIfYouHearHisVoice() {
  // 米利巴：有人心硬得像石頭；四十年日出日落；安息的地方在遠處，慢慢看不見
  openGround({ ...SKY.scorch, place: 'blazing' }, { mood: 'grief', hill: 1, grass: 30, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']] }); const rest = zionAfar(CENTRE + (P2() ? 1.8 : 5.4), -15, { y: 1.1, scale: P2() ? 0.44 : 0.6 }), folk = israelites(P2() ? 5 : 8, CENTRE - (P2() ? 2.4 : 4), { z: -0.9, spacing: 1.1 }), hearts = folk.filter((_, index) => index % 2 === 0).map(person => { const heart = new Actor('heart', person.p.x, -0.7, { y: 2.5, scale: 0.5, sink: 0, shadow: false, birth: 0.001 }); return heart; }); new Actor('jarrow', CENTRE + (P2() ? 3.4 : 6), -1.8, { scale: 0.8 }); rest.shine(1); poses(folk, 'glum'); await arrive(CENTRE, '走到曠野的營裡');
  await tell(8, 9, { '硬著心': () => { hearts.forEach((heart, index) => later(index * 0.2, () => { bg(heart.birth(0.4)); later(0.8, () => { heart.mat.color.set('#7c7880'); play('thud'); }); })); }, '在米利巴': () => { play('say4'); play('low'); }, '試我探我': () => { folk.forEach((person, index) => person.face('side', index % 2 === 0)); play('say5'); }, '我的作為': 'breath' }, { hold: 1.4 });
  await tell(10, 10, { '四十年之久': () => { bg(daysGoBy([SKY.dusk, SKY.night, SKY.dawn, SKY.noon, SKY.dusk, SKY.night, SKY.dawn, SKY.scorch], 0.6)); folk.forEach(person => bg(walkTo(person, person.p.x + (P2() ? 0.8 : 1.4), person.p.z).then(() => walkTo(person, person.p.x - (P2() ? 1 : 1.8), person.p.z)))); play('step'); play('wind'); }, '心裡迷糊': () => { hearts.forEach(heart => bg(tween(1, t => { heart.p.y -= 0.02; heart.mat.transparent = true; heart.mat.opacity = 1 - t; }))); play('low'); } }, { hold: 2 });
  await tell(11, 11, { '在怒中起誓': 'thunder', '我的安息': () => { stirDust(CENTRE, 40, 12); play('wind'); skyTo('dust', 3); poses(folk, 'glum'); later(2, () => { poses(folk, 'pray'); play('harp'); }); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [depthsAndHeights, sheepOfHisHand, todayIfYouHearHisVoice];
