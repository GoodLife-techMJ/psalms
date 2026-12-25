// 詩篇第三十二篇：閉口不說，地就乾了；說出來，就得了赦免
import { Actor, Beast, G, P2, bg, later, onUpdate, people, petals, play, setMood, tween } from './kit.js';
import { chaffWind, cord, moonByNight, shieldOfLight, stirDust, way } from './psalmland.js';
import { heightOf, highRock, lineUp, poses, skyTo, tune } from './psalmthings.js';
import { israelites } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { greatSea } from './wonders.js';
import { farLights, quake } from './battle.js';

const CENTRE = 10.4;

async function whenIKeptSilent() {
  // 裂開的旱地；一塊大石頭壓著他，夜裡、白天都一樣重
  openGround({ ...SKY.gold, place: 'negevfield' }, { mood: 'strings', hill: 0.6, grass: 260, trees: [[-9, -5.8, 'olive'], [28, -5.8, 'olive']] }); const glad = people([['widow', CENTRE - 0.8, -0.8, 'sky'], ['elder', CENTRE + 0.6, -0.9, 'wool']]), light = heaven(CENTRE, { z: -2, rest: 0.4, width: 0.5 }); void light; poses(glad, 'up'); await arrive(CENTRE, '走到這裡的人身邊');
  await tell(1, 2, { '訓誨詩': 'harp', '得赦免其過': () => { poses(glad, 'pray'); play('light'); }, '是有福的': () => { petals(16, CENTRE, 10); play('chime'); }, '沒有詭詐': 'harp' }, { endHold: 1.4 });
  const dry = await changeScene(() => { openGround({ ...SKY.scorch, place: 'paran' }, { mood: 'grief', hill: 0.6, grass: 40, flowers: 0, trees: [] }); moonByNight(); const tree = new Actor('baretree:1', CENTRE + (P2() ? 2.8 : 5), -3.4, { scale: 0.9 }), man = cast('大衛', CENTRE, { z: -0.6 }), load = new Actor('rock:3', CENTRE, -0.7, { y: 2.2, scale: 0.8, sink: 0, shadow: false, birth: 0.001 }); void tree; man.face('sit'); standBy(CENTRE); return { man, load }; });
  await tell(3, 4, { '閉口不認罪': () => { setMood('none'); play('breath'); }, '終日唉哼': () => { dry.man.face('glum'); play('low'); }, '黑夜白日': () => { setMood('grief'); skyTo('deepnight', 1.4, { stars: 1 }); later(1.6, () => skyTo('scorch', 1.4)); }, '在我身上沉重': () => { bg(dry.load.birth(1)); play('thud'); quake(0.12, 1); dry.man.face('bow'); }, '夏天的乾旱': () => { chaffWind(CENTRE, { seconds: 3, rate: 40 }); play('wind'); } }, { hold: 1.4, endHold: 2.8 }); await close();
}

