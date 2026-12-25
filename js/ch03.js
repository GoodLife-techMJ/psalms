// 詩篇第三篇：大衛逃避押沙龍的那一夜；四圍都是火把，他躺下睡覺，也醒過來
import { Actor, P2, bg, later, people, petals, play, tween, tweenEnv } from './kit.js';
import { arcOfLight, moonByNight, shieldOfLight, sunrise, torchHost, zionAfar } from './psalmland.js';
import { israelites, walkTo, weep } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, holding } from './actors.js';
import { bonfire } from './town.js';
import { lieDown } from './handy.js';
import { gloomAround, openGround } from './kingdom.js';
import { dozing, sleepingCamp } from './wild.js';
import { oliveMount } from './citadel.js';

const CENTRE = 10.4;

async function howManyAreMyFoes() {
  // 黃昏，大衛赤著腳走上橄欖山；後面城裡的火把一直多起來
  oliveMount({ ...SKY.ember, stars: 0.3 }, { town: P2() ? 9 : 5 }); const david = cast('逃難的大衛', -1.4, { z: -0.7, speed: 1.7 }), friends = people([['man', -2.8, -1.2, 'ochre'], ['mother', -3.9, -0.8, 'plum'], ['soldier', -5, -1.3, 'ash'], ['youth', -6.1, -0.8, 'moss']], { sp: 1.7 }), host = torchHost({ count: P2() ? 240 : 380, centre: CENTRE, inner: 4.5, outer: P2() ? 15 : 24, depth: [-7.4, -20], lift: 0.7, size: 0.44 }); david.face('glum');
  await arrive(CENTRE, '跟著大衛往山上走', { meanwhile: () => { bg(walkTo(david, CENTRE + 0.6)); friends.forEach((person, index) => bg(walkTo(person, CENTRE - 0.9 - index * (P2() ? 0.95 : 1.2)))); } });
  await tell(1, 1, { '大衛逃避': () => { david.named(3); play('step'); }, '作的詩': 'harp', '我的敵人': () => { host.gather(0.3, 2); david.face('side', true); }, '何其加增': 'drum', '起來攻擊我': () => { host.gather(0.7, 2.4); play('horn'); bg(tweenEnv({ ...SKY.night, stars: 0.6, hemiI: 0.86, keyI: 0.86 }, 4)); } });
  await tell(2, 2, { '有許多人': () => { host.gather(1, 2); play('say2'); later(0.6, () => play('say3')); }, '議論我說': () => { gloomAround(david, 0.7); }, '他得不著': () => { david.face('glum'); weep(david, 5); play('low'); }, '細拉': () => { bg(tweenEnv({ stars: 1 }, 3)); } }, { endHold: 1.6 }); await close();
}

async function aShieldAroundMe() {
  openGround({ ...SKY.night, stars: 1.1, place: 'ridge' }, { mood: 'strings', hill: 1.3, grass: 320, flowers: 0.04, trees: [[-8, -5.6, 'olive'], [25, -5.8, 'olive']] }); const david = cast('逃難的大衛', CENTRE, { z: -0.6, scale: 1.1 }), ring = shieldOfLight(david, { size: 4.2 }), host = torchHost({ count: P2() ? 200 : 300, centre: CENTRE, inner: 5, outer: P2() ? 14 : 24, depth: [-5, -16], size: 0.42 }), zion = zionAfar(CENTRE + (P2() ? 3.4 : 8), -20, { y: 1, scale: P2() ? 0.46 : 0.62 }); host.uniforms.shown.value = 0.8; david.face('glum');
  await arrive(CENTRE, '走到大衛身邊', { up: [4.2, 3.4] });
  await tell(3, 3, { '但你─耶和華': () => { play('breath'); }, '四圍的盾牌': () => { ring.to(1, 1.6); host.closeIn(-0.35, 3); }, '是我的榮耀': () => { ring.glance(); play('chime'); }, '抬起頭來的': () => { david.face('up'); ring.glance(); play('harp'); bg(tweenEnv({ hemiI: 1.12, keyI: 1.3 }, 2)); } });
  await tell(4, 4, { '我用我的聲音': () => { david.face('pray'); play('flute'); }, '從他的聖山上': () => { zion.shine(); arcOfLight([zion.p.x, zion.top - 1.6, -19], [CENTRE, 2.6, -0.8], { high: P2() ? 3.4 : 2.6, seconds: 2 }); }, '應允我': () => { ring.glance(); david.face('up'); play('chime'); } }, { endHold: 1.6 }); await close();
}

