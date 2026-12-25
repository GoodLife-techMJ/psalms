// 詩篇第八篇：抬頭看天，人算甚麼；上帝卻把萬物交在人手裡
import { Actor, Beast, P2, R, bg, figure, flock, flocks, later, people, petals, play, tween } from './kit.js';
import { backAway, shieldOfLight } from './psalmland.js';
import { poses, shades, skyTo } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse } from './visions.js';
import { cast } from './actors.js';
import { openGround } from './kingdom.js';
import { starFigure } from './ashheap.js';
import { greatSea } from './wonders.js';
import { rejoice } from './sanctuary.js';

const CENTRE = 10.4;

async function glorySetInTheHeavens() {
  openGround({ ...SKY.dusk, stars: 0.2, place: 'lakes' }, { mood: 'psalm', hill: 0.6, grass: 620, flowers: 0.4, trees: [[-8, -5.8, 'fig'], [25, -5.8, 'olive']], sun: [-0.1, 0.05] }); const kids = people([['boy', CENTRE - 1.6, -0.6, 'sky', 0.72], ['girl', CENTRE - 0.5, -0.9, 'rose', 0.7], ['boy', CENTRE + 0.6, -0.5, 'moss', 0.62], ['girl', CENTRE + 1.6, -0.8, 'sun', 0.74], ['boy', CENTRE + 2.6, -0.5, 'ochre', 0.58]]), mother = people([['mother', CENTRE + 3.7, -0.9, 'teal']])[0], foes = shades([['officer', CENTRE - (P2() ? 3.4 : 5.6), -2.2], ['scoundrel', CENTRE - (P2() ? 2.4 : 4.4), -2.6]]); mother.face('side', true); void mother; await arrive(CENTRE, '走到湖邊的山坡');
  await tell(1, 2, { '迦特樂器': 'harp', '全地何其美': () => { poses(kids, 'up'); play('light'); petals(20, CENTRE, 16); }, '彰顯於天': () => { skyTo('night', 4, { stars: 1.5 }); play('star'); later(0.7, () => play('star')); }, '吃奶的口中': () => { rejoice(kids, { centre: CENTRE }); play('flute'); }, '建立了能力': 'chime', '閉口無言': () => { poses(foes, 'glum'); backAway(foes, CENTRE, 5, 2.4); play('low'); } }, { endHold: 3 }); await close();
}

async function whatIsMan() {
  // 天很大，人很小
  openGround({ ...SKY.deepnight, stars: 1, place: 'steppe' }, { mood: 'night', hill: 0.3, grass: 300, trees: [] }); const boy = cast('牧童大衛', CENTRE, { z: -0.4, scale: 0.94 }), sheep = flocks(P2() ? 4 : 7, CENTRE + 2, -1.8, 7, { d: 1.8 }), figures = P2() ? [starFigure('參星', CENTRE - 2.6, 10.4), starFigure('昴星', CENTRE + 3, 8.4), starFigure('北斗', CENTRE + 0.6, 12.8)] : [starFigure('參星', CENTRE - 6, 8.6), starFigure('昴星', CENTRE + 6.4, 8.4), starFigure('北斗', CENTRE - 0.4, 10.2)], ring = shieldOfLight(boy, { size: 3.4, rings: 2 }); void sheep; boy.face('up'); await arrive(CENTRE, '抬頭看夜空', { reach: [6.8, 12, 11], up: [6, 5] });
  await tell(3, 3, { '指頭所造的天': () => { skyTo('deepnight', 3, { stars: 1.9 }); play('light'); }, '月亮星宿': () => { figures.forEach((figure, index) => later(index * 0.6, () => { bg(figure.light(1.6)); play('star'); })); } }, { hold: 1.8 });
  await tell(4, 5, { '人算甚麼': () => { boy.face('down'); play('low'); }, '顧念他': 'harp', '世人算甚麼': 'breath', '眷顧他': () => { ring.to(0.8, 2); }, '比天使': () => { boy.face('up'); play('star'); }, '尊貴為冠冕': () => { const crown = glimpse('goldcrown', CENTRE, 3.4, { size: 1.1, seconds: 5, depth: -0.3 }); void crown; ring.glance(); play('horn'); } }, { endHold: 4.6 }); await close();
}

async function allThingsUnderHisFeet() {
  greatSea(SKY.gold, { mood: 'sea', near: 2.2, centre: CENTRE }); const man = cast('大衛', CENTRE - 0.8, { z: 0.1 }), herd = [['sheep', 15, 0.4], ['ox', 17.4, -0.2], ['goat', 19.6, 0.5], ['deer', 22, 0], ['donkey', 24.4, 0.4], ['rabbit', 26, 0.8]].map(([kind, x, z]) => new Beast(kind, x, z, { s: 0.86, sp: 2.6 })); man.face('down'); await arrive(CENTRE, '走到海邊', { lane: 2.2 });
  await tell(6, 6, { '你手所造的': () => { man.face('up'); play('light'); }, '牛羊': () => { herd.slice(0, 3).forEach((beast, index) => bg(beast.go(CENTRE + 0.8 + index * (P2() ? 1.3 : 1.9), 0.2 + index % 2 * 0.6, true))); play('sheep'); }, '田野的獸': () => { herd.slice(3).forEach((beast, index) => bg(beast.go(CENTRE + (P2() ? -2.6 : 5.6) + index * (P2() ? 1 : 1.5), 0.6 + index % 2 * 0.5, !P2()))); play('step'); }, '空中的鳥': () => { flock('dove', P2() ? 5 : 9, { y: P2() ? 8 : 6, z: -6, sp: 2.2 }); play('bird'); }, '海裡的魚': () => { for (let i = 0; i < 7; i++) later(i * 0.35, () => { const x = CENTRE + (R() - 0.5) * (P2() ? 8 : 16), fish = new Actor('sea:fish' + 'ABC'[i % 3], x, -4.4, { y: -1, scale: 1.1, sink: 0, shadow: false }); play('splash'); bg(tween(1.3, t => { fish.p.set(x + t * 1.6, -0.6 + Math.sin(t * Math.PI) * 2.4, -4.4); fish.mesh.rotation.z = 0.9 - t * 1.9; }, t => t).then(() => fish.remove())); }); }, '服在他的腳下': 'chime' }, { hold: 2 });
  await tell(9, 9, { '我們的主啊': () => { man.face('pray'); play('horn'); }, '何其美': () => { skyTo('glory', 3); petals(30, CENTRE, 16); play('harp'); } }, { endHold: 4 }); await close(1.8);
}

export const SCENES = [glorySetInTheHeavens, whatIsMan, allThingsUnderHisFeet];
