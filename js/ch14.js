// 詩篇第十四篇：上帝從天上垂看，要看有尋求他的沒有；救恩從錫安出來
import { Actor, P2, bg, later, people, play, tween, vanish } from './kit.js';
import { arcOfLight, shieldOfLight, zionAfar } from './psalmland.js';
import { lineUp, poses, shades, skyTo, tune } from './psalmthings.js';
import { israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, sway, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cheer, openGround } from './kingdom.js';

const CENTRE = 10.4;

async function noneWhoDoesGood() {
  // 大家往不同的方向走；一道光在人群裡慢慢找過去
  openGround({ ...SKY.dusk, stars: 0.3, place: 'oldcity', hemiI: 0.92, keyI: 0.94 }, { mood: 'grief', hill: 0.2, grass: 160, trees: [], sun: null }); [[-7, -3.6, 'brokenpillar'], [7.4, -3.9, 'brokenpillar'], [0.6, -4.6, 'monument']].forEach(([dx, z, art]) => new Actor(art, CENTRE + dx * (P2() ? 0.6 : 1), z, { scale: 0.78 })); const lost = people(Array.from({ length: P2() ? 7 : 12 }, (_, index) => [['man', 'youth', 'woman', 'prince', 'officer', 'elder'][index % 6], CENTRE + (index - (P2() ? 3 : 5.5)) * (P2() ? 1.1 : 1.2), -0.5 - (index * 0.618 % 1) * 1.8, ['clay', 'dim', 'plum', 'ochre', 'ash', 'sack'][index % 6]]), { sp: 1.1 }), light = heaven(CENTRE - (P2() ? 5 : 9), { z: -1.6, rest: 0.001, width: 0.5 }); lost.forEach((person, index) => person.face(['side', 'down', 'glum', 'side'][index % 4], index % 3 === 0)); await arrive(CENTRE, '走進傍晚的人群');
  await tell(1, 1, { '愚頑人': 'say3', '心裡說': () => { lost[3].face('up'); play('low'); }, '沒有一個人行善': () => { lost.forEach((person, index) => person.face(index % 2 ? 'glum' : 'side', index % 3 === 0)); play('wind'); } });
  await tell(2, 3, { '從天上垂看': () => { bg(light.to(0.9, 1.6)); play('light'); }, '有明白的沒有': () => { const from = light.x; bg(tween(9, t => { light.x = from + (P2() ? 10 : 18) * t; }, t => t)); }, '偏離正路': () => { lost.forEach((person, index) => bg(walkTo(person, person.p.x + (index % 2 ? 1 : -1) * (3 + index % 3 * 2), -0.4 - (index % 4) * 0.7, index % 2 === 0))); play('step'); }, '一同變為污穢': 'low', '連一個也沒有': () => { bg(light.to(0.2, 2)); play('wind'); } }, { endHold: 3 }); await close();
}

async function salvationOutOfZion() {
  openGround({ ...SKY.night, stars: 0.7, place: 'steppe' }, { mood: 'strings', hill: 0.5, grass: 300, trees: [[-9, -5.8, 'olive'], [27, -5.8, 'olive']] }); const zion = zionAfar(CENTRE + (P2() ? 1 : 3), -20, { y: 1, scale: P2() ? 0.6 : 0.8 }), eaters = shades([['prince', CENTRE + 0.4, -1.4, 'purple', 1.06], ['officer', CENTRE + 2, -1.5], ['prince', CENTRE + 3.6, -1.4]]), table = new Actor('longtable', CENTRE + 2, -0.8, { scale: 0.7 }), poor = people([['widow', CENTRE - (P2() ? 2.8 : 4.4), -0.8, 'dim'], ['elder', CENTRE - (P2() ? 1.9 : 3.2), -1.1, 'sack']]), shield = shieldOfLight({ x: CENTRE - (P2() ? 2.4 : 3.8), y: 0.75, z: -1 }, { size: 4 }); poses(eaters, 'down'); poses(poor, 'glum'); await arrive(CENTRE, '走到他們的桌子旁邊');
  await tell(4, 6, { '沒有知識嗎': 'low', '如同吃飯': () => { sway(eaters, 0.05, 6); play('say5'); }, '不求告': 'say3', '大大地害怕': () => { tremble(eaters, 0.14); play('thunder'); poses(eaters, 'glum'); }, '義人的族類中': () => { shield.to(0.9, 1.6); poses(poor, 'up'); }, '變為羞辱': 'wind', '他的避難所': () => { shield.glance(); play('harp'); } });
  await tell(7, 7, { '從錫安而出': () => { zion.shine(); arcOfLight([zion.p.x, zion.top - 1.6, -19], [CENTRE - 2, 3, -1], { high: 2.6, seconds: 2 }); eaters.forEach(person => bg(vanish(person, 1.6))); bg(tween(1, t => { table.u.uBirth.value = Math.max(0.001, 1 - t); })); }, '被擄的子民': () => { const home = israelites(P2() ? 5 : 8, CENTRE + 13, { z: -0.3 }); lineUp(home, CENTRE + (P2() ? 1.2 : 1.8), P2() ? 1 : 1.2); later(4.6, () => cheer(home, CENTRE)); play('horn'); }, '雅各要快樂': () => { skyTo('dawn', 3); play('light'); }, '以色列要歡喜': () => { skyTo('glory', 3); tune(); } }, { endHold: 5 }); await close(1.8);
}

export const SCENES = [noneWhoDoesGood, salvationOutOfZion];
