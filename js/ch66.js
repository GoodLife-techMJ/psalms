// 詩篇第六十六篇：我們經過水火，你卻使我們到豐富之地
import { Actor, Beast, P2, bg, cart, fire, flock, glint, later, people, petals, play, tween, wait } from './kit.js';
import { way } from './psalmland.js';
import { leaveTo, lineUp, poses, tune } from './psalmthings.js';
import { israelites, tremble } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { vineyard } from './land.js';
import { cheer, openGround } from './kingdom.js';
import { foundry } from './temple.js';
import { quake, smokeColumn } from './battle.js';
import { pilgrims, sanctuary } from './sanctuary.js';
import { assembly } from './gathering.js';

const CENTRE = 10.4;

async function shoutForJoyAllTheEarth() {
  // 各地的人站在山崗上，一個山頭接一個山頭地唱
  openGround({ ...SKY.glory, place: 'carmel' }, { mood: 'psalm', hill: 1.6, grass: 620, flowers: 0.7, trees: [[-10, -6, 'oak'], [29, -6, 'cypress']] }); const far = people((P2() ? [-3, -1.8, 1.8, 3] : [-7, -5.6, -4.2, 4.2, 5.6, 7]).map((dx, index) => [['egyptw', 'merchant', 'lady', 'cushite', 'father', 'youth'][index], CENTRE + dx, -4.4, ['linen', 'purple', 'lilac', 'saffron', 'ochre', 'moss'][index], 0.86])), near = israelites(P2() ? 5 : 7, CENTRE - (P2() ? 2.2 : 3.8), { z: -0.9, spacing: 1.2 }), light = heaven(CENTRE, { z: -5, rest: 0.2, width: 1.2 }); poses(near, 'down'); poses(far, 'down'); await arrive(CENTRE, '走到山崗上的人群裡');
  await tell(1, 2, { '（一篇詩歌': 'harp', '當向　神歡呼': () => { cheer(near, CENTRE); later(0.8, () => poses(far, 'up')); play('drum'); }, '他名的榮耀': () => { bg(light.to(0.9, 2)); play('light'); tune([0, 2, 4, 5, 7]); }, '讚美的言語': 'flute' });
  await tell(3, 4, { '何等可畏': () => { play('thunder'); poses(near, 'bow'); poses(far, 'bow'); }, '仇敵要投降你': 'horn', '全地要敬拜你': () => { poses(near, 'pray'); poses(far, 'pray'); }, '歌頌你的名': () => { poses(near, 'up'); poses(far, 'up'); petals(28, CENTRE, 18); tune([4, 7, 9, 12]); } }, { hold: 1, endHold: 1 }); await close();
}

async function throughTheRiverOnFoot() {
  // 海變成乾地；接著是約旦河，眾民踩著河床過去
  openGround({ ...SKY.dawn, place: 'seabed', hemiI: 1, keyI: 1 }, { mood: 'flood', hill: 0, grass: 0, flowers: 0, trees: [], sun: null }); new Actor('partedsea', CENTRE, -5, { scale: P2() ? 2.4 : 4.9, sink: 0.4, shadow: false }); [[-3, -1.8], [3.6, -2]].forEach(([dx, z], index) => new Actor('rock:' + (1 + index), CENTRE + dx * (P2() ? 0.7 : 1), z, { scale: 0.5 })); const folk = pilgrims(P2() ? 6 : 10, CENTRE - 14, { z: -0.7, spacing: 1.2, speed: 2.6 }); await arrive(CENTRE, '走到分開的海中間');
  await tell(5, 5, { '你們來看': () => { play('horn'); }, '是可畏的': () => { play('rumble'); quake(0.1, 1.6); } });
  await tell(6, 6, { '將海變成乾地': () => { lineUp(folk, CENTRE - 0.4, P2() ? 1.1 : 1.4, { then: 'side' }); play('step'); play('wind'); }, '步行過河': () => { leaveTo(folk, 6, 2); play('step'); play('splash'); }, '因他歡喜': () => { poses(folk, 'up'); play('drum'); tune([0, 2, 4, 5]); } }, { hold: 2 });
  await changeScene(() => { openGround({ ...SKY.morning, place: 'jordanbank' }, { mood: 'psalm', hill: 0.6, grass: 620, flowers: 0.4, trees: [[-10, -6, 'willow'], [29, -6, 'willow']] }); new Actor('monument', CENTRE + (P2() ? 1.6 : 2.4), -1.6, { scale: 0.8 }); const light = heaven(CENTRE, { z: -4, rest: 0.6, width: 1.2 }), crowd = israelites(P2() ? 5 : 8, CENTRE - (P2() ? 2.6 : 5), { z: -0.9, spacing: P2() ? 0.94 : 1.1 }); void light; poses(crowd, 'up'); standBy(CENTRE); });
  await tell(7, 7, { '權能治理萬民': 'horn', '鑒察列邦': () => { play('light'); play('star'); }, '不可自高': 'low' }, { hold: 1, endHold: 1 }); await close();
}

