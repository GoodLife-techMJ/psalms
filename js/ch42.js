// 詩篇第四十二篇：如鹿切慕溪水；從約旦地、從黑門嶺記念你
import { Actor, Beast, P2, bg, glint, later, petals, play, tween, vanish, waterfall } from './kit.js';
import { way } from './psalmland.js';
import { highRock, lineUp, poses, shades, skyTo, tears, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { cityGate } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { quake } from './battle.js';
import { pilgrims } from './sanctuary.js';

const CENTRE = 10.4;

async function asTheDeerPants() {
  // 先是乾的溪床，母鹿低頭找水；末了遠處的水一點一點流下來
  openGround({ ...SKY.dusk, stars: 0.1, place: 'wadi' }, { mood: 'strings', hill: 1.4, grass: 180, trees: [[-10, -6, 'broomtree'], [29, -6, 'broomtree']] }); const bed = way(t => [CENTRE - (P2() ? 7 : 13) + t * (P2() ? 14 : 26), -2.4 + Math.sin(t * 7) * 0.5], { wide: 1.7, colour: '#a08464', gold: '#6cc0ec' }), doe = new Beast('doe', CENTRE + (P2() ? 2.8 : 4.4), -1.4, { s: 0.94, sp: 1.1, flip: true }), man = cast('彈琴的', CENTRE - (P2() ? 1.6 : 2.4), { z: -0.7 }), mockers = shades([['scoundrel', CENTRE + (P2() ? 3 : 4.6), -1.9], ['officer', CENTRE + (P2() ? 4 : 5.9), -1.5], ['counsellor', CENTRE + (P2() ? 2 : 3.3), -2.2]], { hidden: true }); doe.t = 999; man.face('sit'); await arrive(CENTRE, '走到乾了的溪邊');
  await tell(1, 1, { '（可拉後裔的訓誨詩': 'harp', '我的心切慕你': () => { man.face('up'); play('heart'); }, '如鹿切慕溪水': () => { bg(doe.go(CENTRE + (P2() ? 0.6 : 1), -1.5, false)); play('step'); } }, { hold: 1.6 });
  await tell(2, 2, { '我的心渴想': () => { man.face('pray'); play('harp'); doe.t = 0; }, '幾時得朝見': () => { skyTo('ember', 3); play('low'); } });
  await tell(3, 3, { '以眼淚當飲食': () => { man.face('glum'); tears(man, 6, 12); }, '不住地對我說': () => { mockers.appear(0.9); poses(mockers, 'side', () => true); play('say3'); }, '在哪裡呢': () => { play('say5'); bg(doe.go(CENTRE - 14, -1.8, false)); } }, { hold: 1.2 });
  bg(bed.lit(0.6, 2.4)); play('splash'); man.face('up'); await tween(2.8, () => { }); await close();
}

async function iUsedToGoWithThem() {
  // 從前：與眾人同往，在金色的光裡上去守節
  const gate = cityGate({ ...SKY.gold }, { centre: CENTRE, elders: 0, extras: false, bench: 7.4, z: -5.2, mood: 'psalm' }), folk = pilgrims(P2() ? 6 : 10, CENTRE - (P2() ? 13 : 16), { z: -0.7, spacing: P2() ? 1.1 : 1.3 }), man = cast('彈琴的', CENTRE - (P2() ? 1.6 : 2.6), { z: -0.2 }), light = heaven(CENTRE, { z: -4.6, rest: 0.3, width: 0.9 }); void gate; man.face('up'); await arrive(CENTRE, '走到上去守節的路上');
  await tell(4, 4, { '與眾人同往': () => { lineUp(folk, CENTRE, P2() ? 1.2 : 1.6); play('step'); play('flute'); holding(man, 'lyre', { dx: 0.4, dy: 0.6, scale: 0.54 }); }, '歡呼稱讚': () => { play('drum'); tune([0, 2, 4, 5, 7]); petals(26, CENTRE, 16); }, '大家守節': () => { cheer(folk, CENTRE); light.pulse(1.2); }, '我追想這些事': () => { skyTo('dusk', 4, { stars: 0.3 }); bg(Promise.all(folk.map(person => vanish(person, 3)))); play('wind'); }, '極其悲傷': () => { man.face('glum'); play('low'); } }, { hold: 1.6 });
  await tell(5, 5, { '為何憂悶': () => { man.face('down'); play('heart'); }, '應當仰望': () => { man.face('up'); bg(light.to(0.9, 2)); play('light'); }, '我還要稱讚他': () => { tune([0, 2, 4, 7]); glint(man.p.x, 1.6, -0.2, '#ffe2a0', 24); } }, { endHold: 3.4 }); await close();
}

async function deepCallsToDeep() {
  // 黑門嶺下：瀑布從山上落下來，波浪漫過去；白天有慈愛，黑夜有歌
  openGround({ ...SKY.morning, place: 'dan' }, { mood: 'still', hill: 1.2, grass: 420, trees: [[-11, -6, 'oak'], [30, -6, 'oak']] }); const cliffs = [[-1, 1.05], [1, 1]].map(([side, scale]) => new Actor('hillrock', CENTRE + side * (P2() ? 4 : 6.6), -6.6, { scale: scale * (P2() ? 0.94 : 1.3), sink: 0.2 })), snow = new Actor('mountain:nebo', CENTRE, -15, { scale: P2() ? 0.8 : 1.3, shadow: false }); void cliffs; snow.mat.color.set('#dfe8f6'); const falls = (P2() ? [[-0.5, 2.1, 7.4]] : [[-1.6, 1.8, 6.4], [1.6, 2.2, 7.8]]).map(([dx, wide, high]) => { [[-0.42, 2, 0.72], [0.44, 3, 0.66]].forEach(([side, kind, size]) => new Actor('rock:' + kind, CENTRE + dx + side * wide, -6.1, { y: high - size * 1.1, scale: size * wide * 0.52, sink: 0, shadow: false })); return waterfall(CENTRE + dx, -6, wide, high); }), pool = way(t => [CENTRE - (P2() ? 7 : 14) + t * (P2() ? 14 : 28), -2.8 + Math.sin(t * 6) * 0.3], { wide: 2.6, colour: '#3478a8', gold: '#a8e4f8' }), man = cast('彈琴的', CENTRE - (P2() ? 1 : 1.4), { z: -0.6 }), lamp = heaven(CENTRE - 1, { z: -2, rest: 0.001, width: 0.5 }); man.face('glum'); await arrive(CENTRE, '走到瀑布前面', { up: [4.6, 3.6] });
  await tell(6, 6, { '憂悶': 'low', '從約旦地': () => { bg(pool.lit(0.4, 2)); play('splash'); }, '從黑門嶺': () => { man.face('up'); glint(CENTRE, 9, -13, '#ffffff', 30); play('chime'); }, '記念你': () => { man.face('pray'); play('harp'); } });
  await tell(7, 7, { '你的瀑布發聲': () => { falls.forEach((fall, index) => later(index * 0.4, () => bg(tween(1.6, t => { fall.u.k.value = t; }, t => t)))); play('rumble'); play('bigsplash'); }, '就與深淵響應': () => { quake(0.12, 2); play('low'); play('whale'); }, '波浪洪濤': () => { bg(pool.lit(0.9, 1)); play('bigsplash'); tremble([man], 0.1); for (let i = 0; i < 4; i++) later(i * 0.3, () => glint(CENTRE - 3 + i * 2, 1, -2, '#d8f4ff', 24)); }, '漫過我身': () => { man.face('bow'); play('splash'); } }, { hold: 1.8 });
  await tell(8, 8, { '白晝': () => { skyTo('noon', 2); bg(lamp.to(0.8, 2)); play('light'); man.face('up'); }, '黑夜': () => { skyTo('night', 3); play('star'); }, '歌頌禱告': () => { man.face('harp'); tune([0, 2, 4, 5, 7, 4]); } }, { hold: 2, endHold: 4.4 }); await close();
}

async function whyAreYouCastDown() {
  openGround({ ...SKY.dusk, stars: 0.2, place: 'ridge' }, { mood: 'strings', hill: 1, grass: 260, trees: [[-10, -6, 'olive'], [29, -6, 'cypress']] }); const rock = highRock(CENTRE - (P2() ? 2.4 : 3.6), -2.6, { scale: P2() ? 0.5 : 0.62, kind: 2 }), man = cast('彈琴的', CENTRE - (P2() ? 0.2 : 0.4), { z: -0.7 }), foes = shades([['officer', CENTRE + (P2() ? 2.2 : 3.2), -1.2], ['scoundrel', CENTRE + (P2() ? 3.2 : 4.5), -0.9], ['counsellor', CENTRE + (P2() ? 4.1 : 5.8), -1.4]]), light = heaven(CENTRE - 0.4, { z: -2, rest: 0.001, width: 0.6 }); poses(foes, 'side', () => true); man.face('glum'); await arrive(CENTRE, '走到磐石旁邊');
  await tell(9, 10, { '我的磐石說': () => { man.face('up', true); glint(rock.p.x, rock.top, -2.2, '#ffe2a0', 24); play('chime'); }, '忘記我呢': 'low', '仇敵的欺壓': () => { foes.forEach(foe => bg(walkTo(foe, foe.p.x - 0.7, foe.p.z, true))); play('drum'); }, '敵人辱罵我': 'say5', '打碎我的骨頭': () => { play('crack'); man.face('bow'); }, '在哪裡呢': 'say3' });
  await tell(11, 11, { '為何憂悶': () => { man.face('glum'); play('heart'); }, '應當仰望': () => { man.face('up'); bg(light.to(1, 2)); play('light'); skyTo('dawn', 4); }, '我還要稱讚他': () => { holding(man, 'lyre', { dx: 0.4, dy: 0.6, scale: 0.54 }); tune([0, 2, 4, 5, 7]); bg(Promise.all([...foes].map(foe => vanish(foe, 3)))); }, '我臉上的光榮': () => { glint(man.p.x, 2.2, -0.5, '#fff0b8', 34); play('chime'); } }, { hold: 1.4, endHold: 4.4 }); await close(1.8);
}

export const SCENES = [asTheDeerPants, iUsedToGoWithThem, deepCallsToDeep, whyAreYouCastDown];
