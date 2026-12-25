// 詩篇第七十篇：求你快快搭救我；耶和華啊，求你不要耽延
import { P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { backAway, shieldOfLight, sunrise } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { lampFor } from './citadel.js';
import { dance } from './choir.js';

const CENTRE = 10.4;

async function makeHaste() {
  // 一個人往前跑，後面的影子追；光比影子快
  openGround({ ...SKY.dusk, stars: 0.2, place: 'steppe' }, { mood: 'war', hill: 0.9, grass: 420, trees: [[-10, -6, 'broomtree'], [29, -6, 'cypress']], sun: null }); const man = cast('大衛', CENTRE - (P2() ? 1.4 : 2.4), { z: -0.7, sp: 2.4 }), chasers = shades(Array.from({ length: P2() ? 4 : 6 }, (_, index) => [['officer', 'soldier', 'scoundrel'][index % 3], CENTRE + 13 + index * 1.1, -1.1 - index % 2 * 0.5, 'iron'])), light = heaven(CENTRE - (P2() ? 1.4 : 2.4), { z: -1.8, rest: 0.001, width: 0.7 }); man.face('up'); await arrive(CENTRE, '走到大衛身邊');
  await tell(1, 1, { '（大衛的記念詩': 'harp', '快快搭救我': () => { man.face('pray'); play('heart'); }, '速速幫助我': () => { play('horn'); chasers.forEach((person, index) => { person.sp = 4; bg(walkTo(person, CENTRE + (P2() ? 0.8 : 1.2) + index * (P2() ? 0.9 : 1.1), person.p.z, true)); }); play('step'); } }, { hold: 1 });
  await tell(2, 3, { '抱愧蒙羞': () => { bg(light.to(1, 0.8)); shieldOfLight(man, { size: 4.2 }).to(0.9, 0.6); play('light'); poses(chasers, 'glum'); }, '退後受辱': () => { backAway(chasers, CENTRE - 20, 3, 2); }, '說阿哈、阿哈': () => { play('say5'); later(0.5, () => play('say5')); }, '因羞愧退後': () => { backAway(chasers, CENTRE - 20, 10, 2.6); play('wind'); } }, { hold: 1.2, endHold: 3.2 }); await close();
}

async function doNotDelay() {
  // 尋求的人歡喜；窮乏的人點著一盞燈等，天亮了
  openGround({ ...SKY.night, stars: 0.8, place: 'dan' }, { mood: 'psalm', hill: 0.9, grass: 520, flowers: 0.5, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const man = cast('大衛', CENTRE - (P2() ? 1.8 : 2.8), { z: -0.6 }), seekers = people([['elder', CENTRE + (P2() ? 0.4 : 0.6), -0.9, 'wool'], ['mother', CENTRE + (P2() ? 1.4 : 1.9), -0.7, 'teal'], ['youth', CENTRE + (P2() ? 2.4 : 3.2), -1, 'moss'], ['girl', CENTRE + (P2() ? 3.2 : 4.3), -0.6, 'saffron', 0.7]]), light = heaven(CENTRE, { z: -3, rest: 0.001, width: 1 }); lampFor(man, { strength: 0.7 }); poses(seekers, 'down'); man.face('sit'); await arrive(CENTRE, '走到點燈等候的人身邊');
  await tell(4, 4, { '高興歡喜': () => { dance(seekers, 0.16); play('flute'); play('drum'); tune([0, 2, 4, 5]); }, '當尊': () => { cheer(seekers, CENTRE); play('horn'); } }, { hold: 1 });
  await tell(5, 5, { '困苦窮乏': () => { man.face('glum'); play('low'); }, '速速到我這裡': () => { man.face('pray'); play('heart'); }, '是幫助我的': () => { bg(light.to(1, 2)); play('light'); man.face('up'); skyTo('dawn', 4); sunrise(5); }, '不要耽延': () => { glint(man.p.x, 2, -0.4, '#ffe2a0', 30); flock('dove', 6, { y: 7, z: -8 }); petals(24, CENTRE, 16); tune([4, 7, 9, 12]); } }, { hold: 2.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [makeHaste, doNotDelay];
