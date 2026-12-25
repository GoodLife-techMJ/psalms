// 詩篇第六十五篇：你以恩典為年歲的冠冕；你的路徑都滴下脂油
import { Actor, P2, bg, flock, flocks, glint, later, people, petals, plant, play, tween } from './kit.js';
import { arcOfLight, sunrise, way } from './psalmland.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { furrows } from './psalmstage.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast } from './actors.js';
import { wheatRows } from './land.js';
import { cheer, openGround, rainfall } from './kingdom.js';
import { dance } from './choir.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';
import { sanctuary } from './sanctuary.js';

const CENTRE = 10.4;

async function allFleshShallCome() {
  // 殿的院子裡先是安靜，各處的人慢慢走進來
  const yard = sanctuary({ ...SKY.dawn, place: 'moriah' }, { centre: CENTRE + (P2() ? 0.4 : 1), altarX: CENTRE + (P2() ? 3.6 : 6), priests: 1, mood: 'psalm' }), folk = people([['egyptw', CENTRE - 14, -0.9, 'linen'], ['cushite', CENTRE - 15.4, -0.5, 'saffron'], ['elder', CENTRE - 16.8, -1, 'wool'], ['mother', CENTRE - 18, -0.6, 'teal'], ['boy', CENTRE - 19, -0.4, 'clay', 0.7], ['philistine', CENTRE - 20.4, -0.9, 'crimson'], ['widow', CENTRE - 21.6, -0.5, 'dim']].slice(0, P2() ? 5 : 7), { sp: 3.4 }), man = cast('大衛', CENTRE + (P2() ? 1.7 : 2.4), { z: -0.7 }); man.face('up'); await arrive(CENTRE, '走進錫安的院子');
  await tell(1, 2, { '（大衛的詩歌': 'harp', '等候讚美你': () => { play('breath'); man.face('pray'); }, '所許的願': 'heart', '都要來就你': () => { folk.forEach((person, index) => bg(walkTo(person, CENTRE + (P2() ? 0.7 : 1) - index * (P2() ? 0.86 : 1.1), person.p.z).then(() => person.face('up')))); play('step'); play('flute'); } }, { hold: 2 });
  await tell(3, 4, { '罪孽勝了我': () => { poses(folk, 'glum'); play('low'); }, '你都要赦免': () => { bg(yard.glory.to(1, 2)); play('light'); poses(folk, 'up'); }, '便為有福': () => { petals(20, CENTRE, 14); tune([0, 2, 4, 7]); }, '美福知足了': () => { poses(folk, 'pray'); play('chime'); } }, { hold: 1, endHold: 3.4 }); await close();
}

async function stillsTheRoaringSeas() {
  // 山立定，海的響聲靜下來；日出日落的地方都歡呼
  const sea = greatSea({ ...SKY.storm }, { mood: 'flood', near: -1.2, centre: CENTRE }), folk = people([['sailor', CENTRE - (P2() ? 1.6 : 2.2), 0.8, 'sky'], ['elder', CENTRE - 0.4, 0.6, 'wool'], ['woman', CENTRE + 0.9, 0.8, 'rose'], ['boy', CENTRE + 1.8, 1, 'clay', 0.7]]), peaks = (P2() ? [[-3, 0.6], [3, 0.7]] : [[-8, 0.9], [8, 1]]).map(([dx, scale]) => new Actor('hillrock', CENTRE + dx, -9, { y: -4, scale, sink: 0, shadow: false })); sea.rise(1, 0.5); poses(folk, 'glum'); await arrive(CENTRE, '走到海邊', { lane: 2.1, up: [4.4, 3.6], pitch: 12 });
  await tell(5, 5, { '秉公義應允我們': () => { play('horn'); poses(folk, 'up'); }, '海上遠處的人': () => { play('wind'); } });
  await tell(6, 7, { '以大能束腰': 'drum', '安定諸山': () => { play('rumble'); quake(0.16, 2); peaks.forEach(peak => bg(tween(2.4, t => { peak.p.y = -4 + t * 3.6; }))); }, '波浪的響聲': 'roar', '都平靜了': () => { sea.rise(0, 2.4); skyTo('dawn', 3); play('light'); poses(folk, 'up'); } }, { hold: 2 });
  await tell(8, 8, { '因你的神蹟懼怕': () => { poses(folk, 'bow'); play('low'); }, '日出日落之地': () => { sunrise(5); arcOfLight([CENTRE - (P2() ? 6 : 13), 1, -11], [CENTRE + (P2() ? 6 : 13), 1, -11], { high: P2() ? 9 : 7.4, seconds: 3 }); poses(folk, 'up'); tune([0, 2, 4, 5, 7]); flock('dove', 6, { y: 7, z: -8 }); } }, { hold: 1.8, endHold: 3.4 }); await close();
}

