// 詩篇第一百二十五篇（上行之詩）：眾山怎樣圍繞耶路撒冷，耶和華也照樣圍繞他的百姓
import { Actor, P2, bg, flock, later, petals, play, tween } from './kit.js';
import { zionAfar } from './psalmland.js';
import { poses, shades, tune } from './psalmthings.js';
import { lightsAround } from './psalmseasons.js';
import { household } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cheer, openGround } from './kingdom.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function asTheMountainsSurroundJerusalem() {
  // 錫安山站在中間，四面的山一座一座亮起輪廓；一圈光也這樣圍住站在一起的人
  openGround({ ...SKY.gold, place: 'ephrath' }, { mood: 'psalm', hill: 1.2, grass: 620, flowers: 0.6, trees: [[-10, -6, 'olive'], [29, -6, 'cypress']] }); const zion = zionAfar(CENTRE, -14, { y: 0.9, scale: P2() ? 0.5 : 0.66 }), ring = (P2() ? [['tabor', -4.4, -16, 0.4], ['nebo', 4.4, -16, 0.42]] : [['tabor', -13, -15, 0.6], ['nebo', -7.4, -17, 0.56], ['nebo', 7.4, -17, 0.56], ['tabor', 13, -15, 0.6]]).map(([name, dx, z, scale]) => { const mount = new Actor('mountain:' + name, CENTRE + dx, z, { y: -7, scale, shadow: false }); return mount; }), family = household(CENTRE - (P2() ? 2 : 2.2), { spacing: P2() ? 0.96 : 1.1, donkey: false }), halo = lightsAround({ p: { x: CENTRE, y: 0.75, z: -0.7 } }, { count: P2() ? 14 : 22, wide: P2() ? 3.6 : 5, up: 1.4, size: 0.24 }); poses(family, 'up'); await arrive(CENTRE, '走到看得見錫安山的地方', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(1, 2, { '（上行': 'harp', '永不動搖': () => { zion.shine(2); quake(0.08, 1.2); play('rumble'); }, '眾山怎樣圍繞': () => { ring.forEach((mount, index) => later(index * 0.3, () => bg(tween(2, t => { mount.p.y = -7 + t * 7; })))); play('rise'); play('drum'); }, '圍繞他的百姓': () => { halo.show(); play('light'); play('chime'); }, '直到永遠': () => { tune([0, 2, 4, 7]); } }, { hold: 1.4 });
  const crooked = shades((P2() ? [3.6] : [6, 7.2]).map((dx, index) => [['prince', 'man'][index], CENTRE + dx, -1.6, ['crimson', 'dim'][index]])); crooked.forEach(person => { person.face('side', true); });
  await tell(3, 4, { '惡人的杖': () => { play('thud'); poses(family, 'glum'); }, '伸手作惡': 'low', '求你善待': () => { poses(family, 'pray'); play('heart'); }, '心裡正直': () => { poses(family, 'up'); play('chime'); } }, { hold: 0.8 });
  await tell(5, 5, { '彎曲道路': () => { crooked.forEach(person => bg(walkTo(person, CENTRE + 17, -1.6))); play('step'); play('wind'); }, '平安歸於以色列': () => { zion.shine(3); cheer(family, CENTRE); flock('dove', 7, { y: 8, z: -8 }); petals(26, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [asTheMountainsSurroundJerusalem];
