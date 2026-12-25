// 詩篇第一百二十四篇（大衛上行之詩）：若不是耶和華幫助我們；網羅破裂，我們逃脫了
import { Actor, P2, bg, flock, glint, later, petals, play, tween } from './kit.js';
import { sunrise } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { household } from './psalmroads.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { greatSea } from './wonders.js';

const CENTRE = 10.4;

async function theFloodWouldHaveSweptUsAway() {
  // 大水往上漲，一家人站在水邊的石頭上；水漫到腳邊，光從中間照下來，水就停在那裡
  const sea = greatSea({ ...SKY.storm }, { mood: 'flood', near: -1.2, centre: CENTRE }), family = household(CENTRE - (P2() ? 2.2 : 2.4), { spacing: P2() ? 0.96 : 1.1, donkey: false, z: 0.3 }), light = heaven(CENTRE + 0.4, { z: -2, rest: 0.001, width: 1.6 }); sea.rise(0.4, 0.3); poses(family, 'side'); await arrive(CENTRE, '走到大水旁邊的一家人那裡', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(1, 3, { '（大衛上行': 'harp', '以色列人要說': () => { family.grandfather.face('up'); play('horn'); }, '起來攻擊我們': () => { play('drum'); sea.rise(0.8, 2); }, '活活地吞了': () => { tremble(family, 0.06); poses(family, 'glum'); play('low'); } }, { hold: 0.6 });
  await tell(4, 5, { '波濤必漫過': () => { sea.rise(1.2, 1.6); play('bigsplash'); }, '必淹沒我們，': () => { bolt(CENTRE - (P2() ? 3 : 7), { z: -12 }); play('thunder'); }, '狂傲的水': () => { sea.rise(1.5, 1.2); play('bigsplash'); later(1.8, () => { bg(light.to(1, 1.6)); play('light'); play('horn'); sea.rise(0.1, 2.4); skyTo('dawn', 3); poses(family, 'up'); tune([0, 4, 7]); }); } }, { hold: 5, endHold: 1 }); await close();
}

async function theSnareIsBroken() {
  // 捕鳥人的網裡有幾隻小麻雀；網一裂開，牠們全都飛走了；孩子在下面跳起來
  openGround({ ...SKY.morning, place: 'autumn' }, { mood: 'pipe', hill: 0.9, grass: 560, flowers: 0.5, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); const net = new Actor('huntnet:1', CENTRE + (P2() ? 1.8 : 3), -1.6, { scale: P2() ? 0.7 : 0.9 }), birds = Array.from({ length: P2() ? 4 : 7 }, (_, index) => new Actor('sparrow:0', CENTRE + (P2() ? 1 : 1.8) + index * (P2() ? 0.5 : 0.42), -1.4, { y: 1 + index % 3 * 0.5, scale: 0.8, sink: 0, shadow: false })), fowler = shades([['man', CENTRE + (P2() ? 3.9 : 6.4), -1.8, 'dim']])[0], family = household(CENTRE - (P2() ? 3.2 : 3.6), { spacing: P2() ? 0.8 : 1, donkey: false }); fowler.face('side', true); await arrive(CENTRE, '走到掛著網的樹林邊');
  await tell(6, 6, { '應當稱頌': () => { poses(family, 'up'); play('horn'); }, '交給他們吞吃': 'low' }, { hold: 0.6 });
  await tell(7, 7, { '好像雀鳥': () => { family.son.face('side'); play('bird'); birds.forEach((bird, index) => bg(tween(1.6, t => { bird.mesh.rotation.z = Math.sin(t * 24 + index) * 0.12; }))); }, '網羅破裂': () => { play('crack'); glint(net.p.x, 2, -1.4, '#fff4c8', 50); bg(tween(1.2, t => { net.mesh.scale.y = Math.max(0.05, 1 - t); net.mesh.rotation.z = t * 0.3; net.mat.transparent = true; net.mat.opacity = 1 - t; }).then(() => { net.mesh.visible = false; })); }, '我們逃脫了': () => { birds.forEach((bird, index) => { const from = [bird.p.x, bird.p.y]; let beat = 0; bg(tween(3.4, t => { beat += 1; if (beat % 5 === 0) bird.setArt('sparrow:' + (beat % 10 ? 1 : 0)); bird.p.x = from[0] + (index - 3) * 1.2 * t; bird.p.y = from[1] + t * t * 11; }).then(() => { bird.mesh.visible = false; })); }); play('bird'); bg(walkTo(fowler, CENTRE + 16, -1.8)); cheer(family, CENTRE); } }, { hold: 2 });
  await tell(8, 8, { '倚靠造天地': () => { poses(family, 'pray'); play('heart'); }, '耶和華的名': () => { poses(family, 'up'); sunrise(3); flock('dove', 8, { y: 8, z: -8 }); petals(24, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [theFloodWouldHaveSweptUsAway, theSnareIsBroken];
