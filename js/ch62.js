// 詩篇第六十二篇：我的心默默無聲，專等候上帝；放在天平裡就必浮起
import { Actor, P2, bg, glint, later, lerp, people, petals, play, tween, vanish } from './kit.js';
import { chaffWind, stirDust, way } from './psalmland.js';
import { heightOf, highRock, poses, shades, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function leaningWall() {
  // 一個人安靜坐在磐石旁；另一群人推一道歪斜的牆
  openGround({ ...SKY.mist, place: 'south' }, { mood: 'still', hill: 0.9, grass: 420, trees: [[-10, -6, 'olive'], [29, -6, 'olive']], sun: null }); const wall = new Actor('leaningwall', CENTRE + (P2() ? 1.6 : 2.8), -1.6, { scale: P2() ? 0.6 : 0.72 }), man = cast('大衛', CENTRE - (P2() ? 2 : 3), { z: -0.7 }), rock = highRock(CENTRE - (P2() ? 2.2 : 3.4), -2.8, { scale: P2() ? 0.46 : 0.58 }), pushers = shades([['officer', CENTRE + (P2() ? 3.7 : 5.6), -1, 'iron'], ['counsellor', CENTRE + (P2() ? 4.5 : 6.8), -1.3, 'plum']], { hidden: true, colour: '#8c84a4' }); void rock; man.face('sit'); await arrive(CENTRE, '走到安靜等候的人身邊');
  await tell(1, 2, { '照耶杜頓的作法': 'harp', '默默無聲': () => { play('breath'); }, '從他而來': () => { man.face('up'); play('light'); }, '是我的磐石': () => { glint(man.p.x, 2.6, -2.2, '#ffe2a0', 24); play('chime'); }, '必不很動搖': 'heart' }, { hold: 1 });
  await tell(3, 3, { '攻擊一人': () => { pushers.appear(0.8); poses(pushers, 'side', () => true); play('drum'); }, '歪斜的牆': () => { bg(tween(1.6, t => { wall.mesh.rotation.z = t * 0.12; })); play('creak'); stirDust(wall.p.x, 16, 3); }, '將倒的壁': () => { bg(tween(1, t => { wall.mesh.rotation.z = 0.12 + t * t * 1.2; wall.p.y -= t * 0.02; }).then(() => { play('crash'); quake(0.2, 1.2); stirDust(wall.p.x - 1, 40, 5); })); } }, { hold: 1.6 });
  await tell(4, 4, { '彼此商議': () => { pushers[0].face('side'); play('say3'); }, '從他的尊位': 'low', '口雖祝福': 'say4', '心卻咒詛': () => { play('say5'); man.face('sit'); } }, { hold: 1, endHold: 1 }); await close();
}

async function pourOutYourHeart() {
  // 眾民把水瓶裡的水倒在地上，流成一條亮的小河
  openGround({ ...SKY.dawn, place: 'upland' }, { mood: 'psalm', hill: 0.9, grass: 560, flowers: 0.5, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const rock = highRock(CENTRE, -3.6, { scale: P2() ? 0.62 : 0.86 }), man = cast('大衛', CENTRE, { z: -1.4 }), light = heaven(CENTRE, { z: -4, rest: 0.2, width: 0.9 }), folk = people((P2() ? [-2.8, -1.5, 1.5, 2.8] : [-5, -3.4, -1.8, 1.8, 3.4, 5]).map((dx, index) => [['mother', 'elder', 'youth', 'widow', 'father', 'woman'][index], CENTRE + dx, -0.6 - index % 2 * 0.3, ['teal', 'wool', 'moss', 'dim', 'ochre', 'rose'][index]])), jars = folk.map(person => holding(person, 'waterjug', { dx: 0.3, dy: 0.5, scale: 0.56 })), stream = way(t => [CENTRE - (P2() ? 5 : 9) + t * (P2() ? 10 : 18), 0.4 + Math.sin(t * 7) * 0.24], { wide: 0.8, shown: 0, colour: '#3c88b8', gold: '#c0ecff' }); poses(folk, 'down'); man.face('sit'); await arrive(CENTRE, '走到磐石前面');
  await tell(5, 7, { '當默默無聲': 'breath', '我的盼望': () => { man.face('up'); bg(light.to(0.5, 2)); play('light'); }, '我必不動搖': () => { play('heart'); }, '我的榮耀': 'horn', '我力量的磐石': () => { glint(CENTRE, rock.top, -3.2, '#ffe2a0', 34); play('chime'); } });
  await tell(8, 8, { '時時倚靠他': () => { poses(folk, 'up'); play('harp'); }, '傾心吐意': () => { jars.forEach((jar, index) => later(index * 0.24, () => { bg(tween(1, t => { jar.mesh.rotation.z = -t * 2; })); glint(jar.p.x + 0.4, 0.9, 0, '#b8e8ff', 16); play('splash'); })); later(0.8, () => { bg(stream.unroll(1, 2.4)); bg(stream.lit(0.8, 2.4)); }); }, '是我們的避難所': () => { bg(light.to(1, 2)); poses(folk, 'pray'); tune([0, 2, 4, 5, 7]); petals(18, CENTRE, 14); } }, { hold: 2, endHold: 1 }); await close();
}

async function lighterThanBreath() {
  // 天平：上流人和下流人一起放上去，盤子反而往上浮
  openGround({ ...SKY.gold, place: 'haran' }, { mood: 'hold', hill: 0.7, grass: 420, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); const scale = P2() ? 0.66 : 0.8, scales = new Actor('balance:0', CENTRE, -2, { scale }), arm = 46 / 16 * scale, pair = shades([['reaper', CENTRE - (P2() ? 3.2 : 4.4), -0.8, 'coat'], ['prince', CENTRE - (P2() ? 4 : 5.6), -1.1, 'purple']], { colour: '#c8c0d4' }), feather = new Actor('goldheap:2', CENTRE + (P2() ? 3.2 : 4.6), -0.9, { scale: 0.7 }), light = heaven(CENTRE, { z: -3, rest: 0.1, width: 0.8 }), man = cast('大衛', CENTRE + (P2() ? 1.4 : 2), { z: -0.5 }); poses(pair, 'side'); man.face('side', true); await arrive(CENTRE, '走到天平旁邊');
  await tell(9, 9, { '真是虛空': () => { pair[0].face('up'); play('wind'); }, '也是虛假': () => { pair[1].face('up'); play('low'); }, '放在天平裡': () => { pair.forEach((person, index) => { person.a.mesh.scale.setScalar(0.6); const x = person.p.x, height = heightOf(person, person.p.y), y = person.p.y; bg(tween(1.4, t => { person.p.x = lerp(x, CENTRE - arm + (index - 0.5) * 0.5, t); person.p.z = lerp(-0.9, -1.7, t); height.y = lerp(y, 1.9, t); }).then(() => { scales.setArt('balance:2'); play('creak'); height.to(3, 1.2); })); }); }, '比空氣還輕': () => { chaffWind(CENTRE, { seconds: 3, rate: 40 }); play('wind'); pair.forEach(person => bg(vanish(person, 3))); } }, { hold: 1.8 });
  await tell(10, 10, { '不要仗勢欺人': 'horn', '財寶加增': () => { glint(feather.p.x, 1.2, -0.6, '#ffe08a', 20); play('chime'); }, '不要放在心上': () => { man.face('down'); play('heart'); } });
  await tell(11, 12, { '一次、兩次': () => { play('horn'); later(0.9, () => play('horn')); man.face('up'); }, '能力都屬乎': () => { bg(light.to(0.9, 2)); play('light'); bolt(CENTRE + (P2() ? 4 : 9), { z: -9 }); }, '慈愛也是屬乎你': () => { scales.setArt('balance:0'); petals(26, CENTRE, 16); tune([0, 2, 4, 7, 9]); }, '各人所行的': () => { man.face('pray'); play('chime'); } }, { hold: 1.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [leaningWall, pourOutYourHeart, lighterThanBreath];
