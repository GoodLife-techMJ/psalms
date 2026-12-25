// 詩篇第十二篇：嘴唇油滑、心口不一的人；耶和華的言語，像煉過七次的銀子
import { Actor, P2, bg, glint, glow, later, people, play, tally, tween, vanish } from './kit.js';
import { leaveTo, poses, shades, skyTo, tears } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, sway, tell } from './narrate.js';
import { heaven, sparkle } from './actors.js';
import { cityGate } from './town.js';
import { openGround } from './kingdom.js';

const CENTRE = 10.4;

async function smoothLips() {
  // 每個人後面都站著一個影子：嘴上說的和心裡想的不一樣
  cityGate({ ...SKY.gold, place: 'salem' }, { centre: CENTRE + 2, elders: 0, extras: true, bench: 6.4, z: -5.2, mood: 'city' }); const talkers = people([['prince', CENTRE - 2.6, -0.6, 'teal'], ['counsellor', CENTRE - 1.2, -0.7, 'saffron'], ['treasurer', CENTRE + 1, -0.6, 'rose'], ['prince', CENTRE + 2.4, -0.7, 'coloured']]), behind = shades(talkers.map(person => [person.kind, person.p.x + 0.5, -1.7, 'dim', 1.14]), { hidden: true, colour: '#3c3454' }), faithful = people([['elder', CENTRE + (P2() ? 4 : 5.4), -1.1, 'wool']])[0]; talkers.forEach((person, index) => person.face('side', index % 2 === 1)); await arrive(CENTRE, '走到城門口');
  await tell(1, 2, { '虔誠人斷絕了': () => { bg(walkTo(faithful, CENTRE + 14)); play('low'); }, '沒有了': 'wind', '說謊': () => { play('say1'); talkers.forEach(person => sparkle(person, '#ffd0e8', 8, 1.9)); }, '嘴唇油滑': () => { play('say3'); sway(talkers, 0.05, 5); }, '心口不一': () => { behind.appear(1.2); behind.forEach((person, index) => person.face('glum', index % 2 === 1)); play('low'); } });
  await tell(3, 4, { '誇大的舌頭': () => { talkers.forEach(person => person.face('down')); play('say6'); }, '必要剪除': () => { play('thunder'); behind.forEach(person => bg(vanish(person, 1.2))); talkers.forEach(person => person.face('glum')); }, '以舌頭得勝': 'say3', '誰能作我們的主': () => { talkers.forEach(person => person.face('up')); play('wind'); } }, { endHold: 2.6 }); await close();
}

async function refinedSevenTimes() {
  // 爐子裡的銀子，一次比一次亮
  openGround({ ...SKY.night, stars: 0.5, place: 'nodcity', hemiI: 0.9 }, { mood: 'strings', hill: 0.4, grass: 90, trees: [], sun: null }); new Actor('furnace', CENTRE + 1.4, -2.2, { scale: 1.02 }); const flame = { k: 0.6 }; glow(CENTRE + 1.4, 2.4, 0, () => flame.k, { c: '#ff9a44', dist: 16, k: 34 }); const smith = people([['potterman', CENTRE - 0.6, -0.7, 'clay']])[0], silver = new Actor('silverbowl', CENTRE + 1.4, -0.5, { scale: 0.9, shadow: false }), poor = people([['widow', CENTRE - (P2() ? 3 : 4.2), -0.7, 'dim'], ['reaper', CENTRE - (P2() ? 2 : 3), -1, 'sack']]), light = heaven(CENTRE - (P2() ? 2.5 : 3.6), { z: -1.8, rest: 0.001, lamp: 4 }); smith.face('side'); poses(poor, 'glum'); await arrive(CENTRE, '走到煉銀子的爐邊');
  await tell(5, 5, { '困苦人的冤屈': 'low', '貧窮人的歎息': () => tears(poor[0], 3), '現在要起來': () => { bg(light.to(0.8, 1.8)); play('horn'); poses(poor, 'up'); }, '穩妥之地': () => { play('harp'); poses(poor, 'pray'); } });
  await tell(6, 6, { '純淨的言語': 'chime', '如同銀子': () => { smith.face('bow'); play('fire'); }, '煉過七次': () => { bg(tally('煉過', 1, 7, '次', 5.4)); for (let i = 1; i <= 7; i++) later(i * 0.78, () => { bg(tween(0.6, t => { flame.k = 0.6 + Math.sin(t * Math.PI) * (0.5 + i * 0.12); })); silver.u.uLit.value = i * 0.09; glint(silver.p.x, silver.p.y + 0.5, 0, i > 5 ? '#ffffff' : '#c8d8f0', 6 + i * 5); play(i === 7 ? 'light' : 'clang'); }); } }, { endHold: 6.6 });
  await tell(7, 8, { '你必保護他們': () => { light.pulse(1.2); play('harp'); }, '永遠脫離': 'chime', '下流人': 'low', '到處遊行': () => { const walkers = shades([['scoundrel', CENTRE + 14, -2.8], ['officer', CENTRE + 15.4, -3]]); leaveTo(walkers, -28, 2.4); play('step'); poses(poor, 'up'); skyTo('dawn', 5); } }, { endHold: 4 }); await close(1.8);
}

export const SCENES = [smoothLips, refinedSevenTimes];