async function iAcknowledged() {
  openGround({ ...SKY.dusk, place: 'paran' }, { mood: 'strings', hill: 0.6, grass: 60, trees: [] }); const man = cast('大衛', CENTRE, { z: -0.6 }), bare = new Actor('baretree:1', CENTRE + (P2() ? 2.8 : 5), -3.4, { scale: 0.9 }), leafy = new Actor('tree:olive', CENTRE + (P2() ? 2.8 : 5), -3.3, { scale: 1.1, birth: 0.001 }), load = new Actor('rock:3', CENTRE, -0.7, { y: 1.9, scale: 0.8, sink: 0, shadow: false }), light = heaven(CENTRE, { z: -1.8, rest: 0.001, width: 0.6 }); man.face('bow'); await arrive(CENTRE, '走到大衛身邊');
  await tell(5, 5, { '向你陳明': () => { man.face('pray'); play('horn'); }, '不隱瞞': 'heart', '承認我的過犯': () => { man.face('bow'); play('low'); }, '你就赦免': () => { bg(light.to(1.1, 1.4)); play('light'); const from = load.p.x; bg(tween(1.6, t => { load.p.x = from + t * 5; load.p.y = 1.9 - t * t * 1.3; load.mesh.rotation.z = -t * 4; }, t => t).then(() => { play('thud'); stirDust(from + 5, 20, 3); })); man.face('up'); skyTo('morning', 3); later(1, () => { bg(leafy.birth(1.6)); bg(tween(1.6, t => { bare.u.uBirth.value = Math.max(0.001, 1 - t); })); petals(24, CENTRE, 14); }); } }, { hold: 1.2 });
  const flood = await changeScene(() => { const sea = greatSea({ ...SKY.storm }, { mood: 'flood', near: -1.2, centre: CENTRE }), rock = highRock(CENTRE + 0.6, 0.9, { scale: P2() ? 0.4 : 0.5 }), person = cast('大衛', CENTRE + 0.6, { z: 1.1 }); heightOf(person, rock.top); const ring = shieldOfLight(person, { size: 4.4, rings: 3 }), choir = heaven(CENTRE + 0.6, { z: -2, rest: 0.2, width: 0.5 }); person.face('pray'); standBy(CENTRE, { lane: 2, up: [4.2, 3.4], pitch: 12 }); return { sea, rock, person, ring, choir }; });
  await tell(6, 7, { '趁你可尋找': 'harp', '大水泛溢': () => { flood.sea.rise(1.1, 2.4); play('bigsplash'); }, '不能到他那裡': () => { flood.ring.to(0.8, 1.6); play('light'); }, '藏身之處': () => { flood.person.face('down'); play('chime'); }, '得救的樂歌': () => { const lamps = farLights(200); for (let i = 0; i < (P2() ? 26 : 40); i++) { const angle = i / (P2() ? 26 : 40) * Math.PI * 2; lamps.add(CENTRE + 0.6 + Math.cos(angle) * (P2() ? 3 : 4.4), flood.rock.top + 1.2 + Math.sin(angle) * 2, 0.6, i % 2 ? '#ffe2a0' : '#c0e8ff', G.time + i * 0.09, 0.3); } tune([0, 2, 4, 5, 7, 9], 0.36); }, '四面環繞我': () => { flood.sea.calm(3); skyTo('dawn', 3); play('harp'); } }, { hold: 1.4, endHold: 2.6 }); await close();
}

async function theWayYouShouldGo() {
  openGround({ ...SKY.morning, place: 'shephelah' }, { mood: 'psalm', hill: 0.6, grass: 620, flowers: 0.4, trees: [[-10, -6.8, 'oak'], [30, -6.6, 'olive']] }); const road = way(t => [CENTRE - 16 + 36 * t, -1.6 - Math.sin(t * Math.PI * 1.3) * 1.2], { wide: 1.4 }), mule = new Beast('horse', CENTRE + 1.8, -0.7, { s: 0.92, sp: 1.6 }), keeper = people([['reaper', CENTRE - 0.6, -0.6, 'ochre']])[0], rope = cord(() => [keeper.p.x + 0.4, 1.7, -0.5], () => [mule.p.x - 1 + (mule.rest ? 0 : 0), 1.8, -0.6], { slack: 0.2, colour: '#4c3424' }); mule.t = 999; mule.rest = true; keeper.face('side'); await arrive(CENTRE, '走到路旁邊', { pitch: 18, up: [3, 2], lane: 1.5 });
  await tell(8, 9, { '我要教導你': 'light', '當行的路': () => { bg(road.lit(0.9, 2.4)); play('chime'); }, '定睛在你身上': () => { const light = heaven(CENTRE, { z: -2.4, rest: 0.5, width: 0.4 }); void light; keeper.face('up'); }, '無知的騾馬': () => { onUpdate(() => { mule.p.x = CENTRE + 1.8 + Math.sin(G.time * 6) * 0.08 * (mule.calm ? 0 : 1); }); keeper.face('side'); rope.pull(-0.1, 0.4); play('step'); }, '嚼環轡頭': () => { rope.pull(-0.2, 0.3); play('creak'); }, '不能馴服': () => { stirDust(CENTRE + 1.8, 20, 3); play('thud'); } }, { hold: 1 });
  await tell(10, 11, { '必多受苦楚': () => { mule.calm = true; rope.fall(); play('low'); }, '四面環繞他': () => { shieldOfLight(keeper, { size: 4, daylight: true }).to(0.9, 1.6); play('light'); }, '歡喜快樂': () => { const folk = israelites(P2() ? 5 : 8, CENTRE + 13, { z: -1.9 }); lineUp(folk, CENTRE + 0.4, P2() ? 1.2 : 1.4); play('flute'); later(3, () => cheer(folk, CENTRE)); }, '都當歡呼': () => { petals(40, CENTRE, 18); play('horn'); tune([0, 2, 4, 7]); } }, { hold: 1.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [whenIKeptSilent, iAcknowledged, theWayYouShouldGo];
