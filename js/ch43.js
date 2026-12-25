// 詩篇第四十三篇：求你發出你的亮光和真實，引導我到你的聖山
import { Actor, G, P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { way, zionAfar } from './psalmland.js';
import { poses, shades, skyTo, tears, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { farLights } from './battle.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function vindicateMe() {
  openGround({ ...SKY.bronze, place: 'laish' }, { mood: 'grief', hill: 1, grass: 300, trees: [[-10, -6, 'oak'], [29, -6, 'oak']], sun: null }); const man = cast('彈琴的', CENTRE - (P2() ? 1.4 : 2), { z: -0.7 }), judges = shades([['prince', CENTRE + (P2() ? 1.8 : 2.6), -1.6, 'dim', 1.2], ['counsellor', CENTRE + (P2() ? 3 : 4.2), -1.2], ['officer', CENTRE + (P2() ? 4 : 5.6), -1.6]]), scales = new Actor('balance:1', CENTRE + (P2() ? 0.7 : 0.9), -2.6, { scale: P2() ? 0.42 : 0.5 }), light = heaven(CENTRE - 1.8, { z: -2, rest: 0.001, width: 0.5 }); poses(judges, 'side', () => true); man.face('up'); await arrive(CENTRE, '走到受冤屈的人身邊');
  await tell(1, 1, { '伸我的冤': () => { man.face('pray'); play('harp'); }, '不虔誠的國': () => { judges.forEach(person => person.face('up')); play('say5'); }, '為我辨屈': () => { scales.setArt('balance:0'); play('creak'); }, '救我脫離': () => { bg(light.to(0.6, 2)); play('light'); } });
  await tell(2, 2, { '賜我力量': () => { man.face('up'); glint(man.p.x, 1.6, -0.4, '#ffe2a0', 24); play('chime'); }, '為何丟棄我': () => { bg(light.to(0.15, 1.6)); man.face('glum'); play('low'); }, '時常哀痛': () => { tears(man, 4); play('wind'); } }, { endHold: 3 }); await close();
}

async function sendOutYourLight() {
  // 一條光從聖山鋪過來，照在腳前，領他上去
  openGround({ ...SKY.night, stars: 0.7, place: 'moriah' }, { mood: 'psalm', hill: 0.6, grass: 460, trees: [[-10, -5.6, 'olive'], [29, -5.6, 'olive']] }); const hill = zionAfar(CENTRE + (P2() ? 1.4 : 4), -15, { y: 1.2, scale: P2() ? 0.56 : 0.76 }), road = way(t => [CENTRE - (P2() ? 2.4 : 3.4) + t * (P2() ? 3.8 : 7.4) + Math.sin(t * 6) * 0.7, 1 - t * 13], { wide: 1, shown: 0, gold: '#ffe49c' }), man = cast('彈琴的', CENTRE - (P2() ? 1.4 : 2.2), { z: -0.5 }), guides = farLights(80); man.face('up'); await arrive(CENTRE, '走到大路口', { up: [4.4, 3.6], reach: [6.4, 11, 9.4] });
  await tell(3, 3, { '亮光和真實': () => { [-0.6, 0.6].forEach((side, index) => later(index * 0.5, () => { for (let i = 0; i < 9; i++) { const turn = i * 0.785, ring = i ? 0.24 : 0; guides.add(man.p.x + 1.4 + side + Math.cos(turn) * ring, 3.4 + index * 0.3 + Math.sin(turn) * ring, -1.4, index ? '#cfe8ff' : '#ffe49c', G.time, i ? 0.13 : 0.42); } play('star'); })); play('light'); }, '好引導我': () => { bg(road.unroll(1, 3)); bg(road.lit(1, 3)); play('wind'); }, '你的聖山': () => { hill.shine(2); skyTo('dawn', 5); play('horn'); }, '到你的居所': () => { bg(walkTo(man, CENTRE + (P2() ? 0.2 : 0.4), -2.6).then(() => man.face('up'))); play('step'); } }, { hold: 1.6 });
  const yard = await changeScene(() => { const place = sanctuary({ ...SKY.gold, place: 'salem' }, { centre: CENTRE, altarX: CENTRE + (P2() ? 2.8 : 4.4), priests: 2, mood: 'light' }), singer = cast('彈琴的', CENTRE - 1, { z: -0.8 }); singer.face('up'); standBy(CENTRE); return { place, singer }; });
  await tell(4, 4, { '的祭壇': () => { bg(walkTo(yard.singer, CENTRE + (P2() ? 0.8 : 1.6), -0.8).then(() => yard.singer.face('up'))); play('step'); }, '我最喜樂的': () => { yard.place.glory.pulse?.(1.2); bg(yard.place.glory.to(1, 2)); play('light'); petals(20, CENTRE, 12); }, '我要彈琴': () => { yard.singer.face('harp'); tune([0, 2, 4, 5, 7, 9, 7]); } }, { hold: 1.8, endHold: 4.2 }); await close();
}

async function hopeInGod() {
  openGround({ ...SKY.morning, place: 'highland' }, { mood: 'light', hill: 0.8, grass: 640, flowers: 0.6, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const man = cast('彈琴的', CENTRE, { z: -0.7 }), light = heaven(CENTRE, { z: -2.6, rest: 0.3, width: 0.8 }), folk = people([['elder', CENTRE + 13, -0.9, 'wool'], ['mother', CENTRE + 14, -0.6, 'teal'], ['boy', CENTRE + 15, -0.4, 'clay', 0.7], ['youth', CENTRE + 16, -1, 'moss']], { sp: 3 }); man.face('glum'); await arrive(CENTRE, '走到彈琴的人身邊');
  await tell(5, 5, { '為何憂悶': () => { play('heart'); }, '在我裡面煩躁': () => { tremble([man], 0.06); play('low'); }, '應當仰望': () => { man.face('up'); bg(light.to(1.1, 2)); play('light'); }, '我還要稱讚他': () => { man.face('harp'); tune([0, 2, 4, 5, 7]); folk.forEach((person, index) => bg(walkTo(person, CENTRE + (P2() ? 1.4 : 1.8) + index * (P2() ? 0.9 : 1.2), person.p.z, true).then(() => person.face('up')))); }, '我臉上的光榮': () => { glint(man.p.x, 2.2, -0.5, '#fff0b8', 40); play('chime'); }, '是我的　神': () => { flock('dove', 6, { y: 7, z: -8 }); petals(26, CENTRE, 16); tune([7, 9, 11, 12]); } }, { hold: 1.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [vindicateMe, sendOutYourLight, hopeInGod];
