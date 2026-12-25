// 詩篇第一百二十二篇（大衛上行之詩）：我們的腳站在你的門內；願你城中平安
import { P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { lineUp, poses, tune } from './psalmthings.js';
import { dice, household } from './psalmroads.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate } from './town.js';
import { cheer } from './kingdom.js';
import { palaceRoof } from './citadel.js';
import { standard } from './names.js';
import { farLights } from './battle.js';

const CENTRE = 10.4;

async function ourFeetAreStanding() {
  // 到了！一家人站在城門口；各支派舉著旗子上來；城牆連得整整齊齊
  cityGate({ ...SKY.morning, place: 'salem' }, { centre: CENTRE + (P2() ? 1 : 2), elders: 0, mood: 'psalm', extras: false }); const family = household(CENTRE - 13, { spacing: P2() ? 0.96 : 1.1, donkey: false, speed: 3.2 }), light = heaven(CENTRE + (P2() ? 1 : 2), { z: -4, rest: 0.001, width: 1.4 }); await arrive(CENTRE, '走到耶路撒冷的城門口');
  await tell(1, 2, { '（大衛上行': 'harp', '耶和華的殿去': () => { lineUp(family, CENTRE - (P2() ? 0.2 : 0.4), P2() ? 0.96 : 1.12, { then: 'side' }); play('step'); play('horn'); }, '我就歡喜': () => { play('heart'); tune([0, 2, 4]); }, '站在你的門內': () => { poses(family, 'up'); bg(light.to(0.8, 2)); play('light'); petals(18, CENTRE, 14); } }, { hold: 1 });
  const flags = (P2() ? ['猶大', '便雅憫', '以法蓮'] : ['猶大', '便雅憫', '以法蓮', '瑪拿西', '但', '迦得']);
  await tell(3, 5, { '連絡整齊': () => { play('chime'); glint(CENTRE + 2, 4, -4, '#ffe2a0', 40); }, '眾支派': () => { flags.forEach((name, index) => standard(name, CENTRE - (P2() ? 3 : 6) + index * (P2() ? 3 : 2.5), -2.4, { scale: P2() ? 0.7 : 0.8 })); play('drum'); play('step'); }, '稱讚耶和華': () => { cheer(family, CENTRE); play('horn'); }, '大衛家的寶座': () => { bg(light.to(1, 2)); play('light'); tune([0, 4, 7]); } }, { hold: 2, endHold: 1 }); await close();
}

async function prayForThePeaceOfJerusalem() {
  // 晚上，城裡一盞一盞亮起來；一家人和朋友坐在屋頂上，一個一個地方說「平安」
  palaceRoof({ ...SKY.dusk, stars: 0.4 }, { centre: CENTRE, mood: 'rest', lamps: 6 }); const family = household(CENTRE - (P2() ? 2.4 : 3), { spacing: P2() ? 0.94 : 1.1, donkey: false }), friends = people((P2() ? [2.7, 3.7] : [3.6, 4.8, 6]).map((dx, index) => [['elder', 'widow', 'youth'][index], CENTRE + dx, -0.8, ['azure', 'lilac', 'moss'][index]])), lamps = farLights(120), light = heaven(CENTRE, { z: -7, rest: 0.001, width: 2 }); poses(family, 'up'); friends.forEach(person => person.face('side', true)); await arrive(CENTRE, '走上城裡的屋頂');
  let lit = 0; const more = amount => { for (let i = 0; i < amount; i++) later(i * 0.05, () => { lit += 1; lamps.add(CENTRE + (dice(lit) - 0.5) * (P2() ? 10 : 22), 3 + dice(lit + 200) * 1.8, -8, '#ffc870', 0, 0.2); }); play('chime'); };
  await tell(6, 7, { '求平安': () => { poses(family, 'pray'); play('heart'); }, '必然興旺': () => { more(20); }, '城中平安': () => { more(24); play('harp'); }, '宮內興旺': () => { more(24); play('horn'); } }, { hold: 0.8 });
  await tell(8, 9, { '弟兄和同伴': () => { family.forEach(person => person.face('side')); play('step'); }, '平安在你中間': () => { [...family, ...friends].forEach(person => person.face('up')); glint(CENTRE, 2.4, -0.3, '#ffe2a0', 50); play('heart'); tune([0, 2, 4, 7]); }, '為你求福': () => { bg(light.to(0.8, 2.4)); play('light'); more(30); flock('dove', 6, { y: 8, z: -8 }); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [ourFeetAreStanding, prayForThePeaceOfJerusalem];
