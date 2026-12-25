// 詩篇第三十八篇：如同重擔；朋友遠遠站著；求你不要撇棄我
import { Actor, P2, bg, later, people, play, setMood, tween, tweenEnv } from './kit.js';
import { stirDust } from './psalmland.js';
import { nightRoom, poses, shades, skyTo, tears } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { village } from './town.js';
import { openGround } from './kingdom.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function aHeavyBurden() {
  // 只畫一間暗的房間、一個彎著腰的人，和身上的重擔；病痛留給經文說
  const room = nightRoom(CENTRE, { mood: 'grief', extras: false, lamp: P2() ? -2.6 : -3.6, dim: 0.8 }), man = cast('大衛', CENTRE, { z: -0.7 }), load = new Actor('sack:2', CENTRE, -0.8, { y: 2.6, scale: 0.9, sink: 0, shadow: false, birth: 0.001 }); void room; man.face('sit'); await arrive(CENTRE, '走進安靜的房間');
  await tell(1, 3, { '記念詩': 'harp', '不要在怒中': () => { man.face('pray'); play('low'); }, '你的手壓住我': () => { man.face('bow'); play('thud'); }, '骨頭也不安寧': 'heart' }, { hold: 0.8 });
  await tell(4, 4, { '高過我的頭': () => { bg(load.birth(1)); play('low'); }, '如同重擔': () => { const from = load.p.y; bg(tween(1.2, t => { load.p.y = from - 0.8 * t; })); man.face('bow'); play('thud'); quake(0.08, 0.8); } }, { hold: 1.2 });
  await tell(5, 8, { '因我的愚昧': () => { bg(room.flame.to(0.5, 2)); play('low'); }, '終日哀痛': () => { tears(man, 6, 6); }, '我被壓傷': 'heart', '我就唉哼': 'breath' }, { hold: 1, endHold: 3.4 }); await close();
}

async function myFriendsStandAloof() {
  village({ ...SKY.dusk, stars: 0.2 }, { place: 'salem', mood: 'grief', well: null, sun: null }); const man = cast('大衛', CENTRE, { z: -0.6 }), friends = people([['elder', CENTRE - (P2() ? 2.4 : 3), -1.2, 'wool'], ['youth', CENTRE + (P2() ? 2.2 : 2.8), -1.2, 'moss'], ['mother', CENTRE + (P2() ? 3.2 : 4), -1.4, 'teal'], ['father', CENTRE - (P2() ? 3.3 : 4.2), -1.5, 'ochre']], { sp: 1.5 }), hunters = shades([['scoundrel', CENTRE - (P2() ? 2.2 : 3.4), -3], ['counsellor', CENTRE + (P2() ? 2.4 : 3.6), -3, 'crimson']], { hidden: true }); man.face('sit'); poses(friends, 'side', (person, index) => index === 1 || index === 2); await arrive(CENTRE, '走到大衛身邊');
  await tell(9, 10, { '都在你面前': () => { man.face('pray'); play('harp'); }, '我的歎息': 'breath', '我心跳動': () => { play('heart'); later(0.7, () => play('heart')); }, '沒有了': () => { bg(tweenEnv({ hemiI: 0.72, keyI: 0.68 }, 2)); man.face('glum'); } });
  await tell(11, 12, { '都躲在旁邊': () => { friends.forEach(person => bg(walkTo(person, person.p.x + (person.p.x < CENTRE ? -1 : 1) * (P2() ? 0.7 : 2.6), person.p.z).then(() => person.face('side', person.p.x < CENTRE)))); play('step'); }, '遠遠地站立': 'wind', '設下網羅': () => { hunters.appear(1.2); poses(hunters, 'down'); play('low'); }, '口出惡言': 'say5' }, { hold: 1 });
  await tell(13, 14, { '如聾子不聽': () => { setMood('none'); man.face('down'); }, '像啞巴不開口': 'breath', '沒有回話': () => { man.face('glum'); } }, { hold: 1.4, endHold: 3 }); await close();
}

async function doNotForsakeMe() {
  openGround({ ...SKY.night, stars: 0.7, place: 'bethel' }, { mood: 'strings', hill: 0.9, grass: 320, flowers: 0.2, trees: [[-9, -5.8, 'olive'], [28, -5.8, 'olive']], sun: null }); const man = cast('大衛', CENTRE, { z: -0.7 }), light = heaven(CENTRE, { z: -1.9, rest: 0.001, width: 0.5 }), foes = shades([['officer', CENTRE - (P2() ? 3.2 : 5), -3], ['prince', CENTRE + (P2() ? 3.2 : 5), -3, 'purple'], ['officer', CENTRE + (P2() ? 4.2 : 6.2), -3.4]]), load = new Actor('sack:2', CENTRE, -0.8, { y: 1.8, scale: 0.9, sink: 0, shadow: false }); man.face('bow'); await arrive(CENTRE, '走到大衛身邊');
  await tell(15, 16, { '我仰望你': () => { man.face('up'); play('harp'); }, '必應允我': () => { bg(light.to(0.3, 2)); play('light'); }, '向我誇大': 'say3' });
  await tell(17, 20, { '我幾乎跌倒': () => { tremble([man], 0.08); play('low'); }, '承認我的罪孽': () => { man.face('bow'); play('heart'); const from = load.p.x; later(0.8, () => bg(tween(1.6, t => { load.p.x = from + t * 1.9; load.p.y = 1.8 - t * t * 1; }, t => t).then(() => { play('thud'); stirDust(from + 1.9, 14, 2); }))); }, '因我的罪憂愁': () => { man.face('pray'); tears(man, 3); }, '又活潑又強壯': 'drum', '追求良善': 'chime' }, { hold: 0.8 });
  await tell(21, 22, { '不要撇棄我': () => { man.face('up'); play('horn'); }, '不要遠離我': () => { bg(light.to(0.7, 3)); play('light'); }, '快快幫助我': () => { skyTo('dawn', 5, { stars: 0.1 }); poses(foes, 'glum'); play('harp'); } }, { hold: 1.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [aHeavyBurden, myFriendsStandAloof, doNotForsakeMe];
