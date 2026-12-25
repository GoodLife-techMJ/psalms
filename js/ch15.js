// 詩篇第十五篇：誰能寄居你的帳幕？一問一答，走上聖山
import { Actor, P2, bg, glint, later, people, play } from './kit.js';
import { stirDust } from './psalmland.js';
import { highRock, poses, shades } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { village } from './town.js';
import { openGround } from './kingdom.js';
import { tossTo } from './choir.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function whoMayDwell() {
  openGround({ ...SKY.morning, place: 'bethel' }, { mood: 'psalm', hill: 1, grass: 460, flowers: 0.24, trees: [[-9, -5.8, 'olive'], [28, -5.8, 'olive']] }); const hill = highRock(CENTRE + (P2() ? 1.8 : 3.4), -4, { scale: P2() ? 0.74 : 0.94, kind: 2 }), tent = new Actor('tabernacle', hill.p.x, -4.1, { y: hill.top - 0.1, scale: P2() ? 0.44 : 0.56, sink: 0 }), light = heaven(hill.p.x, { z: -4.6, rest: 0.3, width: 0.6 }), pilgrim = people([['youth', CENTRE - (P2() ? 1.4 : 2.4), -0.6, 'sky']], { sp: 1.3 })[0], folk = people([['elder', CENTRE - (P2() ? 2.4 : 4), -0.9, 'wool'], ['man', CENTRE - 0.2, -0.9, 'clay'], ['woman', CENTRE + 0.9, -0.6, 'rose']]); void tent; pilgrim.face('up'); await arrive(CENTRE, '走到聖山腳下');
  await tell(1, 1, { '寄居你的帳幕': () => { pilgrim.face('up'); play('horn'); }, '住在你的聖山': () => { bg(light.to(0.8, 2)); play('light'); } }, { hold: 1.4 });
  await tell(2, 3, { '行為正直': () => { pilgrim.face('down'); play('chime'); }, '做事公義': 'chime', '心裡說實話': () => { glint(pilgrim.p.x, 2.2, -0.4, '#ffe2a0', 18); play('harp'); }, '讒謗人': () => { folk[1].face('side'); play('say2'); }, '惡待朋友': () => { bg(walkTo(pilgrim, folk[0].p.x + 1).then(() => pilgrim.face('side', true))); }, '毀謗鄰里': () => { poses(folk, 'down'); play('harp'); } }, { endHold: 3 }); await close();
}

async function neverShaken() {
  // 別人推、風吹，站在磐石上的人不動搖
  village({ ...SKY.gold }, { place: 'bethlehem', mood: 'psalm', well: null }); const man = people([['youth', CENTRE - 0.6, -0.6, 'sky']])[0], elder = people([['elder', CENTRE - (P2() ? 2.2 : 3), -0.8, 'wool']])[0], poor = people([['widow', CENTRE + 1, -0.7, 'dim']])[0], briber = shades([['prince', CENTRE + 13, -0.7, 'purple']])[0]; man.face('side'); elder.face('side'); poor.face('side', true); await arrive(CENTRE, '走進村子裡');
  await tell(4, 4, { '藐視匪類': () => { man.face('up'); play('low'); }, '尊重那': () => { man.face('bow'); elder.face('down'); play('harp'); }, '他發了誓': () => { man.face('pray'); play('horn'); }, '吃虧也不更改': () => { man.face('down'); play('chime'); } });
  await tell(5, 5, { '不放債取利': () => { man.face('side'); bg(tossTo('sack:1', [man.p.x + 0.4, 1.6, -0.4], [poor.p.x, 1.4, -0.5], { scale: 0.5 }).then(() => { holding(poor, 'sack:1', { dx: 0.3, dy: 0.6, scale: 0.46 }); poor.face('pray'); play('chime'); })); }, '不受賄賂': () => { holding(briber, 'goldchest', { dx: 0.4, dy: 0.5, scale: 0.42 }); bg(walkTo(briber, CENTRE + 2.8, -0.7, true).then(() => { man.face('side', true); later(1, () => { briber.rest = ['side', false]; bg(briber.go(CENTRE + 16, -0.7)); }); })); }, '以害無辜': 'low', '永不動搖': () => { quake(0.18, 2.4); play('wind'); stirDust(CENTRE, 60, 14); man.face('down'); later(1.6, () => { play('light'); glint(man.p.x, 2.4, -0.3, '#ffe2a0', 40); }); } }, { endHold: 5 }); await close(1.8);
}

export const SCENES = [whoMayDwell, neverShaken];
