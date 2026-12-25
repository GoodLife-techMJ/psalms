// 詩篇第一百二十八篇（上行之詩）：你兒女圍繞你的桌子，好像橄欖栽子
import { Actor, P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { zionAfar } from './psalmland.js';
import { poses, tune } from './psalmthings.js';
import { growingVine } from './psalmstories.js';
import { growUp } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { shoot } from './elah.js';

const CENTRE = 10.4;

async function aroundYourTable() {
  // 院子裡擺著桌子，牆邊的葡萄樹一直長；孩子站的地方，冒出一棵一棵小橄欖樹；最後祖父抱到了孫子
  openGround({ ...SKY.gold, place: 'canaan' }, { mood: 'rest', hill: 0.8, grass: 640, flowers: 0.8, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const vine = growingVine(CENTRE + (P2() ? 2.8 : 5.2), -2.4, { stage: 1, scale: P2() ? 0.5 : 0.8 }), shoots = (P2() ? [-2.4, -1.4, 1.4] : [-3.6, -2.4, 2, 3.2]).map((dx, index) => { const shoot = new Actor('tree:olive:' + (1 + index % 3), CENTRE + dx, -2.2, { scale: 0.34, sway: 0.03 }); shoot.mesh.visible = false; return shoot; }), family = people([['father', CENTRE - 1, -0.9, 'ochre'], ['mother', CENTRE + 0.8, -0.9, 'teal'], ...(P2() ? [['boy', CENTRE - 2.1, -0.4, 'clay', 0.74], ['girl', CENTRE + 1.9, -0.4, 'rose', 0.7]] : [['boy', CENTRE - 2.2, -0.4, 'clay', 0.74], ['girl', CENTRE + 2, -0.4, 'rose', 0.7], ['youth', CENTRE - 3.4, -0.5, 'moss', 0.9], ['maid', CENTRE + 3.2, -0.5, 'saffron', 0.9]])]); new Actor('spread', CENTRE - 0.1, 0, { scale: P2() ? 0.62 : 0.8, shadow: false }); family.forEach(person => person.face('side', person.p.x > CENTRE)); await arrive(CENTRE, '走進一家人的院子');
  await tell(1, 2, { '（上行': 'harp', '便為有福': () => { play('chime'); family[0].face('up'); }, '勞碌得來的': () => { play('pop'); glint(CENTRE, 1.6, 0.2, '#ffe2a0', 20); }, '事情順利': () => { petals(14, CENTRE, 14); tune([0, 2, 4]); } }, { hold: 0.6 });
  await tell(3, 4, { '多結果子的葡萄樹': () => { bg(vine.grow(4, 0.7)); }, '圍繞你的桌子': () => { family.forEach(person => person.face('sit')); play('heart'); }, '橄欖栽子': () => { shoots.forEach((shoot, index) => later(index * 0.4, () => { bg(growUp(shoot, 1.4)); play('pop'); })); }, '這樣蒙福': () => { play('light'); tune([0, 2, 4, 5]); } }, { hold: 1.6 });
  const elders = await changeScene(() => { openGround({ ...SKY.dawn, place: 'mamre' }, { mood: 'psalm', hill: 0.9, grass: 660, flowers: 0.8, trees: [[-10, -6, 'olive'], [29, -6, 'oak']] }); const zion = zionAfar(CENTRE + (P2() ? 1.4 : 3.4), -14, { y: 0.9, scale: P2() ? 0.44 : 0.6 }), pair = people([['elder', CENTRE - (P2() ? 1.6 : 2.2), -0.7, 'ochre'], ['widow', CENTRE - (P2() ? 0.6 : 1), -0.8, 'teal']]), grandchildren = people((P2() ? [0.8, 1.7, 2.6] : [1, 2.1, 3.2, 4.3]).map((dx, index) => [['boy', 'girl', 'boy', 'girl'][index], CENTRE + dx + 10, -0.5, ['clay', 'rose', 'azure', 'saffron'][index], [0.66, 0.62, 0.7, 0.6][index]]), { sp: 3.2 }), light = heaven(CENTRE + (P2() ? 1.4 : 3.4), { z: -10, rest: 0.001, width: 1.6 }); poses(pair, 'up'); standBy(CENTRE, { up: [4.4, 3.6] }); return { zion, pair, grandchildren, light }; });
  await tell(5, 6, { '從錫安賜福': () => { elders.zion.shine(2); bg(elders.light.to(0.7, 2)); play('light'); play('horn'); }, '一生一世': 'chime', '兒女的兒女': () => { elders.grandchildren.forEach(child => bg(walkTo(child, child.p.x - 10, -0.5).then(() => child.face('side', true)))); elders.pair.forEach(person => person.face('side')); play('step'); play('heart'); }, '平安歸於以色列': () => { later(0.8, () => { cheer([...elders.pair, ...elders.grandchildren], CENTRE); petals(24, CENTRE, 18); flock('dove', 6, { y: 8, z: -8 }); tune([0, 2, 4, 5, 7, 9]); }); } }, { hold: 3.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [aroundYourTable];
