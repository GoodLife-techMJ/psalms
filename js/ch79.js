// 詩篇第七十九篇：願被囚之人的歎息達到你面前
import { Actor, P2, bg, fire, flock, flocks, glint, later, people, petals, play, tween } from './kit.js';
import { stirDust } from './psalmland.js';
import { poses, shades, skyTo, tears, tune } from './psalmthings.js';
import { orbOfLight, prisonCell } from './psalmstories.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { ruinedCourt } from './prophets.js';
import { quake, smokeColumn } from './battle.js';

const CENTRE = 10.4;

async function jerusalemInRuins() {
  // 荒堆和還沒有熄的煙；存留的人默默站著，鄰國的人在遠處譏笑
  ruinedCourt({ ...SKY.ash }, { centre: CENTRE }); const mourners = people((P2() ? [-1.6, -0.6, 0.6] : [-2.6, -1.4, -0.2, 1]).map((dx, index) => [['widow', 'elder', 'boy', 'mother'][index], CENTRE + dx, -0.7 - index % 2 * 0.2, ['sack', 'wool', 'ash', 'dim'][index], index === 2 ? 0.72 : 1])), mockers = shades((P2() ? [3, 4] : [4.4, 5.6, 6.8]).map((dx, index) => [['edomking', 'merchant', 'officer'][index], CENTRE + dx, -1.8 - index % 2 * 0.4, ['crimson', 'plum', 'iron'][index]]), { colour: '#6c647c', hidden: true }), smoke = [-1, 1].map(side => smokeColumn(CENTRE + side * (P2() ? 2.6 : 6), -6, { y: 1.4, rate: 22, height: 1.7, size: 0.26, strength: 0.9 })); poses(mourners, 'glum'); await arrive(CENTRE, '走到荒堆旁邊', { up: [4.4, 3.6] });
  await tell(1, 1, { '（亞薩的詩': 'harp', '你的產業': 'low', '污穢你的聖殿': () => { play('wind'); smoke.forEach(plume => { plume.k = 1.2; }); }, '變成荒堆': () => { quake(0.12, 1.6); play('crash'); stirDust(CENTRE, 40, 8); } }, { hold: 1 });
  await tell(2, 3, { '交與天空的飛鳥': () => { skyTo('dusk', 5); poses(mourners, 'bow'); play('low'); }, '流他們的血': 'heart', '無人葬埋': () => { tears(mourners[0], 6); play('breath'); } }, { hold: 1.8 });
  await tell(4, 4, { '鄰國的羞辱': () => { bg(mockers.appear(1)); play('say5'); }, '嗤笑譏刺': () => { poses(mockers, 'up'); play('say3'); poses(mourners, 'glum'); } }, { hold: 1.4, endHold: 3 }); await close();
}

async function howLongOLord() {
  // 破了的城牆外，一個人舉手問；遠處還在燒；直到夜深，一點光照在破口上
  openGround({ ...SKY.ember, place: 'drycanaan' }, { mood: 'grief', hill: 0.9, grass: 200, trees: [[-10, -6, 'olive'], [29, -6, 'broomtree']], sun: null }); (P2() ? [-3.3, 3.3] : [-9.4, -3.3, 3.3, 9.4]).forEach(dx => new Actor('rubblewall', CENTRE + dx, -3.4, { scale: 1 })); const blaze = (P2() ? [-3, 3.4] : [-8, -4.4, 4.8, 8.6]).map(dx => fire(CENTRE + dx, -5, 1.2, 1, 0.8)), man = cast('亞薩', CENTRE, { z: -0.7 }), beside = people([['widow', CENTRE - 1.3, -0.9, 'sack'], ['youth', CENTRE + 1.3, -0.9, 'ash']]), light = heaven(CENTRE, { z: -3, rest: 0.001, width: 1 }); poses(beside, 'glum'); man.face('up'); await arrive(CENTRE, '走到破了的城牆邊');
  await tell(5, 5, { '到幾時呢': () => { man.face('pray'); play('harp'); }, '動怒到永遠嗎': 'low', '如火焚燒嗎': () => { blaze.forEach(flame => { flame.k = 1.2; }); play('fire'); } }, { hold: 1 });
  await tell(6, 7, { '不認識你的外邦': 'thunder', '吞了雅各': () => { man.face('glum'); play('low'); }, '變為荒場': () => { play('wind'); stirDust(CENTRE, 30, 9); } });
  await tell(8, 9, { '先祖的罪孽': () => { poses([man, ...beside], 'bow'); play('low'); skyTo('night', 5, { stars: 0.8 }); blaze.forEach(flame => bg(tween(4, t => { flame.k = 1.2 - t * 0.9; }))); }, '快迎著我們': () => { bg(light.to(0.4, 2.4)); play('chime'); }, '極卑微的地步': 'heart', '求你因你名的榮耀': () => { poses([man, ...beside], 'pray'); bg(light.to(0.9, 2)); play('light'); play('horn'); }, '赦免我們的罪': () => { poses([man, ...beside], 'up'); tune([0, 2, 4]); } }, { hold: 1.8, endHold: 3 }); await close();
}

