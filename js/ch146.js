// 詩篇第一百四十六篇：我一生要讚美耶和華；他釋放被囚的，開了瞎子的眼睛
import { Actor, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { sunrise } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { prisonCell } from './psalmstories.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { harpNotes } from './elah.js';
import { ivoryHouse } from './temple.js';

const CENTRE = 10.4;

async function iWillPraiseAsLongAsILive() {
  // 同一個人，從孩子唱到老；遠遠的王宮裡，王的寶座空了，冠冕落在地上，風把打算好的卷軸吹走
  openGround({ ...SKY.dawn, place: 'shephelah' }, { mood: 'psalm', hill: 1, grass: 640, flowers: 1, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); const ages = people([['boy', 0.7, 'clay'], ['youth', 0.94, 'moss'], ['father', 1, 'ochre'], ['elder', 1, 'wool']].map(([kind, size, garb], index) => [kind, CENTRE - (P2() ? 2.2 : 3) + index * (P2() ? 1.5 : 2.2), -0.7, garb, size])); ages.forEach((person, index) => { person.a.mesh.visible = index === 0; }); ages[0].face('up'); await arrive(CENTRE, '走到唱歌的孩子旁邊');
  await tell(1, 2, { '讚美耶和華！': () => { harpNotes(ages[0]); play('harp'); tune([0, 2, 4]); }, '我一生': () => { [1, 2].forEach(index => later(index * 1.1 - 0.8, () => { ages[index].a.mesh.visible = true; ages[index].face('up'); glint(ages[index].p.x, 1.4, -0.4, '#ffe2a0', 16); harpNotes(ages[index]); tune([index * 2, index * 2 + 2]); })); }, '還活的時候': () => { ages[3].a.mesh.visible = true; ages[3].face('up'); harpNotes(ages[3]); cheer(ages, CENTRE); play('horn'); skyTo('gold', 2); } }, { hold: 1.4 });
  const palace = await changeScene(() => { ivoryHouse({ centre: CENTRE, throne: CENTRE + (P2() ? 1.4 : 2.2), mood: 'low' }); const king = shades([['king', CENTRE + (P2() ? 1.4 : 2.2), -1.6, 'crimson', 1.1]])[0], crown = new Actor('goldcrown', CENTRE + (P2() ? 1.4 : 2.2), -1.1, { y: 2.6, scale: 0.5, sink: 0, shadow: false, birth: 0.001 }), plans = new Actor('openscroll', CENTRE - (P2() ? 1 : 1.6), -1.2, { y: 1, scale: 0.44, sink: 0, shadow: false }); king.face('down'); standBy(CENTRE); return { king, crown, plans }; });
  await tell(3, 4, { '不要倚靠君王': () => { play('low'); }, '他的氣一斷': () => { play('breath'); bg(tween(2, t => { palace.king.a.mat.transparent = true; palace.king.a.mat.opacity = 1 - t; }).then(() => { palace.king.a.mesh.visible = false; })); bg(palace.crown.birth(0.3)); later(0.8, () => bg(tween(0.9, t => { palace.crown.p.y = 2.6 - 1.75 * t * t; }).then(() => play('clang')))); }, '當日就消滅': () => { play('wind'); const from = [palace.plans.p.x, palace.plans.p.y]; bg(tween(3, t => { palace.plans.p.x = from[0] - t * t * 9; palace.plans.p.y = from[1] + t * 3.6; palace.plans.mesh.rotation.z = t * 1.6; })); } }, { hold: 2.6, endHold: 1 }); await close();
}

async function theLordSetsThePrisonersFree() {
  // 牢門打開；看不見的人睜開眼睛，天一下子亮起來；寄居的、孤兒和寡婦，都有人扶著走
  prisonCell(CENTRE, { mood: 'grief' }); const prisoners = people((P2() ? [-1.2, 0.6] : [-1.6, 0, 1.6]).map((dx, index) => [['man', 'youth', 'elder'][index], CENTRE + dx, -0.8, ['sack', 'dim', 'sack'][index]])), light = heaven(CENTRE + (P2() ? 2.6 : 4), { z: -1.6, rest: 0.001, width: 1.2 }), chains = prisoners.map(person => { const chain = new Actor('fetters', person.p.x, person.p.z + 0.3, { scale: 0.32, shadow: false }); return chain; }); poses(prisoners, 'sit'); await arrive(CENTRE, '走進監牢');
  await tell(5, 6, { '便為有福！': () => { prisoners[0].face('pray'); play('breath'); }, '造天': () => { bg(light.to(0.4, 2)); play('light'); }, '直到永遠': 'chime' }, { hold: 0.6 });
  await tell(7, 7, { '伸冤': () => { play('horn'); }, '食物與飢餓的': () => { (P2() ? [-0.2] : [-0.8, 0.8]).forEach(dx => { const loaf = new Actor('bread', CENTRE + dx, -0.2, { scale: 0.7, birth: 0.001 }); bg(loaf.birth(0.5)); }); play('pop'); }, '釋放被囚的': () => { chains.forEach((chain, index) => later(index * 0.3, () => { play('crack'); glint(chain.p.x, 1, 0, '#fff4c8', 16); bg(tween(0.6, t => { chain.mat.transparent = true; chain.mat.opacity = 1 - t; }).then(() => { chain.mesh.visible = false; })); })); bg(light.to(1, 1.6)); later(1, () => { prisoners.forEach(person => { person.face('up'); bg(walkTo(person, person.p.x + 16, -0.6)); }); play('step'); }); } }, { hold: 2.4 });
  const road = await changeScene(() => { openGround({ ...SKY.deepnight, stars: 0, place: 'mizpah' }, { mood: 'strings', hill: 1, grass: 640, flowers: 1, trees: [[-10, -6, 'fig'], [29, -6, 'cypress']], sun: null }); const blind = people([['man', CENTRE - (P2() ? 1.4 : 2), -0.6, 'dim']])[0], bent = people([['widow', CENTRE + (P2() ? 0.4 : 0.6), -0.6, 'sack']])[0], strangers = people((P2() ? [12, 12.9, 14] : [13, 14, 15.2, 16.4]).map((dx, index) => [['cushite', 'boy', 'widow', 'girl'][index], CENTRE + dx, -0.7, ['saffron', 'clay', 'dim', 'rose'][index], index % 2 ? 0.72 : 1]), { sp: 3 }), staff = holding(blind, 'staff', { dx: 0.46, dy: 0, scale: 0.88 }); blind.face('glum'); bent.face('bow'); standBy(CENTRE); return { blind, bent, strangers, staff }; });
  await tell(8, 9, { '瞎子的眼睛': () => { skyTo('morning', 2); sunrise(2.4); play('light'); play('rise'); road.staff.drop?.(); road.blind.face('up'); glint(road.blind.p.x, 1.7, -0.2, '#fff4c8', 30); }, '被壓下的人': () => { road.bent.face('up'); play('heart'); tune([0, 2, 4]); }, '寄居的': () => { road.strangers.forEach((person, index) => bg(walkTo(person, CENTRE + (P2() ? 1.6 + index * 1 : 2 + index * 1.1), -0.7).then(() => person.face('up')))); play('step'); }, '道路彎曲': 'low' }, { hold: 1.4 });
  await tell(10, 10, { '耶和華要作王': () => { play('horn'); cheer([road.blind, road.bent, ...road.strangers], CENTRE); }, '直到萬代': () => { flock('dove', 8, { y: 8, z: -8 }); play('light'); }, '讚美耶和華！': () => { petals(28, CENTRE, 18); play('drum'); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [iWillPraiseAsLongAsILive, theLordSetsThePrisonersFree];
