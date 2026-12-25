// 詩篇第一百三十七篇：我們曾在巴比倫的河邊坐下，一追想錫安就哭了
import { Actor, P2, bg, glint, later, people, play } from './kit.js';
import { sunset } from './psalmland.js';
import { poses, shades, skyTo, tears, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { harpOnTheWillow } from './psalmroads.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { glimpse } from './visions.js';
import { riverside } from './citadel.js';
import { quake } from './battle.js';

const CENTRE = 10.4, BANK = { lane: 1.6, up: [4, 3.3], pitch: 12 };

async function byTheRiversOfBabylon() {
  // 巴比倫的河邊，被擄來的人坐著；琴一張一張掛在柳樹上；有人叫他們唱歌，沒有人唱；只有一個人小聲說著耶路撒冷
  riverside({ ...SKY.dusk, stars: 0.3 }, { mood: 'grief', wide: 9, near: 1.5, place: 'urland', reeds: 14, grass: 260 }); new Actor('ziggurat', CENTRE + (P2() ? 2.6 : 8), -17, { scale: P2() ? 0.5 : 0.8, shadow: false }); (P2() ? [[-2.4, 0.86], [3, 0.8]] : [[-6.4, 1], [4.4, 1.1], [9.4, 0.9]]).forEach(([dx, scale], index) => new Actor('veg:willow:' + (1 + index), CENTRE + dx, -1.1, { scale })); const spots = P2() ? [[-2.7, 2.6], [2.8, 2.5]] : [[-6.7, 2.7], [3.8, 2.9], [5.2, 2.6], [9.2, 2.6]], exiles = people((P2() ? [-1.8, -0.6, 0.6, 1.8] : [-2.4, -1.2, 0, 1.2, 2.4]).map((dx, index) => [['elder', 'mother', 'youth', 'levite', 'maid'][index], CENTRE + dx, 0.3, ['dim', 'dim', 'clay', 'wool', 'sack'][index]])), captors = shades((P2() ? [13] : [14, 15.2]).map((dx, index) => [['soldier', 'officer'][index], CENTRE + dx, 0, ['crimson', 'iron'][index]])); poses(exiles, 'sit'); await arrive(CENTRE, '走到巴比倫的河邊', BANK);
  await tell(1, 2, { '河邊坐下': () => { play('splash'); play('breath'); }, '就哭了': () => { exiles.slice(0, 3).forEach(person => tears(person, 5, 6)); skyTo('night', 1.8, { stars: 1 }); sunset(1.4); later(1.2, () => glimpse('zionhill:lit', CENTRE, P2() ? 7 : 5.8, { size: P2() ? 3 : 3.4, seconds: 6 })); play('harp'); }, '琴掛在': () => { spots.forEach(([dx, y], index) => later(index * 0.5, () => { harpOnTheWillow(CENTRE + dx, y, { z: -0.86, scale: 0.7 }); play('thud'); tune([[2, 0, 1, 0][index]]); })); } }, { hold: 1.6 });
  await tell(3, 4, { '要我們唱歌': () => { captors.forEach((person, index) => bg(walkTo(person, CENTRE + (P2() ? 3.2 : 4.4 + index * 1.2), 0).then(() => person.face('side', true)))); play('step'); }, '給我們唱': () => { play('say3'); later(0.8, () => play('say4')); }, '我們怎能在外邦': () => { poses(exiles, 'glum'); play('low'); } }, { hold: 1.8 });
  await tell(5, 6, { '耶路撒冷啊': () => { captors.forEach(person => bg(walkTo(person, CENTRE + 16, 0))); exiles[3].face('up'); play('heart'); glint(exiles[3].p.x, 1.8, -0.4, '#ffe2a0', 14); }, '忘記技巧': 'breath', '我所最喜樂的': () => { skyTo('deepnight', 3, { stars: 1.6 }); poses(exiles, 'pray'); play('star'); tune([4, 2, 0]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function rememberOLord() {
  // 最難讀的三節：畫面上沒有任何一個受傷的人，只有遠遠燒過的城、流過去的河，和一盞還亮著的小燈
  riverside({ ...SKY.night, stars: 0.8 }, { mood: 'low', wide: 9, near: 1.5, place: 'urland', reeds: 14, grass: 260 }); (P2() ? [-3, 3.4] : [-7, 6.4]).forEach((dx, index) => new Actor('veg:willow:' + (1 + index), CENTRE + dx, -1.1, { scale: 0.96 })); const elder = people([['elder', CENTRE + 0.4, 0.3, 'sack']])[0], lamp = orbOfLight(CENTRE + 1.5, 1.1, 0.4, { colour: 'gold', size: 0.4 }); elder.face('sit'); lamp.show(1); await arrive(CENTRE, '夜裡，回到河邊', BANK);
  await tell(7, 7, { '遭難的日子': () => { elder.face('glum'); glimpse('zionhill:lit', CENTRE, P2() ? 7 : 5.8, { size: P2() ? 3 : 3.4, seconds: 5 }); play('low'); }, '拆毀！': () => { play('crash'); quake(0.08, 1.4); }, '求你記念': () => { elder.face('pray'); play('breath'); } }, { hold: 1.4 });
  await tell(8, 9, { '巴比倫城啊': () => { play('wind'); skyTo('deepnight', 3, { stars: 1.4 }); }, '報復你像': 'low', '你的嬰孩': () => { elder.face('bow'); play('breath'); tears(elder, 6, 5); }, '便為有福！': () => { play('splash'); } }, { hold: 4.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [byTheRiversOfBabylon, rememberOLord];
