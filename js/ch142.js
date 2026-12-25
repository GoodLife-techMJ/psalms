// 詩篇第一百四十二篇（大衛在洞裡作的訓誨詩）：我說，你是我的避難所
import { Actor, P2, bg, flock, later, people, petals, play } from './kit.js';
import { sunrise } from './psalmland.js';
import { tears, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { lampFor } from './citadel.js';

const CENTRE = 10.4;

async function noOneCaresForMySoul() {
  // 很暗的洞，只有他一個人；他往右邊看，右邊沒有人；他把心裡的話，全都說給上帝聽
  insideTheCave({ mouth: CENTRE + 40, x1: 34, mood: 'deep', light: 0.5 }); const david = cast('逃難的大衛', CENTRE + (P2() ? 0 : 0.2), { z: -0.7 }), little = lampFor(david, { dx: -0.9, dy: 0, scale: 0.8, strength: 0.8 }), light = heaven(CENTRE + (P2() ? 0 : 0.2), { z: -1.6, rest: 0.001, width: 0.7 }); little.k = 1; david.face('sit'); await arrive(CENTRE, '走進大衛躲藏的洞裡');
  await tell(1, 2, { '（大衛在洞裡': 'harp', '發聲哀告': () => { david.face('up'); play('say2'); play('breath'); }, '我的苦情': () => { david.face('pray'); tears(david, 4, 5); }, '說我的患難': 'low' }, { hold: 0.8 });
  await tell(3, 4, { '發昏的時候': () => { david.face('glum'); play('low'); }, '知道我的道路': () => { bg(light.to(0.5, 2)); play('light'); play('chime'); }, '暗設網羅': 'creak', '向我右邊觀看': () => { david.face('side'); play('wind'); }, '沒有人眷顧我': () => { david.face('glum'); play('breath'); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function bringMeOutOfPrison() {
  // 洞口那邊有一點亮，他站起來往外走；外面天亮了，很多人圍過來，站在他四周
  insideTheCave({ mouth: CENTRE + 7, x1: 30, mood: 'strings', light: 0.6 }); const david = cast('逃難的大衛', CENTRE - (P2() ? 0.4 : 0.4), { z: -0.7 }), light = heaven(CENTRE + (P2() ? 3.2 : 5), { z: -1.2, rest: 0.2, width: 1.2 }); david.face('glum'); await arrive(CENTRE, '再一次走進洞裡');
  await tell(5, 6, { '我說：你是我的': () => { david.face('up'); bg(light.to(0.8, 2)); play('light'); tune([0, 2, 4]); }, '我的福分': 'heart', '極卑之地': () => { david.face('bow'); play('low'); }, '比我強盛': () => { play('drum'); david.face('pray'); } }, { hold: 1 });
  const outside = await changeScene(() => { openGround({ ...SKY.dawn, place: 'adullam' }, { mood: 'psalm', hill: 1, grass: 620, flowers: 0.8, trees: [[-10, -6, 'fig'], [29, -6, 'olive']], sun: null }); new Actor('cave', CENTRE - (P2() ? 3.4 : 6), -3.2, { scale: P2() ? 0.6 : 0.8 }); const man = cast('逃難的大衛', CENTRE - (P2() ? 2.4 : 4.4), { z: -0.7 }), friends = people((P2() ? [13, 14.2, 15.4, 16.6] : [14, 15.2, 16.4, 17.6, 18.8, 20]).map((dx, index) => [['elder', 'mother', 'youth', 'widow', 'man', 'maid'][index], CENTRE + dx, -0.8, ['wool', 'teal', 'moss', 'dim', 'ochre', 'rose'][index]]), { sp: 4 }); standBy(CENTRE); return { man, friends }; });
  await tell(7, 7, { '出離被囚': () => { bg(walkTo(outside.man, CENTRE + 0.2, -0.6).then(() => outside.man.face('up'))); play('step'); sunrise(4); play('light'); }, '稱讚你的名': () => { play('horn'); }, '義人必環繞我': () => { const spots = P2() ? [-1, 1.3, -2, 2.4] : [-1.2, 1.5, -2.4, 2.7, -3.6, 3.9]; outside.friends.forEach((person, index) => bg(walkTo(person, CENTRE + 0.1 + spots[index], -0.8).then(() => person.face('up')))); play('step'); play('drum'); }, '用厚恩待我': () => { later(1, () => { cheer([outside.man, ...outside.friends], CENTRE); petals(26, CENTRE, 18); flock('dove', 6, { y: 8, z: -8 }); tune([0, 2, 4, 5, 7, 9]); }); } }, { hold: 4, endHold: 5 }); await close(1.8);
}

export const SCENES = [noOneCaresForMySoul, bringMeOutOfPrison];