async function sighsOfThePrisoners() {
  // 牢房裡，一聲一聲的歎息變成小小的光，從窗口升上去；最後是草場的羊
  const cell = prisonCell(CENTRE), captives = people((P2() ? [-1.8, -0.4, 1.2] : [-3, -1.2, 0.6, 2.4]).map((dx, index) => [['father', 'elder', 'youth', 'man'][index], CENTRE + dx, -0.9 - index % 2 * 0.3, ['sack', 'dim', 'ash', 'clay'][index]])); poses(captives, 'sit'); captives.forEach(person => holding(person, 'fetters', { dx: 0.1, dy: 0.1, scale: 0.5 })); await arrive(CENTRE, '走到被囚的人中間');
  await tell(10, 10, { '在哪裡呢': 'say5', '在我們眼前': () => { poses(captives, 'glum'); play('low'); } }, { hold: 1 });
  await tell(11, 12, { '被囚之人的歎息': () => { captives.forEach((person, index) => later(index * 0.7, () => { const sigh = orbOfLight(person.p.x, 1.9, -0.6, { colour: ['blue', 'gold', 'blue', 'gold'][index], size: 0.3 }); play('breath'); bg(sigh.show(0.6)); later(0.6, () => bg(sigh.go(CENTRE, 5, 2.6).then(() => sigh.fade(0.6)))); })); }, '達到你面前': () => { bg(tween(3, t => { cell.window.k = 1 + t * 1.4; })); play('light'); play('chime'); }, '將要死的人': () => { poses(captives, 'pray'); play('heart'); }, '七倍歸到': 'thunder' }, { hold: 2 });
  const free = await changeScene(() => { openGround({ ...SKY.morning, place: 'pasture' }, { mood: 'psalm', hill: 0.9, grass: 760, flowers: 0.8, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); flocks(P2() ? 6 : 11, CENTRE + (P2() ? 0.6 : 1), -1.9, P2() ? 3 : 5.4, { d: 1.2 }); const folk = people((P2() ? [-2.4, -1.2, 0, 1.2, 2.4] : [-3.6, -2.2, -0.8, 0.8, 2.2, 3.6]).map((dx, index) => [['father', 'elder', 'youth', 'mother', 'girl', 'man'][index], CENTRE + dx, -0.6, ['ochre', 'wool', 'moss', 'teal', 'rose', 'clay'][index], index === 4 ? 0.74 : 1])); poses(folk, 'down'); standBy(CENTRE); return folk; });
  await tell(13, 13, { '草場的羊': 'sheep', '要稱謝你': () => { cheer(free, CENTRE); tune([0, 2, 4, 5, 7]); }, '讚美你的話': () => { flock('dove', 6, { y: 8, z: -8 }); petals(28, CENTRE, 18); glint(CENTRE, 3, -1, '#ffe2a0', 24); play('horn'); }, '直到萬代': 'chime' }, { hold: 1.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [jerusalemInRuins, howLongOLord, sighsOfThePrisoners];