async function throughFireAndWater() {
  // 熬煉銀子的爐；背著重擔、經過水、經過火；最後到豐富之地
  foundry({ ...SKY.night, stars: 0.4 }, { mood: 'hold', centre: CENTRE }); const smith = people([['mason', CENTRE - 1.4, -1, 'clay']])[0], crucible = new Actor('silverbowl', CENTRE + 0.4, -0.7, { y: 1.1, scale: 0.8, sink: 0, shadow: false }); new Actor('rock:2', CENTRE + 0.4, -0.8, { scale: 0.6 }); smith.face('side'); await arrive(CENTRE, '走到煉銀的爐子旁邊');
  await tell(8, 9, { '你們當稱頌': 'harp', '讚美他的聲音': 'flute', '不叫我們的腳搖動': 'heart' });
  await tell(10, 10, { '曾試驗我們': () => { play('fire'); play('crackle'); }, '熬煉銀子一樣': () => { glint(crucible.p.x, 1.8, -0.4, '#e8f4ff', 44); crucible.u.uLit.value = 0.8; play('chime'); } }, { hold: 1.4 });
  const trial = await changeScene(() => { openGround({ ...SKY.ember, stars: 0.2, place: 'dust' }, { mood: 'war', hill: 0.8, grass: 40, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); const line = people((P2() ? [-1.8, -0.6, 0.6] : [-3, -1.6, -0.2, 1.2]).map((dx, index) => [['father', 'mother', 'youth', 'elder'][index], CENTRE + dx, -0.7 - index % 2 * 0.3, ['ochre', 'teal', 'moss', 'wool'][index]]), { sp: 1.2 }), packs = line.map(person => holding(person, 'bundle', { dx: -0.3, dy: 1.06, scale: 0.8 })), flames = (P2() ? [-3.4, 3.4] : [-7, -5, 5, 7]).map(dx => fire(CENTRE + dx, -2.6, 1, 1.5, 0)), water = way(t => [CENTRE - (P2() ? 7 : 14) + t * (P2() ? 14 : 28), 0.3 + Math.sin(t * 6) * 0.2], { wide: 1.4, shown: 0, colour: '#2c6890', gold: '#a8dcf0' }); poses(line, 'glum'); standBy(CENTRE); return { line, packs, flames, water }; });
  await tell(11, 12, { '進入網羅': () => { new Actor('huntnet:0', CENTRE, 0.2, { scale: 0.6, shadow: false }); play('creak'); }, '把重擔放在': () => { play('thud'); tremble(trial.line, 0.08); }, '坐車軋我們': () => { poses(trial.line, 'bow'); const wheels = cart('chariot', CENTRE - 14, -2.8, { beast: 'horse', sp: 6, s: 0.8 }); bg(wheels.go(CENTRE + 15)); play('rumble'); quake(0.14, 2); }, '經過水火': () => { trial.flames.forEach(flame => bg(tween(1, t => { flame.k = t; }))); play('fire'); bg(trial.water.unroll(1, 1.6)); bg(trial.water.lit(0.6, 1.6)); play('splash'); poses(trial.line, 'side'); } }, { hold: 1 });
  await changeScene(() => { vineyard({ ...SKY.gold, place: 'goodland' }, { mood: 'light' }); const group = people((P2() ? [-2, -0.8, 0.6, 1.8] : [-3.4, -2, 0, 2]).map((dx, index) => [['father', 'mother', 'youth', 'elder'][index], CENTRE + dx, -0.7 - index % 2 * 0.3, ['ochre', 'teal', 'moss', 'wool'][index]])); new Actor('basketwide', CENTRE + (P2() ? 2.8 : 3.4), -0.4, { scale: 0.6 }); cheer(group, CENTRE); standBy(CENTRE); }, { tint: '#fff2d0' });
  tune([0, 2, 4, 5, 7, 9]); await wait(3.6); await close();
}

async function comeAndHear() {
  // 還願的院子；然後坐下來，說給大家聽
  const yard = sanctuary({ ...SKY.gold, place: 'salem' }, { centre: CENTRE, altarX: CENTRE + (P2() ? 3 : 5), priests: 2, mood: 'psalm' }), man = cast('大衛', CENTRE - 0.6, { z: -0.7 }), herd = [['ox', -2.2], ['ram', -3.4], ['goat', -4.4]].slice(0, P2() ? 2 : 3).map(([kind, dx]) => { const beast = new Beast(kind, CENTRE + dx * (P2() ? 0.9 : 1), -1.2, { s: 0.8 }); beast.t = 999; return beast; }); void herd; man.face('up'); await arrive(CENTRE, '走進聖所的院子');
  await tell(13, 15, { '進你的殿': () => { man.face('pray'); play('horn'); }, '在急難時': 'heart', '作燔祭': 'fire', '香祭獻給你': () => { smokeColumn(CENTRE + (P2() ? 3 : 5), -1.6, { y: 3, rate: 16, colour: '#e0d8cc', strength: 0.7 }); bg(yard.glory.to(0.9, 2)); play('light'); }, '公牛和山羊': 'sheep' }, { hold: 1, endHold: 1 });
  const ring = await changeScene(() => { openGround({ ...SKY.dusk, stars: 0.2, place: 'mamre' }, { mood: 'still', hill: 0.7, grass: 560, flowers: 0.5, trees: [[-10, -6, 'oak'], [29, -6, 'oak']], sun: null }); const speaker = cast('大衛', CENTRE, { z: -1 }), crowd = assembly(P2() ? 8 : 14, CENTRE, { inner: 1.8 }), light = heaven(CENTRE, { z: -2.2, rest: 0.1, width: 0.7 }); speaker.face('down'); standBy(CENTRE); return { speaker, crowd, light }; });
  await tell(16, 18, { '你們都來聽': () => { play('horn'); poses(ring.crowd, 'side', index => index % 2 === 1); }, '為我所行的事': () => { ring.speaker.face('side'); play('say4'); }, '用口求告他': () => { ring.speaker.face('pray'); play('harp'); }, '注重罪孽': 'low' });
  await tell(19, 20, { '實在聽見了': () => { bg(ring.light.to(1, 2)); play('light'); ring.speaker.face('up'); }, '是應當稱頌的': () => { poses(ring.crowd, 'up'); play('drum'); tune([0, 2, 4, 5, 7, 9]); }, '他的慈愛離開我': () => { petals(30, CENTRE, 16); flock('dove', 6, { y: 7, z: -8 }); tune([7, 9, 11, 12]); } }, { hold: 2, endHold: 5 }); await close(1.8);
}

export const SCENES = [shoutForJoyAllTheEarth, throughTheRiverOnFoot, throughFireAndWater, comeAndHear];
