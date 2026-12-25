// 詩篇第五十七篇：洞裡的大衛；我自己要極早醒起
import { Actor, P2, bg, flock, glint, people, petals, play } from './kit.js';
import { arcOfLight, stirDust, sunrise } from './psalmland.js';
import { pitWith, poses, shadeBeasts, shades, skyTo, tune, volley } from './psalmthings.js';
import { wingsOfLight } from './psalmstage.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { insideTheCave } from './wild.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function inTheCave() {
  // 山洞裡，用光畫的翅膀罩下來；外面風雨過去
  insideTheCave({ mouth: CENTRE + 9, x1: 32, mood: 'strings', light: 0.7 }); const man = cast('逃難的大衛', CENTRE, { z: -0.8 }), friends = people((P2() ? [['soldier', CENTRE - 1.6, -1.1, 'coat'], ['youth', CENTRE + 1.6, -1.1, 'moss']] : [['soldier', CENTRE - 2.4, -1.2, 'coat'], ['youth', CENTRE + 2.4, -1.2, 'moss'], ['widow', CENTRE - 3.6, -0.9, 'dim'], ['elder', CENTRE + 3.6, -1, 'wool']])); poses(friends, 'sit'); man.face('glum'); await arrive(CENTRE, '走進山洞裡');
  await tell(1, 1, { '藏在洞裡': () => { play('wind'); }, '憐憫我，憐憫我': () => { man.face('pray'); play('harp'); }, '我的心投靠你': 'heart', '翅膀的蔭下': () => { wingsOfLight(CENTRE, -1.6, { wide: P2() ? 3.2 : 4.8, high: P2() ? 4.6 : 4.2 }); play('light'); poses(friends, 'up'); }, '等到災害過去': () => { play('rumble'); quake(0.08, 1.4); } }, { hold: 2 });
  await tell(2, 3, { '至高的　神': () => { man.face('up'); play('horn'); }, '成全諸事': 'chime', '要吞我的人': 'low', '從天上必施恩': () => { const light = heaven(CENTRE, { z: -1.4, rest: 0.001, width: 0.6 }); bg(light.to(0.8, 2)); play('light'); }, '慈愛和誠實': () => { tune([0, 2, 4, 7]); glint(CENTRE, 2, -0.5, '#ffe2a0', 30); } }, { hold: 1, endHold: 3.6 }); await close();
}

async function amongLions() {
  // 躺在獅子中間；地上的網、挖好的坑，挖的人自己掉下去
  openGround({ ...SKY.night, stars: 0.5, place: 'adullam' }, { mood: 'war', hill: 1.2, grass: 200, trees: [[-10, -6, 'rock:2'], [29, -6, 'rock:1']] }); const man = cast('逃難的大衛', CENTRE - (P2() ? 1 : 1.6), { z: -0.6 }), lions = shadeBeasts('lion', P2() ? [[CENTRE - 3.8, -1.8], [CENTRE + 1.4, -2.4], [CENTRE + 3.6, -1.9]] : [[CENTRE - 6, -1.9], [CENTRE - 4, -2.8], [CENTRE + 2, -2.8], [CENTRE + 5.4, -2]], { scale: 0.9, colour: '#3c2c44' }); man.face('sit'); await arrive(CENTRE, '走到大衛躺臥的地方');
  await tell(4, 4, { '在獅子中間': () => { play('roar'); lions.closeIn(0.3, 3); }, '性如烈火': 'fire', '是槍、箭': () => { volley([CENTRE + (P2() ? 4 : 8), 3, -3], [CENTRE + 0.4, 1, -2.4], 3); }, '是快刀': () => { play('clang'); man.face('glum'); } });
  await tell(5, 5, { '崇高過於諸天': () => { man.face('up'); arcOfLight([CENTRE - (P2() ? 5 : 11), 3, -10], [CENTRE + (P2() ? 5 : 11), 3, -10], { high: P2() ? 8 : 6, seconds: 2.4 }); play('light'); }, '榮耀高過全地': () => { lions.flee(10, 3); play('horn'); tune([0, 4, 7]); } }, { hold: 1.4 });
  const field = await changeScene(() => { openGround({ ...SKY.dusk, stars: 0.1, place: 'judea' }, { mood: 'hold', hill: 1.1, grass: 260, trees: [[-10, -6, 'olive'], [29, -6, 'broomtree']], sun: null }); const digger = shades([['scoundrel', CENTRE + (P2() ? 1.7 : 2.6), -0.7, 'coat']], { colour: '#8c84a4' })[0], hole = pitWith(CENTRE + (P2() ? 1.7 : 2.6), digger, { z: -0.6, deep: -0.6, scale: 0.9 }), net = new Actor('huntnet:0', CENTRE - (P2() ? 0.4 : 0.6), 0, { scale: 0.6, shadow: false }), walker = cast('逃難的大衛', CENTRE - (P2() ? 2.4 : 3.6), { z: -0.8 }); digger.face('down'); walker.face('side'); standBy(CENTRE); return { digger, hole, net, walker }; });
  await tell(6, 6, { '設下網羅': () => { play('creak'); glint(field.net.p.x, 0.9, 0.1, '#c8b890', 14); field.walker.face('glum'); }, '挖了坑': () => { play('dig'); stirDust(field.hole.pit.p.x, 20, 2); }, '反掉在其中': () => { field.hole.height.to(-1.4, 0.5); play('thud'); play('crash'); stirDust(field.hole.pit.p.x, 30, 2.4); quake(0.14, 0.8); field.walker.face('side'); } }, { hold: 1.6, endHold: 1 }); await close();
}

