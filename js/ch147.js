// 詩篇第一百四十七篇：他醫好傷心的人，裹好他們的傷處；他數點星宿的數目，一一稱他的名
import { Actor, Beast, P2, bg, flock, glint, later, people, petals, play, tween } from './kit.js';
import { way } from './psalmland.js';
import { poses, skyTo, tears, tune } from './psalmthings.js';
import { snowfall } from './psalmstage.js';
import { growUp } from './psalmseasons.js';
import { dice, fromEveryWind, household } from './psalmroads.js';
import { israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { cityGate, village } from './town.js';
import { cheer, openGround, rainfall } from './kingdom.js';
import { harpNotes } from './elah.js';
import { farLights } from './battle.js';

const CENTRE = 10.4;

async function heHealsTheBrokenhearted() {
  // 被趕散的人從兩邊走回耶路撒冷；有人蹲下來包紮傷口；夜裡，星星一顆一顆亮，一顆一顆有名字
  cityGate({ ...SKY.dusk, stars: 0.2, place: 'salem' }, { centre: CENTRE + (P2() ? 1 : 1.6), elders: 0, mood: 'strings', extras: false }); const home = fromEveryWind(CENTRE + (P2() ? 0.2 : 0.4), P2() ? 5 : 8, { spacing: P2() ? 1.02 : 1.14 }), healer = people([['priest', CENTRE - (P2() ? 1.6 : 2.2), 0.3, 'linen']])[0]; healer.face('side'); healer.a.mesh.visible = false; await arrive(CENTRE, '走到耶路撒冷的城門口');
  await tell(1, 3, { '讚美耶和華！': () => { play('harp'); tune([0, 2, 4]); }, '建造耶路撒冷': () => { play('thud'); play('chime'); }, '被趕散的人': () => { home.come().then(() => poses(home, 'glum')); play('step'); play('horn'); }, '傷心的人': () => { healer.a.mesh.visible = true; glint(healer.p.x, 1.4, 0.4, '#ffe2a0', 24); play('light'); bg(walkTo(healer, CENTRE + (P2() ? 0.4 : 0.6), 0.3).then(() => healer.face('dig'))); tears(home[1], 3, 4); }, '裹好他們': () => { later(0.6, () => { home.forEach((person, index) => later(index * 0.2, () => { person.face('up'); glint(person.p.x, 1.3, -0.4, '#fff4c8', 10); })); play('heart'); }); } }, { hold: 1.6 });
  const night = await changeScene(() => { openGround({ ...SKY.deepnight, stars: 0, place: 'highland' }, { mood: 'still', hill: 0.9, grass: 420, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']], sun: null }); const pair = people([['elder', CENTRE - (P2() ? 0.9 : 1), -0.6, 'wool'], ['boy', CENTRE + 0.3, -0.5, 'clay', 0.74]]), stars = farLights(260); poses(pair, 'up'); standBy(CENTRE, { up: [5, 4.2], reach: [6.5, 12, 10] }); return { pair, stars }; });
  let lit = 0; const count = (amount, gap) => { for (let i = 0; i < amount; i++) later(i * gap, () => { lit += 1; night.stars.add(CENTRE + (dice(lit) - 0.5) * (P2() ? 13 : 32), (P2() ? 5.4 : 4) + dice(lit + 90) * (P2() ? 10 : 7), -10, ['#fff4c8', '#c8e0ff', '#ffe0b0'][lit % 3], 0, 0.14 + dice(lit + 180) * 0.22); if (gap > 0.2 || i % 12 === 0) { play('star'); tune([[0, 2, 4, 7, 9][lit % 5]]); } }); };
  await tell(4, 6, { '數點星宿': () => count(6, 0.42), '一一稱他的名': () => count(90, 0.03), '無法測度': () => { count(110, 0.02); play('light'); }, '扶持謙卑人': () => { poses(night.pair, 'pray'); play('heart'); }, '傾覆於地': 'low' }, { hold: 2, endHold: 1 }); await close();
}

async function heCoversTheSkyWithClouds() {
  // 雲一朵一朵蓋過來，下雨了，山上冒出青草；牛低頭吃，小烏鴉張開嘴叫；一匹很壯的馬跑過去，沒有停下來
  openGround({ ...SKY.gold, place: 'midian' }, { mood: 'pipe', hill: 1, grass: 20, flowers: 0, trees: [[-10, -6, 'rock:1'], [29, -6, 'olive']] }); const singer = cast('彈琴的', CENTRE - (P2() ? 2 : 2.8), { z: -0.6 }), clouds = (P2() ? [-3, 0.4, 3.6] : [-8, -3.4, 1.4, 6, 10]).map((dx, index) => new Actor('cloud:' + (1 + index % 3), CENTRE + dx, -8, { y: P2() ? 8.4 : 6.4, scale: 0.9, sink: 0, shadow: false, birth: 0.001 })), rain = rainfall(), grass = Array.from({ length: P2() ? 16 : 34 }, (_, index) => { const tuft = new Actor('meadowtuft:' + (1 + index % 4), CENTRE + (dice(index) - 0.45) * (P2() ? 12 : 24), -4.4 + dice(index + 50) * 3.6, { scale: 0.8 }); tuft.mesh.visible = false; return tuft; }), cow = new Beast('cowfat', CENTRE + (P2() ? 1.6 : 2.4), -1.4, { s: 0.8 }), ravens = [0, 1].map(index => new Actor('crow', CENTRE + (P2() ? 3.4 : 5) + index * 0.7, -1.2, { scale: 0.6 })); cow.t = 999; singer.face('harp'); await arrive(CENTRE, '走到乾乾的山坡上');
  await tell(7, 8, { '以感謝': () => { harpNotes(singer); tune([0, 2, 4, 5]); }, '用雲遮天': () => { clouds.forEach((cloud, index) => later(index * 0.2, () => bg(cloud.birth(0.9)))); skyTo('mist', 2); play('wind'); }, '為地降雨': () => { bg(rain.fall(0.7, 1)); play('rain'); }, '使草生長': () => { grass.forEach((tuft, index) => later(index * 0.05, () => bg(growUp(tuft, 1)))); play('rise'); } }, { hold: 1 });
  await tell(9, 11, { '賜食給走獸': () => { bg(rain.fall(0, 2)); skyTo('morning', 3); glint(cow.p.x, 1.2, -1, '#ffe2a0', 12); play('pop'); }, '小烏鴉': () => { play('bird'); ravens.forEach((raven, index) => { bg(tween(2.4, t => { raven.p.y = 0.75 + Math.abs(Math.sin(t * 12 + index)) * 0.18; })); }); }, '馬的力大': () => { const horse = new Beast('horse', CENTRE - 14, 0.5, { s: 0.9 }); horse.t = 999; horse.a.anim = true; bg(tween(3.4, t => { horse.p.x = CENTRE - 14 + 32 * t; }, t => t)); play('drum'); }, '敬畏他': () => { singer.face('pray'); play('heart'); }, '盼望他慈愛': () => { petals(16, CENTRE, 16); play('light'); tune([0, 4, 7]); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function heGivesSnowLikeWool() {
  // 門閂關好了，孩子在城裡吃上好的麥子；雪像羊毛落下來，霜、冰雹、好冷；他一出令，全都化成流動的水
  village({ ...SKY.gold, place: 'canaan' }, { start: CENTRE - 14, well: null, spacing: 5, mood: 'psalm' }); const family = household(CENTRE - (P2() ? 2.2 : 2.6), { spacing: P2() ? 0.96 : 1.12, donkey: false }), loaves = (P2() ? [2.8] : [3.6, 4.8]).map(dx => new Actor('sheaf', CENTRE + dx, -1, { scale: 0.7, birth: 0.001 })), light = heaven(CENTRE, { z: -4, rest: 0.001, width: 2 }); await arrive(CENTRE, '走進城裡的街上');
  await tell(12, 14, { '頌讚耶和華': () => { cheer(family, CENTRE); play('horn'); }, '你的門閂': () => { play('thud'); play('clang'); }, '賜福給你': () => { bg(light.to(0.7, 2)); play('light'); }, '上好的麥子': () => { loaves.forEach(loaf => bg(loaf.birth(0.8))); play('pop'); poses(family, 'up'); } }, { hold: 0.8 });
  const winter = await changeScene(() => { openGround({ ...SKY.mist, place: 'snowfield' }, { mood: 'still', hill: 1, grass: 0, flowers: 0, trees: [[-10, -6, 'rock:1'], [29, -6, 'rock:2']], sun: null }); const snow = snowfall({ centre: CENTRE, width: P2() ? 14 : 30 }), banks = (P2() ? [-3.4, 3.4] : [-6.6, 0.6, 7]).map(dx => new Actor('snowheap', CENTRE + dx, -2.6, { scale: 0.9 })), crystals = (P2() ? [-1.2, 1.6] : [-3.4, 3.6]).map(dx => new Actor('icecrystal', CENTRE + dx, -2, { scale: 0.7 })), cold = people((P2() ? [-0.6, 0.6] : [-0.8, 0.5]).map((dx, index) => [['father', 'boy'][index], CENTRE + dx, -0.6, ['wool', 'fur'][index], index ? 0.74 : 1])), stream = way(t => [CENTRE - 15 + t * 30, 0.7 + Math.sin(t * 9) * 0.3], { wide: 1.3, shown: 0, colour: '#3c80b0', gold: '#c8f0ff' }); standBy(CENTRE); return { snow, banks, crystals, cold, stream }; }, { tint: '#ffffff' });
  await tell(15, 17, { '頒行最快': () => { play('wind'); }, '降雪如羊毛': () => { winter.snow.fall(1, 1.6); play('breath'); poses(winter.cold, 'up'); }, '撒霜': 'star', '擲下冰雹': () => { for (let i = 0; i < (P2() ? 14 : 26); i++) later(i * 0.09, () => { const stone = new Actor('hailstone:' + (2 + i % 2), CENTRE + (dice(i + 5) - 0.5) * (P2() ? 10 : 22), -2 + i % 4 * 0.5, { y: 10, scale: 0.4, sink: 0, shadow: false }); bg(tween(0.8, t => { stone.p.y = 10 - 9.2 * t * t; }).then(() => { if (i % 4 === 0) play('crack'); })); winter.banks.push(stone); }); }, '誰能當得起': () => { tremble(winter.cold, 0.05); poses(winter.cold, 'glum'); } }, { hold: 1 });
  await tell(18, 18, { '他一出令': () => { play('light'); play('horn'); skyTo('dawn', 2); }, '都消化': () => { winter.snow.fall(0, 1); [...winter.banks, ...winter.crystals].forEach((thing, index) => later(index % 9 * 0.1, () => bg(tween(1.6, t => { thing.mesh.scale.y = Math.max(0.02, 1 - t); }).then(() => { thing.mesh.visible = false; })))); }, '水便流動': () => { bg(winter.stream.unroll(1, 2)); bg(winter.stream.lit(0.7, 2)); play('splash'); poses(winter.cold, 'up'); } }, { hold: 1.4 });
  const teach = await changeScene(() => { openGround({ ...SKY.morning, place: 'shechem' }, { mood: 'psalm', hill: 1, grass: 660, flowers: 1, trees: [[-10, -6, 'olive'], [29, -6, 'fig']] }); const scribe = people([['scribe', CENTRE - (P2() ? 1.8 : 2.4), -0.6, 'linen']])[0], folk = israelites(P2() ? 4 : 6, CENTRE - (P2() ? 0.5 : 0.8), { z: -0.7, spacing: 1.12 }), roll = new Actor('openscroll', CENTRE - (P2() ? 1.8 : 2.4), -1, { y: 2.9, scale: 0.4, sink: 0, shadow: false, birth: 0.001 }); folk.forEach(person => person.face('side', true)); standBy(CENTRE); return { scribe, folk, roll }; });
  await tell(19, 20, { '指示雅各': () => { bg(teach.roll.birth(1)); play('light'); play('chime'); teach.scribe.face('up'); }, '別國': 'breath', '讚美耶和華！': () => { cheer([teach.scribe, ...teach.folk], CENTRE); play('horn'); flock('dove', 6, { y: 8, z: -8 }); petals(24, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [heHealsTheBrokenhearted, heCoversTheSkyWithClouds, heGivesSnowLikeWool];
