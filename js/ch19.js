// 詩篇第十九篇：諸天沒有聲音，也在述說；太陽像新郎出洞房；律法比蜜甘甜
import { Actor, P2, R, bg, glint, later, people, petals, play, refs, setMood, sunTo, tween, vanish } from './kit.js';
import { moonByNight } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { sky } from './stagecraft.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { dance } from './choir.js';
import { lineOfLight } from './wonders.js';

const CENTRE = 10.4;

async function theHeavensDeclare() {
  // 白天、夜晚輪流說話；地平線上有一頂帳棚，太陽從裡面出來，跑過整個天空
  openGround({ ...SKY.noon, place: 'jezreel' }, { mood: 'psalm', hill: 0.4, grass: 420, flowers: 0.2, trees: [], sun: null }); moonByNight(-0.1, P2() ? 0.36 : 0.24); const canopy = new Actor('suncanopy', CENTRE - (P2() ? 5 : 11), -19, { y: 1, scale: P2() ? 0.62 : 0.8, birth: 0.001, shadow: false }); await arrive(CENTRE, '走到平原，看天', { up: [6, 4.8], reach: [6.6, 11.6, 10] });
  await tell(1, 2, { '述說': () => { play('light'); }, '傳揚他的手段': 'horn', '發出言語': () => { skyTo('gold', 1.2, { stars: 0 }); later(1.2, () => skyTo('dusk', 1.2)); }, '傳出知識': () => { skyTo('deepnight', 1.6, { stars: 1.7 }); play('star'); later(0.8, () => play('star')); } }, { hold: 1.6 });
  await tell(3, 4, { '無言無語': () => { setMood('none'); }, '無聲音可聽': 'breath', '量帶通遍天下': () => { lineOfLight([[CENTRE - 22, 4.4], [CENTRE + 22, 4.4]], { z: -20, seconds: 2.4, colour: '#ffe2a0', size: 0.26, step: 0.24 }); play('light'); }, '傳到地極': 'chime', '安設帳幕': () => { setMood('psalm'); bg(canopy.birth(1.6)); skyTo('dawn', 3, { stars: 0 }); play('harp'); } }, { hold: 1.2 });
  await tell(5, 6, { '新郎出洞房': () => { Object.assign(sky, { sa: P2() ? -0.13 : -0.3, se: -0.02 }); refs.sky.u.sunOn.value = 0; bg(sunTo(P2() ? -0.08 : -0.2, P2() ? 0.2 : 0.16, 3, 1)); play('horn'); skyTo('morning', 3); }, '歡然奔路': () => { bg(sunTo(P2() ? 0.02 : 0.04, P2() ? 0.36 : 0.24, 3)); play('drum'); }, '從天這邊': () => { bg(sunTo(P2() ? 0.12 : 0.24, P2() ? 0.24 : 0.16, 3)); skyTo('noon', 2); }, '不得它的熱氣': () => { skyTo('scorch', 2); play('fire'); later(1.6, () => { bg(sunTo(P2() ? 0.18 : 0.32, 0.01, 3)); skyTo('ember', 3); }); } }, { hold: 1.4, endHold: 4.6 }); await close();
}

