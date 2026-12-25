// 詩篇第十一篇：有人說「像鳥飛往山去」；大衛說，耶和華在他的聖殿裡
import { Actor, P2, R, bg, fire, later, people, petals, play, tween } from './kit.js';
import { backAway, stirDust } from './psalmland.js';
import { birdFlight, poses, shades, skyTo, volley } from './psalmthings.js';
import { israelites } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { quake } from './battle.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function fleeLikeABird() {
  openGround({ ...SKY.mist, place: 'horeb' }, { mood: 'hold', hill: 1.8, grass: 140, trees: [[-9, -5.8, 'rock:2'], [27, -5.8, 'rock:4']] }); const david = cast('大衛', CENTRE - 0.6, { z: -0.7 }), friends = people([['man', CENTRE + 0.9, -1, 'ochre'], ['elder', CENTRE + 2, -0.7, 'wool'], ['youth', CENTRE + 3.1, -1.1, 'moss']]), archers = shades([['soldier', CENTRE - (P2() ? 3.8 : 7), -3.2], ['soldier', CENTRE - (P2() ? 2.8 : 5.6), -3.6]], { colour: '#2c2840' }), walls = [-1, 0, 1].map(side => new Actor('citywall:x', CENTRE + 1 + side * 5.4, -6, { scale: 0.88 })); archers.forEach(archer => holding(archer, 'bow', { dx: 0.42, dy: 0.5, scale: 0.42 })); poses(friends, 'side', () => true); await arrive(CENTRE, '走到大衛和朋友身邊');
  await tell(1, 1, { '投靠耶和華': () => { david.named(2.4); david.face('pray'); play('harp'); }, '怎麼對我說': () => { poses(friends, 'side', () => true); play('say0'); david.face('side'); }, '像鳥飛': () => { birdFlight([CENTRE + 1, 1.8, -0.6], [CENTRE + (P2() ? 5 : 9), P2() ? 10 : 7, -12], { seconds: 4.4, scale: 1.1 }); play('bird'); poses(friends, 'up'); } });
  await tell(2, 3, { '惡人彎弓': () => { poses(archers, 'side'); play('creak'); }, '在暗中射': () => { volley([archers[1].p.x + 0.6, 1.8, -3.2], [CENTRE - 2, 1, -1.6], 2); }, '根基若毀壞': () => { quake(0.24, 2.4); walls.forEach((wall, index) => later(index * 0.3, () => { wall.setArt('rubblewall'); play('thud'); stirDust(wall.p.x, 26, 5); })); }, '還能做甚麼': () => { poses(friends, 'glum'); play('low'); } }, { endHold: 2.8 }); await close();
}

async function theLordIsInHisTemple() {
  const yard = sanctuary({ ...SKY.morning, place: 'moriah' }, { centre: CENTRE, altarX: CENTRE - (P2() ? 3.4 : 5), priests: 1, mood: 'light' }), crowd = israelites(P2() ? 4 : 7, CENTRE + (P2() ? -1.4 : -2), { spacing: P2() ? 1.5 : 1.3, z: 0.1 }), foes = shades([['scoundrel', CENTRE + (P2() ? 4.4 : 7), -1.2], ['officer', CENTRE + (P2() ? 3.6 : 8.2), -1.6]]); poses(crowd, 'up'); await arrive(CENTRE, '走到聖所前面');
  await tell(4, 5, { '在他的聖殿裡': () => { bg(yard.glory.to(0.9, 2)); play('light'); }, '寶座在天上': () => { skyTo('glory', 3); play('horn'); }, '慧眼察看世人': () => { poses(crowd, 'down'); play('breath'); }, '試驗義人': 'chime', '喜愛強暴的人': () => { poses(foes, 'side', () => true); play('low'); } });
  await tell(6, 7, { '密布網羅': () => { skyTo('storm', 2); play('creak'); }, '烈火': () => { for (let i = 0; i < 6; i++) later(i * 0.24, () => { const flame = fire(CENTRE + (P2() ? 3 : 6) + R() * 4, -9 - R() * 4, 1.2, 1, 0); bg(tween(1, t => { flame.k = t; })); }); play('fire'); }, '杯中的分': () => { backAway(foes, CENTRE, 8, 2); play('thunder'); }, '是公義的': () => { skyTo('glory', 3); play('light'); }, '得見他的面': () => { poses(crowd, 'pray'); bg(yard.glory.to(1.1, 2)); petals(24, CENTRE, 14); play('harp'); } }, { endHold: 4 }); await close(1.8);
}

export const SCENES = [fleeLikeABird, theLordIsInHisTemple];
