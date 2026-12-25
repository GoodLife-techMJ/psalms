// 詩篇第九十篇：主啊，你世世代代作我們的居所；求你指教我們怎樣數算自己的日子
import { Actor, P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { daysGoBy, stirDust, sunrise, way } from './psalmland.js';
import { birdFlight, poses, skyTo, tune } from './psalmthings.js';
import { growUp, wither } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { bonfire } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { quake, torchFor } from './battle.js';

const CENTRE = 10.4;

async function beforeTheMountainsWereBorn() {
  // 曠野的帳棚；時間往回走：山縮回地裡，再一座一座生出來
  openGround({ ...SKY.night, stars: 1.4, place: 'steppe' }, { mood: 'still', hill: 0.4, grass: 200, trees: [[-10, -6, 'broomtree'], [29, -6, 'rock:1']] }); const peaks = (P2() ? [['tabor', -2.6, 0.34], ['nebo', 2.4, 0.4], ['horeb', 0, 0.42]] : [['tabor', -8, 0.46], ['nebo', 7.6, 0.52], ['horeb', 0.4, 0.62], ['tabor', 3.6, 0.36]]).map(([name, dx, scale], index) => { const peak = new Actor('mountain:' + name, CENTRE + dx, -13 - index * 0.5, { scale, shadow: false }); peak.mesh.visible = false; return peak; }), moses = people([['elder', CENTRE - (P2() ? 1 : 1.4), -0.7, 'wool']])[0], light = heaven(CENTRE, { z: -9, rest: 0.001, width: 1.6 }); holding(moses, 'staff', { dx: 0.46, dy: 0, scale: 0.88 }); (P2() ? [3.2] : [4.6, -6]).forEach((dx, index) => new Actor('tent:' + (1 + index), CENTRE + dx, -3, { scale: 0.76 })); bonfire(CENTRE + (P2() ? 1.2 : 2), -1.4, 0.6); moses.face('down'); await arrive(CENTRE, '走到摩西的帳棚前', { up: [4.6, 3.8], reach: [6.5, 11.4, 9.8] });
  await tell(1, 1, { '人摩西的祈禱': () => { moses.face('pray'); play('harp'); }, '世世代代': 'chime', '作我們的居所': () => { bg(light.to(0.5, 2)); play('light'); moses.face('up'); } }, { hold: 1 });
  await tell(2, 2, { '諸山未曾生出': () => { skyTo('deepnight', 2, { stars: 1.8 }); play('low'); }, '你未曾造成': () => { play('rumble'); quake(0.12, 3); peaks.forEach((peak, index) => later(index * 0.5, () => { bg(growUp(peak, 2.4)); play('rise'); })); }, '從亙古到永遠': () => { bg(light.to(1, 2.4)); play('horn'); tune([0, 4, 7, 12]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function likeAWatchInTheNight() {
  // 守夜的人提著火把走了一圈，千年就過去了；草早晨發芽，晚上枯乾
  openGround({ ...SKY.night, stars: 0.8, place: 'paran' }, { mood: 'strings', hill: 0.8, grass: 60, flowers: 0.001, trees: [[-10, -6, 'broomtree'], [29, -6, 'rock:2']] }); const guard = people([['soldier', CENTRE - (P2() ? 2.4 : 4), -1.2, 'moss']], { sp: 1.6 })[0], tufts = Array.from({ length: P2() ? 9 : 17 }, (_, index) => { const tuft = new Actor('meadowtuft:' + (1 + index % 4), CENTRE - (P2() ? 4.4 : 8) + index * (P2() ? 1.1 : 1), [-2.6, -1.8, -0.2, -3.2][index % 4], { scale: 0.86, sway: 0.03 }); tuft.mesh.visible = false; return tuft; }); torchFor(guard); guard.face('side'); await arrive(CENTRE, '走到守夜的人旁邊');
  await tell(3, 4, { '歸於塵土': () => { stirDust(CENTRE, 30, 7); play('wind'); }, '你們世人': 'low', '千年如已過的': () => { bg(daysGoBy([SKY.dawn, SKY.noon, SKY.dusk, { ...SKY.night, stars: 0.8 }], 0.5)); play('chime'); }, '夜間的一更': () => { bg(walkTo(guard, CENTRE + (P2() ? 2.6 : 4.4), -1.2)); play('step'); play('star'); } }, { hold: 1.6 });
  await tell(5, 6, { '如水沖去': () => { const stream = way(t => [CENTRE - (P2() ? 7 : 14) + t * (P2() ? 14 : 28), 0.5 + Math.sin(t * 7) * 0.24], { wide: 1.6, shown: 0, colour: '#2c5c88', gold: '#a8d8f0' }); bg(stream.unroll(1, 1.6).then(() => stream.vanish(1.6))); play('splash'); }, '他們如睡一覺': () => { guard.face('sit'); play('breath'); }, '如生長的草': () => { skyTo('dawn', 1.4); tufts.forEach((tuft, index) => later(index * 0.08, () => bg(growUp(tuft, 1.2)))); play('pop'); }, '早晨發芽生長': () => { skyTo('morning', 1.6); sunrise(2); play('bird'); }, '割下枯乾': () => { skyTo('dusk', 1.8); tufts.forEach((tuft, index) => later(index * 0.06, () => wither(tuft, 1.8))); play('wind'); play('low'); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function likeASigh() {
  // 一個人從孩子走到老：同一條路，四個年紀；沙漏漏完了
  openGround({ ...SKY.harvest, place: 'autumn' }, { mood: 'grief', hill: 0.8, grass: 420, trees: [[-10, -6, 'fig'], [29, -6, 'oak']], sun: null }); const glass = new Actor('sandglass:0', CENTRE, -2.6, { scale: P2() ? 0.96 : 1.1 }), ages = people((P2() ? [-3, -1.6, 1.6, 3] : [-5, -2.6, 2.6, 5]).map((dx, index) => [['boy', 'youth', 'father', 'elder'][index], CENTRE + dx, -0.9, ['clay', 'moss', 'ochre', 'wool'][index], index ? 1 : 0.72])); ages.forEach((person, index) => { person.face('side', index > 1); person.a.mesh.visible = index === 0; }); await arrive(CENTRE, '走到沙漏旁邊');
  const show = index => { ages[index].a.mesh.visible = true; glint(ages[index].p.x, 1.6, -0.6, '#ffe2a0', 14); play('chime'); glass.setArt('sandglass:' + index); };
  await tell(7, 9, { '因你的忿怒': 'low', '擺在你面前': () => { ages[0].face('up'); play('breath'); }, '擺在你面光之中': () => { const beam = heaven(CENTRE, { z: -3.4, rest: 0.001, width: 1 }); bg(beam.to(0.6, 1.6)); later(4, () => bg(beam.to(0.1, 2))); play('light'); }, '經過的日子': () => show(1), '好像一聲歎息': () => { play('breath'); play('wind'); petals(14, CENTRE, 14, ['#d8a050', '#b87838', '#f0c878']); } }, { hold: 1 });
  await tell(10, 11, { '是七十歲': () => show(2), '可到八十歲': () => show(3), '勞苦愁煩': () => { poses(ages, 'glum'); play('low'); }, '如飛而去': () => { bg(birdFlight([CENTRE + 2, 2, -1.6], [CENTRE - 9, 9, -6], { kind: 'dove', seconds: 3 })); play('bird'); skyTo('dusk', 3); }, '你怒氣的權勢': 'rumble', '曉得你的忿怒呢': () => { poses(ages, 'bow'); play('heart'); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function teachUsToNumberOurDays() {
  // 天還沒有亮就開始等；一天一顆石子擺在地上；早晨飽得慈愛，手所做的工堅立起來
  openGround({ ...SKY.night, stars: 0.5, place: 'elim' }, { mood: 'psalm', hill: 0.8, grass: 420, flowers: 0.4, trees: [[-10, -6, 'palm'], [29, -6, 'palm']] }); const folk = people((P2() ? [-2.2, -1.1, 0.1, 1.3] : [-3.4, -2.2, -0.9, 0.4, 1.7]).map((dx, index) => [['elder', 'mother', 'boy', 'father', 'youth'][index], CENTRE + dx, -0.8, ['wool', 'teal', 'clay', 'ochre', 'moss'][index], index === 2 ? 0.72 : 1])), pebbles = Array.from({ length: P2() ? 7 : 11 }, (_, index) => { const pebble = new Actor('smoothstone', CENTRE - (P2() ? 2.4 : 3.8) + index * (P2() ? 0.8 : 0.76), 0.3, { scale: 0.8, shadow: false }); pebble.mesh.visible = false; return pebble; }), tent = new Actor('tabernacle', CENTRE + (P2() ? 2.4 : 5), -3.4, { scale: P2() ? 0.5 : 0.66, birth: 0.001 }), light = heaven(CENTRE, { z: -4, rest: 0.001, width: 1.3 }); poses(folk, 'pray'); await arrive(CENTRE, '走到等天亮的人中間');
  await tell(12, 13, { '數算自己的日子': () => { pebbles.forEach((pebble, index) => later(index * 0.24, () => { pebble.mesh.visible = true; glint(pebble.p.x, 0.9, 0.4, '#ffe8b0', 6); play('pop'); })); }, '智慧的心': () => { poses(folk, 'up'); play('heart'); play('chime'); }, '要等到幾時呢': () => { poses(folk, 'glum'); play('harp'); }, '求你轉回': 'breath' }, { hold: 1 });
  await tell(14, 15, { '求你使我們早早': () => { skyTo('dawn', 2.4); play('bird'); }, '歡呼喜樂': () => { sunrise(3); cheer(folk, CENTRE); tune([0, 2, 4, 5]); }, '遭難的年歲': 'low', '叫我們喜樂': () => { petals(20, CENTRE, 14); play('flute'); } });
  await tell(16, 17, { '向你僕人顯現': () => { bg(light.to(0.8, 2)); play('light'); poses(folk, 'up'); }, '神的榮美': () => { skyTo('glory', 3); play('horn'); }, '手所做的工': () => { bg(tent.birth(2)); play('dig'); play('chime'); }, '願你堅立。': () => { flock('dove', 6, { y: 8, z: -8 }); petals(24, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2, endHold: 5 }); await close(1.8);
}

export const SCENES = [beforeTheMountainsWereBorn, likeAWatchInTheNight, likeASigh, teachUsToNumberOurDays];
