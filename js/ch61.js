// 詩篇第六十一篇：從地極求告；求你領我到那比我更高的磐石
import { Actor, G, P2, bg, glint, glow, later, lerp, people, petals, play, tween } from './kit.js';
import { shieldOfLight, way } from './psalmland.js';
import { heightOf, highRock, poses, tune } from './psalmthings.js';
import { wingsOfLight } from './psalmstage.js';
import { tremble } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, recast } from './actors.js';
import { openGround } from './kingdom.js';
import { cedarHall } from './citadel.js';
import { farLights } from './battle.js';

const CENTRE = 10.4;

async function fromTheEndOfTheEarth() {
  // 地的盡頭，前面就是海；一道光領他走上高高的磐石
  openGround({ ...SKY.dusk, stars: 0.2, place: 'coast' }, { mood: 'strings', hill: 0.6, grass: 260, trees: [[-10, -6, 'palm'], [29, -6, 'palm']] }); const rock = highRock(CENTRE + (P2() ? 1.9 : 3), -3, { scale: P2() ? 0.78 : 1, kind: 2 }), man = cast('大衛', CENTRE - (P2() ? 1.8 : 2.8), { z: -0.6 }), light = heaven(rock.p.x, { z: -3.6, rest: 0.001, width: 0.9 }), steps = way(t => [CENTRE - (P2() ? 1.8 : 2.8) + t * (rock.p.x - CENTRE + (P2() ? 1.4 : 2.2)), -0.6 - t * 1.7 + Math.sin(t * 5) * 0.2], { wide: 0.9, shown: 0, gold: '#ffe49c' }); man.face('glum'); await arrive(CENTRE, '走到海邊的人身邊', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(1, 1, { '（大衛的詩': 'harp', '聽我的呼求': () => { man.face('pray'); play('heart'); }, '側耳聽我': 'wind' });
  await tell(2, 2, { '心裡發昏': () => { tremble([man], 0.08); man.face('bow'); play('low'); }, '從地極求告': () => { man.face('pray'); play('wind'); }, '比我更高的磐石': () => { bg(light.to(1, 2)); play('light'); play('horn'); bg(steps.unroll(1, 1.6)); bg(steps.lit(1, 1.6)); const x = man.p.x; later(1, () => { man.face('side'); play('step'); const height = heightOf(man, man.p.y), from = man.p.y; bg(tween(3.4, t => { man.p.x = lerp(x, rock.p.x, t); man.p.z = lerp(-0.6, -2.8, t); height.y = from + (rock.top - from) * Math.max(0, (t - 0.4) / 0.6) + Math.sin(Math.max(0, (t - 0.4) / 0.6) * Math.PI) * 0.7; }).then(() => { man.face('up'); play('thud'); glint(rock.p.x, rock.top + 0.4, -2.5, '#ffe2a0', 40); })); }); } }, { hold: 4, endHold: 4 }); await close();
}

async function underYourWings() {
  // 夜裡的帳幕，光的翅膀罩著它
  openGround({ ...SKY.night, stars: 0.9, place: 'elim' }, { mood: 'psalm', hill: 0.6, grass: 460, trees: P2() ? [[-10, -6, 'palm'], [29, -6, 'palm']] : [[-1, -5.4, 'palm'], [22, -5.4, 'palm']] }); const tent = new Actor('tabernacle', CENTRE, -3.2, { scale: P2() ? 0.7 : 0.86 }), man = cast('大衛', CENTRE, { z: -0.8 }), folk = people([['elder', CENTRE - (P2() ? 1.7 : 2.4), -0.9, 'wool'], ['mother', CENTRE + (P2() ? 1.7 : 2.4), -0.9, 'teal'], ['boy', CENTRE + (P2() ? 2.5 : 3.4), -0.6, 'clay', 0.7]]); void tent; glow(CENTRE, 2.4, -2, () => 1, { c: '#ffc070', dist: 11, k: 8 }); poses(folk, 'up'); man.face('up'); await arrive(CENTRE, '走到帳幕前面', { up: [4.6, 3.7] });
  await tell(3, 3, { '我的避難所': () => { play('harp'); }, '我的堅固臺': () => { shieldOfLight(man, { size: 4 }).to(0.5, 2); play('light'); } });
  await tell(4, 4, { '你的帳幕裡': () => { man.face('pray'); play('chime'); }, '在你翅膀下': () => { wingsOfLight(CENTRE, -1.4, { wide: P2() ? 3.7 : 5.4, high: P2() ? 5.4 : 5 }); play('light'); poses(folk, 'pray'); tune([0, 2, 4, 7]); } }, { hold: 2.2 });
  await tell(5, 5, { '所許的願': 'heart', '將產業賜給': () => { petals(20, CENTRE, 14); play('horn'); poses(folk, 'up'); } }, { hold: 1, endHold: 3.6 }); await close();
}

async function addYearsToTheKing() {
  // 寶座還在，王一代一代坐下去；慈愛和誠實像兩盞燈守在旁邊
  cedarHall({ throne: null, mood: 'light', pillars: [CENTRE - (P2() ? 5.4 : 7.4), CENTRE + (P2() ? 5.4 : 7.4)] }); const seat = new Actor('throne', CENTRE, -2.6, { scale: 1 }), king = cast('大衛王', CENTRE, { z: -1.4 }), light = heaven(CENTRE, { z: -3, rest: 0.2, width: 0.9 }), guards = farLights(80); void seat; king.face('down'); await arrive(CENTRE, '走進王宮');
  await tell(6, 6, { '加添王的壽數': () => { bg(light.to(0.8, 2)); play('light'); play('horn'); }, '存到世世': () => { ['所羅門', '羅波安', '希西家'].forEach((name, index) => later(index * 0.9, () => { recast(king, name); glint(CENTRE, 1.6, -1, '#ffe2a0', 24); play('chime'); })); } }, { hold: 2.4 });
  await tell(7, 7, { '永遠坐在': 'harp', '慈愛和誠實': () => { [-1.9, 1.9].forEach((dx, index) => later(index * 0.6, () => { for (let i = 0; i < 9; i++) guards.add(CENTRE + dx + Math.cos(i * 0.785) * (i ? 0.26 : 0), 2.4 + Math.sin(i * 0.785) * (i ? 0.26 : 0), -1, index ? '#cfe8ff' : '#ffe49c', G.time, i ? 0.14 : 0.44); play('star'); })); play('light'); } }, { hold: 1.4 });
  await tell(8, 8, { '我要歌頌你的名': () => { const singer = cast('大衛', CENTRE - (P2() ? 2 : 3), { z: -0.6 }); singer.face('harp'); tune([0, 2, 4, 5, 7, 9]); }, '天天還我': () => { petals(26, CENTRE, 14); tune([4, 7, 9, 12]); } }, { hold: 1.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [fromTheEndOfTheEarth, underYourWings, addYearsToTheKing];