async function showersUponTheFurrows() {
  // 犁好的田，雨下來，犁溝一條一條有了水，苗跟著冒出來
  openGround({ ...SKY.dust, place: 'dryfarm' }, { mood: 'still', hill: 0.5, grass: 60, trees: [[-10, -6, 'olive'], [29, -6, 'fig']], sun: null }); const field = furrows(CENTRE + (P2() ? 0.6 : 0.8)), rain = rainfall(), folk = people([['father', CENTRE - (P2() ? 1.6 : 2.2), 0.3, 'ochre'], ['boy', CENTRE - (P2() ? 0.7 : 1.1), 0.5, 'clay', 0.7]]), river = way(t => [CENTRE - (P2() ? 7 : 14) + t * (P2() ? 14 : 28), -5.4 + Math.sin(t * 5) * 0.4], { wide: 1.6, shown: 0, colour: '#3478a8', gold: '#b8ecff' }), sprouts = Array.from({ length: P2() ? 14 : 30 }, (_, index) => new Actor('wheat:1', CENTRE + ((index * 0.618 % 1) - 0.42) * (P2() ? 8.4 : 17), -4.1 + index % 5 * 0.85, { scale: 0.5, shadow: false, birth: 0.001 })); poses(folk, 'glum'); await arrive(CENTRE, '走到乾了的田邊');
  await tell(9, 9, { '你眷顧地': () => { skyTo('mist', 2); play('wind'); poses(folk, 'up'); }, '降下透雨': () => { rain.fall(1, 1.6); play('rain'); }, '的河滿了水': () => { bg(river.unroll(1, 2)); bg(river.lit(0.7, 2)); play('splash'); }, '預備五穀': () => { play('harp'); } }, { hold: 1 });
  await tell(10, 10, { '你澆透地的犁溝': () => { field.fill(0.8, 2); play('splash'); }, '降甘霖': () => { play('rain'); poses(folk, 'pray'); }, '其中發長的': () => { sprouts.forEach((plant, index) => later(index * 0.06, () => bg(plant.birth(0.8)))); play('rise'); play('chime'); }, '蒙你賜福': () => { rain.fall(0, 2.4); skyTo('morning', 3); tune([0, 2, 4, 5, 7]); poses(folk, 'up'); } }, { hold: 2.4, endHold: 3.6 }); await close();
}

async function crownedWithGoodness() {
  // 一年戴上冠冕：小山、羊群、滿谷的五穀都在唱
  openGround({ ...SKY.harvest, place: 'jezreel' }, { mood: 'light', hill: 1.3, grass: 720, flowers: 1, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); wheatRows(CENTRE - (P2() ? 6 : 12), CENTRE + (P2() ? 6 : 12), { z: -3.6, rows: 2 }); const crown = new Actor('crown', CENTRE, -5, { y: P2() ? 7.4 : 6, scale: P2() ? 1.2 : 1.4, sink: 0, shadow: false, birth: 0.001 }), folk = people([['father', CENTRE - (P2() ? 2.6 : 4), -0.6, 'ochre'], ['mother', CENTRE - (P2() ? 1.7 : 2.8), -0.7, 'teal'], ['girl', CENTRE - (P2() ? 0.9 : 1.8), -0.4, 'rose', 0.7]]), road = way(t => [CENTRE - (P2() ? 6 : 12) + t * (P2() ? 12 : 24), 0.5 + Math.sin(t * 6) * 0.3], { wide: 1.1, colour: '#b88c54', gold: '#ffe08a' }); flocks(P2() ? 5 : 9, CENTRE + (P2() ? 1.8 : 3.2), -1.8, P2() ? 3.4 : 7, { d: 1.4 }); crown.u.uLit.value = 0.9; await arrive(CENTRE, '走到收成的田裡', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(11, 12, { '年歲的冠冕': () => { bg(crown.birth(1.6)); play('light'); play('horn'); glint(CENTRE, P2() ? 8.4 : 7, -4.6, '#ffe08a', 44); }, '都滴下脂油': () => { bg(road.lit(0.9, 2)); play('splash'); }, '曠野的草場': 'wind', '以歡樂束腰': () => { petals(30, CENTRE, 18); play('flute'); } }, { hold: 1.4 });
  await tell(13, 13, { '以羊群為衣': 'sheep', '長滿了五穀': () => { play('chime'); poses(folk, 'up'); }, '歡呼歌唱': () => { cheer(folk, CENTRE); dance(folk, 0.16); play('drum'); tune([0, 2, 4, 5, 7, 9, 11, 12]); flock('dove', 7, { y: 8, z: -8 }); } }, { hold: 2.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [allFleshShallCome, stillsTheRoaringSeas, showersUponTheFurrows, crownedWithGoodness];
