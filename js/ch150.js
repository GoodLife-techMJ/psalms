// 詩篇第一百五十篇：凡有氣息的都要讚美耶和華。一百五十條弦在這裡一起響，回到第一篇的那棵樹下
import { Beast, P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { streamTree, sunrise } from './psalmland.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { fiveBooksOfStrings } from './psalmroads.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse } from './visions.js';
import { cast, holding } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { harpNotes } from './elah.js';
import { riverside } from './citadel.js';
import { goldenHall } from './temple.js';
import { dance } from './choir.js';

const CENTRE = 10.4;

async function praiseHimInHisSanctuary() {
  // 先在聖所裡，再走到整片穹蒼底下；天上輕輕浮出一路讀過來的畫面，一百五十條弦從地平線升起來
  goldenHall({ centre: CENTRE + (P2() ? 1 : 2), mood: 'still' }); const levites = people((P2() ? [-1.6, -0.5] : [-2.2, -1]).map((dx, index) => [['levite', 'priest'][index], CENTRE + dx, -0.6, 'linen'])); poses(levites, 'pray'); await arrive(CENTRE, '最後一次，走進聖所');
  const heavens = async () => changeScene(() => { openGround({ ...SKY.night, stars: 1.6, place: 'moriah' }, { mood: 'glory', hill: 1, grass: 560, flowers: 0.6, trees: [[-10, -6, 'olive'], [29, -6, 'olive']], sun: null }); const wires = fiveBooksOfStrings(CENTRE, { shown: 0.001 }), folk = people((P2() ? [-1.8, -0.7, 0.4] : [-2.4, -1.2, 0]).map((dx, index) => [['elder', 'mother', 'boy'][index], CENTRE + dx, -0.6, ['wool', 'teal', 'clay'][index], index === 2 ? 0.74 : 1])); poses(folk, 'up'); standBy(CENTRE, { up: [5, 4.2], reach: [6.5, 12, 10] }); return { wires, folk }; });
  await tell(1, 1, { '讚美耶和華！': () => { poses(levites, 'up'); play('horn'); tune([0, 4, 7]); }, '聖所讚美他': () => { cheer(levites, CENTRE); play('light'); }, '穹蒼': () => { play('star'); tune([4, 7, 9]); } }, { hold: 0.8 });
  const sky = await heavens();
  await tell(2, 2, { '大能的作為': () => { bg(sky.wires.show(1, 2)); play('harp'); const y = P2() ? 8.4 : 6.4; ['mountain:horeb', 'covenantark', 'ship', 'goldcrown'].forEach((name, index) => later(index * 1.5, () => { glimpse(name, CENTRE + (P2() ? [-2, 2.2, -1.8, 2][index] : [-6.4, -2, 2.6, 7][index]), y + (P2() ? index * 0.7 : index % 2), { size: P2() ? 2.4 : 2.8, seconds: 3 }); tune([index * 2]); })); }, '極美的大德': () => { bg(sky.wires.sweepAll(3)); play('light'); cheer(sky.folk, CENTRE); } }, { hold: 4, endHold: 1 }); await close();
}

