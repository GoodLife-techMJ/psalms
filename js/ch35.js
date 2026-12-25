// 詩篇第三十五篇：拿著大小的盾牌起來幫助我；他們以惡報善；當尊耶和華為大
import { Actor, P2, bg, glint, later, people, petals, play, tween, tweenEnv } from './kit.js';
import { backAway, chaffWind, shieldOfLight, stirDust, sunrise } from './psalmland.js';
import { heightOf, leaveTo, nightRoom, poses, shadeBeasts, shades, tears, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, sway, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { village } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { lineOfLight } from './wonders.js';

const CENTRE = 10.4;

async function shieldAndBuckler() {
  openGround({ ...SKY.dust, place: 'judea', hemiI: 0.9 }, { mood: 'war', hill: 1.3, grass: 160, trees: [[-9, -5.8, 'rock:2'], [28, -5.8, 'olive']], sun: null }); const david = cast('大衛', CENTRE, { z: -0.7 }), foes = shades(Array.from({ length: P2() ? 3 : 5 }, (_, index) => ['officer', CENTRE + (P2() ? 2.6 : 3.8) + index * 1, -1 - index % 2 * 0.7])), big = shieldOfLight(david, { size: 5 }), small = shieldOfLight(david, { size: 3, front: 0.5 }); david.face('pray'); poses(foes, 'side', () => true); await arrive(CENTRE, '走到大衛身邊');
  await tell(1, 3, { '求你與他們相爭': () => { play('horn'); }, '與他們相戰': 'drum', '大小的盾牌': () => { big.to(0.9, 1.4); small.to(0.9, 1.4); play('light'); }, '抽出槍來': () => { lineOfLight([[CENTRE + 1.7, 0.9], [CENTRE + 1.7, 5]], { z: -0.6, seconds: 0.6, size: 0.2, step: 0.1 }); play('clang'); poses(foes, 'glum'); }, '是拯救你的': () => { david.face('up'); play('harp'); } });
  await tell(4, 6, { '蒙羞受辱': 'low', '退後羞愧': () => { backAway(foes, CENTRE, P2() ? 1.4 : 2, 2); }, '風前的糠': () => { chaffWind(CENTRE + 2, { seconds: 3, rate: 90 }); }, '又暗又滑': () => { bg(tweenEnv({ hemiI: 0.6, keyI: 0.56 }, 2)); foes.forEach((person, index) => later(index * 0.2, () => { person.face('bow'); })); play('thud'); stirDust(CENTRE + 5, 24, 5); }, '追趕他們': () => { poses(foes, 'side'); leaveTo(foes, 12, 4); play('wind'); } }, { hold: 0.8 });
  const net = await changeScene(() => { openGround({ ...SKY.dusk, place: 'judea' }, { mood: 'strings', hill: 1.3, grass: 160, trees: [[-1, -5.8, 'rock:2'], [22, -5.8, 'olive']] }); const hole = new Actor('pit', CENTRE + (P2() ? 2.4 : 3), -0.8, { scale: P2() ? 0.7 : 0.9, shadow: false, y: 0.62 }), mesh = new Actor('huntnet:0', CENTRE + (P2() ? 2.4 : 3), -0.5, { scale: P2() ? 0.4 : 0.52, shadow: false }), digger = shades([['scoundrel', CENTRE + (P2() ? 0.3 : 0.5), -0.7]])[0]; digger.face('side'); standBy(CENTRE); return { hole, mesh, digger }; });
  await tell(7, 8, { '暗設網羅': 'creak', '無故地挖坑': () => { play('dig'); stirDust(net.hole.p.x, 16, 2); }, '忽然臨到': 'thunder', '他暗設的網': () => { play('crash'); net.digger.sp = 3; bg(walkTo(net.digger, net.hole.p.x, -0.86).then(() => { const height = heightOf(net.digger, 0.75); height.to(0.2, 0.5); net.digger.face('glum'); })); bg(tween(0.8, t => { net.mesh.p.y = 0.75 - t * 1; net.mesh.u.uBirth.value = Math.max(0.001, 1 - t); })); stirDust(net.hole.p.x, 24, 3); }, '遭災禍': 'thud' }, { endHold: 3 }); await close();
}

async function whoIsLikeYou() {
  openGround({ ...SKY.gold, place: 'ephrath' }, { mood: 'psalm', hill: 0.8, grass: 460, flowers: 0.3, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const poor = people([['widow', CENTRE - 0.4, -0.7, 'dim'], ['boy', CENTRE + 0.7, -0.4, 'clay', 0.68]]), robber = shades([['officer', CENTRE + (P2() ? 2 : 2.8), -1, , 1.3]])[0], david = cast('大衛', CENTRE - (P2() ? 2.4 : 3), { z: -0.8 }), sack = new Actor('sack:1', CENTRE + 1.3, -0.6, { scale: 0.56 }), light = heaven(CENTRE, { z: -2.2, rest: 0.001, width: 0.6 }); robber.face('side', true); poses(poor, 'glum'); await arrive(CENTRE, '走到困苦的人身邊');
  await tell(9, 9, { '靠耶和華快樂': () => { david.face('up'); play('harp'); }, '高興': 'chime' });
  await tell(10, 10, { '誰能像你': () => { bg(light.to(1, 1.4)); play('light'); play('horn'); }, '那比他強壯的': () => { robber.sp = 4; robber.face('up'); backAway([robber], CENTRE, 12, 2); }, '脫離那搶奪他的': () => { poses(poor, 'up'); glint(sack.p.x, 1.6, -0.4, '#ffe2a0', 20); petals(20, CENTRE, 12); tune(); } }, { hold: 1.6, endHold: 4 }); await close();
}

async function evilForGood() {
  // 他們生病的時候，他穿著麻衣替他們禱告；他跌倒了，他們卻笑著聚在一起
  nightRoom(CENTRE, { mood: 'strings', extras: false, bright: 9, lamp: P2() ? -2.4 : -3.2 }); const sick = people([['merchant', CENTRE + 1.4, -1.6, 'plum']])[0], david = cast('大衛', CENTRE - 0.4, { z: -0.8 }); david.garb = 'sack'; david.face('side'); sick.face('sit'); await arrive(CENTRE, '走進有病人的房間');
  await tell(11, 13, { '凶惡的見證人': 'say3', '不知道的事': 'say5', '以惡報善': () => { play('low'); }, '他們有病的時候': () => { david.face('pray'); play('harp'); }, '便穿麻衣': () => { david.face('bow'); play('low'); }, '歸到自己的懷中': 'heart' }, { hold: 0.8 });
  await tell(14, 14, { '是我的朋友': () => { bg(walkTo(david, sick.p.x - 1, -0.9).then(() => david.face('side'))); play('step'); }, '我屈身悲哀': () => { david.face('bow'); tears(david, 4); }, '為母親哀痛': 'low' }, { hold: 1, endHold: 1.6 });
  const street = await changeScene(() => { village({ ...SKY.dusk, stars: 0.1 }, { place: 'salem', mood: 'grief', well: null, sun: null }); const man = cast('逃難的大衛', CENTRE, { z: -0.6 }), mob = shades([['merchant', CENTRE - (P2() ? 2.4 : 3), -1, 'plum'], ['scoundrel', CENTRE - (P2() ? 3.4 : 4.2), -1.3], ['prince', CENTRE + (P2() ? 2.2 : 2.8), -1, 'purple'], ['woman', CENTRE + (P2() ? 3.2 : 4), -1.3], ['counsellor', CENTRE + (P2() ? 4.1 : 5.4), -0.9, 'crimson']], { colour: '#8c84a4' }); man.face('sit'); poses(mob, 'side', (person, index) => index > 1); standBy(CENTRE); return { man, mob }; });
  await tell(15, 16, { '他們卻歡喜': () => { sway(street.mob, 0.07, 7); play('say5'); }, '聚集攻擊我': () => { street.mob.forEach(person => bg(walkTo(person, person.p.x + (person.p.x < CENTRE ? 0.6 : -0.6), person.p.z))); play('drum'); street.man.face('glum'); }, '向我咬牙': 'say3' }, { endHold: 3 }); await close();
}

async function doNotKeepSilent() {
  openGround({ ...SKY.night, stars: 0.5, place: 'judea' }, { mood: 'war', hill: 1.2, grass: 160, trees: [[-9, -5.8, 'rock:3'], [28, -5.8, 'olive']] }); const david = cast('大衛', CENTRE, { z: -0.7 }), lions = shadeBeasts('lion', [[CENTRE - (P2() ? 3.6 : 5.6), -2.4], [CENTRE + (P2() ? 3.6 : 5.6), -2.4]]), mob = shades([['prince', CENTRE - (P2() ? 3 : 4.4), -2.2, 'purple'], ['scoundrel', CENTRE - (P2() ? 2 : 3), -2.8], ['counsellor', CENTRE + (P2() ? 2 : 3), -2.8, 'crimson'], ['officer', CENTRE + (P2() ? 3 : 4.4), -2.2]], { hidden: true }), light = heaven(CENTRE, { z: -1.8, rest: 0.001, width: 0.6 }); david.face('up'); await arrive(CENTRE, '走到大衛身邊');
  await tell(17, 18, { '要到幾時呢': () => { david.face('pray'); play('low'); }, '脫離少壯獅子': () => { lions.closeIn(0.3, 2.4); play('roar'); }, '在大會中': () => { bg(light.to(0.5, 2)); play('harp'); } });
  await tell(19, 21, { '向我誇耀': () => { lions.flee(); mob.appear(1); play('say3'); }, '向我擠眼': () => { mob.forEach((person, index) => person.face('side', index > 1)); play('say5'); }, '不說和平話': 'low', '大大張口': () => { poses(mob, 'up'); play('say6'); }, '阿哈，阿哈': () => { sway(mob, 0.08, 9); play('say5'); }, '眼已經看見了': 'say3' });
  await tell(22, 22, { '你已經看見了': () => { light.pulse(1.3); play('light'); poses(mob, 'glum'); }, '不要閉口': () => { david.face('pray'); play('horn'); }, '不要遠離我': 'harp' }, { hold: 1.2, endHold: 3 }); await close();
}

async function theLordBeMagnified() {
  openGround({ ...SKY.dawn, place: 'moriah' }, { mood: 'light', hill: 1.1, grass: 560, flowers: 0.4, trees: [[-10, -5.8, 'olive'], [29, -5.8, 'olive']] }); const david = cast('大衛', CENTRE, { z: -0.8, scale: 1.06 }), proud = shades([['prince', CENTRE - (P2() ? 3 : 4.6), -2.6, 'purple'], ['scoundrel', CENTRE - (P2() ? 2 : 3.2), -3]]), friends = people([['youth', CENTRE + 13, -1.2, 'moss'], ['elder', CENTRE + 14.2, -0.7, 'wool'], ['mother', CENTRE + 15.4, -1.1, 'teal'], ['singer', CENTRE + 16.6, -0.7, 'purple'], ['girl', CENTRE + 17.6, -0.5, 'rose', 0.74], ['levite', CENTRE + 18.8, -1.1, 'linen']], { sp: 3.4 }), light = heaven(CENTRE, { z: -3, rest: 0.4, width: 0.7 }); david.face('pray'); await arrive(CENTRE, '走到大衛身邊');
  await tell(23, 25, { '奮興醒起': () => { sunrise(5); play('horn'); }, '伸明我的冤': () => { bg(light.to(0.9, 2)); play('light'); }, '按你的公義': () => { new Actor('balance', CENTRE + (P2() ? 2.4 : 3.4), -1.8, { scale: 0.8 }); play('clang'); }, '遂我們的心願': 'say3', '把他吞了': () => { poses(proud, 'glum'); play('low'); } });
  await tell(26, 28, { '抱愧蒙羞': () => { leaveTo(proud, -13, 2.6); play('wind'); }, '披慚愧': 'low', '歡呼快樂': () => { friends.forEach((person, index) => bg(walkTo(person, CENTRE + [1.4, 2.5, 3.6, -1.6, -2.6, -3.4][index] * (P2() ? 0.88 : 1.2), person.p.z).then(() => person.face('up')))); david.face('up'); play('step'); play('flute'); }, '當尊耶和華為大': () => { cheer(friends, CENTRE); light.pulse(1.4); play('horn'); }, '終日論說': () => { holding(david, 'lyre', { dx: 0.42, dy: 0.62, scale: 0.58 }); david.face('down'); tune([0, 2, 4, 5, 7, 9]); }, '時常讚美你': () => { petals(40, CENTRE, 18); } }, { hold: 1.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [shieldAndBuckler, whoIsLikeYou, evilForGood, doNotKeepSilent, theLordBeMagnified];