async function iLieDownAndSleep() {
  // 曠野的營：中間一堆小火，大衛和跟隨他的人躺下來
  openGround({ ...SKY.deepnight, place: 'judea' }, { mood: 'strings', hill: 1.2, grass: 200, trees: [[-9, -5.8, 'olive'], [27, -5.8, 'olive']] }); moonByNight(); new Actor('tent:2', CENTRE - (P2() ? 3.6 : 7), -4, { scale: 0.8 }); const flame = bonfire(CENTRE + 2.4, -0.4, 0.7), david = cast('逃難的大衛', CENTRE - 0.6, { z: 0.1, scale: 1.05 }), camp = sleepingCamp(CENTRE, P2() ? 5 : 8, { spacing: P2() ? 1.9 : 2.1, z: -1.9 }), host = torchHost({ count: P2() ? 340 : 620, centre: CENTRE, inner: 5.6, outer: P2() ? 14 : 25, depth: [-4.4, -19], size: 0.42, tighten: 0.72 }), ring = shieldOfLight(david, { size: 4.4, up: 0.8, rings: 2 }); host.uniforms.shown.value = 0.12; void flame; void camp;
  await arrive(CENTRE, '走進曠野的營');
  await tell(5, 5, { '我躺下睡覺': () => { lieDown(david); dozing(david); play('harp'); bg(tweenEnv({ stars: 1.7, hemiI: 0.62, keyI: 0.7 }, 2)); }, '我醒著': () => { bg(tweenEnv({ ...SKY.night, stars: 0.9 }, 2.4)); david.dozing = false; david.wake('sit'); play('breath'); }, '都保佑我': () => { ring.to(0.6, 1.8); play('chime'); } }, { hold: 1.6, endHold: 1.6 });
  await tell(6, 6, { '雖有成萬的百姓': () => { host.gather(1, 3); play('drum'); }, '來周圍攻擊我': () => { host.closeIn(0.8, 4); play('horn'); }, '我也不怕': () => { ring.to(0.9, 1.2); holding(david, 'lyre', { dx: 0.4, dy: 0.5, scale: 0.56 }); david.face('sit'); later(0.6, () => play('harp')); host.closeIn(0.1, 5); } }, { endHold: 5 }); await close();
}

async function salvationBelongsToTheLord() {
  // 天快亮的時候：太陽一出來，山上的火把就看不見了
  openGround({ ...SKY.night, stars: 0.6, place: 'judea' }, { mood: 'strings', hill: 1.2, grass: 260, trees: [[-9, -5.8, 'olive'], [27, -5.8, 'olive']] }); const david = cast('大衛', CENTRE, { z: -0.5, scale: 1.05 }), host = torchHost({ count: P2() ? 300 : 520, centre: CENTRE, inner: 5, outer: P2() ? 14 : 25, depth: [-4.6, -19], size: 0.42 }), beasts = [-1, 1].map(side => { const beast = new Actor('beast:lion', CENTRE + side * (P2() ? 2.9 : 3.6), -3, { scale: 1, flip: side > 0, shadow: false }); beast.mat.color.set('#1c1830'); beast.side = side; beast.u.uFlip.value = side > 0 ? 1 : 0; return beast; }), folk = israelites(P2() ? 6 : 9, CENTRE + 14, { z: -0.4 }); host.uniforms.shown.value = 1; david.face('up');
  await arrive(CENTRE, '天快亮了');
  await tell(7, 7, { '求你起來': () => { david.face('pray'); play('horn'); bg(tweenEnv({ ...SKY.dawn, stars: 0 }, 4)); sunrise(5); }, '求你救我': () => { play('light'); }, '我一切仇敵的腮骨': () => { play('thud'); beasts.forEach(beast => { const from = beast.p.x; beast.flip = beast.side < 0; bg(tween(2.6, t => { beast.p.x = from + beast.side * 5 * t; })); }); }, '敲碎了': () => { play('crack'); beasts.forEach(beast => bg(tween(1.6, t => { beast.u.uBirth.value = Math.max(0.001, 1 - t); }).then(() => beast.remove()))); }, '惡人的牙齒': () => { host.goOut(1, 3.4); bg(tweenEnv({ ...SKY.gold }, 3.4)); } }, { endHold: 1.4 });
  await tell(8, 8, { '救恩屬乎耶和華': () => { david.face('up'); play('light'); bg(tweenEnv({ ...SKY.glory }, 3)); }, '願你賜福': () => { folk.forEach((person, index) => bg(walkTo(person, CENTRE - (P2() ? 3.9 : 6) + index * (P2() ? 1.5 : 1.5), 0.3 + index % 2 * 0.5, true).then(() => person.face('up')))); }, '給你的百姓': () => { petals(30, CENTRE, 15); play('chime'); } }, { endHold: 3 }); await close(1.8);
}

export const SCENES = [howManyAreMyFoes, aShieldAroundMe, iLieDownAndSleep, salvationBelongsToTheLord];
