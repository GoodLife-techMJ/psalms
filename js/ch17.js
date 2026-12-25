// 詩篇第十七篇：夜間的禱告；像鷹遮蓋小鷹，把我藏在翅膀的蔭下；醒了的時候
import { Actor, G, P2, bg, glint, later, lerp, onUpdate, people, play, tween } from './kit.js';
import { backAway, moonByNight, shieldOfLight, sunrise, way } from './psalmland.js';
import { highRock, poses, shadeBeasts, shades, skyTo } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { glimpse, pictureHeight } from './visions.js';
import { cast, heaven, holding } from './actors.js';
import { lieDown } from './handy.js';
import { openGround, strike } from './kingdom.js';

const CENTRE = 10.4;

async function youVisitMeByNight() {
  openGround({ ...SKY.night, stars: 1, place: 'ephrath' }, { mood: 'strings', hill: 1, grass: 320, trees: [[-8, -5.6, 'olive'], [25, -5.6, 'olive']] }); moonByNight(); new Actor('tent:3', CENTRE + (P2() ? 3 : 5), -3.8, { scale: 0.8 }); const david = cast('大衛', CENTRE, { z: -0.6 }), light = heaven(CENTRE, { z: -1.4, rest: 0.001, width: 0.5 }), road = way(t => [CENTRE - 14 + t * 32, 0.9 + Math.sin(t * 5) * 0.3], { colour: '#5c6070', gold: '#ffd890', wide: 1.1, power: 0.8 }); david.face('sit'); await arrive(CENTRE, '走到夜裡的帳棚旁');
  await tell(1, 2, { '聽聞公義': () => { david.named(2.4); david.face('pray'); play('harp'); }, '詭詐嘴唇': 'breath', '從你面前發出': () => { bg(light.to(0.5, 2)); play('light'); }, '觀看公正': 'chime' });
  await tell(3, 5, { '試驗我的心': 'heart', '夜間鑒察我': () => { bg(light.to(0.95, 2)); david.face('down'); play('breath'); }, '熬煉我': () => { glint(CENTRE, 1.8, -0.4, '#ffe2a0', 30); play('fire'); }, '口中沒有過失': 'chime', '嘴唇的言語': 'harp', '踏定了你的路徑': () => { road.lit(0.9, 2); play('light'); bg(walkTo(david, CENTRE + 0.8, 0.8)); }, '未曾滑跌': 'step' }, { endHold: 2.8 }); await close();
}