async function sweeterThanHoney() {
  // 一卷打開的律法；每一句話，都讓一個人的樣子變了
  openGround({ ...SKY.gold, place: 'mamre' }, { mood: 'psalm', hill: 0.6, grass: 520, flowers: 0.3, trees: [[-8, -5.6, 'oak'], [26, -5.6, 'oak']] }); const book = new Actor('openscroll', CENTRE + 0.4, -2.2, { scale: P2() ? 0.62 : 0.72 }), folk = people([['elder', CENTRE - (P2() ? 3 : 4.6), -0.8, 'sack'], ['boy', CENTRE - (P2() ? 1.9 : 2.8), -0.5, 'sky', 0.72], ['woman', CENTRE + (P2() ? 1.9 : 3.2), -0.8, 'rose'], ['reaper', CENTRE + (P2() ? 3 : 4.8), -0.6, 'ochre']]); poses(folk, 'glum'); await arrive(CENTRE, '走到打開的書卷前');
  await tell(7, 9, { '律法全備': () => { glint(book.p.x, 3, -2, '#ffe2a0', 30); play('light'); }, '甦醒人心': () => { folk[0].face('up'); play('harp'); }, '愚人有智慧': () => { folk[1].face('pray'); play('chime'); }, '快活人的心': () => { folk[2].face('down'); dance([folk[2]], 0.18); play('flute'); }, '明亮人的眼目': () => { folk[3].face('up'); glint(folk[3].p.x, 2.2, -0.4, '#ffffff', 16); play('chime'); }, '存到永遠': 'horn', '全然公義': () => { poses(folk, 'up'); play('light'); } });
  await tell(10, 11, { '都比金子': () => { const gold = new Actor('goldheap:3', CENTRE - (P2() ? 0.7 : 1), -0.9, { scale: 0.66, birth: 0.001 }); bg(gold.birth(1)); play('chime'); }, '極多的精金': 'clang', '比蜜甘甜': () => { const honey = new Actor('honeycomb', CENTRE + (P2() ? 1 : 1.6), -0.8, { scale: 0.86, birth: 0.001 }); bg(honey.birth(1)); play('harp'); }, '下滴的蜜': () => { bg(tween(4, () => { if (R() < 0.2) glint(CENTRE + (P2() ? 1 : 1.6), 1.2, -0.6, '#ffb830', 1); })); }, '受警戒': 'low', '便有大賞': () => { poses(folk, 'pray'); petals(20, CENTRE, 14); play('light'); } }, { endHold: 3.4 }); await close();
}

async function wordsOfMyMouth() {
  openGround({ ...SKY.dusk, stars: 0.3, place: 'mamre' }, { mood: 'strings', hill: 0.6, grass: 460, trees: [[-7, -5.6, 'oak'], [24, -5.8, 'oak']], sun: [-0.1, 0.05] }); const david = cast('大衛', CENTRE, { z: -0.6 }), hidden = shades([['david', CENTRE + 0.55, -1.5, 'dim', 1.12]], { hidden: true, colour: '#2c2444' })[0], light = heaven(CENTRE, { z: -2, rest: 0.001, width: 0.5 }), chain = new Actor('fetters', CENTRE, 0.1, { y: 0.7, scale: 0.6, birth: 0.001, shadow: false }); david.face('down'); await arrive(CENTRE, '走到大衛身邊');
  await tell(12, 13, { '誰能知道': () => { david.face('glum'); play('low'); }, '自己的錯失': () => { bg(hidden.a.birth(1.6)); play('breath'); }, '赦免我': () => { david.face('pray'); bg(light.to(0.8, 2)); play('light'); later(0.8, () => bg(vanish(hidden, 2))); }, '求你攔阻': () => { bg(chain.birth(0.8)); play('clang'); }, '轄制我': () => { play('crack'); glint(CENTRE, 1.2, 0.2, '#ffe2a0', 24); bg(tween(0.8, t => { chain.u.uBirth.value = Math.max(0.001, 1 - t); })); }, '免犯大罪': () => { david.face('up'); play('chime'); } });
  await tell(14, 14, { '我的救贖主': () => { light.pulse(1.2); play('horn'); }, '口中的言語': () => { holding(david, 'lyre', { dx: 0.42, dy: 0.62, scale: 0.58 }); david.face('down'); tune([0, 2, 4, 5, 4, 7]); }, '蒙悅納': () => { skyTo('night', 4, { stars: 1.3 }); play('star'); petals(16, CENTRE, 10); } }, { endHold: 5 }); await close(1.8);
}

export const SCENES = [theHeavensDeclare, sweeterThanHoney, wordsOfMyMouth];
