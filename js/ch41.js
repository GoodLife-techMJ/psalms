// 詩篇第四十一篇：眷顧貧窮；病重在榻；卷一的最後：阿們！阿們！
import { Actor, P2, bg, glint, later, people, petals, play, setMood, tween, wait } from './kit.js';
import { layOn, lineUp, nightRoom, poses, shades, sitOn, skyTo, tune } from './psalmthings.js';
import { noteOf, strings } from './psaltery.js';
import { israelites, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { village } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { pluck } from './audio.js';

const CENTRE = 10.4;

async function blessedIsHeWhoConsidersThePoor() {
  village({ ...SKY.morning }, { place: 'bethlehem', mood: 'psalm' }); const giver = people([['father', CENTRE - (P2() ? 2.4 : 3.4), -0.7, 'ochre']], { sp: 1.6 })[0], poor = people([['widow', CENTRE + 0.4, -0.9, 'dim'], ['boy', CENTRE + 1.3, -0.6, 'clay', 0.68], ['elder', CENTRE + (P2() ? 2.4 : 2.8), -1, 'sack']]), light = heaven(CENTRE - 0.6, { z: -2.4, rest: 0.001, width: 0.5 }), basket = holding(giver, 'basketwide', { dx: 0.4, dy: 0.5, scale: 0.5 }); giver.face('side'); poses(poor, 'sit'); await arrive(CENTRE, '走進村子裡');
  await tell(1, 1, { '眷顧貧窮的': () => { bg(walkTo(giver, CENTRE - 0.6, -0.7).then(() => { if (basket.drop) basket.drop(); new Actor('basketwide', CENTRE + 0.1, 0, { scale: 0.5 }); poses(poor, 'up'); play('chime'); })); play('step'); }, '他遭難的日子': 'low', '必搭救他': () => { bg(light.to(0.8, 2)); play('light'); } }, { hold: 1.4, endHold: 1.2 });
  const room = await changeScene(() => { const inside = nightRoom(CENTRE, { mood: 'rest', lamp: P2() ? -2.4 : -3 }), sick = people([['father', CENTRE + 1.4, -1.6, 'ochre']])[0], keeper = people([['widow', CENTRE - 0.2, -1, 'dim']])[0], glory = heaven(CENTRE + 1.4, { z: -2.6, rest: 0.001, width: 0.5 }); layOn(sick, inside.cot); keeper.face('side'); standBy(CENTRE); return { inside, sick, keeper, glory }; });
  await tell(2, 3, { '使他存活': () => { play('heart'); }, '在地上享福': 'chime', '不要把他交給': 'low', '必扶持他': () => { bg(room.glory.to(0.7, 2)); play('light'); }, '給他鋪床': () => { bg(walkTo(room.keeper, CENTRE + 0.3, -0.9).then(() => room.keeper.face('side'))); glint(CENTRE + 1.4, 1.6, -1.2, '#ffe2a0', 24); play('harp'); } }, { hold: 1, endHold: 3.4 }); await close();
}

async function evenMyCloseFriend() {
  // 病床旁邊，來看他的人說著假話；連同桌吃飯的朋友也轉過身去
  const inside = nightRoom(CENTRE, { mood: 'grief', extras: false, bright: 8, lamp: P2() ? -2.6 : -3.4 }), david = cast('大衛', CENTRE + 1.4, { z: -1.6 }), visitors = people([['merchant', CENTRE - (P2() ? 1 : 1.2), -1.1, 'plum'], ['counsellor', CENTRE - (P2() ? 2 : 2.4), -1.4, 'crimson']]), friend = people([['youth', CENTRE + (P2() ? 3.2 : 3.8), -0.9, 'moss']], { sp: 1.6 })[0], echo = shades([['merchant', CENTRE - (P2() ? 1.3 : 1.6), -2.3, 'plum', 1.4], ['counsellor', CENTRE - (P2() ? 2.4 : 3), -2.5, 'crimson', 1.4]], { hidden: true }); layOn(david, inside.cot); visitors.forEach(person => person.face('side')); friend.face('side', true); await arrive(CENTRE, '走進病床旁邊');
  await tell(4, 5, { '憐恤我': () => { sitOn(david, inside.cot); play('harp'); }, '得罪了你': () => { david.face('glum'); play('low'); }, '用惡言議論我': () => { visitors[0].face('side', true); play('say3'); }, '他幾時死': 'say5' });
  await tell(6, 8, { '說假話': () => { visitors[0].face('side'); play('say2'); }, '心存奸惡': () => { echo.appear(1.2); poses(echo, 'side'); play('low'); }, '走到外邊': () => { visitors.forEach((person, index) => bg(walkTo(person, person.p.x - (P2() ? 0.9 : 2), person.p.z, true).then(() => person.face('side', index === 0)))); play('step'); }, '交頭接耳': 'say5', '有怪病': 'say3', '不能再起來': 'thud' }, { hold: 0.8 });
  await tell(9, 9, { '我知己的朋友': () => { friend.face('side', true); play('harp'); }, '吃過我飯的': () => { new Actor('basketwide', CENTRE + (P2() ? 2.4 : 2.8), -0.2, { scale: 0.44 }); play('chime'); }, '用腳踢我': () => { friend.face('side', false); bg(walkTo(friend, CENTRE + 13, -0.8)); play('thud'); david.face('glum'); setMood('none'); } }, { hold: 1.8, endHold: 3.6 }); await close();
}

async function amenAndAmen() {
  // 卷一的結尾：四十一根弦，一篇一根，從左到右亮起來
  openGround({ ...SKY.night, stars: 0.7, place: 'moriah' }, { mood: 'strings', hill: 1, grass: 520, flowers: 0.3, trees: [[-11, -6, 'olive'], [30, -6, 'olive']], sun: null }); const david = cast('大衛', CENTRE, { z: -0.8, scale: 1.06 }), light = heaven(CENTRE, { z: -3, rest: 0.001, width: 0.7 }), harp = strings({ count: 41, centre: CENTRE, wide: P2() ? 9 : 19, z: -4.4, low: 1, high: P2() ? 13 : 9.6, thick: P2() ? 0.045 : 0.055, fine: 1, dim: '#6c5434', shown: 0 }), warm = harp.uniforms.dim.value.clone(), folk = israelites(P2() ? 8 : 14, CENTRE + 13, { z: -1.9 }); david.face('sit'); await arrive(CENTRE, '走到大衛身邊', { up: [4.6, 3.7], reach: [6.4, 11, 9.2] });
  await tell(10, 12, { '使我起來': () => { bg(light.to(0.7, 2)); play('light'); later(1, () => { david.face('up'); }); }, '你喜愛我': 'heart', '就扶持我': () => { david.face('pray'); play('harp'); }, '永遠站在你': () => { david.face('up'); play('horn'); } }, { hold: 1 });
  lineUp(folk, CENTRE + 0.2, P2() ? 0.95 : 1.05); bg(tween(2, t => { harp.uniforms.shown.value = t; })); await wait(1.2);
  await tell(13, 13, { '以色列的': () => { play('light'); bg(tween(5, t => { harp.uniforms.dim.value.set('#6c5434').lerp(warm.set('#f0c878'), t); })); for (let i = 0; i < 41; i++) later(i * 0.12, () => { harp.pluck(i, 1); if (i % 2 === 0) pluck(noteOf(i, 41, 40), { loud: 0.5 }); }); }, '從亙古直到永遠': () => { bg(light.to(1.2, 3)); skyTo('dusk', 5, { stars: 1 }); for (let i = 0; i < 41; i++) later(i * 0.05, () => harp.pluck(i, 0.8)); poses(folk, 'up'); }, '阿們！阿們！': () => { harp.uniforms.sweep.value = 0; harp.sweepAll(1); for (let i = 0; i < 41; i++) harp.pluck(i, 1); cheer(folk, CENTRE); david.face('pray'); play('horn'); petals(50, CENTRE, 22); later(1.4, () => { for (let i = 0; i < 41; i++) later(Math.abs(i - 20) * 0.06, () => harp.pluck(i, 1.2)); skyTo('dawn', 6, { stars: 0.2 }); play('harp'); tune([0, 4, 7, 9]); }); } }, { hold: 3, endHold: 8 }); await close(2.4);
}

export const SCENES = [blessedIsHeWhoConsidersThePoor, evenMyCloseFriend, amenAndAmen];
