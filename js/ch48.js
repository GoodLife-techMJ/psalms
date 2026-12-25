// 詩篇第四十八篇：大君王的城；數點城樓，傳說到後代
import { Actor, G, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { arcOfLight, chaffWind, stirDust, way, zionAfar } from './psalmland.js';
import { afloat, leaveTo, lineUp, poses, shades, skyTo, tune } from './psalmthings.js';
import { israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { greatSea } from './wonders.js';
import { farLights, quake } from './battle.js';
import { pilgrims, sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function beautifulInElevation() {
  // 錫安山升在田野上面，一層一層亮起來
  openGround({ ...SKY.morning, place: 'fields' }, { mood: 'psalm', hill: 0.4, grass: 620, flowers: 0.6, trees: P2() ? [[-10, -6, 'cypress'], [29, -6, 'cypress']] : [[-1.4, -6, 'cypress'], [22.6, -6, 'cypress']] }); const hill = zionAfar(CENTRE, -12, { y: 0.6, scale: P2() ? 0.66 : 0.92 }), folk = pilgrims(P2() ? 5 : 8, CENTRE - 13, { z: -0.8, spacing: 1.2 }), light = heaven(CENTRE, { z: -11, rest: 0.001, width: 1.4 }); await arrive(CENTRE, '走到看得見城的地方', { up: [5.4, 4.3], reach: [6.7, 11.8, 10] });
  await tell(1, 1, { '（可拉後裔的詩歌': 'harp', '本為大': () => { hill.shine(2.4); play('horn'); }, '在他的聖山上': () => { lineUp(folk, CENTRE, P2() ? 1.4 : 1.6); play('step'); }, '該受大讚美': () => { tune([0, 2, 4, 5, 7]); play('drum'); } }, { hold: 1 });
  await tell(2, 3, { '居高華美': () => { arcOfLight([CENTRE - (P2() ? 5 : 10), 2, -11.5], [CENTRE + (P2() ? 5 : 10), 2, -11.5], { high: P2() ? 9 : 9.4, seconds: 3 }); play('chime'); }, '為全地所喜悅': () => { cheer(folk, CENTRE); petals(30, CENTRE, 18); }, '自顯為避難所': () => { bg(light.to(0.9, 2)); play('light'); poses(folk, 'pray'); tune([4, 7, 9, 12]); } }, { hold: 1.4, endHold: 3.6 }); await close();
}

async function shipsOfTarshish() {
  // 眾王來了又逃走；海上的東風
  cityGate({ ...SKY.bronze }, { centre: CENTRE - (P2() ? 1.6 : 4), elders: 0, extras: false, bench: 99, z: -5.4, mood: 'war' }); const kings = shades([['northking', CENTRE + 13, -0.8, 'purple', 1.1], ['benhadad', CENTRE + 14.6, -1.2, 'crimson', 1.1], ['hiram', CENTRE + 16, -0.7, 'azure', 1.1], ['edomking', CENTRE + 17.4, -1.2, 'plum', 1.1]].slice(0, P2() ? 3 : 4), { colour: '#8c84a4' }), light = heaven(CENTRE - (P2() ? 1.6 : 4), { z: -5, rest: 0.001, width: 1.2 }); await arrive(CENTRE, '走到城門外面');
  await tell(4, 4, { '眾王會合': () => { lineUp(kings, CENTRE + (P2() ? 2.4 : 3.4), P2() ? 1.4 : 1.8, { then: 'side', left: true }); play('drum'); play('step'); }, '一同經過': 'horn' }, { hold: 1.6 });
  await tell(5, 6, { '驚奇喪膽': () => { bg(light.to(1.1, 1)); play('light'); poses(kings, 'up'); tremble(kings, 0.1); }, '急忙逃跑': () => { leaveTo(kings, 13, 4); play('step'); stirDust(CENTRE + 5, 26, 6); }, '戰兢疼痛': 'low' }, { hold: 1 });
  const ships = await changeScene(() => { const sea = greatSea({ ...SKY.dusk }, { mood: 'flood', near: -1.2, centre: CENTRE }), fleet = (P2() ? [[-2.2, -5, 0.44], [2.6, -7, 0.4]] : [[-5.6, -5.4, 0.62], [0.6, -7.6, 0.54], [6.4, -5.8, 0.6]]).map(([dx, z, scale]) => { const ship = new Actor('ship:whole', CENTRE + dx, z, { y: -0.3, scale, sink: 0, shadow: false }), state = afloat(ship, { y: -0.3, rock: 0.05 }); return { ship, state }; }); standBy(CENTRE, { lane: 2, up: [4.4, 3.6], pitch: 12 }); return { sea, fleet }; });
  await tell(7, 7, { '你用東風': () => { chaffWind(CENTRE, { seconds: 4, rate: 60 }); ships.sea.rise(0.9, 1.6); play('wind'); quake(0.12, 2); }, '打破他施的船隻': () => { ships.fleet.forEach(({ ship, state }, index) => later(index * 0.5, () => { ship.setArt('ship:broken'); play('crash'); glint(ship.p.x, 1.6, ship.p.z + 0.4, '#d8f0ff', 26); bg(tween(4, t => { state.y = -0.3 - t * 1.6; })); })); } }, { hold: 2.4 });
  const wall = await changeScene(() => { cityGate({ ...SKY.gold }, { centre: CENTRE, elders: 0, extras: false, bench: 99, z: -5.2, mood: 'psalm' }); const folk = israelites(P2() ? 6 : 9, CENTRE - (P2() ? 2.8 : 4.4), { z: -0.9, spacing: 1.1 }), glory = heaven(CENTRE, { z: -5, rest: 0.4, width: 1.2 }); standBy(CENTRE); return { folk, glory }; });
  await tell(8, 8, { '所看見的': () => { poses(wall.folk, 'up'); play('light'); }, '所聽見的': 'harp', '必堅立這城': () => { bg(wall.glory.to(1, 2)); play('horn'); }, '直到永遠': () => { cheer(wall.folk, CENTRE); tune([0, 4, 7]); } }, { endHold: 1 }); await close();
}

async function countHerTowers() {
  // 先在殿中想念慈愛；再牽著孩子繞城，一座一座地數
  const yard = sanctuary({ ...SKY.dawn, place: 'moriah' }, { centre: CENTRE, altarX: CENTRE + (P2() ? 3 : 5), priests: 1, mood: 'psalm' }), folk = people([['elder', CENTRE - 1.6, -0.8, 'wool'], ['mother', CENTRE - 0.4, -0.9, 'teal'], ['boy', CENTRE + 0.5, -0.5, 'clay', 0.7]]); poses(folk, 'pray'); await arrive(CENTRE, '走進殿的院子');
  await tell(9, 11, { '想念你的慈愛': () => { play('harp'); bg(yard.glory.to(0.8, 2)); }, '直到地極': () => { skyTo('morning', 3); flock('dove', 5, { y: 7, z: -8 }); }, '滿了公義': 'light', '應當歡喜': () => { poses(folk, 'up'); play('drum'); }, '應當快樂': () => { petals(24, CENTRE, 14); tune([0, 2, 4, 5]); } });
  const walk = await changeScene(() => { cityGate({ ...SKY.gold, place: 'salem' }, { centre: CENTRE + (P2() ? 0.6 : 1.4), elders: 0, extras: false, bench: 99, z: -5.4, mood: 'light' }); const family = people([['father', CENTRE - (P2() ? 2.2 : 3), -0.7, 'ochre'], ['boy', CENTRE - (P2() ? 1.3 : 2), -0.4, 'clay', 0.72], ['girl', CENTRE - (P2() ? 3.1 : 4), -0.5, 'rose', 0.7], ['elder', CENTRE - (P2() ? 4 : 5), -0.9, 'wool']], { sp: 1.6 }), towers = farLights(200); standBy(CENTRE, { up: [4.4, 3.6] }); return { family, towers }; });
  const count = [[-7.4, 5.6], [-3.4, 7.2], [1.4, 6.4], [5.8, 7], [8.4, 5.8]].filter(([dx]) => !P2() || Math.abs(dx) < 6);
  await tell(12, 13, { '當周遊錫安': () => { walk.family.forEach(person => bg(walkTo(person, person.p.x + (P2() ? 3.4 : 4.6), person.p.z).then(() => person.face('up')))); play('step'); }, '數點城樓': () => { count.forEach(([dx, y], index) => later(index * 0.6, () => { for (let i = 0; i < 9; i++) walk.towers.add(CENTRE + dx + Math.cos(i * 0.785) * (i ? 0.24 : 0), y + Math.sin(i * 0.785) * (i ? 0.24 : 0), -4.4, '#ffe08a', G.time, i ? 0.14 : 0.36); play('chime'); })); }, '察看她的宮殿': () => { skyTo('morning', 3); play('light'); }, '傳說到後代': () => { walk.family[0].face('side', true); walk.family[1].face('up'); play('say2'); } }, { hold: 1.4 });
  await tell(14, 14, { '為我們的　神': () => { const light = heaven(CENTRE + 1, { z: -5, rest: 0.001, width: 1.2 }); bg(light.to(0.9, 2)); play('light'); poses(walk.family, 'pray'); }, '作我們引路的': () => { const road = way(t => [CENTRE - (P2() ? 6 : 10) + t * (P2() ? 13 : 22), 0.6 + Math.sin(t * 5) * 0.3], { wide: 1, shown: 0 }); bg(road.unroll(1, 2.4)); bg(road.lit(0.9, 2.4)); play('wind'); }, '直到死時': () => { tune([0, 2, 4, 7, 9, 12]); } }, { hold: 1.8, endHold: 4.6 }); await close(1.8);
}

export const SCENES = [beautifulInElevation, shipsOfTarshish, countHerTowers];
