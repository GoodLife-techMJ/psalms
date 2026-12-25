// 詩篇第三十篇：從坑裡救上來；一宿雖然有哭泣，早晨便必歡呼；哀哭變為跳舞
import { P2, bg, glint, later, people, petals, play, refs, setMood } from './kit.js';
import { stirDust, sunrise } from './psalmland.js';
import { pitWith, skyTo, tears, tune } from './psalmthings.js';
import { israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding, recast } from './actors.js';
import { village } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { cedarPorch } from './citadel.js';
import { dance } from './choir.js';

const CENTRE = 10.4;

async function youLiftedMeUp() {
  // 獻殿的日子，大衛說起從前：他在坑裡，被拉了上來
  cedarPorch(SKY.gold, { mood: 'light', centre: CENTRE }); const king = cast('大衛王', CENTRE, { z: -1, scale: 1.08 }), folk = israelites(P2() ? 5 : 9, CENTRE + (P2() ? 1 : 1.6), { z: 0.3, spacing: P2() ? 0.95 : 1.1 }); void folk; king.face('down'); await arrive(CENTRE, '走進新造好的宮前');
  await tell(1, 1, { '獻殿的時候': () => { king.named(2.4); play('horn'); }, '作這詩歌': () => { holding(king, 'lyre', { dx: 0.42, dy: 0.62, scale: 0.58 }); play('harp'); }, '我要尊崇你': () => { king.face('up'); play('light'); }, '曾提拔我': () => { glint(CENTRE, 2.4, -0.8, '#ffe2a0', 24); play('chime'); } }, { hold: 0.8, endHold: 1.2 });
  const deep = await changeScene(() => { openGround({ ...SKY.deepnight, stars: 0.6, place: 'negev' }, { mood: 'grief', hill: 0.8, grass: 60, trees: [[-1, -5.6, 'rock:2'], [22, -5.8, 'rock:4']] }); const man = cast('逃難的大衛', CENTRE, { z: -0.8 }), hole = pitWith(CENTRE, man, { z: -0.7, deep: -0.2, scale: P2() ? 0.9 : 1 }), light = heaven(CENTRE, { z: -1.4, rest: 0.001, width: 0.5 }); man.p.z = -0.58; man.face('glum'); standBy(CENTRE); return { man, hole, light }; });
  await tell(2, 3, { '我曾呼求你': () => { play('horn'); tremble([deep.man], 0.06); }, '你醫治了我': () => { bg(deep.light.to(0.7, 2)); play('light'); }, '從陰間救上來': () => { bg(deep.hole.lift(2.6, P2() ? 2.4 : 3.4).then(() => deep.man.face('up'))); play('harp'); }, '使我存活': 'heart', '不至於下坑': () => { deep.man.face('down'); play('chime'); } }, { hold: 1.8, endHold: 3 }); await close();
}

async function joyComesInTheMorning() {
  // 夜裡他坐在家門口哭；天亮了，鄰舍都出來歡呼
  village({ ...SKY.deepnight, stars: 1 }, { place: 'salem', mood: 'strings', well: null, sun: null }); const man = cast('大衛', CENTRE, { z: -0.7 }), folk = people([['father', CENTRE - 14, -1.2, 'ochre'], ['mother', CENTRE - 15, -0.6, 'rose'], ['girl', CENTRE - 16, -0.4, 'lilac', 0.74], ['youth', CENTRE + 14, -1.1, 'moss'], ['elder', CENTRE + 15.4, -0.6, 'wool'], ['singer', CENTRE + 16.6, -0.9, 'azure']], { sp: 3.4 }); man.face('sit'); await arrive(CENTRE, '走到大衛身邊', { up: [4, 3.2] });
  await tell(4, 5, { '歌頌他': 'harp', '轉眼之間': () => { skyTo('storm', 0.7, { stars: 0 }); play('thunder'); later(0.9, () => skyTo('deepnight', 1.4, { stars: 1 })); }, '一生之久': 'chime', '有哭泣': () => { man.face('glum'); tears(man, 4); play('low'); }, '早晨便必歡呼': () => { skyTo('dawn', 2.6); sunrise(6); man.face('up'); play('horn'); folk.forEach((person, index) => bg(walkTo(person, CENTRE + (index < 3 ? -1 : 1) * (1.2 + index % 3 * (P2() ? 0.9 : 1.4)), person.p.z).then(() => { if (index === 5) cheer(folk, CENTRE); }))); } }, { hold: 2, endHold: 3 });
  await tell(6, 7, { '我凡事平順': () => { folk.forEach((person, index) => bg(walkTo(person, CENTRE + (index < 3 ? -16 : 16), person.p.z))); skyTo('noon', 3); man.face('down'); play('chime'); }, '我永不動搖': 'thud', '江山穩固': 'horn', '你掩了面': () => { skyTo('ash', 1.6, { stars: 0 }); refs.sky.u.sunOn.value = 0; setMood('grief'); play('wind'); }, '我就驚惶': () => { man.face('glum'); tremble([man], 0.1); play('heart'); } }, { endHold: 3 }); await close();
}

async function mourningIntoDancing() {
  openGround({ ...SKY.ash, place: 'moriah' }, { mood: 'grief', hill: 1, grass: 320, flowers: 0.3, trees: [[-10, -5.8, 'olive'], [29, -5.8, 'olive']], sun: null }); const man = cast('大衛', CENTRE, { z: -0.8, scale: 1.06 }), light = heaven(CENTRE, { z: -2.4, rest: 0.001, width: 0.6 }), band = people([['singer', CENTRE - 13, -1.3, 'purple'], ['singerb', CENTRE - 14.4, -0.7, 'azure'], ['woman', CENTRE + 13, -1.3, 'rose'], ['girl', CENTRE + 14.4, -0.6, 'lilac', 0.76], ['singerc', CENTRE + 15.6, -1, 'teal']], { sp: 3.4 }); man.garb = 'sack'; man.face('pray'); holding(band[0], 'timbrel', { dx: 0.4, dy: 0.8, scale: 0.5 }); holding(band[1], 'reedpipe', { dx: 0.3, dy: 0.9, scale: 0.5 }); await arrive(CENTRE, '走到大衛身邊');
  await tell(8, 10, { '我曾求告你': () => { man.face('bow'); play('low'); }, '有甚麼益處呢': 'wind', '塵土豈能稱讚你': () => { stirDust(CENTRE, 26, 4); play('low'); }, '應允我': () => { man.face('pray'); play('horn'); }, '求你幫助我': () => { bg(light.to(0.5, 2.4)); play('light'); } }, { hold: 1 });
  await tell(11, 11, { '變為跳舞': () => { setMood('psalm'); skyTo('morning', 2.4); play('flute'); band.forEach((person, index) => bg(walkTo(person, CENTRE + [-1.8, -3.1, 1.8, 2.9, 4][index] * (P2() ? 0.92 : 1.2), person.p.z))); }, '麻衣脫去': () => { recast(man, '大衛王'); glint(CENTRE, 1.8, -0.6, '#ffe2a0', 40); play('chime'); }, '披上喜樂': () => { bg(light.to(1, 1.4)); dance([man, ...band], 0.26); petals(40, CENTRE, 18); play('drum'); } }, { hold: 2.2 });
  await tell(12, 12, { '並不住聲': () => tune([0, 2, 4, 5, 7, 9]), '稱謝你': () => { petals(30, CENTRE, 18); play('horn'); }, '直到永遠': () => { light.pulse(1.3); play('harp'); } }, { endHold: 6 }); await close(1.8);
}

export const SCENES = [youLiftedMeUp, joyComesInTheMorning, mourningIntoDancing];
