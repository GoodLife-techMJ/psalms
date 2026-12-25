// 詩篇第一百一十七篇：萬國啊，你們都當讚美耶和華！全本聖經最短的一章
import { Actor, P2, bg, flock, glint, people, petals, play, tween } from './kit.js';
import { sunrise } from './psalmland.js';
import { poses, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven, oneByOne } from './actors.js';
import { cheer } from './kingdom.js';
import { harbour } from './temple.js';

const CENTRE = 10.4;

async function praiseTheLordAllNations() {
  // 海港邊，各國的船和人都來了；兩節經文，兩次歡呼，光走過每一個人
  harbour({ ...SKY.morning }, { ship: CENTRE + (P2() ? 2.6 : 6), near: -1.2, mood: 'psalm' }); const second = new Actor('ship', CENTRE - (P2() ? 14 : 18), -6, { y: 0.1, scale: P2() ? 0.4 : 0.54, sink: 0, shadow: false });
  const nations = [['egyptw', 'linen'], ['cushite', 'saffron'], ['sheba', 'lilac'], ['hiram', 'purple'], ['philistine', 'plum'], ['northking', 'azure'], ['merchant', 'crimson'], ['lady', 'rose']], folk = people(nations.slice(0, P2() ? 5 : 8).map(([kind, garb], index) => [kind, CENTRE - (P2() ? 2.4 : 3.4) + index * (P2() ? 1.2 : 1.24), 0.2 - index % 2 * 0.2, garb])), light = heaven(CENTRE, { z: -5, rest: 0.001, width: 2 }); poses(folk, 'side'); await arrive(CENTRE, '走到各國的船靠岸的地方', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(1, 1, { '萬國啊': () => { bg(tween(8, t => { second.p.x = CENTRE - (P2() ? 14 : 18) + t * (P2() ? 11 : 12); })); play('horn'); }, '都當讚美': () => { oneByOne(folk, 0.18, person => { person.face('up'); glint(person.p.x, 1.6, 0.4, '#ffe2a0', 10); }); play('chime'); tune([0, 2, 4, 5]); }, '都當頌讚他': () => { cheer(folk, CENTRE); play('drum'); } }, { hold: 1.6 });
  await tell(2, 2, { '大施慈愛': () => { poses(folk, 'pray'); bg(light.to(0.9, 2.4)); play('light'); play('heart'); }, '存到永遠': () => { sunrise(3); tune([0, 4, 7]); }, '你們要讚美': () => { cheer(folk, CENTRE); petals(40, CENTRE, 22); flock('dove', 10, { y: 8, z: -8 }); play('horn'); play('drum'); tune([0, 2, 4, 5, 7, 9, 12]); } }, { hold: 3.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [praiseTheLordAllNations];
