// 詩篇第二十篇：大家為王禱告；有人靠車，有人靠馬
import { Actor, P2, bg, cart, later, people, play } from './kit.js';
import { stirDust } from './psalmland.js';
import { poses, shades, skyTo } from './psalmthings.js';
import { israelites } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function inTheDayOfTrouble() {
  const yard = sanctuary({ ...SKY.morning, place: 'salem' }, { centre: CENTRE, altarX: CENTRE + (P2() ? 3 : 4.6), priests: 1, mood: 'psalm' }), king = cast('大衛王', CENTRE - 0.8, { z: -0.8, scale: 1.08 }), folk = israelites(P2() ? 5 : 8, CENTRE - (P2() ? 3.4 : 5.4), { spacing: P2() ? 1.7 : 1.5, z: 0.4 }), banners = [-1, 1].map(side => new Actor('banner:' + (side < 0 ? 'b' : 'r'), CENTRE + side * (P2() ? 3.8 : 6.6), -2.6, { scale: 1, birth: 0.001, sway: 0.03 })); king.face('bow'); poses(folk, 'up'); await arrive(CENTRE, '走到聖所的院子');
  await tell(1, 3, { '遭難的日子': () => { king.named(2.4); play('low'); }, '高舉你': () => { king.face('up'); play('horn'); }, '從聖所救助你': () => { bg(yard.glory.to(0.95, 2)); play('light'); }, '一切供獻': () => { bg(yard.altar.burn(0.6)); play('fire'); }, '悅納你的燔祭': () => { poses(folk, 'pray'); play('harp'); } }, { endHold: 1.4 });
  await tell(4, 5, { '心所願的': 'chime', '救恩誇勝': () => { cheer(folk, CENTRE); }, '豎立旌旗': () => { banners.forEach((banner, index) => later(index * 0.4, () => { bg(banner.birth(1)); play('wind'); })); }, '你一切所求的': () => { king.face('pray'); play('light'); } }, { endHold: 3 }); await close();
}

async function someTrustInChariots() {
  openGround({ ...SKY.gold, place: 'philistia' }, { mood: 'war', hill: 0.4, grass: 360, trees: [[-10, -5.8, 'palm'], [29, -5.8, 'palm']] }); const chariots = [0, 1, 2].slice(0, P2() ? 2 : 3).map(index => cart('chariot', CENTRE + 13 + index * 5.4, -2.2 - index % 2, { beast: 'horse', flip: true, sp: 4, s: 0.78, riders: [['soldier', 'ash', 0, 1.3, 0.8]] })), king = cast('大衛王', CENTRE - 1.4, { z: -0.7, scale: 1.06 }), folk = people([['soldier', CENTRE - (P2() ? 3 : 4.4), -0.9, 'clay'], ['youth', CENTRE - (P2() ? 2.2 : 3.2), -1.3, 'moss'], ['levite', CENTRE - 0.2, -1.2, 'linen']]), light = heaven(CENTRE - 1.4, { z: -2.4, rest: 0.001 }); king.face('side'); poses(folk, 'side'); await arrive(CENTRE, '走到王的隊伍旁邊');
  await tell(6, 7, { '救護他的受膏者': () => { king.face('up'); bg(light.to(0.8, 2)); play('light'); }, '用右手的能力': 'horn', '有人靠車': () => { chariots.forEach((chariot, index) => bg(chariot.go(CENTRE + (P2() ? 2.8 : 3.4) + index * (P2() ? 3 : 4.6)))); play('rumble'); }, '有人靠馬': () => { stirDust(CENTRE + 5, 50, 10); play('drum'); }, '我們要提到': () => { king.face('pray'); poses(folk, 'pray'); play('harp'); } }, { hold: 1.6 });
  await tell(8, 9, { '屈身仆倒': () => { chariots.forEach((chariot, index) => { chariot.w.mesh.rotation.z = 0.32; chariot.riders.forEach(rider => { rider.mesh.visible = false; }); const fallen = shades([['soldier', chariot.p.x + 1.2, -1.2 - index % 2 * 0.4]])[0]; fallen.face('bow'); }); play('crash'); stirDust(CENTRE + 5, 60, 10); }, '我們卻起來': () => { king.face('down'); poses(folk, 'down'); play('horn'); }, '求耶和華施行拯救': () => { light.pulse(1.3); skyTo('glory', 3); }, '願王應允我們': () => { cheer(folk, CENTRE - 2); } }, { endHold: 4 }); await close(1.8);
}

export const SCENES = [inTheDayOfTrouble, someTrustInChariots];
