// 詩篇第一百二十九篇（上行之詩）：從我幼年以來，敵人屢次苦害我，卻沒有勝了我
import { Actor, Beast, P2, bg, glint, later, people, play, tween } from './kit.js';
import { chaffWind, cord } from './psalmland.js';
import { shades, skyTo, tune } from './psalmthings.js';
import { furrows } from './psalmstage.js';
import { growUp, wither } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { holding } from './actors.js';
import { roofHouse, village } from './town.js';
import { openGround } from './kingdom.js';

const CENTRE = 10.4;

async function longWereTheirFurrows() {
  // 一塊地被犁了一道又一道，很長很深；套著牛的繩子忽然斷了，牛走開，犁溝裡長出綠的東西
  openGround({ ...SKY.dust, place: 'egyptfarm' }, { mood: 'grief', hill: 0.6, grass: 60, trees: [[-10, -6, 'rock:1'], [29, -6, 'olive']] }); const rows = furrows(CENTRE), ox = new Beast('ox', CENTRE + (P2() ? 3 : 5.6), -1.6, { s: 0.9, flip: true }), driver = shades([['man', CENTRE + (P2() ? 4.6 : 8.4), -1.4, 'dim']])[0], plough = new Actor('plough', CENTRE + (P2() ? 3.9 : 7), -1.4, { scale: 0.8 }), rein = cord(() => [ox.p.x + 0.8, 1.7, -1.4], () => [driver.p.x - 0.2, 1.6, -1.3], { slack: 0.2, thick: 0.05 }), elder = people([['elder', CENTRE - (P2() ? 2.2 : 3), -0.6, 'wool']])[0], sprouts = Array.from({ length: P2() ? 9 : 17 }, (_, index) => { const sprout = new Actor('sprout', CENTRE + (index - (P2() ? 4 : 8)) * 0.98, -3.4 + index % 4 * 0.8, { scale: 0.7 }); sprout.mesh.visible = false; return sprout; }); ox.t = 999; driver.face('side', true); elder.face('side'); await arrive(CENTRE, '走到被犁得很深的田邊');
  await tell(1, 2, { '（上行': 'harp', '從我幼年以來': () => { elder.face('glum'); play('breath'); }, '沒有勝了我': () => { elder.face('up'); play('horn'); } }, { hold: 0.6 });
  await tell(3, 4, { '扶犁而耕': () => { ox.a.anim = true; const from = [ox.p.x, driver.p.x, plough.p.x]; bg(tween(5, t => { ox.p.x = from[0] - t * (P2() ? 3 : 6); driver.p.x = from[1] - t * (P2() ? 3 : 6); plough.p.x = from[2] - t * (P2() ? 3 : 6); }, t => t).then(() => { ox.a.anim = false; })); play('dig'); }, '犁溝甚長': () => { rows.fill?.(0.4, 2); play('low'); }, '耶和華是公義': () => { skyTo('dawn', 3); play('light'); }, '砍斷了惡人的繩索': () => { rein.fall(); play('crack'); bg(walkTo(driver, CENTRE + 17, -1.4)); const from = ox.p.x; ox.a.anim = true; later(0.6, () => bg(tween(4, t => { ox.p.x = from - t * (P2() ? 9 : 14); }))); sprouts.forEach((sprout, index) => later(1 + index * 0.1, () => bg(growUp(sprout, 0.8)))); elder.face('up'); tune([0, 4, 7]); } }, { hold: 3, endHold: 1 }); await close();
}

async function likeGrassOnTheHousetops() {
  // 屋頂的泥土上冒出一點草，太陽一出來就乾了；收割的人經過，手裡抓不滿一把
  village({ ...SKY.noon, place: 'philistia' }, { start: CENTRE - 14, well: null, spacing: 6, mood: 'hold' }); roofHouse(CENTRE + (P2() ? 0.8 : 1.4), { scale: P2() ? 0.8 : 1, z: -2.8 }); const top = P2() ? 3.5 : 4.2, grass = Array.from({ length: P2() ? 5 : 8 }, (_, index) => { const tuft = new Actor('meadowtuft:' + (1 + index % 4), CENTRE + (P2() ? 0.8 : 1.4) + (index - (P2() ? 2 : 3.5)) * 0.6, -2.7, { y: top, scale: 0.6, sink: 0, shadow: false }); return tuft; }), reaper = people([['reaper', CENTRE - (P2() ? 2 : 2.8), -0.6, 'ochre']])[0], passers = people((P2() ? [13] : [14, 15.2]).map((dx, index) => [['elder', 'mother'][index], CENTRE + dx, -0.3, ['wool', 'teal'][index]]), { sp: 2.4 }); reaper.face('up'); await arrive(CENTRE, '走到長了草的屋頂底下', { up: [4.2, 3.5] });
  await tell(5, 6, { '蒙羞退後': () => { play('horn'); play('wind'); }, '房頂上的草': () => { grass.forEach(tuft => { glint(tuft.p.x, tuft.p.y + 0.4, -2.4, '#a0d870', 4); }); }, '未長成而枯乾': () => { grass.forEach((tuft, index) => later(index * 0.12, () => wither(tuft, 1.6, { left: 0.4 }))); play('crackle'); } }, { hold: 1 });
  await tell(7, 8, { '不夠一把': () => { reaper.face('side'); play('low'); holding(reaper, 'straw', { dx: 0.4, dy: 0.6, scale: 0.36 }); }, '過路的': () => { passers.forEach(person => bg(walkTo(person, CENTRE - 16, -0.3))); play('step'); }, '賜的福歸與你們': 'breath', '給你們祝福': () => { reaper.face('glum'); play('wind'); chaffWind(CENTRE); tune([4, 2, 0]); } }, { hold: 2.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [longWereTheirFurrows, likeGrassOnTheHousetops];
