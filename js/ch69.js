// 詩篇第六十九篇：我陷在深淤泥中；願你的救恩將我安置在高處
import { Actor, G, P2, R, bg, flock, glint, later, lerp, people, petals, play, ripple, tween, tweenEnv, vanish } from './kit.js';
import { chaffWind, stirDust, sunrise, way } from './psalmland.js';
import { heightOf, highRock, lineUp, pitWith, poses, shades, skyTo, tears, tune, wideWater } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, sway, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { cityGate, village } from './town.js';
import { openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { greatSea } from './wonders.js';
import { farLights } from './battle.js';
import { pilgrims } from './sanctuary.js';

const CENTRE = 10.4;

async function sunkInDeepMire() {
  // 人陷在泥裡，水一點一點漲起來
  openGround({ ...SKY.storm, place: 'jordan' }, { mood: 'flood', hill: 0.6, grass: 240, trees: [[-10, -6, 'willow'], [29, -6, 'willow']], sun: null }); const spot = CENTRE + (P2() ? 0 : 0.4), man = cast('大衛', spot, { z: -0.6 }), hole = pitWith(spot, man, { z: -0.6, art: 'mire', scale: P2() ? 0.5 : 0.62, deep: 0.35 }), floods = [0, 1, 2].map(row => way(t => [CENTRE - (P2() ? 7 : 14) + t * (P2() ? 14 : 28), -2.6 + row * 1.5 + Math.sin(t * 8 + row) * 0.24], { wide: 1.2, shown: 0, colour: '#2c5c80', gold: '#9ccce4', y: 0.03 + row * 0.01 })), haters = shades((P2() ? [-3.2, -2.3, 2.4, 3.3, 4.1] : [-5.4, -4.2, -3, 3.2, 4.4, 5.6, 6.8]).map((dx, index) => [['scoundrel', 'officer', 'counsellor', 'merchant'][index % 4], CENTRE + dx, -1.8 - index % 2 * 0.4]), { hidden: true }); man.p.z = -0.5; man.face('pray'); await arrive(CENTRE, '走到泥坑旁邊');
  await tell(1, 2, { '調用百合花': 'harp', '眾水要淹沒我': () => { bg(floods[0].unroll(1, 2.4)); bg(floods[0].lit(0.4, 2)); play('splash'); }, '在深淤泥中': () => { hole.height.to(0.12, 2); play('splash'); tremble([man], 0.06); }, '大水漫過我身': () => { floods.slice(1).forEach((flood, index) => later(index * 0.5, () => { bg(flood.unroll(1, 1.8)); bg(flood.lit(0.45, 1.8)); })); play('bigsplash'); } }, { hold: 1 });
  await tell(3, 4, { '喉嚨發乾': () => { man.face('glum'); play('breath'); }, '眼睛失明': () => { tears(man, 4); play('low'); }, '無故恨我的': () => { haters.appear(0.9); poses(haters, 'side', index => index >= haters.length / 2); play('say5'); }, '要叫我償還': () => { play('drum'); man.face('pray'); } }, { hold: 1, endHold: 3.2 }); await close();
}

async function aStrangerToMyBrothers() {
  // 弟兄把門關上；麻衣；城門口的人唱歌取笑
  village({ ...SKY.dusk, stars: 0.1 }, { place: 'hebron', mood: 'grief', well: null, sun: null }); const man = cast('大衛', CENTRE - (P2() ? 0.6 : 1), { z: -0.5 }), brothers = people([['youth', CENTRE + (P2() ? 1.6 : 2), -1.8, 'moss'], ['father', CENTRE + (P2() ? 2.6 : 3.2), -1.6, 'ochre'], ['mother', CENTRE + (P2() ? 3.6 : 4.4), -1.9, 'teal']]); poses(brothers, 'side', () => true); man.face('side'); await arrive(CENTRE, '走到大衛的弟兄門前');
  await tell(5, 6, { '我的愚昧': () => { man.face('pray'); play('heart'); }, '不能隱瞞': 'low', '不要因我蒙羞': () => { man.face('up'); play('harp'); }, '不要因我受辱': 'breath' });
  await tell(7, 9, { '滿面羞愧': () => { man.face('glum'); play('low'); }, '看我為外路人': () => { brothers.forEach((person, index) => later(index * 0.4, () => bg(walkTo(person, person.p.x + 0.4, -3.2).then(() => { person.face('up'); play('thud'); })))); play('step'); }, '心裡焦急': () => { const lamps = farLights(60); for (let i = 0; i < 26; i++) lamps.add(man.p.x + (R() - 0.5) * 0.4, 1.4 + R() * 0.5, -0.3, '#ff9a40', G.time + i * 0.04, 0.12); play('fire'); }, '落在我身上': () => { play('say3'); man.face('bow'); } });
  await tell(10, 11, { '我哭泣': () => { tears(man, 5); play('low'); }, '拿麻布當衣裳': () => { const mourner = people([['davidold', man.p.x, -0.5, 'sack']])[0]; mourner.face('glum'); man.p.z = -40; play('creak'); }, '他們的笑談': 'say5' });
  await changeScene(() => { cityGate({ ...SKY.dusk, stars: 0.2 }, { centre: CENTRE + (P2() ? 1 : 3), elders: 0, extras: false, bench: 6, z: -5.4, mood: 'grief' }); const gossip = shades([['counsellor', CENTRE + (P2() ? 1.2 : 2), -1.4, 'plum'], ['merchant', CENTRE + (P2() ? 2.2 : 3.4), -1.7, 'ochre'], ['scoundrel', CENTRE + (P2() ? 3.2 : 4.8), -1.3, 'coat']], { colour: '#9890a8' }), mourner = people([['davidold', CENTRE - (P2() ? 1.8 : 2.8), -0.6, 'sack']])[0]; holding(gossip[2], 'winebag', { dx: 0.36, dy: 0.4, scale: 0.3 }); sway(gossip, 0.09, 3); poses(gossip, 'side', () => true); mourner.face('sit'); standBy(CENTRE); });
  await tell(12, 12, { '談論我': 'say2', '以我為歌曲': () => { play('flute'); play('say5'); } }, { hold: 1.4, endHold: 3 }); await close();
}

async function deliverMeFromTheDeep() {
  // 夜裡的深水：一道光照下來，把人從水裡提起
  wideWater({ ...SKY.deepnight, stars: 0.7 }, { near: -1.2 }); const man = cast('大衛', CENTRE, { z: -2.4 }), height = heightOf(man, -0.75), light = heaven(CENTRE, { z: -3, rest: 0.001, width: 0.8 }); man.face('pray'); await arrive(CENTRE, '走到深水邊', { lane: 1.9, up: [4.4, 3.6], pitch: 12 });
  await tell(13, 13, { '在悅納的時候': () => { play('harp'); play('star'); }, '求你按你豐盛的': () => { man.face('up'); play('heart'); }, '應允我': () => { bg(light.to(0.5, 2)); play('light'); } });
  await tell(14, 15, { '出離淤泥': () => { ripple(CENTRE, -2.2); play('splash'); }, '使我出離深水': () => { ripple(CENTRE - 1, -2.4); play('splash'); }, '不容大水漫過我': () => { play('bigsplash'); height.to(-1.05, 1.2); }, '不容深淵吞滅我': 'whale', '以上合口': () => { height.to(-0.7, 1.4); play('low'); } });
  await tell(16, 18, { '慈愛本為美好': () => { bg(light.to(0.9, 2)); play('light'); }, '求你速速地應允我': 'horn', '求你親近我': () => { play('heart'); man.face('up'); }, '把我贖回': () => { height.to(1.5, 3); play('splash'); glint(CENTRE, 1.6, -2, '#c0ecff', 40); tune([0, 2, 4, 7]); } }, { hold: 2.4, endHold: 3.6 }); await close();
}

async function iLookedForComforters() {
  // 路口一個人伸手，走過的人都沒有停
  openGround({ ...SKY.ash, place: 'judea' }, { mood: 'grief', hill: 1, grass: 160, trees: [[-10, -6, 'olive'], [29, -6, 'broomtree']], sun: null }); const man = cast('大衛', CENTRE, { z: -0.5 }), walkers = shades([['merchant', CENTRE - 13, -1.4, 'ochre'], ['lady', CENTRE + 13, -1.6, 'lilac'], ['officer', CENTRE - 17, -1.5, 'iron'], ['counsellor', CENTRE + 17, -1.3, 'plum']], { colour: '#a49cb4' }); man.face('glum'); await arrive(CENTRE, '走到路口的人身邊');
  await tell(19, 20, { '你知道我受的': () => { man.face('up'); play('harp'); }, '傷破了我的心': () => { man.face('bow'); play('heart'); play('crack'); }, '指望有人體恤': () => { man.face('side'); walkers.slice(0, 2).forEach((person, index) => { person.sp = 2.8; bg(walkTo(person, index ? CENTRE - 14 : CENTRE + 14, person.p.z, index === 1)); }); play('step'); }, '指望有人安慰': () => { man.face('side', true); walkers.slice(2).forEach((person, index) => { person.sp = 3; bg(walkTo(person, index ? CENTRE - 14 : CENTRE + 14, person.p.z, index === 1)); }); play('step'); }, '找不著一個': () => { man.face('glum'); tears(man, 5); play('wind'); } }, { hold: 1.6 });
  await tell(21, 21, { '拿苦膽給我': () => { const bowl = new Actor('bowl', CENTRE + 1, 0, { scale: 0.7, birth: 0.001 }); bg(bowl.birth(0.6)); play('thud'); }, '拿醋給我喝': () => { const cup = new Actor('silvercup', CENTRE + 1.8, 0.1, { scale: 0.44, birth: 0.001 }); bg(cup.birth(0.6)); play('low'); man.face('down'); } }, { hold: 2, endHold: 3.6 }); await close();
}

async function theirTableASnare() {
  // 不停留在咒詛的樣子：只有空下來的筵席、空的帳棚、合上的冊子
  openGround({ ...SKY.dusk, stars: 0.3, place: 'arabia' }, { mood: 'war', hill: 0.9, grass: 70, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']], sun: null }); const board = new Actor('longtable', CENTRE + (P2() ? 1 : 1.4), -1.6, { scale: P2() ? 0.44 : 0.56 }), guests = shades((P2() ? [-1.2, 3.2] : [-2, 4.8]).map((dx, index) => [['prince', 'officer'][index], CENTRE + dx, -1, ['purple', 'iron'][index]]), { colour: '#847c9c' }), net = new Actor('huntnet:0', board.p.x, 0.1, { scale: 0.56, shadow: false, birth: 0.001 }); (P2() ? [-3, 3.6] : [-5, 6.6]).forEach((dx, index) => new Actor('tent:' + (2 + index), CENTRE + dx, -3.6, { scale: 0.7 })); await arrive(CENTRE, '走到筵席旁邊');
  await tell(22, 23, { '他們的筵席': () => { bg(net.birth(1)); play('creak'); poses(guests, 'glum'); }, '變為機檻': 'thud', '不得看見': () => { bg(tweenEnv({ hemiI: 0.4, keyI: 0.3 }, 2)); play('low'); }, '常常戰抖': () => { tremble(guests, 0.1); } });
  await tell(24, 25, { '倒在他們身上': () => { play('thunder'); bolt(CENTRE + (P2() ? 4 : 9), { z: -9 }); }, '變為荒場': () => { bg(Promise.all([...guests].map(person => vanish(person, 3)))); chaffWind(CENTRE, { seconds: 4, rate: 50 }); play('wind'); }, '無人居住': () => { stirDust(CENTRE, 24, 10); play('low'); } }, { hold: 1 });
  await tell(26, 28, { '他們就逼迫': 'low', '罪上加罪': 'wind', '從生命冊上': () => { const book = new Actor('openscroll', CENTRE, -3, { y: P2() ? 4.6 : 4, scale: P2() ? 0.46 : 0.54, sink: 0, shadow: false, birth: 0.001 }); book.u.uLit.value = 0.7; bg(book.birth(1)); play('chime'); later(3.4, () => bg(tween(2, t => { book.u.uBirth.value = Math.max(0.001, 1 - t); }))); }, '義人之中': 'low' }, { hold: 1.4, endHold: 3.2 }); await close();
}

async function iWillPraiseWithASong() {
  // 救恩把他安置在高處；天、地、海一起讚美；錫安建造起來
  openGround({ ...SKY.dusk, stars: 0.3, place: 'shephelah' }, { mood: 'psalm', hill: 0.9, grass: 520, flowers: 0.4, trees: [[-10, -6, 'olive'], [29, -6, 'fig']], sun: null }); const rock = highRock(CENTRE, -2.8, { scale: P2() ? 0.66 : 0.84 }), man = cast('大衛', CENTRE - (P2() ? 1.6 : 2.4), { z: -0.7 }), light = heaven(CENTRE, { z: -3.4, rest: 0.001, width: 0.9 }), humble = people([['widow', CENTRE + 13, -0.8, 'dim'], ['elder', CENTRE + 14.2, -1.1, 'wool'], ['youth', CENTRE + 15.4, -0.7, 'ash'], ['boy', CENTRE + 16.4, -0.5, 'clay', 0.7]], { sp: 3.4 }); man.face('glum'); await arrive(CENTRE, '走到高高的磐石旁', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(29, 29, { '困苦憂傷': 'low', '安置在高處': () => { bg(light.to(1, 2)); play('light'); play('horn'); const height = heightOf(man, man.p.y), x = man.p.x, y = man.p.y; man.face('up'); bg(tween(2.8, t => { man.p.x = lerp(x, CENTRE, t); man.p.z = lerp(-0.7, -2.6, t); height.y = lerp(y, rock.top, t) + Math.sin(t * Math.PI) * 0.6; }).then(() => { play('thud'); glint(CENTRE, rock.top + 0.4, -2.3, '#ffe2a0', 34); })); skyTo('dawn', 5); } }, { hold: 2.6 });
  await tell(30, 33, { '以詩歌讚美': () => { man.face('harp'); tune([0, 2, 4, 5, 7, 9]); sunrise(6); }, '有角有蹄的': 'sheep', '看見了就喜樂': () => { humble.forEach((person, index) => bg(walkTo(person, CENTRE + (P2() ? [1.8, 2.8, -1.8, 3.6] : [2.8, 4.2, -2.8, 5.2])[index], person.p.z, true).then(() => person.face('up')))); play('step'); }, '願你們的心甦醒': 'heart', '聽了窮乏人': () => { poses(humble, 'pray'); play('chime'); } });
  await changeScene(() => { greatSea({ ...SKY.morning }, { mood: 'psalm', near: -1.2, centre: CENTRE }); const choir = people([['elder', CENTRE - (P2() ? 1.6 : 2), 0.8, 'wool'], ['mother', CENTRE - 0.4, 0.6, 'teal'], ['youth', CENTRE + 0.8, 0.8, 'moss']]); poses(choir, 'pray'); flock('dove', 7, { y: 7, z: -8 }); standBy(CENTRE, { lane: 2, up: [4.4, 3.6], pitch: 12 }); });
  await tell(34, 34, { '天和地': 'horn', '洋海和其中': () => { play('splash'); play('whale'); for (let i = 0; i < 5; i++) later(i * 0.4, () => { ripple(CENTRE - 4 + i * 2, -3 - i % 2); glint(CENTRE - 4 + i * 2, 1, -3, '#d8f4ff', 14); }); }, '都讚美他': () => { tune([4, 5, 7, 9]); } }, { hold: 1.4 });
  await changeScene(() => { cityGate({ ...SKY.gold }, { centre: CENTRE, elders: 0, extras: false, bench: 99, z: -5, mood: 'light' }); const folk = pilgrims(P2() ? 6 : 9, CENTRE - 13, { z: -0.8, spacing: 1.2, speed: 3 }); lineUp(folk, CENTRE + 0.4, P2() ? 1.1 : 1.5); standBy(CENTRE); });
  await tell(35, 36, { '拯救錫安': () => { const light = heaven(CENTRE, { z: -4.6, rest: 0.001, width: 1.4 }); bg(light.to(1, 2)); play('light'); }, '在那裡居住': () => { play('drum'); petals(24, CENTRE, 16); }, '也要住在其中': () => { tune([0, 2, 4, 5, 7, 9, 12]); petals(24, CENTRE, 16); play('horn'); } }, { hold: 1.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [sunkInDeepMire, aStrangerToMyBrothers, deliverMeFromTheDeep, iLookedForComforters, theirTableASnare, iWillPraiseWithASong];
