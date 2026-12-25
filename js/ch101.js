// 詩篇第一百零一篇：我要存完全的心行在我家中；我眼要看國中的誠實人
import { Actor, P2, bg, flock, later, people, petals, play, tween } from './kit.js';
import { sunrise } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cedarHall, palaceRoof } from './citadel.js';

const CENTRE = 10.4;

async function walkWithIntegrityInMyHouse() {
  // 香柏木的宮裡，王放下琴，把一件不好的東西推開，一個人把家裡的燈都點亮
  cedarHall({ throne: CENTRE + (P2() ? 2.4 : 5), pillars: [CENTRE - (P2() ? 4.4 : 8), CENTRE + (P2() ? 5.4 : 9)], mood: 'strings' }); const king = cast('大衛王', CENTRE - 0.4, { z: -0.7 }), idol = new Actor('houseshrine', CENTRE - (P2() ? 2.6 : 4.4), -1.8, { scale: 0.7 }), whisperer = shades([['counsellor', CENTRE + (P2() ? 1.6 : 2.6), -1.1, 'plum']], { colour: '#a89cb0' })[0], light = heaven(CENTRE - 0.4, { z: -2.6, rest: 0.001, width: 0.8 }); king.face('harp'); whisperer.face('side', true); await arrive(CENTRE, '走進王的家');
  await tell(1, 2, { '（大衛的詩': 'harp', '慈愛和公平': () => { tune([0, 2, 4, 5]); }, '用智慧行': () => { king.face('up'); play('chime'); }, '幾時到我這裡': () => { king.face('pray'); play('heart'); bg(light.to(0.7, 2)); play('light'); }, '行在我家中': () => { bg(walkTo(king, CENTRE - (P2() ? 1.2 : 2), -0.7).then(() => king.face('side', true))); play('step'); } }, { hold: 1.2 });
  await tell(3, 4, { '擺在我眼前': () => { bg(tween(1.4, t => { idol.mat.transparent = true; idol.mat.opacity = 1 - t; idol.p.x -= 0.02; }).then(() => { idol.mesh.visible = false; })); play('thud'); }, '沾在我身上': 'low', '彎曲的心思': () => { king.face('side'); play('say3'); }, '我不認識': () => { bg(walkTo(whisperer, CENTRE + 16, -1.1)); play('step'); bg(light.to(1, 2)); king.face('up'); tune([0, 4, 7]); } }, { hold: 2, endHold: 1 }); await close();
}

async function theFaithfulInTheLand() {
  // 早晨的王宮屋頂：在暗處說話的影子離開；誠實的人被請上來，和王站在一起
  palaceRoof({ ...SKY.night, stars: 0.5 }, { centre: CENTRE, mood: 'hold', lamps: P2() ? 40 : 80 }); const king = cast('大衛王', CENTRE - (P2() ? 1.6 : 2.6), { z: -0.7 }), slander = shades((P2() ? [1.4, 2.6] : [2.2, 3.4, 5.4]).map((dx, index) => [['counsellor', 'merchant', 'prince'][index], CENTRE + dx, -1.1, ['plum', 'purple', 'crimson'][index]])), honest = people((P2() ? [0, 1.2, 2.4] : [0, 1.3, 2.6, 3.9]).map((dx, index) => [['father', 'elder', 'widow', 'youth'][index], CENTRE + 14 + dx, -0.8, ['ochre', 'wool', 'sack', 'moss'][index]]), { sp: 3 }); slander.forEach((person, index) => person.face('side', index % 2 === 1)); king.face('side'); await arrive(CENTRE, '走到王宮的屋頂上');
  await tell(5, 5, { '在暗中讒謗': () => { play('say3'); later(0.6, () => play('say4')); tremble(slander, 0.05); }, '眼目高傲': () => { poses(slander, 'up'); play('say5'); }, '我必不容他': () => { slander.forEach((person, index) => later(index * 0.2, () => bg(walkTo(person, CENTRE + 18, person.p.z)))); play('step'); play('thud'); } }, { hold: 1 });
  await tell(6, 6, { '國中的誠實人': () => { skyTo('dawn', 3); honest.forEach((person, index) => bg(walkTo(person, CENTRE + (P2() ? -0.4 : -1) + index * (P2() ? 1.2 : 1.4), person.p.z).then(() => person.face('side', true)))); play('step'); play('harp'); }, '同住；': () => { king.face('side'); play('heart'); }, '他要伺候我': () => { poses(honest, 'bow'); play('chime'); } }, { hold: 1.4 });
  await tell(7, 8, { '不得住在我家': 'low', '立在我眼前': () => { king.face('up'); play('horn'); }, '每日早晨': () => { sunrise(3); play('light'); }, '從耶和華的城裡': () => { poses([king, ...honest], 'up'); flock('dove', 6, { y: 8, z: -8 }); petals(20, CENTRE, 16); tune([0, 2, 4, 5, 7]); } }, { hold: 2.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [walkWithIntegrityInMyHouse, theFaithfulInTheLand];