async function awakeTheDawn() {
  // 天還沒亮，先彈琴；琴聲一聲比一聲高，天就跟著亮了
  openGround({ ...SKY.night, stars: 1, place: 'highland' }, { mood: 'psalm', hill: 1, grass: 560, flowers: 0.6, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const lyre = new Actor('lyre', CENTRE + 0.9, -0.5, { scale: 0.8 }), man = cast('大衛', CENTRE, { z: -0.7 }), light = heaven(CENTRE, { z: -3.4, rest: 0.001, width: 1.1 }); man.face('sit'); await arrive(CENTRE, '走到天亮以前的山上', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(7, 8, { '我心堅定，我心堅定': () => { man.face('down'); play('heart'); }, '我要唱詩': 'harp', '你當醒起': () => { man.face('up'); play('chime'); }, '琴瑟啊': () => { glint(lyre.p.x, 1.6, -0.3, '#ffe2a0', 34); lyre.u.uLit.value = 0.8; tune([0, 2]); }, '極早醒起': () => { lyre.remove(); man.face('harp'); tune([0, 2, 4, 5, 7, 9]); skyTo('dawn', 6); sunrise(7); play('bird'); } }, { hold: 2.4 });
  await tell(9, 10, { '在萬民中稱謝你': () => { const folk = people([['egyptw', CENTRE + 13, -0.9, 'linen'], ['philistine', CENTRE + 14.2, -1.2, 'crimson'], ['mother', CENTRE - 13, -0.9, 'teal'], ['merchant', CENTRE - 14.2, -1.2, 'purple']], { sp: 3.4 }); folk.forEach((person, index) => bg(walkTo(person, CENTRE + (P2() ? [1.6, 2.8, -1.6, -2.8] : [2.4, 4, -2.4, -4])[index], person.p.z, index < 2).then(() => person.face('up')))); play('step'); }, '高及諸天': () => { bg(light.to(0.8, 3)); play('light'); flock('dove', 7, { y: 8, z: -9 }); }, '達到穹蒼': () => { arcOfLight([CENTRE - (P2() ? 6 : 13), 2, -12], [CENTRE + (P2() ? 6 : 13), 2, -12], { high: P2() ? 9 : 7, seconds: 3 }); play('chime'); } }, { hold: 1 });
  await tell(11, 11, { '崇高過於諸天': () => { skyTo('morning', 4); play('horn'); }, '高過全地': () => { bg(light.to(1.1, 2)); petals(36, CENTRE, 18); tune([4, 5, 7, 9, 11, 12]); } }, { hold: 1.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [inTheCave, amongLions, awakeTheDawn];
