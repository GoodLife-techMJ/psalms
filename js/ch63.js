// 詩篇第六十三篇：在乾旱疲乏無水之地，我渴想你
import { Actor, P2, bg, flock, glint, later, petals, play, vanish } from './kit.js';
import { stirDust, sunrise } from './psalmland.js';
import { lineUp, moonPhases, poses, shades, sitOn, skyTo, tune } from './psalmthings.js';
import { wingsOfLight } from './psalmstage.js';
import { israelites } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { bonfire } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { quake } from './battle.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function aDryAndWearyLand() {
  // 太陽很大，地上一條一條的裂縫；想起聖所裡的光，腳邊冒出一點綠
  openGround({ ...SKY.scorch, place: 'nod' }, { mood: 'strings', hill: 0.8, grass: 40, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']] }); const cracks = (P2() ? [[-2.6, 0.9], [2.2, 1.1]] : [[-5, 0.8], [-1.6, 1.1], [3.6, 0.7], [6.4, 1.1]]).map(([dx, z]) => new Actor('groundcrack', CENTRE + dx, z, { y: 0.6, scale: 0.3, shadow: false })), man = cast('逃難的大衛', CENTRE - 0.4, { z: -0.7 }), skin = new Actor('wineskin', CENTRE + 0.8, 0, { scale: 0.5 }), light = heaven(CENTRE, { z: -2.4, rest: 0.001, width: 0.8 }); void cracks; skin.mesh.rotation.z = 1.2; man.face('glum'); await arrive(CENTRE, '走到曠野裡的大衛身邊');
  await tell(1, 1, { '在猶大曠野': 'wind', '切切地尋求你': () => { man.face('up'); play('heart'); }, '無水之地': () => { stirDust(CENTRE, 20, 9); play('wind'); }, '我渴想你': () => { man.face('pray'); play('harp'); } }, { hold: 1.2 });
  const court = await changeScene(() => { const yard = sanctuary({ ...SKY.gold, place: 'salem' }, { centre: CENTRE, altarX: CENTRE + (P2() ? 3 : 5), priests: 2, mood: 'light' }), person = cast('大衛', CENTRE - 0.6, { z: -0.7 }); person.face('up'); standBy(CENTRE); return { yard, person }; }, { tint: '#fff2d0' });
  await tell(2, 2, { '曾如此瞻仰你': () => { bg(court.yard.glory.to(1.1, 2)); play('light'); }, '你的榮耀': () => { court.person.face('pray'); tune([0, 4, 7]); } }, { hold: 1.4 });
  const field = await changeScene(() => { openGround({ ...SKY.dusk, stars: 0.1, place: 'nod' }, { mood: 'psalm', hill: 0.8, grass: 60, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']] }); const person = cast('逃難的大衛', CENTRE, { z: -0.7 }), glory = heaven(CENTRE, { z: -2, rest: 0.4, width: 0.8 }); person.face('up'); standBy(CENTRE); return { person, glory }; });
  await tell(3, 4, { '比生命更好': () => { bg(field.glory.to(0.8, 2)); play('light'); for (let i = 0; i < (P2() ? 8 : 14); i++) later(i * 0.14, () => { const x = CENTRE + (i % 2 ? 1 : -1) * (0.9 + Math.floor(i / 2) * 0.7), bloom = new Actor('fieldflower', x, -0.4 - i % 3 * 0.4, { scale: 0.56, shadow: false, birth: 0.001 }); bg(bloom.birth(0.6)); play('pop'); }); }, '頌讚你': () => { tune([0, 2, 4, 5]); }, '奉你的名舉手': () => { field.person.face('pray'); petals(18, CENTRE, 12); play('chime'); } }, { hold: 1.8, endHold: 3.4 }); await close();
}

async function inTheNightWatches() {
  // 露天的鋪蓋，星星一更一更轉過去；翅膀的蔭下
  openGround({ ...SKY.deepnight, stars: 1.2, place: 'judea' }, { mood: 'still', hill: 1, grass: 160, trees: [[-10, -6, 'broomtree'], [29, -6, 'rock:1']] }); const mat = new Actor('cot', CENTRE, -1.4, { scale: 0.74 }), man = cast('逃難的大衛', CENTRE, { z: -1.2 }), moon = moonPhases(CENTRE + (P2() ? 1.8 : 5), P2() ? 9.4 : 7.4); bonfire(CENTRE - (P2() ? 2.4 : 3.4), -1, 0.6); sitOn(man, mat); await arrive(CENTRE, '走到夜裡的營火旁邊', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(5, 6, { '在床上記念你': () => { play('harp'); }, '在夜更的時候': () => { play('star'); bg(moon.pass(1, 0.3)); }, '飽足了骨髓肥油': 'heart', '讚美你': () => { man.face('harp'); tune([0, 2, 4, 2, 0]); } }, { hold: 1 });
  await tell(7, 8, { '翅膀的蔭下歡呼': () => { wingsOfLight(CENTRE, -1.6, { wide: P2() ? 3.4 : 5, high: P2() ? 5.2 : 4.8 }); play('light'); }, '緊緊地跟隨你': () => { play('heart'); }, '你的右手扶持我': () => { glint(CENTRE, 2.4, -0.9, '#ffe2a0', 34); tune([4, 7, 9]); play('chime'); } }, { hold: 2, endHold: 4 }); await close();
}

async function theKingShallRejoice() {
  // 尋索性命的影子散去；王在晨光裡歡喜
  openGround({ ...SKY.dusk, stars: 0.2, place: 'ephrath' }, { mood: 'war', hill: 0.9, grass: 420, trees: [[-10, -6, 'olive'], [29, -6, 'olive']], sun: null }); const seekers = shades(Array.from({ length: P2() ? 4 : 6 }, (_, index) => [['officer', 'soldier', 'scoundrel'][index % 3], CENTRE + (P2() ? 1.4 : 1.8) + index * (P2() ? 0.9 : 1.2), -1.4 - index % 2 * 0.4, 'iron'])), king = cast('大衛王', CENTRE - (P2() ? 1.4 : 2), { z: -0.7 }), folk = israelites(P2() ? 4 : 7, CENTRE + 14, { z: -1.3, spacing: 1.1, speed: 3.4 }); poses(seekers, 'side', () => true); king.face('down'); await arrive(CENTRE, '走到王的身邊');
  await tell(9, 10, { '尋索要滅我命': 'drum', '往地底下去': () => { poses(seekers, 'bow'); play('rumble'); quake(0.12, 1.4); }, '被刀劍所殺': () => { play('low'); }, '被野狗所吃': () => { bg(Promise.all([...seekers].map(person => vanish(person, 2.6)))); play('wind'); } }, { hold: 1 });
  await tell(11, 11, { '但是王必因': () => { skyTo('morning', 3); sunrise(4); king.face('up'); play('horn'); lineUp(folk, CENTRE + (P2() ? 1.2 : 1.8), P2() ? 0.94 : 1.2); }, '必要誇口': () => { cheer(folk, CENTRE); play('drum'); tune([0, 2, 4, 5, 7, 9]); }, '說謊之人的口': 'low', '必被塞住': () => { flock('dove', 6, { y: 7, z: -8 }); petals(28, CENTRE, 16); tune([7, 9, 12]); } }, { hold: 1.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [aDryAndWearyLand, inTheNightWatches, theKingShallRejoice];
