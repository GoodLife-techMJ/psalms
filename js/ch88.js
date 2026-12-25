// 詩篇第八十八篇：我晝夜在你面前呼籲；我早晨的禱告要達到你面前。這一篇沒有等到天亮，只有一盞燈一直亮著
import { Actor, P2, bg, glint, later, people, play, tween, vanish } from './kit.js';
import { way } from './psalmland.js';
import { heightOf, shades, skyTo, tears } from './psalmthings.js';
import { crackInGround } from './psalmstage.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast } from './actors.js';
import { openGround } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { lampFor } from './citadel.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function theLowestPit() {
  // 很深很深的地方，只有一盞小燈；水從暗處漫進來
  const deep = insideTheCave({ mouth: CENTRE + 12, x1: 32, mood: 'still', light: 0.5 }), man = cast('希幔', CENTRE, { z: -0.7 }), little = lampFor(man, { dx: -0.9, dy: 0, scale: 0.8, strength: 0.8 }), water = way(t => [CENTRE + (P2() ? 7 : 14) - t * (P2() ? 14 : 28), 0.5 + Math.sin(t * 7) * 0.24], { wide: 2, shown: 0, colour: '#1c3450', gold: '#6c9cc8' }); deep.day.k = 0.3; little.k = 1; man.face('sit'); await arrive(CENTRE, '走到很深的地方');
  await tell(1, 2, { '（可拉後裔的詩歌': 'harp', '拯救我的': () => { man.face('pray'); play('heart'); }, '晝夜在你面前呼籲': 'breath', '達到你面前': () => { glint(CENTRE - 0.9, 1.8, -0.3, '#ffd890', 12); man.face('up'); play('chime'); } }, { hold: 1 });
  await tell(3, 5, { '滿了患難': () => { man.face('glum'); play('low'); }, '下坑的人同列': 'heart', '如同無力': () => { man.face('sit'); play('breath'); }, '與你隔絕了': () => { bg(tween(3, t => { deep.day.k = 0.3 - t * 0.24; })); play('low'); play('wind'); } }, { hold: 1.4 });
  await tell(6, 7, { '極深的坑裡': 'rumble', '一切的波浪': () => { bg(water.unroll(1, 3)); bg(water.lit(0.3, 3)); play('splash'); play('bigsplash'); } }, { hold: 2, endHold: 3 }); await close();
}

async function friendsFarAway() {
  // 夜裡一道裂開的谷；朋友在另一邊背過臉走遠；這邊的人向天舉手
  openGround({ ...SKY.night, stars: 0.4, place: 'steppe' }, { mood: 'grief', hill: 0.9, grass: 160, trees: [[-10, -6, 'broomtree'], [29, -6, 'rock:1']] }); const man = cast('希幔', CENTRE - (P2() ? 1.4 : 2.2), { z: -0.7 }), little = lampFor(man, { dx: -0.9, dy: 0, scale: 0.8, strength: 0.7 }), crack = crackInGround(CENTRE + (P2() ? 0.6 : 0.8), -0.9), friends = people((P2() ? [2.2, 3.3] : [3.4, 4.6, 5.8]).map((dx, index) => [['father', 'elder', 'youth'][index], CENTRE + dx, -1.2 - index % 2 * 0.3, ['ochre', 'wool', 'moss'][index]]), { sp: 1 }); little.k = 1; friends.forEach(person => person.face('side', true)); man.face('side'); await arrive(CENTRE, '走到夜裡的人旁邊');
  await tell(8, 8, { '隔在遠處': () => { bg(crack.open(1.4)); play('crack'); quake(0.1, 1.2); }, '為他們所憎惡': () => { friends.forEach(person => person.face('side')); play('low'); }, '不得出來': () => { friends.forEach((person, index) => later(index * 0.3, () => bg(walkTo(person, person.p.x + 14, person.p.z)))); play('step'); man.face('glum'); } }, { hold: 1.8 });
  await tell(9, 10, { '困苦而乾癟': () => { tears(man, 5, 6); play('low'); }, '天天求告你': 'harp', '向你舉手': () => { man.face('up'); play('breath'); glint(man.p.x - 0.9, 1.6, -0.3, '#ffd890', 12); }, '給死人看嗎': 'wind', '起來稱讚你嗎': 'heart' }, { hold: 1.4 });
  await tell(11, 12, { '述說你的慈愛': () => { man.face('pray'); play('harp'); }, '述說你的信實': 'breath', '在幽暗裡': () => { skyTo('deepnight', 4, { stars: 0.24 }); play('low'); }, '忘記之地': 'wind' }, { hold: 2, endHold: 3 }); await close();
}

async function inTheMorningMyPrayer() {
  // 天還沒有亮，水圍在四面；他在一塊小小的磐石上，燈還是亮的
  const water = greatSea({ ...SKY.deepnight, stars: 0.3 }, { mood: 'still', near: -1.2, centre: CENTRE }); water.rise(0.24, 0.4); new Actor('rock:2', CENTRE + 0.3, -1.75, { y: 0.3, scale: 1.5, sink: 0, shadow: false }); const man = cast('希幔', CENTRE, { z: -1.6 }), little = lampFor(man, { dx: 0.7, dy: 0, scale: 0.7, strength: 1 }), far = shades((P2() ? [-3.4, 3.6] : [-6.4, 6, 7.2]).map((dx, index) => [['father', 'elder', 'youth'][index], CENTRE + dx, -0.6, ['ochre', 'wool', 'moss'][index]]), { colour: '#4c5068' }); little.k = 1; heightOf(man, 1.7); man.face('pray'); await arrive(CENTRE, '走到水邊的燈旁邊', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(13, 14, { '我呼求你': 'harp', '早晨的禱告': () => { man.face('up'); glint(man.p.x + 0.7, 2.3, -1.4, '#ffd890', 16); play('chime'); }, '為何丟棄我': () => { man.face('glum'); play('low'); }, '掩面不顧我': 'breath' }, { hold: 1.4 });
  await tell(15, 17, { '自幼受苦': 'heart', '受你的驚恐': () => { water.rise(0.6, 3); play('wind'); }, '漫過我身': () => { play('bigsplash'); man.face('bow'); }, '如水環繞我': () => { water.rise(0.8, 2); play('splash'); play('low'); } }, { hold: 1.6 });
  await tell(18, 18, { '良朋密友': () => { bg(Promise.all([...far].map(person => vanish(person, 2.6)))); play('wind'); water.rise(0.14, 5); }, '進入黑暗裡': () => { man.face('sit'); bg(tween(3, t => { little.k = 1 + t * 0.5; })); play('breath'); later(2.4, () => { man.face('pray'); play('harp'); glint(man.p.x + 0.7, 2.3, -1.4, '#ffd890', 20); }); } }, { hold: 5, endHold: 5 }); await close(2.4);
}

export const SCENES = [theLowestPit, friendsFarAway, inTheMorningMyPrayer];