async function underTheShadowOfWings() {
  openGround({ ...SKY.noon, place: 'horeb' }, { mood: 'psalm', hill: 1.8, grass: 120, trees: [[-9, -5.8, 'rock:2'], [28, -5.8, 'rock:3']] }); const rock = highRock(CENTRE + 0.4, -2.8, { scale: P2() ? 0.66 : 0.8, kind: 3 }), nest = new Actor('nest', rock.p.x, -2.5, { y: rock.top - 0.1, scale: 1.1, sink: 0 }), chicks = [-0.6, 0, 0.6].map(dx => new Actor('eaglechick', rock.p.x + dx, -2.55, { y: rock.top + 0.35, scale: 0.66, sink: 0, shadow: false })), eagle = new Actor('greateagle', CENTRE + 12, -2.3, { y: rock.top + 5, scale: 0.7, sink: 0, shadow: false }); void nest; onUpdate(() => { eagle.mesh.scale.y = 1 + Math.sin(G.time * 6) * 0.05; }); await arrive(CENTRE, '走到大磐石下面', { up: [4.4, 3.6] });
  await tell(6, 8, { '求告你': 'flute', '側耳': 'breath', '奇妙的慈愛': 'chime', '用右手拯救': () => { bg(tween(3, t => { eagle.p.x = lerp(CENTRE + 12, rock.p.x, t); eagle.p.y = lerp(rock.top + 5, rock.top + 1.1, t); })); play('wind'); }, '眼中的瞳人': () => { glimpse('eye', CENTRE + (P2() ? -2.4 : -5), pictureHeight(), { size: 1.2, seconds: 3 }); play('chime'); }, '翅膀的蔭下': () => { bg(tween(1.6, t => { eagle.p.y = rock.top + 1.1 - t * 0.75; })); chicks.forEach((chick, index) => { const home = chick.p.x; bg(tween(1.4, t => { chick.p.x = home + (rock.p.x - home) * t * 0.4; })); void index; }); play('harp'); } }, { hold: 1.4 });
  const siege = await changeScene(() => { openGround({ ...SKY.ember, place: 'judea' }, { mood: 'war', hill: 1.1, grass: 160, trees: [[0, -5.8, 'rock:1'], [21, -5.8, 'rock:4']], sun: null }); const david = cast('逃難的大衛', CENTRE, { z: -0.7 }), foes = shades([['prince', CENTRE - (P2() ? 3.6 : 5.6), -1, 'purple', 1.1], ['officer', CENTRE - (P2() ? 2.6 : 4), -1.8], ['officer', CENTRE + (P2() ? 2.6 : 4), -1.8], ['prince', CENTRE + (P2() ? 3.7 : 5.4), -1, 'purple', 1.1]]), lion = shadeBeasts('lion', [[CENTRE + (P2() ? 1.9 : 2.6), -3]], { prowl: 0.2 }), ring = shieldOfLight(david, { size: 3.8 }); foes.forEach((person, index) => person.face('side', index > 1)); standBy(CENTRE); return { david, foes, lion, ring }; });
  await tell(9, 12, { '欺壓我的惡人': () => { siege.david.face('glum'); play('low'); }, '圍困我': () => { siege.foes.forEach((person, index) => bg(walkTo(person, person.p.x + (index > 1 ? -1 : 1), person.p.z, index > 1))); play('drum'); }, '驕傲的話': 'say3', '圍困了我們的腳步': 'step', '瞪著眼': () => { poses(siege.foes, 'down'); play('heart'); }, '像獅子': 'roar', '蹲伏在暗處': () => { siege.ring.to(0.9, 1.6); siege.david.face('pray'); } }, { endHold: 2.6 }); await close();
}

async function whenIAwake() {
  openGround({ ...SKY.night, stars: 0.6, place: 'judea' }, { mood: 'strings', hill: 1.1, grass: 260, trees: [[-9, -5.8, 'olive'], [27, -5.8, 'olive']] }); const david = cast('大衛', CENTRE, { z: -0.6 }), foes = shades([['officer', CENTRE - (P2() ? 3.2 : 5), -1.4], ['officer', CENTRE + (P2() ? 3.4 : 5), -1.4]]), rich = people([['prince', CENTRE + 13, -1.2, 'purple'], ['treasurer', CENTRE + 14.4, -1.5, 'saffron']]), light = heaven(CENTRE, { z: -2.4, rest: 0.001, width: 0.6 }); await arrive(CENTRE, '走到大衛身邊');
  await tell(13, 14, { '前去迎敵': () => { david.face('pray'); play('horn'); }, '用你的刀': () => { strike(CENTRE, 0.2); backAway(foes, CENTRE, 9, 2); }, '只在今生': () => { rich.forEach((person, index) => { holding(person, ['goldchest', 'sack:2'][index], { dx: 0.3, dy: 0.5, scale: 0.5 }); bg(walkTo(person, CENTRE + (P2() ? 2.2 : 3) + index * 1.4, person.p.z, true)); }); play('step'); }, '充滿他們的肚腹': () => { const heap = new Actor('goldheap:4', CENTRE + (P2() ? 2.9 : 3.8), -2.2, { scale: 0.7, birth: 0.001 }); bg(heap.birth(1.4)); play('chime'); }, '心滿意足': 'say5', '他們的嬰孩': 'low' });
  await tell(15, 15, { '至於我': () => { david.face('down'); play('harp'); }, '我醒了的時候': () => { lieDown(david); later(1.2, () => { david.wake('up'); }); skyTo('dawn', 3.4); sunrise(5); play('bird'); }, '見你的面': () => { bg(light.to(0.6, 2)); play('light'); }, '心滿意足了': () => { bg(light.to(1, 2)); david.face('pray'); play('harp'); skyTo('gold', 3); } }, { endHold: 5 }); await close(1.8);
}

export const SCENES = [youVisitMeByNight, underTheShadowOfWings, whenIAwake];
