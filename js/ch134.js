// 詩篇第一百三十四篇（上行之詩）：夜間站在耶和華殿中的，都當稱頌耶和華；上行的路，走到這裡
import { P2, bg, glint, later, people, petals, play } from './kit.js';
import { poses, tune } from './psalmthings.js';
import { household } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cheer } from './kingdom.js';
import { lampFor } from './citadel.js';
import { templeCourt } from './temple.js';

const CENTRE = 10.4;

async function youWhoStandByNight() {
  // 夜裡，殿的院子還有人站著；燈一盞一盞舉起來；從黑帳棚一路走來的那一家人，在這裡領受祝福
  templeCourt({ ...SKY.night, stars: 1.6 }, { stage: 4, centre: CENTRE + 3, altar: P2() ? null : CENTRE + 9, mood: 'still' }); const servants = people((P2() ? [1.8, 2.9, 4] : [2.6, 3.8, 5, 6.2]).map((dx, index) => [['levite', 'priest', 'levite', 'priestb'][index], CENTRE + dx, -1, 'linen'])), family = household(CENTRE - (P2() ? 2.8 : 3), { spacing: P2() ? 0.84 : 1.02, donkey: false }), light = heaven(CENTRE + (P2() ? 1 : 1.6), { z: -3, rest: 0.001, width: 1.8 }); servants.forEach(person => person.face('side', true)); servants.forEach(person => lampFor(person, { strength: 5 })); poses(family, 'side'); await arrive(CENTRE, '夜裡，走進聖殿的院子');
  await tell(1, 1, { '（上行': 'harp', '夜間站在': () => { poses(servants, 'up'); play('chime'); }, '稱頌耶和華': () => { play('horn'); tune([0, 2, 4]); } }, { hold: 1 });
  await tell(2, 2, { '向聖所舉手': () => { cheer(servants, CENTRE); poses(family, 'pray'); play('light'); bg(light.to(0.8, 2)); } }, { hold: 1.4 });
  await tell(3, 3, { '造天地的耶和華': () => { play('star'); tune([4, 7]); }, '從錫安賜福': () => { bg(light.to(1, 2.4)); poses(family, 'up'); servants.forEach(person => person.face('side', true)); family.forEach((person, index) => later(index * 0.2, () => glint(person.p.x, 1.7, -0.3, '#ffe2a0', 12))); play('horn'); petals(28, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); later(3.4, () => { family.forEach(person => bg(walkTo(person, person.p.x + (P2() ? 0.4 : 0.8), 0.1).then(() => person.face('up')))); play('step'); }); } }, { hold: 6, endHold: 5 }); await close(1.8);
}

export const SCENES = [youWhoStandByNight];
