// 詩篇第十篇：惡人埋伏在暗處，困苦人問「你為甚麼站在遠處」；上帝其實都看見了
import { Actor, P2, bg, people, play, tweenEnv } from './kit.js';
import { backAway } from './psalmland.js';
import { lineUp, poses, shadeBeasts, shades, skyTo, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { village } from './town.js';
import { openGround } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { farLights, lightAt } from './battle.js';
import { feast, rejoice } from './sanctuary.js';

const CENTRE = 10.4;

async function whyStandFarOff() {
  village({ ...SKY.dusk, stars: 0.2, hemiI: 1.18, keyI: 1.3 }, { place: 'shephelah', mood: 'grief', well: null, sun: null }); const proud = shades([['prince', CENTRE + 8, -0.8, 'purple', 1.1], ['officer', CENTRE + 9.4, -1.2], ['officer', CENTRE + 10.6, -0.8]], { colour: '#a8a0b4' }), poor = people([['widow', CENTRE - 1.4, -0.9, 'dim'], ['boy', CENTRE - 0.6, -0.6, 'dim', 0.7], ['reaper', CENTRE - 2.6, -1.2, 'sack']], { sp: 2.6 }); poses(poor, 'up'); await arrive(CENTRE, '走進傍晚的村子');
  await tell(1, 2, { '站在遠處': () => { play('low'); }, '為甚麼隱藏': () => { poses(poor, 'pray'); play('wind'); }, '惡人在驕橫中': () => { lineUp(proud, CENTRE + 2.6, 1.3, { then: 'side', left: true }); play('drum'); }, '追得火急': () => { poor.forEach((person, index) => bg(walkTo(person, CENTRE - 3.4 - index * 0.8, person.p.z, true))); }, '自己所設的計謀': 'low' });
  await tell(3, 4, { '心願自誇': () => { proud[0].face('up'); play('say3'); }, '輕慢他': 'say3', '面帶驕傲': () => { proud[0].face('down'); play('say5'); }, '必不追究': 'low', '以為沒有': 'wind' });
  await tell(5, 6, { '時常穩固': 'clang', '超過他的眼界': () => { play('thunder'); skyTo('night', 4, { stars: 0.7, hemiI: 0.9 }); }, '噴氣': 'breath', '必不動搖': () => { proud[0].face('side', true); play('say3'); }, '不遭災難': 'low' }, { endHold: 2.4 }); await close();
}

async function lyingInAmbush() {
  village({ ...SKY.night, stars: 0.8, hemiI: 0.72, keyI: 0.7 }, { place: 'shephelah', mood: 'war', well: 14, sun: null }); const lurkers = shades([['scoundrel', CENTRE + 2.2, -3.6], ['scoundrel', CENTRE - 3.4, -3.8], ['officer', CENTRE + (P2() ? 3.8 : 6.6), -3.4]], { colour: '#3c3850' }), traveller = people([['reaper', CENTRE - 0.6, -0.8, 'sack']], { sp: 1.2 })[0], eyes = farLights(12); traveller.face('side'); await arrive(CENTRE, '走進夜裡的巷子');
  await tell(7, 8, { '滿口是咒罵': 'say2', '毒害、奸惡': 'low', '埋伏等候': () => { lurkers.forEach(person => { person.face('down'); [-0.12, 0.12].forEach(dx => lightAt(eyes, person.p.x + dx, person.p.z + 0.2, { colour: '#ff6a4c', size: 0.16, lift: 1.42 })); }); play('low'); }, '殺害無辜的人': 'heart', '窺探': () => { traveller.face('down'); play('heart'); } });
  const den = await changeScene(() => { insideTheCave({ mouth: CENTRE + 8, x1: 30, mood: 'war', light: 0.66 }); const pack = shadeBeasts('lion', [[CENTRE + 0.4, -1.2]], { scale: 1.3, prowl: 0.3 }), net = new Actor('huntnet:1', CENTRE - 2.6, -1.4, { scale: 0.7 }), poor = people([['reaper', CENTRE + 6.4, -0.6, 'sack']], { sp: 1.3 })[0]; poor.face('side', true); standBy(CENTRE); void net; return { pack, poor }; });
  await tell(9, 11, { '如獅子蹲在洞中': 'roar', '要擄去困苦人': () => { bg(walkTo(den.poor, CENTRE + 3.4, -0.6, true)); play('step'); }, '他拉網': () => play('creak'), '屈身蹲伏': () => { play('roar'); }, '倒在他爪牙': () => { den.poor.face('bow'); play('thud'); }, '竟忘記了': 'low', '永不觀看': () => { bg(tweenEnv({ hemiI: 0.4, keyI: 0.36 }, 2)); play('wind'); } }, { endHold: 2.4 }); await close();
}

async function liftUpYourHand() {
  openGround({ ...SKY.night, stars: 0.6, place: 'shephelah' }, { mood: 'strings', hill: 0.9, grass: 360, trees: [[-8, -5.6, 'olive'], [25, -5.6, 'olive']] }); const orphans = people([['boy', CENTRE - 0.7, -0.6, 'dim', 0.7], ['girl', CENTRE + 0.2, -0.8, 'dim', 0.66], ['widow', CENTRE + 1.3, -0.9, 'dim']]), foe = shades([['prince', CENTRE - (P2() ? 3.4 : 5.4), -1.6, 'purple', 1.08], ['officer', CENTRE + (P2() ? 3.8 : 5.4), -1.6]]), light = heaven(CENTRE + 0.2, { z: -2.2, rest: 0.001, width: 0.6 }); poses(orphans, 'glum'); await arrive(CENTRE, '走到孤兒寡婦身邊');
  await tell(12, 13, { '求你起來': () => { poses(orphans, 'pray'); play('horn'); }, '求你舉手': () => { bg(light.to(0.8, 2)); play('light'); }, '不要忘記': 'harp', '必不追究': () => { foe[0].face('side'); play('say3'); } });
  await tell(14, 15, { '你已經觀看': () => { light.pulse(1.4); skyTo('dawn', 5); foe.forEach(person => person.face('glum')); }, '施行報應': 'thunder', '交託你': () => poses(orphans, 'up'), '幫助孤兒的': () => { const bread = holding(orphans[0], 'bread', { dx: 0.36, dy: 0.7, scale: 0.5 }); void bread; play('chime'); }, '打斷惡人的膀臂': () => { tremble(foe, 0.14); play('crack'); }, '直到淨盡': () => backAway(foe, CENTRE, 9, 2.6) }, { endHold: 2.6 }); await close();
}

async function theLordIsKingForever() {
  openGround({ ...SKY.dawn, place: 'vineland' }, { mood: 'psalm', hill: 0.7, grass: 560, flowers: 0.4, trees: [[-9, -5.8, 'fig'], [26, -5.8, 'fig']], sun: [P2() ? 0.08 : 0.16, 0.16] }); const family = people([['boy', CENTRE - 2.2, -0.5, 'sky', 0.7], ['girl', CENTRE - 1.3, -0.8, 'rose', 0.66], ['widow', CENTRE - 0.2, -0.9, 'teal'], ['elder', CENTRE + 1, -0.6, 'wool'], ['reaper', CENTRE + 2.2, -0.9, 'ochre'], ['mother', CENTRE + 3.3, -0.6, 'sun']]); feast(CENTRE, -1.8, P2() ? 1 : 3); await arrive(CENTRE, '走進早晨的葡萄園');
  await tell(16, 18, { '永永遠遠為王': () => { play('horn'); skyTo('gold', 4); poses(family, 'up'); }, '你早已知道': 'chime', '預備他們的心': () => { poses(family, 'pray'); play('harp'); }, '側耳聽': 'breath', '孤兒': () => { family.slice(0, 2).forEach(child => child.face('up')); play('chime'); }, '不再威嚇': () => { rejoice(family, { centre: CENTRE }); tune(); } }, { endHold: 4 }); await close(1.8);
}

export const SCENES = [whyStandFarOff, lyingInAmbush, liftUpYourHand, theLordIsKingForever];
