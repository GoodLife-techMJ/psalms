// 詩篇第二十八篇：不要向我緘默；我的力量，我的盾牌；牧養他們，扶持他們
import { Actor, Beast, P2, bg, flocks, people, petals, play, setMood, vanish } from './kit.js';
import { arcOfLight, shieldOfLight, sunrise, zionAfar } from './psalmland.js';
import { lineUp, poses, shades, tune } from './psalmthings.js';
import { israelites } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { dance } from './choir.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function doNotBeSilent() {
  // 他站在坑邊，向遠處的至聖所舉手；話說出去，沒有回音
  openGround({ ...SKY.night, stars: 0.5, place: 'negev' }, { sun: null, mood: 'grief', hill: 0.8, grass: 110, trees: [[-8, -5.6, 'rock:1'], [25, -5.8, 'broomtree']] }); new Actor('pit', CENTRE + (P2() ? 2.7 : 3), -1, { scale: P2() ? 0.7 : 0.9, shadow: false, y: 0.62 }); const david = cast('大衛', CENTRE - 0.2, { z: -0.4 }), zion = zionAfar(CENTRE + (P2() ? 1.6 : 5.6), -19, { y: 1, scale: P2() ? 0.44 : 0.62 }), pair = people([['counsellor', CENTRE - (P2() ? 3.4 : 5.2), -2.8, 'plum'], ['merchant', CENTRE - (P2() ? 2.4 : 4), -2.8, 'ochre']]), shadow = shades([['counsellor', CENTRE - (P2() ? 3.7 : 5.6), -3.7, 'plum', 1.4]], { hidden: true })[0]; pair[0].face('side'); pair[1].face('side', true); david.face('pray'); await arrive(CENTRE, '走到坑邊', { up: [4, 3.2] });
  await tell(1, 2, { '我要求告你': () => play('horn'), '不要向我緘默': () => { setMood('none'); }, '你向我閉口': 'breath', '將死的人一樣': () => { david.face('glum'); play('low'); }, '我呼求你': () => { setMood('strings'); play('harp'); }, '舉手的時候': () => { david.face('pray'); arcOfLight([CENTRE, 2.6, -0.8], [zion.p.x, zion.top - 2, -18], { high: 2.4, seconds: 2.6 }); play('light'); } }, { hold: 1 });
  await tell(3, 5, { '和惡人並作孽': 'low', '說和平話': () => { pair[0].face('down'); play('say3'); }, '心裡卻是奸惡': () => { bg(shadow.a.birth(1.4)); shadow.face('side'); play('low'); }, '願你按著': 'drum', '應得的報應': 'thud', '必毀壞他們': () => { quake(0.12, 1.6); play('rumble'); bg(vanish(shadow, 1.6)); pair[0].face('glum'); } }, { endHold: 2.6 }); await close();
}

async function myStrengthAndMyShield() {
  openGround({ ...SKY.dawn, place: 'pasture' }, { mood: 'psalm', hill: 0.6, grass: 700, flowers: 0.4, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const david = cast('大衛', CENTRE - 0.4, { z: -0.8 }), ring = shieldOfLight(david, { size: 4.2, daylight: true }), crowd = israelites(P2() ? 5 : 8, CENTRE + 13, { z: -1.6 }), sheep = flocks(P2() ? 5 : 9, CENTRE + 13, 0.9, P2() ? 3 : 5, { d: 0.8, kinds: ['sheep'] }), light = heaven(CENTRE, { z: -3, rest: 0.2, width: 0.6 }); david.face('pray'); await arrive(CENTRE, '走到大衛身邊');
  await tell(6, 7, { '應當稱頌的': () => { david.face('up'); play('horn'); sunrise(6); }, '聽了我': () => { bg(light.to(0.8, 2)); play('light'); }, '是我的盾牌': () => { ring.to(1, 1.4); }, '我心裡倚靠他': () => { ring.glance(); play('chime'); }, '我心中歡樂': () => { dance([david], 0.2); petals(20, CENTRE, 14); }, '用詩歌頌讚他': () => { holding(david, 'lyre', { dx: 0.42, dy: 0.62, scale: 0.58 }); tune(); } }, { hold: 1 });
  await tell(8, 9, { '他百姓的力量': () => { ring.to(0, 1.4); lineUp(crowd, CENTRE + (P2() ? 0.8 : 1.2), P2() ? 0.95 : 1.05); play('step'); }, '拯救你的百姓': () => { poses(crowd, 'up'); play('horn'); }, '賜福給你的產業': () => { light.pulse(1.3); petals(24, CENTRE, 16); }, '牧養他們': () => { sheep.l.forEach((one, index) => { one.t = 999; one.sp = 3.4; bg(one.go(CENTRE - (P2() ? 3 : 5) + index * (P2() ? 1.4 : 1.4), 0.6 + index % 2 * 0.4, true)); }); play('sheep'); play('flute'); }, '扶持他們': () => { const lamb = new Beast('sheep', david.p.x, david.p.z + 0.1, { s: 0.42 }); lamb.y = 1.5; lamb.t = 999; david.face('down'); play('harp'); }, '直到永遠': 'chime' }, { endHold: 5 }); await close(1.8);
}

export const SCENES = [doNotBeSilent, myStrengthAndMyShield];