async function letEverythingThatHasBreath() {
  // 回到溪水旁的那棵樹：角、瑟、琴、鼓、絲弦、簫、鈸，一樣一樣加進來；走獸飛鳥也來了；一百五十條弦一起響
  riverside({ ...SKY.night, stars: 1.2 }, { mood: 'psalm', wide: 5, near: 2.1, place: 'upland', reeds: 14, grass: 460 }); const tree = streamTree(CENTRE + 0.4, -1.5, { scale: P2() ? 0.62 : 0.66 }), wires = fiveBooksOfStrings(CENTRE, { shown: 0.4 }), step = P2() ? 1.02 : 1.36, spot = index => CENTRE + 0.4 + index * step; tree.grow(4, 0.001);
  const player = (kind, garb, index, z, size = 1) => { const person = people([[kind, spot(index), z, garb, size]])[0]; person.a.mesh.visible = false; return person; };
  const horn = player('priest', 'linen', -2.6, -0.5), david = cast('大衛', spot(-1.6), { z: -0.7 }), drum = player('maid', 'rose', -0.6, -0.4), dancer = player('youth', 'moss', 0.4, -0.7), lyre = player('levite', 'sky', 1.4, -0.4), pipe = player('mother', 'teal', 2.4, -0.7), cymbal = cast('亞薩', spot(3.4), { z: -0.5 }); [david, cymbal].forEach(person => { person.a.mesh.visible = false; });
  await arrive(CENTRE, '回到溪水旁的那棵樹下');
  let plucked = 0; const enter = (person, sound, notes) => { person.a.mesh.visible = true; person.face('up'); glint(person.p.x, 1.4, -0.2, '#ffe2a0', 20); play(sound); tune(notes); for (let i = 0; i < 18; i++) later(i * 0.03, () => { wires.pluck(plucked % 150); plucked += 1; }); };
  await tell(3, 3, { '用角聲': () => { enter(horn, 'horn', [0, 4]); holding(horn, 'shofar', { dx: 0.36, dy: 1, scale: 0.6 }); }, '鼓瑟彈琴': () => { enter(david, 'harp', [0, 2, 4, 5]); david.face('harp'); harpNotes(david); } }, { hold: 1 });
  await tell(4, 4, { '擊鼓跳舞': () => { enter(drum, 'drum', [2, 4]); holding(drum, 'timbrel', { dx: 0.4, dy: 0.9, scale: 0.56 }); later(0.4, () => { enter(dancer, 'step', [4, 5]); dance([drum, dancer], 0.22); }); }, '絲弦的樂器': () => { enter(lyre, 'harp', [4, 7]); holding(lyre, 'lyre', { dx: 0.36, dy: 0.7, scale: 0.6 }); }, '簫的聲音': () => { enter(pipe, 'flute', [7, 9]); holding(pipe, 'reedpipe', { dx: 0.36, dy: 0.9, scale: 0.6 }); } }, { hold: 1 });
  const clash = () => { play('cymbal'); glint(cymbal.p.x, 2, -0.2, '#fff4c8', 40); bg(wires.sweepAll(1.2)); };
  await tell(5, 5, { '大響的鈸': () => { enter(cymbal, 'cymbal', [9]); holding(cymbal, 'cymbals', { dx: 0.3, dy: 0.9, scale: 0.6 }); clash(); }, '高聲的鈸': () => { clash(); bg(wires.show(1, 1.4)); } }, { hold: 1 });
  const band = [horn, david, drum, dancer, lyre, pipe, cymbal], beasts = (P2() ? [['lion', -3.6, -1.3], ['sheep', 3.2, -1.2], ['deer', 4.6, -1.5]] : [['lion', -5.4, -1.2], ['donkey', -7.4, -1.5], ['sheep', 6.4, -0.9], ['deer', 7.8, -1.4], ['rabbit', 9.2, -0.8]]);
  await tell(6, 6, { '凡有氣息的': () => { beasts.forEach(([kind, dx, z], index) => later(index * 0.25, () => { const beast = new Beast(kind, CENTRE + dx, z, { s: 0.74, flip: dx > 0 }); beast.t = 999; glint(beast.p.x, 1.2, z + 0.2, '#ffe2a0', 10); })); flock('dove', 10, { y: 8, z: -8 }); play('bird'); play('horn'); cheer(band, CENTRE); bg(wires.show(1, 2)); }, '讚美耶和華！': () => { cheer(band, CENTRE); play('horn'); play('cymbal'); play('drum'); play('light'); bg(wires.sweepAll(3)); for (let i = 0; i < 150; i++) later(i * 0.022, () => wires.pluck(i)); [0, 2, 4, 5, 7, 9, 7, 9, 11].forEach((note, index) => later(index * 0.3, () => tune([note]))); [0, 1.4, 2.8].forEach(delay => later(delay, () => petals(30, CENTRE, 20))); later(2, () => flock('dove', 10, { y: 7, z: -7 })); later(3.4, () => { play('horn'); for (let i = 0; i < 150; i++) wires.pluck(i, 0.8); }); later(5, () => { skyTo('dawn', 5); sunrise(6); play('light'); }); } }, { hold: 9, endHold: 9 }); await close(2.6);
}

export const SCENES = [praiseHimInHisSanctuary, letEverythingThatHasBreath];
