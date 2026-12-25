// 詩篇第一百零二篇（困苦人發昏的時候）：我像房頂上孤單的麻雀；惟有你永不改變
import { Actor, P2, bg, flock, glint, later, people, petals, play, room, tween } from './kit.js';
import { stirDust, zionAfar } from './psalmland.js';
import { poses, skyTo, tears, tune } from './psalmthings.js';
import { orbOfLight, prisonCell } from './psalmstories.js';
import { glide, skyCurtain } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { bonfire, home } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { palaceRoof } from './citadel.js';
import { ivoryHouse } from './temple.js';
import { quake, smokeColumn } from './battle.js';

const CENTRE = 10.4;

async function myDaysVanishLikeSmoke() {
  // 一個人的屋裡，火快滅了，煙往上散；桌上的餅沒有動
  home({ hemiI: 0.62, keyI: 0.5 }, { centre: CENTRE, table: true, family: false, mood: 'grief', door: 22, lamps: [] }); const man = people([['father', CENTRE - (P2() ? 1.2 : 1.8), -0.8, 'sack']])[0], embers = bonfire(CENTRE + (P2() ? 1.6 : 2.6), -1.2, 0.5), smoke = smokeColumn(CENTRE + (P2() ? 1.6 : 2.6), -1.4, { y: 1.4, rate: 24, height: 1.6, size: 0.14, strength: 0.5 }); man.face('sit'); await arrive(CENTRE, '走進只有一個人的屋子');
  await tell(1, 2, { '（困苦人發昏': 'harp', '求你聽我的禱告': () => { man.face('pray'); play('breath'); }, '達到你面前': 'chime', '在急難的日子': 'low', '不要向我掩面': () => { man.face('up'); play('harp'); }, '快快應允我': 'heart' }, { hold: 0.8 });
  await tell(3, 5, { '如煙雲消滅': () => { smoke.k = 1.2; bg(tween(3, t => { embers.k = 1 - t * 0.8; })); play('wind'); }, '如火把燒著': () => { man.face('glum'); play('crackle'); }, '如草枯乾': () => { man.face('sit'); play('low'); }, '忘記吃飯': 'breath', '唉哼的聲音': () => { man.face('bow'); tears(man, 4, 5); play('low'); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function likeALonelySparrow() {
  // 曠野的鵜鶘、荒場的鴞鳥、房頂上的麻雀：三個地方，都只有自己一個
  openGround({ ...SKY.dusk, stars: 0.2, place: 'nod' }, { mood: 'grief', hill: 0.8, grass: 60, trees: [[-10, -6, 'rock:1'], [29, -6, 'broomtree']], sun: null }); const pelican = new Actor('pelican', CENTRE, -1, { scale: 0.9 }); await arrive(CENTRE, '走到曠野');
  await tell(6, 6, { '曠野的鵜鶘': () => { play('bird'); bg(tween(1.6, t => { pelican.mesh.rotation.z = Math.sin(t * 9) * 0.05; })); }, '荒場的鴞鳥': () => { skyTo('night', 1.8, { stars: 0.8 }); const ruin = new Actor('ruin', CENTRE + (P2() ? 2.6 : 4), -2.4, { scale: 0.8, birth: 0.001 }), owl = new Actor('owl', CENTRE + (P2() ? 2.4 : 3.6), -1.2, { scale: 0.8, birth: 0.001 }); bg(ruin.birth(1)); later(0.6, () => bg(owl.birth(0.6))); play('wind'); play('low'); } }, { hold: 1.6 });
  const roof = await changeScene(() => { palaceRoof({ ...SKY.night, stars: 1 }, { centre: CENTRE, mood: 'grief', lamps: P2() ? 36 : 70, moon: [-0.12, P2() ? 0.36 : 0.24] }); const man = people([['father', CENTRE - (P2() ? 1 : 1.6), -0.7, 'sack']])[0], bird = new Actor('sparrow', CENTRE + (P2() ? 1.2 : 1.8), -2.4, { y: 2.7, scale: 1.4, sink: 0, shadow: false }); bird.u.uLit.value = 0.4; man.face('sit'); standBy(CENTRE); return { man, bird }; });
  await tell(7, 9, { '我警醒不睡': () => { roof.man.face('up'); play('star'); }, '孤單的麻雀': () => { play('bird'); bg(tween(2, t => { roof.bird.p.y = 2.7 + Math.abs(Math.sin(t * 9)) * 0.14; })); roof.man.face('side'); }, '終日辱罵我': () => { play('say3'); roof.man.face('glum'); }, '如同吃飯': 'low', '與眼淚攙雜': () => { tears(roof.man, 5, 6); play('breath'); } }, { hold: 1.2 });
  await tell(10, 11, { '又把我摔下去': () => { roof.man.face('bow'); play('thud'); }, '如日影偏斜': () => { skyTo('ember', 2.4, { stars: 0.2 }); play('wind'); }, '如草枯乾': () => { roof.man.face('sit'); play('low'); bg(glide('sparrow:1', [roof.bird.p.x, 2.7, -2.4], [CENTRE + 10, 7, -5], { seconds: 3, scale: 0.9 }).done); roof.bird.mesh.visible = false; } }, { hold: 1.8, endHold: 1 }); await close();
}

async function herStonesAreDear() {
  // 倒了的牆邊，有人蹲下來撫摸石頭；天慢慢亮了，牆一塊一塊立回去
  openGround({ ...SKY.night, stars: 0.6, place: 'moriah' }, { mood: 'hold', hill: 0.9, grass: 360, flowers: 0.3, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const walls = (P2() ? [-3.3, 3.3] : [-9.4, -3.3, 3.3, 9.4]).map(dx => new Actor('rubblewall', CENTRE + dx, -3.4, { scale: 1 })), stones = (P2() ? [-2.4, -0.4, 1.8] : [-4.6, -2.4, 0.2, 2.6, 4.8]).map((dx, index) => new Actor('hallstone', CENTRE + dx, -1.6 - index % 2 * 0.3, { scale: 0.32 })), lovers = people((P2() ? [-1.6, 0.8] : [-3.4, -1, 1.4]).map((dx, index) => [['widow', 'elder', 'father'][index], CENTRE + dx, -0.7, ['sack', 'wool', 'ochre'][index]])), light = heaven(CENTRE, { z: -4, rest: 0.001, width: 1.5 }); poses(lovers, 'glum'); await arrive(CENTRE, '走到倒了的牆邊');
  await tell(12, 14, { '必存到永遠': () => { play('star'); poses(lovers, 'up'); }, '起來憐恤錫安': () => { skyTo('dawn', 5); bg(light.to(0.5, 2)); play('light'); }, '日期已經到了': 'horn', '喜悅她的石頭': () => { poses(lovers, 'bow'); stones.forEach((stone, index) => later(index * 0.2, () => glint(stone.p.x, 1.2, -1.2, '#ffe2a0', 12))); play('heart'); }, '可憐她的塵土': () => { stirDust(CENTRE, 16, 5); play('breath'); } }, { hold: 1 });
  await tell(15, 17, { '敬畏你的榮耀': 'horn', '建造了錫安': () => { stones.forEach((stone, index) => { const from = [stone.p.x, stone.p.y, stone.p.z]; later(index * 0.4, () => { bg(tween(1.4, t => { stone.p.set(from[0], from[1] + Math.sin(t * Math.PI) * 1.4 + t * 1.6, from[2] + (-3.3 - from[2]) * t); }).then(() => play('thud'))); }); }); later(2.4, () => { [...walls, ...stones].forEach(part => { part.mesh.visible = false; }); zionAfar(CENTRE, -11, { y: 0.9, scale: P2() ? 0.6 : 0.8 }).shine(2); play('chime'); }); }, '垂聽窮人': () => { poses(lovers, 'pray'); bg(light.to(1, 2)); play('heart'); tune([0, 2, 4, 7]); } }, { hold: 2, endHold: 1 }); await close();
}

async function writtenForAGenerationToCome() {
  // 書記把歎息記在卷上；高處的光往下照，照進牢房，門開了；後來的人讀到這一卷
  ivoryHouse({ centre: CENTRE, throne: CENTRE + 40, mood: 'still', dim: true }); const scribe = people([['scribe', CENTRE - (P2() ? 1 : 1.6), -0.8, 'azure']])[0], desk = new Actor('writingtable', CENTRE + (P2() ? 0.6 : 0.4), -1, { scale: 0.8 }), light = heaven(CENTRE, { z: -2.4, rest: 0.001, width: 0.9 }); scribe.face('side'); await arrive(CENTRE, '走到書記的桌邊');
  await tell(18, 18, { '後代的人記下': () => { play('scribble'); for (let i = 0; i < 6; i++) later(i * 0.4, () => glint(desk.p.x, 1.7, -0.7, '#ffe8b0', 5)); }, '要讚美耶和華': () => { bg(light.to(0.6, 2)); play('light'); play('chime'); } }, { hold: 1.4 });
  const cell = await changeScene(() => { const room = prisonCell(CENTRE, { light: 0.7 }), captives = people((P2() ? [-1.8, -0.4, 1] : [-3, -1.2, 0.6]).map((dx, index) => [['father', 'youth', 'elder'][index], CENTRE + dx, -0.9, ['sack', 'ash', 'dim'][index]])); poses(captives, 'sit'); standBy(CENTRE); return { room, captives }; });
  await tell(19, 20, { '至高的聖所': 'star', '從天向地': () => { const beam = heaven(CENTRE - 0.4, { z: -2, rest: 0.001, width: 1.2 }); bg(beam.to(0.9, 2)); play('light'); bg(tween(2, t => { cell.room.window.k = 1 + t; })); }, '被囚之人': () => { poses(cell.captives, 'up'); play('breath'); }, '釋放將要死的人': () => { const door = cell.room.door, from = door.p.x; bg(tween(1.4, t => { door.p.x = from + t * 2.4; })); play('creak'); later(0.6, () => { cell.captives.forEach((person, index) => later(index * 0.3, () => bg(walkTo(person, CENTRE + 14, -0.7)))); play('step'); }); } }, { hold: 2.6 });
  const gathering = await changeScene(() => { openGround({ ...SKY.morning, place: 'salem' }, { mood: 'psalm', hill: 0.9, grass: 620, flowers: 0.8, trees: P2() ? [[-10, -6, 'olive'], [29, -6, 'cypress']] : [[-1, -6, 'olive'], [22, -6, 'cypress']] }); const crowd = people((P2() ? [-2.6, -1.3, 0, 1.3, 2.6] : [-4, -2.7, -1.4, 0, 1.4, 2.8, 4.2]).map((dx, index) => [['father', 'egyptw', 'scribe', 'mother', 'merchant', 'youth', 'cushite'][index], CENTRE + dx, -0.8, ['ochre', 'linen', 'azure', 'teal', 'plum', 'moss', 'saffron'][index]])); holding(crowd[2], 'openscroll', { dx: 0, dy: 0.7, scale: 0.16 }); poses(crowd, 'up'); standBy(CENTRE); return crowd; });
  await tell(21, 22, { '傳揚耶和華的名': () => { play('horn'); cheer(gathering, CENTRE); }, '傳揚讚美他': () => { tune([0, 2, 4, 5]); }, '萬民和列國': () => { petals(22, CENTRE, 16); play('drum'); tune([4, 7, 9]); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function youRemainTheSame() {
  // 天像一件舊外衣，慢慢捲起來、換上新的；星光沒有變；最後是孩子們站在同一道光裡
  openGround({ ...SKY.dusk, stars: 0.5, place: 'ridge' }, { mood: 'still', hill: 1, grass: 460, trees: [[-10, -6, 'olive'], [29, -6, 'cypress']], sun: null }); const man = people([['father', CENTRE - (P2() ? 1.2 : 1.8), -0.7, 'sack']])[0], star = orbOfLight(CENTRE + (P2() ? 0.6 : 1), P2() ? 9.4 : 7.4, -9, { colour: 'gold', size: 0.8 }), sky1 = skyCurtain(CENTRE, { z: -13, colour: '#7c6484', edge: '#c8a890', power: 0.7 }), sky2 = skyCurtain(CENTRE, { z: -13.2, colour: '#7cb4f0', edge: '#fff4c8', power: 0.6 }), light = heaven(CENTRE, { z: -4, rest: 0.001, width: 1.4 }); man.face('glum'); sky1.uniforms.spread.value = 1; await arrive(CENTRE, '走到山脊上的人旁邊', { up: [5, 4.1], reach: [6.6, 11.6, 10] });
  await tell(23, 24, { '中道衰弱': () => { man.face('sit'); play('low'); }, '使我中年去世': () => { man.face('pray'); play('harp'); }, '世世無窮': () => { bg(star.show(1.4)); play('star'); man.face('up'); } }, { hold: 1 });
  await tell(25, 27, { '立了地的根基': () => { quake(0.06, 1); play('thud'); }, '你手所造的': 'chime', '漸漸舊了': () => { bg(tween(3, t => { sky1.uniforms.colour.value.setRGB(0.49 - t * 0.2, 0.39 - t * 0.16, 0.5 - t * 0.24); })); play('wind'); }, '如裡衣更換': () => { bg(sky1.open(0, 2.4)); bg(sky2.open(1, 3)); play('wind'); play('light'); }, '永不改變': () => { star.burst(60); play('horn'); }, '沒有窮盡': () => { tune([0, 4, 7, 12]); skyTo('dawn', 4); } }, { hold: 2 });
  const heirs = people((P2() ? [0.2, 1.3, 2.4] : [0.4, 1.7, 3, 4.3]).map((dx, index) => [['boy', 'girl', 'youth', 'maid'][index], CENTRE + 12 + dx, -0.7, ['clay', 'rose', 'moss', 'teal'][index], index < 2 ? 0.74 : 1]), { sp: 3.4 });
  await tell(28, 28, { '子孫要長存': () => { heirs.forEach(person => bg(walkTo(person, person.p.x - 12, person.p.z).then(() => person.face('up')))); play('step'); bg(light.to(1, 2)); play('light'); }, '堅立在你面前': () => { man.face('up'); cheer([man, ...heirs], CENTRE); flock('dove', 6, { y: 8, z: -8 }); petals(24, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [myDaysVanishLikeSmoke, likeALonelySparrow, herStonesAreDear, writtenForAGenerationToCome, youRemainTheSame];
