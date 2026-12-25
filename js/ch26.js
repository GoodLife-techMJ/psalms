// 詩篇第二十六篇：不跟他們同坐；洗了手，繞著祭壇走
import { Actor, G, P2, bg, glint, glow, later, onUpdate, petals, play } from './kit.js';
import { lineUp, poses, shades, tune } from './psalmthings.js';
import { israelites, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { village } from './town.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function iDoNotSitWithThem() {
  // 一桌影子在喝酒說話，他從旁邊走過去
  village({ ...SKY.dusk, stars: 0.2 }, { place: 'salem', mood: 'strings', well: null, sun: null }); const table = new Actor('longtable', CENTRE + (P2() ? 1.4 : 2.6), -2.2, { scale: P2() ? 0.42 : 0.5 }), party = shades([['prince', -2, 0, 'purple'], ['scoundrel', -0.9, 0], ['counsellor', 0.4, 0, 'crimson'], ['officer', 1.6, 0]].map(([kind, dx, , garb]) => [kind, table.p.x + dx * (P2() ? 0.8 : 1), -2.6, garb]), { colour: '#4c4064' }), david = cast('大衛', CENTRE - (P2() ? 3.6 : 5.6), { z: -0.2, speed: 1.4 }), light = heaven(CENTRE - 1, { z: -3, rest: 0.001, width: 0.4 }); glow(table.p.x, 2.4, -1.6, () => 0.4 + Math.sin(G.time * 7) * 0.05, { c: '#ff9a4c', dist: 7, k: 9 }); david.face('side'); await arrive(CENTRE, '走到大衛身邊', { mark: CENTRE - (P2() ? 4.4 : 7) });
  await tell(1, 3, { '求你為我伸冤': () => { david.face('pray'); play('harp'); }, '並不搖動': 'thud', '求你察看我': () => { bg(light.to(0.6, 2)); david.face('up'); play('light'); }, '肺腑心腸': 'heart', '你的慈愛': 'chime' });
  await tell(4, 5, { '虛謊人同坐': () => { party.forEach((person, index) => person.face('side', index > 1)); play('say3'); }, '瞞哄人的': () => { party[1].face('down'); play('say5'); }, '惡人的會': () => { bg(walkTo(david, CENTRE + (P2() ? 0.6 : 1), -0.1)); play('step'); }, '不與惡人同坐': () => { bg(walkTo(david, CENTRE + (P2() ? 4.4 : 7.4), -0.1)); poses(party, 'glum'); play('horn'); } }, { hold: 1, endHold: 3 }); await close();
}

async function aroundYourAltar() {
  const yard = sanctuary({ ...SKY.gold, place: 'salem' }, { centre: CENTRE + (P2() ? -1.6 : -2.6), altarX: CENTRE + (P2() ? 1.8 : 2.6), priests: 1, mood: 'psalm' }), basin = yard.basin, david = cast('大衛', basin.p.x + 1, { z: -2.3 }), ring = { on: false, turn: Math.PI / 2, x: yard.altarX }; onUpdate(dt => { if (!ring.on) return; ring.turn += dt * 0.75; david.p.x = ring.x + Math.cos(ring.turn) * 1.9; david.p.z = -2.3 + Math.sin(ring.turn) * 1.1; const dx = -Math.sin(ring.turn); david.look(Math.abs(dx) < 0.4 ? (Math.cos(ring.turn) > 0 ? 'up' : 'down') : 'side', dx < 0); david.a.anim = true; }); david.face('side', true); await arrive(CENTRE, '走到祭壇前');
  await tell(6, 8, { '洗手表明': () => { play('splash'); glint(basin.p.x, 2, -2.8, '#c0e8ff', 30); [0.6, 1.2].forEach(after => later(after, () => { play('splash'); glint(basin.p.x, 1.9, -2.8, '#c0e8ff', 14); })); }, '環繞你的祭壇': () => { bg(walkTo(david, ring.x, -1.2).then(() => { ring.turn = Math.PI / 2; ring.on = true; })); play('step'); }, '稱謝的聲音': () => tune(), '奇妙的作為': 'chime', '你所住的殿': () => { bg(yard.glory.to(0.95, 2)); play('light'); } }, { hold: 1 });
  await tell(9, 10, { '一同除掉': () => { ring.on = false; david.a.anim = false; david.face('pray'); play('low'); }, '右手滿有賄賂': 'clang' });
  await tell(11, 12, { '行事純全': () => { david.face('up'); play('harp'); }, '救贖我': 'light', '平坦地方': () => { bg(walkTo(david, CENTRE + (P2() ? 0 : -0.4), -1)); play('step'); const crowd = israelites(P2() ? 5 : 9, CENTRE + 13, { z: 0.2 }); lineUp(crowd, CENTRE + (P2() ? 1 : 1.4), 1.15); }, '在眾會中': () => { david.face('down'); play('horn'); }, '稱頌耶和華': () => { petals(24, CENTRE, 15); tune(); } }, { endHold: 4.4 }); await close(1.8);
}

export const SCENES = [iDoNotSitWithThem, aroundYourAltar];
