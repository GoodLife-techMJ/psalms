// 詩篇第七篇：像獅子一樣追來的人；上帝是公義的審判者；挖坑的掉進自己的坑
import { Actor, P2, R, bg, glint, later, lerp, play, tween } from './kit.js';
import { shieldOfLight, stirDust } from './psalmland.js';
import { heightOf, highRock, lineUp, poses, shadeBeasts, shades, skyTo, tune, volley } from './psalmthings.js';
import { israelites, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { assembly } from './gathering.js';

const CENTRE = 10.4;

async function likeALion() {
  openGround({ ...SKY.ember, place: 'negev' }, { mood: 'war', hill: 1.3, grass: 120, trees: [[-9, -5.8, 'rock:2'], [26, -5.8, 'rock:3']], sun: [0.05, 0.1] }); const rock = highRock(CENTRE + 0.6, -2.4, { scale: P2() ? 0.6 : 0.7 }), david = cast('逃難的大衛', CENTRE - 1.2, { z: -0.6 }), pack = shadeBeasts('lion', [[CENTRE - (P2() ? 4.4 : 7.4), -1.4], [CENTRE + (P2() ? 4.6 : 7.6), -1.6], [CENTRE + (P2() ? 3.4 : 5.6), -3.4]]), ring = shieldOfLight(david, { size: 3.8 }); void rock; await arrive(CENTRE, '走進傍晚的曠野');
  await tell(1, 2, { '流離歌': 'harp', '我投靠你': () => { david.named(2.4); david.face('pray'); ring.to(0.5, 1.6); }, '追趕我的人': () => { pack.closeIn(0.25, 2.4); play('roar'); }, '救拔出來': 'flute', '像獅子': () => { pack.closeIn(0.6, 2); play('roar'); david.face('side'); }, '甚至撕碎': 'low', '無人搭救': () => { ring.to(1, 1); pack.closeIn(0.3, 2); play('wind'); } }, { endHold: 2.4 }); await close();
}

async function ifThereIsGuilt() {
  openGround({ ...SKY.mist, place: 'wadi' }, { mood: 'strings', hill: 1, grass: 160, trees: [[-1.4, -5.4, 'olive'], [22, -5.4, 'olive']] }); const david = cast('逃難的大衛', CENTRE, { z: -0.6 }), foes = shades([['officer', CENTRE - (P2() ? 3.6 : 6), -2], ['scoundrel', CENTRE + (P2() ? 3 : 5), -1.8], ['officer', CENTRE + (P2() ? 4.2 : 6.4), -2.3]]); await arrive(CENTRE, '走到大衛面前');
  await tell(3, 5, { '我若行了這事': () => { david.face('down'); play('low'); }, '在我手裡': () => { david.face('pray'); glint(CENTRE, 2.4, -0.5, '#ffffff', 18); }, '以惡報那': 'breath', '我也救了他': 'harp', '仇敵追趕我': () => { foes.forEach(person => bg(walkTo(person, CENTRE + (person.p.x < CENTRE ? -1.6 : 1.4 + R()), -1.2, person.p.x > CENTRE))); play('drum'); }, '踏在地下': () => { david.face('bow'); play('thud'); }, '歸於灰塵': () => { stirDust(CENTRE, 40, 5); play('wind'); } }, { endHold: 1.6 }); await close();
}

async function judgeOfThePeoples() {
  // 眾民圍成一圈，上面有光照下來
  openGround({ ...SKY.storm, place: 'ridge' }, { mood: 'light', hill: 1.1, grass: 420, trees: [[-10, -5.8, 'oak'], [28, -5.8, 'oak']] }); const crowd = assembly(P2() ? 12 : 22, CENTRE, { standing: true, inner: 1.7 }), david = cast('大衛', CENTRE, { z: -0.9 }), light = heaven(CENTRE, { z: -3.4, rest: 0.1, width: 0.8 }), ring = shieldOfLight(david, { size: 3.8 }); david.face('up'); await arrive(CENTRE, '走進眾民當中');
  await tell(6, 7, { '在怒中起來': 'thunder', '敵人的暴怒': 'low', '為我興起': () => { david.face('pray'); play('horn'); }, '施行審判': () => { bg(light.to(0.7, 2)); play('light'); }, '眾民的會': () => { poses(crowd, 'up'); play('drum'); }, '歸於高位': () => { light.pulse(1.4); skyTo('gold', 4); } });
  await tell(8, 9, { '向眾民施行審判': 'horn', '我心中的純正': () => { david.face('down'); play('harp'); }, '惡人的惡斷絕': 'wind', '堅立義人': 'chime', '察驗人的心腸肺腑': () => { poses(crowd, 'down'); play('breath'); } });
  await tell(10, 11, { '我的盾牌': () => { ring.to(1, 1.4); david.face('up'); }, '心裡正直': 'chime', '公義的審判者': () => { light.pulse(1.5); poses(crowd, 'bow'); }, '天天': () => { play('thunder'); ring.glance(); } }, { endHold: 2.6 }); await close();
}

async function fallsIntoHisOwnPit() {
  openGround({ ...SKY.dust, place: 'judea' }, { mood: 'dust', hill: 1, grass: 140, trees: [[-8, -5.6, 'olive'], [25, -5.6, 'olive']] }); const digger = shades([['scoundrel', CENTRE, -0.9]])[0], spade = holding(digger, 'spade', { dx: 0.5, dy: 0.3, scale: 0.7 }), pit = new Actor('pit', CENTRE + 1.9, -0.6, { scale: 0.3, shadow: false, y: 0.62 }), folk = israelites(P2() ? 5 : 8, CENTRE + 15, { z: -0.6 }), david = cast('大衛', CENTRE + 13.6, { z: -0.4 }), grow = value => bg(tween(1.2, t => { const from = pit.mesh.scale.x; pit.mesh.scale.setScalar(lerp(from, value, t)); })); digger.face('side'); await arrive(CENTRE, '走到挖坑的人旁邊');
  await tell(12, 14, { '若有人不回頭': 'low', '磨快': 'clang', '弓必上弦': 'creak', '他所射的是火箭': () => { volley([CENTRE - 8, 5, -3], [CENTRE + 8, 3, -4], 4, { seconds: 1.2, high: 2 }); play('fire'); }, '所懷的是毒害': () => { digger.face('down'); play('say2'); }, '是虛假': 'low' });
  await tell(15, 16, { '他掘了坑': () => { digger.face('bow'); play('dig'); stirDust(CENTRE + 1.9, 20, 2); grow(2); }, '又挖深了': () => { play('dig'); stirDust(CENTRE + 1.9, 26, 2.4); grow(3.3); }, '竟掉在': () => { spade.drop(); bg((async () => { await walkTo(digger, CENTRE + 1.9, -0.72); heightOf(digger, 0.75).to(-0.75, 0.5); play('thud'); stirDust(CENTRE + 1.9, 40, 3); digger.face('up'); })()); }, '臨到他自己的頭上': 'low', '自己的腦袋上': () => { play('wind'); } }, { endHold: 1.4 });
  await tell(17, 17, { '耶和華的公義': () => { skyTo('gold', 2.6); lineUp([david, ...folk], CENTRE - (P2() ? 1.6 : 1), P2() ? 1 : 1.3, { z: 0.6, left: true }); play('light'); }, '稱謝他': () => tune(), '至高者的名': () => { later(1.2, () => { cheer(folk, CENTRE); }); } }, { endHold: 4.4 }); await close(1.8);
}

export const SCENES = [likeALion, ifThereIsGuilt, judgeOfThePeoples, fallsIntoHisOwnPit];
