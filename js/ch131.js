// 詩篇第一百三十一篇（大衛上行之詩）：我的心平穩安靜，好像斷過奶的孩子在他母親的懷中
import { Actor, P2, bg, later, people, play, tween } from './kit.js';
import { skyTo, tune } from './psalmthings.js';
import { lightsAround } from './psalmseasons.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast } from './actors.js';
import { openGround } from './kingdom.js';

const CENTRE = 10.4;

async function likeAWeanedChild() {
  // 遠遠的高山和高高的星星，他不去追；傍晚的家裡，孩子在母親懷裡睡著了；只剩下很輕的聲音
  openGround({ ...SKY.dusk, stars: 0.6, place: 'hebron' }, { mood: 'rest', hill: 1, grass: 620, flowers: 0.8, trees: [[-10, -6, 'fig'], [29, -6, 'olive']], sun: null }); const mother = people([['mother', CENTRE + (P2() ? 1.2 : 1.6), -0.8, 'teal']])[0], child = new Actor('sleepingchild', CENTRE + (P2() ? 1.2 : 1.6), -0.55, { scale: 0.72, y: 1, sink: 0, shadow: false }), david = cast('大衛', CENTRE - (P2() ? 1.4 : 1.8), { z: -0.7 }), fireflies = lightsAround({ p: { x: CENTRE + (P2() ? 0.4 : 0.6), y: 0.75, z: -1.4 } }, { count: 7, wide: P2() ? 2.6 : 4, up: 1.3, size: 0.12 }); mother.face('sit'); david.face('side'); await arrive(CENTRE, '走到傍晚的樹下');
  await tell(1, 1, { '（大衛上行': 'harp', '心不狂傲': () => { david.face('bow'); play('heart'); }, '重大和測不透': () => { david.face('up'); play('star'); later(1, () => david.face('sit')); } }, { hold: 1 });
  await tell(2, 2, { '平穩安靜': () => { skyTo('night', 4, { stars: 1.4 }); play('breath'); }, '斷過奶的孩子': () => { fireflies.show(2); bg(tween(4, t => { child.mesh.rotation.z = Math.sin(t * Math.PI * 4) * 0.05; }, t => t)); tune([4, 2, 0]); }, '真像斷過奶': () => { play('heart'); } }, { hold: 2.4 });
  await tell(3, 3, { '仰望耶和華': () => { mother.face('sit'); david.face('up'); play('light'); play('star'); tune([0, 2, 4]); } }, { hold: 3.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [likeAWeanedChild];
