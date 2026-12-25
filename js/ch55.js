// 詩篇第五十五篇：但願我有翅膀像鴿子；把你的重擔卸給耶和華
import { Actor, G, P2, bg, flock, glint, later, lerp, onUpdate, people, petals, play, tween, tweenEnv } from './kit.js';
import { chaffWind, shieldOfLight } from './psalmland.js';
import { birdFlight, lineUp, poses, shades, skyTo, tears, tune } from './psalmthings.js';
import { israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { cityGate } from './town.js';
import { openGround } from './kingdom.js';
import { cedarPorch } from './citadel.js';
import { quake } from './battle.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function fearAndTrembling() {
  // 恐懼像黑色的浪，一圈一圈漫過來
  openGround({ ...SKY.deepnight, stars: 0.5, place: 'scorched' }, { mood: 'grief', hill: 0.8, grass: 160, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']] }); const man = cast('大衛', CENTRE, { z: -0.6 }), voices = shades(Array.from({ length: P2() ? 6 : 10 }, (_, index) => { const side = index % 2 ? 1 : -1, slot = Math.floor(index / 2); return [['officer', 'counsellor', 'scoundrel'][index % 3], CENTRE + side * ((P2() ? 2 : 2.8) + slot * (P2() ? 0.94 : 1.3)), -1.9 - slot % 2 * 0.6, 'dim', 1.1]; }), { hidden: true, colour: '#58506c' }); man.face('pray'); await arrive(CENTRE, '走到大衛身邊');
  await tell(1, 2, { '（大衛的訓誨詩': 'harp', '求你留心聽': () => { man.face('up'); play('heart'); }, '不要隱藏': 'low', '側耳聽我': () => { man.face('pray'); }, '發聲唉哼': () => { man.face('glum'); play('wind'); } });
  await tell(3, 3, { '仇敵的聲音': () => { voices.appear(0.8); poses(voices, 'side', index => index % 2 === 1); play('say5'); }, '罪孽加在我身上': 'thud', '發怒氣逼迫我': () => { voices.forEach(person => bg(walkTo(person, person.p.x + (person.p.x < CENTRE ? 0.6 : -0.6), person.p.z, person.p.x > CENTRE))); play('drum'); } });
  await tell(4, 5, { '甚是疼痛': () => { man.face('bow'); play('heart'); }, '臨到我身': 'low', '恐懼戰兢': () => { tremble([man], 0.14); play('heart'); play('heart'); }, '漫過了我': () => { bg(tweenEnv({ hemiI: 0.3, keyI: 0.2 }, 2)); play('roar'); quake(0.1, 1.6); } }, { hold: 1, endHold: 3 }); await close();
}

async function wingsLikeADove() {
  // 鴿子從城上飛走，畫面跟著牠到曠野；回頭看城牆上有影子繞行
  cityGate({ ...SKY.dusk, stars: 0.1 }, { centre: CENTRE, elders: 0, extras: false, bench: 99, z: -5.4, mood: 'strings' }); const man = cast('大衛', CENTRE - 0.6, { z: -0.7 }); man.face('up'); await arrive(CENTRE, '走到城門口', { up: [4.6, 3.7] });
  birdFlight([CENTRE + 0.2, 1.8, -1], [CENTRE + (P2() ? 8 : 14), 8, -4], { seconds: 6, scale: 1.2, high: 2 });
  await tell(6, 6, { '翅膀像鴿子': () => { play('bird'); glint(CENTRE, 2.4, -1, '#ffffff', 20); }, '我就飛去': 'wind', '得享安息': 'harp' });
  const wild = await changeScene(() => { openGround({ ...SKY.dawn, place: 'negev' }, { mood: 'still', hill: 1, grass: 80, trees: [[CENTRE + (P2() ? 1.8 : 3), -2.4, 'broomtree'], [-10, -6, 'rock:2'], [30, -6, 'rock:1']] }); const dove = birdFlight([CENTRE - (P2() ? 7 : 12), 7, -4], [CENTRE + (P2() ? 1.2 : 2.2), 2.4, -2], { seconds: 4, scale: 1.2, high: 1 }), traveller = cast('大衛', CENTRE - 0.4, { z: -0.7 }); traveller.face('sit'); standBy(CENTRE); return { dove, traveller }; });
  await tell(7, 8, { '宿在曠野': () => { play('wind'); }, '逃到避所': () => { wild.traveller.face('up'); play('bird'); }, '狂風暴雨': () => { chaffWind(CENTRE, { seconds: 3, rate: 50 }); play('wind'); } }, { hold: 1 });
  const city = await changeScene(() => { cityGate({ ...SKY.night, stars: 0.6, place: 'oldcity' }, { centre: CENTRE + (P2() ? 1 : 2.4), elders: 0, extras: false, bench: 99, z: -4.4, mood: 'war' }); const patrol = shades(Array.from({ length: P2() ? 3 : 5 }, (_, index) => [['officer', 'scoundrel', 'soldier'][index % 3], CENTRE + (index - 2) * (P2() ? 2 : 3), -3.2, 'dim', 0.9]), { colour: '#6c6488' }), quarrel = shades([['merchant', CENTRE - 1.2, -1.2, 'ochre'], ['counsellor', CENTRE + 0.2, -1.2, 'plum']], { colour: '#8c84a4' }); patrol.forEach((person, index) => { const from = person.p.x; onUpdate(() => { person.p.x = from + Math.sin(G.time * 0.5 + index) * (P2() ? 1 : 1.6); person.a.flip = Math.cos(G.time * 0.5 + index) < 0; }); person.face('side'); }); quarrel[0].face('side'); quarrel[1].face('side', true); standBy(CENTRE); return { patrol, quarrel }; });
  await tell(9, 9, { '變亂他們的舌頭': () => { play('thunder'); play('say3'); play('say5'); }, '強暴爭競': () => { tremble(city.quarrel, 0.1); play('say2'); } });
  await tell(10, 11, { '晝夜繞行': 'step', '罪孽和奸惡': 'low', '不離街市': () => { play('say5'); play('wind'); } }, { endHold: 3 }); await close();
}

async function myCloseFriend() {
  // 兩個人一同走進殿；朋友鬆開手，走進影子裡
  sanctuary({ ...SKY.gold, place: 'hebron' }, { centre: CENTRE + (P2() ? 0.6 : 1.4), altarX: CENTRE + (P2() ? 3.6 : 6.4), priests: 0, mood: 'strings' }); const man = cast('大衛', CENTRE - 0.7, { z: -0.6 }), friend = people([['counsellor', CENTRE + 0.4, -0.6, 'saffron']])[0], crowd = israelites(P2() ? 3 : 5, CENTRE - 14, { z: -1.6, spacing: 1.2 }); man.face('side'); friend.face('side', true); await arrive(CENTRE, '走到兩個朋友身邊');
  await tell(12, 12, { '不是仇敵辱罵我': () => { play('low'); }, '還可忍耐': 'harp', '必躲避他': () => { man.face('glum'); } });
  await tell(13, 14, { '不料是你': () => { man.face('side'); play('heart'); }, '我知己的朋友': () => { friend.face('down'); play('chime'); }, '彼此談論': () => { friend.face('side', true); play('say4'); play('say2'); }, '在　神的殿中同行': () => { lineUp(crowd, CENTRE - (P2() ? 0.4 : 0.8), P2() ? 1.7 : 1.9); bg(walkTo(man, CENTRE + 0.3, -0.6)); bg(walkTo(friend, CENTRE + 1.5, -0.6)); play('step'); tune([0, 2, 4, 2]); } }, { hold: 1.6 });
  await tell(15, 15, { '忽然臨到他們': () => { skyTo('ash', 3); friend.a.mat.color.set('#6c6880'); friend.face('side'); play('low'); bg(walkTo(friend, CENTRE + 14, -0.8)); man.face('side'); }, '都是邪惡': () => { man.face('glum'); tears(man, 4); play('wind'); } }, { hold: 1.4, endHold: 3.4 }); await close();
}

async function eveningMorningAndNoon() {
  // 晚上、早晨、晌午，天色換三次，禱告的人還在那裡
  openGround({ ...SKY.dusk, stars: 0.3, place: 'hunt' }, { mood: 'psalm', hill: 0.9, grass: 460, trees: [[-10, -6, 'olive'], [29, -6, 'oak']] }); const man = cast('大衛', CENTRE, { z: -0.7 }), light = heaven(CENTRE, { z: -2, rest: 0.1, width: 0.6 }); man.face('pray'); await arrive(CENTRE, '走到禱告的人身邊');
  await tell(16, 16, { '求告　神': 'harp', '必拯救我': () => { bg(light.to(0.5, 2)); play('light'); } });
  await tell(17, 17, { '晚上': () => { skyTo('night', 1.2, { stars: 1 }); play('star'); man.face('glum'); }, '早晨': () => { skyTo('dawn', 1.2); play('bird'); man.face('pray'); }, '晌午': () => { skyTo('noon', 1.2); play('chime'); man.face('up'); }, '必聽我的聲音': () => { bg(light.to(0.9, 2)); play('light'); } }, { hold: 1.8 });
  await tell(18, 19, { '使我得享平安': () => { shieldOfLight(man, { size: 4, daylight: true }).to(0.8, 1.6); play('harp'); }, '從太古常存的': () => { play('horn'); }, '苦待他': 'low' });
  const table = await changeScene(() => { cedarPorch({ ...SKY.dusk, stars: 0.2 }, { mood: 'hold', centre: CENTRE, lamps: P2() ? 8 : 16 }); const board = new Actor('longtable', CENTRE, -1.4, { scale: P2() ? 0.5 : 0.66 }), traitor = shades([['counsellor', CENTRE + (P2() ? 2.7 : 4), -0.9, 'saffron', 1.04]], { colour: '#a49cb8' })[0], guest = people([['youth', CENTRE - (P2() ? 2.7 : 4), -0.9, 'sky']])[0]; new Actor('milkbowl', CENTRE - 0.5, -1.2, { y: 1.8, scale: 0.6, sink: 0, shadow: false }); new Actor('oilcruse', CENTRE + 0.4, -1.2, { y: 1.8, scale: 0.6, sink: 0, shadow: false }); const blade = new Actor('swordblade', CENTRE + (P2() ? 3.3 : 4.7), -0.8, { y: 1, scale: 0.5, sink: 0, shadow: false, birth: 0.001 }); traitor.face('side', true); guest.face('side'); void board; standBy(CENTRE); return { traitor, guest, blade }; });
  await tell(20, 21, { '背了約': () => { play('crack'); }, '如奶油光滑': () => { table.traitor.face('down'); play('say4'); }, '懷著爭戰': 'drum', '比油柔和': 'say2', '拔出來的刀': () => { bg(table.blade.birth(0.6)); play('clang'); glint(table.blade.p.x, 2, -1.4, '#d8e8ff', 24); table.guest.face('glum'); } }, { hold: 1.8, endHold: 3 }); await close();
}

async function castYourBurden() {
  // 背著大包袱的人走上來，把擔子放下，光把它接過去
  openGround({ ...SKY.dawn, place: 'harod' }, { mood: 'light', hill: 0.8, grass: 760, flowers: 0.8, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); const man = people([['father', CENTRE - (P2() ? 2.4 : 3.6), -0.6, 'ochre']], { sp: 0.9 })[0], pack = holding(man, 'bundle', { dx: -0.36, dy: 1.06, scale: 1.1 }), light = heaven(CENTRE + 0.4, { z: -1.6, rest: 0.3, width: 0.8 }), david = cast('大衛', CENTRE + (P2() ? 2 : 3), { z: -0.8 }); man.face('glum'); david.face('side', true); await arrive(CENTRE, '走到背著重擔的人身邊');
  await tell(22, 22, { '把你的重擔': () => { bg(walkTo(man, CENTRE - 0.4, -0.6)); play('step'); play('low'); }, '卸給耶和華': () => { pack.drop(); const load = new Actor('bundle', CENTRE + 0.4, -0.7, { y: 0.8, scale: 1.1, sink: 0, shadow: false }); play('thud'); man.face('down'); later(0.8, () => { bg(light.to(1.1, 2)); play('light'); bg(tween(4, t => { load.p.y = lerp(0.8, P2() ? 13 : 9, t * t); load.u.uLit.value = t; }).then(() => load.remove())); }); }, '必撫養你': () => { man.face('up'); play('harp'); glint(man.p.x, 1.6, -0.3, '#ffe2a0', 26); }, '永不叫義人動搖': () => { tune([0, 2, 4, 5, 7]); } }, { hold: 2.4 });
  await tell(23, 23, { '滅亡的坑': 'low', '不到半世': 'wind', '但我要倚靠你': () => { david.face('pray'); man.face('pray'); play('light'); flock('dove', 6, { y: 7, z: -8 }); petals(28, CENTRE, 16); tune([4, 7, 9, 12]); } }, { hold: 1.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [fearAndTrembling, wingsLikeADove, myCloseFriend, eveningMorningAndNoon, castYourBurden];
