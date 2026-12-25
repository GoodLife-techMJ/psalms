// 詩篇第三十九篇：默然無聲，火卻燒起來；年日窄如手掌；我是客旅
import { Actor, Beast, G, P, P2, R, bg, glint, glow, later, onUpdate, people, play, setMood, tween } from './kit.js';
import { way } from './psalmland.js';
import { poses, shades, skyTo, tears, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { openGround } from './kingdom.js';
import { lampFor } from './citadel.js';
import { farLights } from './battle.js';

const CENTRE = 10.4;

async function iWasSilent() {
  // 他坐著，一句話也不說；胸口有一點火，愈來愈亮
  openGround({ ...SKY.dusk, stars: 0.4, place: 'mizpah' }, { mood: 'strings', hill: 0.9, grass: 420, trees: [[-9, -5.8, 'oak'], [28, -5.8, 'oak']], sun: null }); const man = cast('大衛', CENTRE, { z: -0.7 }), singer = people([['singer', CENTRE - (P2() ? 2.2 : 3), -1.2, 'purple']])[0], wicked = shades([['prince', CENTRE + (P2() ? 2.4 : 3.6), -1.4, 'purple'], ['scoundrel', CENTRE + (P2() ? 3.4 : 4.8), -1.7]]), ember = { k: 0 }; holding(singer, 'lyre', { dx: 0.42, dy: 0.62, scale: 0.56 }); glow(CENTRE, 1.6, 0.1, () => ember.k * (0.9 + Math.sin(G.time * 9) * 0.1), { c: '#ff8a3c', dist: 6, k: 2.4 }); onUpdate(dt => { if (R() < dt * 26 * ember.k) P().emit({ x: CENTRE + (R() - 0.5) * 0.4, y: 1.5, z: -0.4, vy: 0.9 + R() * 0.8, vx: (R() - 0.5) * 0.4, life: 0.9, size: 0.09, color: R() < 0.5 ? '#ff9a4c' : '#ffd060', bright: 1.6 }); }); poses(wicked, 'side', () => true); man.face('sit'); await arrive(CENTRE, '走到大衛身邊');
  await tell(1, 1, { '伶長耶杜頓': () => { singer.face('down'); play('harp'); }, '謹慎我的言行': 'low', '惡人在我面前': () => { play('say3'); }, '勒住我的口': () => { setMood('none'); man.face('down'); play('breath'); } }, { hold: 1 });
  await tell(2, 3, { '默然無聲': () => { singer.face('side', true); }, '愁苦就發動了': () => { man.face('glum'); play('low'); }, '在我裡面發熱': () => { bg(tween(2, t => { ember.k = t * 0.5; })); play('heart'); }, '火就燒起': () => { bg(tween(1, t => { ember.k = 0.5 + t * 0.7; })); play('fire'); }, '用舌頭說話': () => { man.face('up'); setMood('strings'); play('horn'); } }, { hold: 1.6, endHold: 3.4 }); await close();
}

async function aHandbreadth() {
  // 一根蠟燭那麼短的光；人來人往，都只是影子
  openGround({ ...SKY.deepnight, stars: 0.9, place: 'salem' }, { mood: 'strings', hill: 0.8, grass: 240, trees: [[-9, -5.8, 'olive'], [28, -5.8, 'olive']] }); const man = cast('大衛', CENTRE - (P2() ? 1.4 : 2), { z: -0.6 }), lamp = lampFor(man), span = { k: 1 }, bar = farLights(80), from = CENTRE + (P2() ? 0.2 : 0.4), long = P2() ? 3.4 : 5; for (let i = 0; i < 36; i++) bar.add(from + i / 35 * long, 2.6, -1.4, '#ffd890', -1, 0.2); bar.u.k.value = 0; man.face('up'); await arrive(CENTRE, '走到大衛身邊');
  await tell(4, 4, { '曉得我身之終': () => { man.face('pray'); play('harp'); }, '壽數幾何': () => { bg(tween(1.4, t => { bar.u.k.value = t; })); play('light'); }, '生命不長': 'low' }, { hold: 1 });
  await tell(5, 5, { '窄如手掌': () => { bg(tween(2, t => { span.k = 1 - t * 0.8; bar.mesh.scale.x = span.k; bar.mesh.position.x = from * (1 - span.k); })); play('breath'); }, '如同無有': () => { bg(tween(1.4, t => { bar.u.k.value = 1 - t; })); play('wind'); }, '全然虛幻': () => { bg(tween(1.2, t => { lamp.k = 1 - t * 0.7; })); play('low'); } }, { hold: 1.4, endHold: 1 });
  const walkers = shades([['merchant', CENTRE - 13, -2.2, 'plum'], ['officer', CENTRE - 15, -1.8], ['prince', CENTRE + 13, -2, 'purple'], ['counsellor', CENTRE + 15, -2.4], ['woman', CENTRE - 17, -2.1], ['scoundrel', CENTRE + 17, -1.8]], { colour: '#3c3858' });
  await tell(6, 6, { '實係幻影': () => { walkers.forEach((person, index) => { person.sp = 3.4; bg(walkTo(person, CENTRE + (person.p.x < CENTRE ? 16 : -16) + index, person.p.z)); bg(tween(5, t => { person.a.u.uBirth.value = Math.max(0.001, 1 - Math.max(0, t - 0.4) * 1.6); })); }); play('step'); }, '積蓄財寶': () => { const hoard = new Actor('goldheap:3', CENTRE + (P2() ? 2 : 2.8), -0.9, { scale: 0.6, birth: 0.001 }); bg(hoard.birth(0.8)); play('clang'); later(2.2, () => bg(tween(1.6, t => { hoard.u.uBirth.value = Math.max(0.001, 1 - t); }))); }, '有誰收取': 'wind' }, { hold: 1.4, endHold: 3.6 }); await close();
}

async function aSojournerWithYou() {
  openGround({ ...SKY.ember, stars: 0.3, place: 'negev' }, { mood: 'grief', hill: 0.9, grass: 120, trees: [[-9, -5.8, 'tamarisk'], [28, -5.8, 'tamarisk']], sun: [-0.1, 0.05] }); const man = cast('大衛', CENTRE, { z: -0.7 }), coat = new Actor('mothcoat:0', CENTRE + (P2() ? 2.2 : 3), -1, { y: 0.9, scale: 0.6, birth: 0.001, shadow: false }), light = heaven(CENTRE, { z: -2.4, rest: 0.001, width: 0.5 }); man.face('up'); await arrive(CENTRE, '走到大衛身邊');
  await tell(7, 9, { '我等甚麼呢': () => { play('wind'); }, '我的指望': () => { bg(light.to(0.6, 2)); man.face('pray'); play('light'); }, '一切的過犯': 'low', '默然不語': () => { man.face('down'); setMood('none'); play('breath'); } });
  await tell(10, 11, { '免去': () => { setMood('grief'); man.face('pray'); }, '便消滅': 'low', '罪惡懲罰他': () => { bg(coat.birth(1)); }, '被蟲所咬': () => { coat.setArt('mothcoat:1'); play('creak'); glint(coat.p.x, 1.8, -0.8, '#c8b090', 14); }, '真是虛幻': 'wind' }, { hold: 1 });
  const road = await changeScene(() => { openGround({ ...SKY.dusk, stars: 0.5, place: 'haran' }, { mood: 'strings', hill: 0.6, grass: 260, trees: [[-1, -6.6, 'tamarisk'], [22, -6.6, 'tamarisk']], sun: null }); const path = way(t => [CENTRE - 14 + 32 * t, -0.8 - Math.sin(t * Math.PI) * 1], { wide: 1.4 }), traveller = cast('大衛', CENTRE, { z: -0.6, speed: 1 }), staff = holding(traveller, 'staff', { dx: 0.46, dy: 0, scale: 0.88 }), fathers = shades([['abraham', CENTRE + 1.8, -1.6, 'wool'], ['elder', CENTRE + (P2() ? 2.9 : 3.4), -1.7, 'clay'], ['judge', CENTRE + (P2() ? 3.9 : 5), -1.6, 'wool']], { hidden: true, colour: '#e8dcb8' }), camels = P2() ? [] : [new Beast('camel', CENTRE + 7.4, -2.2, { s: 0.9 })], tent = new Actor('tent:2', CENTRE - (P2() ? 2.6 : 3.8), -4, { scale: 0.9, edge: '#ffd890' }); void staff; void camels; void tent; traveller.face('up'); standBy(CENTRE); return { path, traveller, fathers }; });
  await tell(12, 12, { '聽我的禱告': () => { road.traveller.face('pray'); play('harp'); }, '我流淚': () => { tears(road.traveller, 5); play('low'); }, '是客旅': () => { bg(road.path.lit(0.7, 3)); play('step'); }, '像我列祖一般': () => { road.fathers.appear(1.6); poses(road.fathers, 'side'); play('light'); } }, { hold: 1.6 });
  await tell(13, 13, { '求你寬容我': 'heart', '力量復原': () => { bg(walkTo(road.traveller, CENTRE + 1, -0.7).then(() => road.traveller.face('up'))); skyTo('night', 4, { stars: 1.5 }); play('star'); tune([0, 2, 4]); } }, { endHold: 6 }); await close(1.8);
}

export const SCENES = [iWasSilent, aHandbreadth, aSojournerWithYou];
