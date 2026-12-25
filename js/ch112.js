// 詩篇第一百一十二篇：正直人在黑暗中，有光向他發現；他施捨錢財，賙濟貧窮
import { Actor, P2, bg, glint, later, people, petals, play, tween } from './kit.js';
import { sunrise } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { village } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { lampFor } from './citadel.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function lightRisesInTheDarkness() {
  // 夜裡，一家的門開著，裡面的光照到路上；借東西的人來了；天慢慢亮
  village({ ...SKY.night, stars: 1, place: 'mizpah' }, { start: CENTRE - 14, well: null, spacing: 5.6, mood: 'rest', sun: null }); const father = people([['father', CENTRE - (P2() ? 0.6 : 0.8), -0.7, 'ochre']])[0], children = people((P2() ? [0.4, 1.3] : [0.5, 1.6, 2.6]).map((dx, index) => [['boy', 'girl', 'youth'][index], CENTRE + dx, -0.6, ['clay', 'rose', 'moss'][index], index < 2 ? 0.74 : 0.9])), neighbour = people([['widow', CENTRE + 13, -0.5, 'sack']], { sp: 2.6 })[0], light = heaven(CENTRE - 0.6, { z: -2.8, rest: 0.001, width: 1 }); father.face('down'); poses(children, 'side'); lampFor(father); await arrive(CENTRE, '走到夜裡還亮著的門口');
  await tell(1, 3, { '你們要讚美': 'horn', '這人便為有福': () => { father.face('up'); play('chime'); tune([0, 2, 4]); }, '後裔': () => { poses(children, 'up'); play('heart'); }, '有貨物': () => { new Actor('basketwide', CENTRE - (P2() ? 2 : 2.8), -1.6, { scale: 0.6 }); new Actor('waterjars', CENTRE - (P2() ? 2.8 : 4), -2, { scale: 0.6 }); play('pop'); } }, { hold: 0.6 });
  await tell(4, 5, { '有光向他發現': () => { bg(light.to(0.9, 2)); play('light'); skyTo('dawn', 6); }, '有恩惠': 'heart', '借貸與人': () => { bg(walkTo(neighbour, CENTRE + (P2() ? 2.3 : 3.8), -0.5).then(() => { neighbour.face('side', true); holding(neighbour, 'sack:1', { dx: 0.3, dy: 0.5, scale: 0.5 }); play('pop'); })); play('step'); }, '訴明自己的冤': () => { sunrise(3); play('horn'); tune([0, 4, 7]); } }, { hold: 2.2, endHold: 1 }); await close();
}

async function heHasGivenToThePoor() {
  // 有人跑來報壞消息，他站著不動；手裡的東西一樣一樣送出去，籃子空了，角卻高高舉起
  openGround({ ...SKY.dust, place: 'dothan' }, { mood: 'hold', hill: 0.9, grass: 480, flowers: 0.3, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const man = people([['father', CENTRE - (P2() ? 1.2 : 1.8), -0.6, 'ochre']])[0], poor = people((P2() ? [0.2, 1.3, 2.4] : [0.2, 1.5, 2.8, 4.1]).map((dx, index) => [['widow', 'elder', 'boy', 'mother'][index], CENTRE + dx, -0.8, ['sack', 'dim', 'ash', 'sack'][index], index === 2 ? 0.74 : 1])), runner = people([['man', CENTRE + 14, -1.3, 'dim']], { sp: 4.4 })[0], envious = shades([['counsellor', CENTRE + (P2() ? 3.6 : 6), -1.5, 'plum']])[0], horn = new Actor('shofar', man.p.x, -0.5, { y: 2.6, scale: 0.5, sink: 0, shadow: false, birth: 0.001 }), light = heaven(man.p.x, { z: -2.4, rest: 0.001, width: 0.8 }); poses(poor, 'glum'); man.face('side'); envious.face('side', true); await arrive(CENTRE, '走到分東西的人旁邊');
  await tell(6, 8, { '永不動搖': () => { quake(0.1, 1.4); play('rumble'); man.face('up'); }, '凶惡的信息': () => { bg(walkTo(runner, CENTRE + (P2() ? 3 : 5), -1.3).then(() => runner.face('side', true))); play('step'); play('wind'); }, '他心堅定': () => { bg(light.to(0.7, 2)); play('light'); play('heart'); }, '總不懼怕': () => { man.face('pray'); play('chime'); } }, { hold: 0.8 });
  await tell(9, 9, { '賙濟貧窮': () => { man.face('side'); poor.forEach((person, index) => later(index * 0.5, () => { holding(person, ['basketwide', 'sack:1', 'bread', 'cloakpiece'][index], { dx: 0.2, dy: 0.6, scale: 0.44 }); person.face('up'); play('pop'); glint(person.p.x, 1.4, -0.5, '#ffe2a0', 10); })); }, '存到永遠': () => { skyTo('morning', 2.4); play('horn'); }, '必被高舉': () => { bg(horn.birth(0.8)); bg(tween(2, t => { horn.p.y = 2.6 + t * 1.2; })); play('rise'); bg(light.to(1, 2)); tune([0, 4, 7, 12]); } }, { hold: 1.4 });
  await tell(10, 10, { '看見便惱恨': () => { tremble([envious], 0.08); play('say5'); }, '歸滅絕': () => { envious.face('glum'); bg(walkTo(envious, CENTRE + 16, -1.5)); play('step'); later(1, () => { cheer([man, ...poor], CENTRE); petals(20, CENTRE, 16); play('drum'); tune([0, 2, 4, 5, 7]); }); } }, { hold: 2.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [lightRisesInTheDarkness, heHasGivenToThePoor];
