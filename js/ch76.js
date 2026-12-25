// 詩篇第七十六篇：他在那裡折斷弓上的火箭；你從天上使人聽判斷
import { Actor, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { backAway, zionAfar } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { arrowsBreak } from './psalmstories.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { bonfire } from './town.js';
import { openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function heBreaksTheFlashingArrows() {
  // 撒冷的帳幕；飛來的火箭在半空一支一支折斷
  openGround({ ...SKY.dusk, stars: 0.4, place: 'salem' }, { mood: 'hold', hill: 0.9, grass: 420, trees: P2() ? [[-10, -6, 'olive'], [29, -6, 'olive']] : [[-1, -6, 'olive'], [22, -6, 'olive']], sun: null }); new Actor('tabernacle', CENTRE - (P2() ? 1 : 1.6), -3.2, { scale: P2() ? 0.7 : 0.84 }); const light = heaven(CENTRE - (P2() ? 1 : 1.6), { z: -4, rest: 0.4, width: 1 }), folk = people([['elder', CENTRE - (P2() ? 2.2 : 3.4), -0.8, 'wool'], ['mother', CENTRE - (P2() ? 1.2 : 2), -0.7, 'teal'], ['boy', CENTRE - 0.4, -0.5, 'clay', 0.7]]), archers = shades((P2() ? [2.8, 3.8] : [4.6, 5.8, 7]).map((dx, index) => [['soldier', 'officer'][index % 2], CENTRE + dx, -1.4 - index % 2 * 0.4, 'iron'])); archers.forEach(archer => holding(archer, 'bow', { dx: 0.36, dy: 0.5, scale: 0.56 })); poses(archers, 'side', () => true); poses(folk, 'up'); await arrive(CENTRE, '走到錫安的帳幕前', { up: [4.4, 3.6] });
  await tell(1, 2, { '（亞薩的詩歌': 'harp', '為人所認識': () => { play('chime'); poses(folk, 'pray'); }, '他的名為大': 'horn', '在撒冷有他的帳幕': () => { bg(light.to(0.9, 2)); play('light'); }, '有他的居所': () => { tune([0, 4, 7]); } });
  await tell(3, 3, { '折斷弓上的火箭': () => { arrowsBreak([CENTRE + (P2() ? 2.6 : 4.4), 2, -1.4], [CENTRE - 3, 2, -1.4], P2() ? 5 : 7); play('fire'); }, '並盾牌、刀劍': () => { [['shield', 0.8], ['swordblade', 1.6], ['spear', 2.4]].forEach(([art, dx], index) => later(index * 0.4, () => { const thing = new Actor(art, CENTRE + dx * (P2() ? 0.8 : 1.2), -0.2, { scale: 0.6, shadow: false }); thing.mesh.rotation.z = 0.9 + index * 0.4; play('clang'); glint(thing.p.x, 1.2, 0, '#ffe0a0', 12); })); poses(archers, 'glum'); }, '爭戰的兵器': () => { backAway(archers, CENTRE - 20, 9, 3); play('wind'); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function theySleepTheirSleep() {
  // 天亮前的敵營：車停著，馬臥著，沒有一點聲音
  openGround({ ...SKY.night, stars: 0.6, place: 'ephraimhills' }, { mood: 'still', hill: 1, grass: 420, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); (P2() ? [-3.2, 3.6] : [-7, -2.6, 3.4, 7.4]).forEach((dx, index) => new Actor('tent:' + (1 + index % 3), CENTRE + dx, -3.8, { scale: 0.72 })); [[P2() ? 1.6 : 2, -1.9]].concat(P2() ? [] : [[-4.6, -2]]).forEach(([dx, z]) => new Actor('chariot', CENTRE + dx, z, { scale: 0.8 })); const camp = shades((P2() ? [-2, -0.8, 0.5, 2.8] : [-5.6, -3, -1.2, 0.6, 3.8, 5.6]).map((dx, index) => [['soldier', 'officer'][index % 2], CENTRE + dx, -0.9 - index % 2 * 0.4, 'iron']), { colour: '#9890ac' }), light = heaven(CENTRE, { z: -5, rest: 0.001, width: 1.4 }), embers = bonfire(CENTRE - 0.2, -2.2, 0.5); poses(camp, 'sit'); await arrive(CENTRE, '走到敵人的營邊');
  await tell(4, 4, { '野食之山': 'wind', '光華和榮美': () => { bg(light.to(1.1, 2.4)); play('light'); play('horn'); } }, { hold: 1 });
  await tell(5, 6, { '都被搶奪': 'low', '睡了長覺': () => { poses(camp, 'bow'); bg(tween(2, t => { embers.k = 1 - t * 0.8; })); play('breath'); }, '你的斥責一發': () => { play('thunder'); quake(0.14, 1.4); }, '都沉睡了': () => { [[0.6, 0.2], [-1, 0.3]].forEach(([dx, z]) => { const spear = new Actor('spear', CENTRE + dx, z, { scale: 0.7, shadow: false }); spear.mesh.rotation.z = 1.5; }); play('clang'); play('low'); } }, { hold: 1.4 });
  await tell(7, 7, { '惟獨你是可畏的': () => { bg(light.to(1.3, 1.6)); play('horn'); }, '站得住呢': () => { play('wind'); skyTo('dawn', 5); } }, { hold: 1, endHold: 3.4 }); await close();
}

async function judgmentFromHeaven() {
  // 雷聲過後，全地安靜；謙卑的人站起來，四圍的人帶禮物來
  openGround({ ...SKY.storm, place: 'moriah' }, { mood: 'hold', hill: 1, grass: 460, flowers: 0.3, trees: [[-10, -6, 'olive'], [29, -6, 'cypress']], sun: null }); const humble = people([['widow', CENTRE - 1, -0.7, 'sack'], ['elder', CENTRE, -0.9, 'wool'], ['boy', CENTRE + 0.9, -0.5, 'ash', 0.7]]), light = heaven(CENTRE, { z: -3.4, rest: 0.001, width: 1.2 }), zion = zionAfar(CENTRE + (P2() ? 0 : 5.6), -16, { y: 1.2, scale: P2() ? 0.5 : 0.62 }), givers = people([['merchant', CENTRE - 14, -1.2, 'purple'], ['sheba', CENTRE + 14, -1.2, 'lilac'], ['hiram', CENTRE - 15.6, -0.8, 'azure'], ['pharaoh', CENTRE + 15.6, -0.8, 'linen']], { sp: 3.4 }); ['gemchest', 'spicejars', 'goldvessel', 'tusks'].forEach((art, index) => holding(givers[index], art, { dx: 0, dy: 0.72, scale: 0.42 })); poses(humble, 'bow'); await arrive(CENTRE, '走到謙卑的人中間');
  await tell(8, 9, { '使人聽判斷': () => { bolt(CENTRE - (P2() ? 3.6 : 8), { z: -10 }); play('thunder'); quake(0.16, 1.6); }, '施行審判': () => { bg(light.to(1, 2)); play('light'); play('horn'); }, '一切謙卑的人': () => { poses(humble, 'up'); play('harp'); }, '懼怕而靜默': () => { skyTo('dawn', 3); play('breath'); } }, { hold: 1.8 });
  await tell(10, 11, { '成全你的榮美': 'chime', '你要禁止': 'wind', '還願': () => { zion.shine(2); poses(humble, 'pray'); }, '貢物獻給': () => { givers.forEach((giver, index) => bg(walkTo(giver, CENTRE + (P2() ? [-2, 2, -3, 3] : [-2.8, 2.8, -4.4, 4.4])[index], giver.p.z, index % 2 === 1).then(() => giver.face('bow')))); play('step'); play('drum'); } }, { hold: 1.4 });
  await tell(12, 12, { '王子的驕氣': 'low', '顯威可畏': () => { bg(light.to(1.2, 2)); play('horn'); tune([0, 4, 7, 9, 12]); flock('dove', 6, { y: 8, z: -8 }); petals(28, CENTRE, 16); } }, { hold: 1.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [heBreaksTheFlashingArrows, theySleepTheirSleep, judgmentFromHeaven];
