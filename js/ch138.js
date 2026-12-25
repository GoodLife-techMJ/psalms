// 詩篇第一百三十八篇（大衛的詩）：耶和華雖高，仍看顧低微的人
import { Actor, P2, bg, glint, people, petals, play, tween } from './kit.js';
import { backAway, shieldOfLight, zionAfar } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cityGate, home } from './town.js';
import { cheer, openGround, rainfall } from './kingdom.js';
import { harpNotes } from './elah.js';
import { bolt } from './citadel.js';

const CENTRE = 10.4;

async function iWillBowTowardYourHolyTemple() {
  // 大衛遠遠地對著聖殿跪下來；不同國家的王，一個一個從路上走來，也跟著唱
  openGround({ ...SKY.gold, place: 'bethel' }, { mood: 'psalm', hill: 1, grass: 620, flowers: 0.7, trees: [[-10, -6, 'oak'], [29, -6, 'olive']] }); const zion = zionAfar(CENTRE + (P2() ? 1 : 3), -14, { y: 0.9, scale: P2() ? 0.46 : 0.64 }), david = cast('大衛', CENTRE - (P2() ? 1.4 : 1.8), { z: -0.7 }), light = heaven(CENTRE - (P2() ? 1.4 : 1.8), { z: -1.4, rest: 0.001, width: 0.8 }); david.face('harp'); await arrive(CENTRE, '走到遠遠看得見聖殿的山坡', { up: [4.6, 3.8], reach: [6.4, 11.4, 9.8] });
  await tell(1, 2, { '（大衛的': 'harp', '一心稱謝你': () => { harpNotes(david); tune([0, 2, 4, 5]); }, '聖殿下拜': () => { david.face('bow'); zion.shine(2); }, '稱讚你的名': 'horn', '話顯為大': () => { david.face('up'); play('chime'); tune([0, 4, 7]); } }, { hold: 0.8 });
  const kings = people((P2() ? [12, 13.2, 14.4] : [13, 14.3, 15.6, 16.9]).map((dx, index) => [['hiram', 'sheba', 'cushite', 'king'][index], CENTRE + dx, -0.7 - index % 2 * 0.3, ['azure', 'lilac', 'saffron', 'crimson'][index]]), { sp: 3 });
  await tell(3, 5, { '你就應允我': () => { bg(light.to(0.9, 1.6)); play('light'); }, '心裡有能力': () => { glint(david.p.x, 1.4, -0.4, '#ffe2a0', 30); play('heart'); }, '地上的君王': () => { kings.forEach((king, index) => bg(walkTo(king, CENTRE + (P2() ? 0.4 + index * 1.3 : 0.6 + index * 1.6), king.p.z).then(() => king.face('up')))); play('step'); play('drum'); }, '耶和華的作為': () => { cheer(kings, CENTRE); play('horn'); }, '大有榮耀': () => { bg(light.to(1, 2)); zion.shine(3); petals(20, CENTRE, 16); tune([0, 2, 4, 7, 9]); } }, { hold: 2, endHold: 1 }); await close();
}

async function thoughTheLordIsOnHigh() {
  // 高高站在臺子上的人看不見她，光卻落在最矮、最不起眼的人身上；風雨裡，光走在他們前面；窯匠把還沒做完的器皿做完
  cityGate({ ...SKY.dusk, stars: 0.3, place: 'nodcity' }, { centre: CENTRE + (P2() ? 1.6 : 4), elders: 0, mood: 'strings', extras: false }); const lowly = people([['widow', CENTRE - (P2() ? 1.6 : 2.2), -0.5, 'sack'], ['girl', CENTRE - (P2() ? 0.8 : 1.3), -0.4, 'dim', 0.66]]), proud = people((P2() ? [1.6, 2.8] : [2.2, 3.6, 5]).map((dx, index) => [['prince', 'lady', 'merchant'][index], CENTRE + dx, -1.2, ['crimson', 'purple', 'plum'][index], 1.12])), light = heaven(CENTRE - (P2() ? 1.2 : 1.8), { z: -1, rest: 0.001, width: 0.7 }); proud.forEach(person => person.face('side')); poses(lowly, 'glum'); await arrive(CENTRE, '走到城門口');
  await tell(6, 6, { '仍看顧低微': () => { bg(light.to(1, 1.8)); play('light'); poses(lowly, 'up'); glint(lowly[0].p.x, 1.6, -0.3, '#ffe2a0', 24); }, '看出驕傲的人': () => { play('low'); poses(proud, 'glum'); } }, { hold: 1.2 });
  const storm = await changeScene(() => { openGround({ ...SKY.storm, place: 'upland' }, { mood: 'war', hill: 1, grass: 240, trees: [[-10, -6, 'rock:2'], [29, -6, 'oak']], sun: null }); const rain = rainfall(), pair = people([['widow', CENTRE - (P2() ? 1.4 : 1.8), -0.5, 'sack'], ['girl', CENTRE - (P2() ? 0.5 : 0.8), -0.4, 'dim', 0.66]]), foes = shades((P2() ? [3, 4] : [4.6, 5.8, 7]).map((dx, index) => [['soldier', 'man', 'soldier'][index], CENTRE + dx, -1, ['iron', 'dim', 'iron'][index]])), shield = shieldOfLight(pair[0], { size: 3.6 }); bg(rain.fall(0.8, 0.3)); foes.forEach(person => person.face('side', true)); standBy(CENTRE); return { rain, pair, foes, shield }; });
  await tell(7, 7, { '在患難中': () => { bolt(CENTRE + (P2() ? 3 : 7), { z: -12 }); play('thunder'); }, '將我救活': () => { bg(storm.shield.to(1, 1.4)); poses(storm.pair, 'up'); }, '伸手抵擋': () => { storm.shield.glance(); backAway(storm.foes, CENTRE, P2() ? 6 : 9, 2); play('horn'); }, '必救我': () => { bg(storm.rain.fall(0, 2)); skyTo('dawn', 3); play('light'); } }, { hold: 1.4 });
  const shop = await changeScene(() => { home({ hemiI: 0.9, keyI: 0.8 }, { centre: CENTRE, table: false, family: false, mood: 'rest', door: 22, day: true, lamps: [CENTRE - 5, CENTRE + 6] }); const x = CENTRE + (P2() ? 0.4 : 0.8), wheel = new Actor('potterswheel', x, -1.3, { scale: 0.9 }), potter = people([['elder', x + 1.4, -1, 'clay']])[0], beam = heaven(x, { z: -1.8, rest: 0.001, width: 0.7 }), shelf = new Actor('storeshelf', CENTRE + (P2() ? 3.4 : 5.4), -3.2, { scale: 0.9 }), watcher = people([['girl', x - 1.7, -0.6, 'rose', 0.7]])[0]; potter.face('side', true); potter.face('dig'); watcher.face('side'); standBy(CENTRE); return { wheel, potter, beam, shelf, watcher, x }; });
  await tell(8, 8, { '關乎我的事': () => { play('scribble'); bg(tween(3, t => { shop.wheel.mesh.rotation.y = Math.sin(t * Math.PI * 8) * 0.16; }, t => t)); }, '慈愛永遠長存': () => { bg(shop.beam.to(0.8, 2)); play('light'); tune([0, 2, 4]); }, '不要離棄': () => { shop.watcher.face('up'); play('heart'); }, '你手所造的': () => { glint(shop.x, 1.8, -1, '#ffe2a0', 50); play('chime'); shop.potter.face('up'); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [iWillBowTowardYourHolyTemple, thoughTheLordIsOnHigh];
