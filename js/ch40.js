// 詩篇第四十篇：從淤泥中拉上來，立在磐石上；看哪，我來了
import { Actor, Beast, G, P2, R, bg, glint, later, lerp, people, petals, play, tween, vanish } from './kit.js';
import { backAway, shieldOfLight, sunrise } from './psalmland.js';
import { highRock, lineUp, pitWith, poses, shades, skyTo, tune } from './psalmthings.js';
import { israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { farLights } from './battle.js';
import { sanctuary } from './sanctuary.js';
import { assembly } from './gathering.js';

const CENTRE = 10.4;

async function outOfTheMiryClay() {
  openGround({ ...SKY.night, stars: 0.4, place: 'jabbok' }, { mood: 'grief', hill: 0.8, grass: 220, trees: [[-9, -5.8, 'olive'], [28, -5.8, 'olive']], sun: null }); const mud = CENTRE - (P2() ? 1.2 : 1.8), rock = highRock(CENTRE + (P2() ? 2.4 : 3.8), -2.4, { scale: P2() ? 0.5 : 0.66 }), man = cast('大衛', mud, { z: -0.7 }), hole = pitWith(mud, man, { z: -0.6, art: 'mire', scale: P2() ? 0.44 : 0.52, deep: 0.5 }), light = heaven(mud, { z: -1.6, rest: 0.001, width: 0.5 }), folk = people([['elder', CENTRE + 13, -0.8, 'wool'], ['mother', CENTRE + 14, -0.5, 'teal'], ['youth', CENTRE + 15, -0.9, 'moss']], { sp: 3 }); man.p.z = -0.5; man.face('pray'); await arrive(CENTRE, '走到泥坑旁邊', { up: [4, 3.2] });
  await tell(1, 1, { '耐性等候': () => { play('harp'); bg(tween(4, () => { if (R() < 0.05) play('splash'); })); }, '他垂聽我': () => { bg(light.to(0.8, 2)); play('light'); man.face('up'); } }, { hold: 1 });
  await tell(2, 2, { '從禍坑裡': () => { play('splash'); tremble([man], 0.08); }, '從淤泥中': () => { hole.height.to(2.6, 2); play('splash'); glint(mud, 1.4, -0.3, '#a88458', 20); }, '立在磐石上': () => { const x = man.p.x, y = hole.height.y; bg(tween(1.8, t => { man.p.x = lerp(x, rock.p.x, t); man.p.z = lerp(-0.5, -2.2, t); hole.height.y = lerp(y, rock.top, t) + Math.sin(t * Math.PI) * 1; }).then(() => { play('thud'); man.face('down'); glint(rock.p.x, rock.top + 0.2, -2, '#ffe2a0', 30); })); }, '腳步穩當': () => { play('horn'); skyTo('dawn', 4); } }, { hold: 2 });
  await tell(3, 3, { '口唱新歌': () => { holding(man, 'lyre', { dx: 0.42, dy: 0.62, scale: 0.56 }); tune([0, 2, 4, 5, 7, 9]); sunrise(6); }, '許多人必看見': () => { folk.forEach((person, index) => bg(walkTo(person, CENTRE + (P2() ? 0.4 : 0.8) + index * (P2() ? 1 : 1.2) - 0.4, person.p.z, true).then(() => person.face('up')))); play('step'); }, '倚靠耶和華': () => { poses(folk, 'pray'); petals(24, CENTRE, 14); } }, { hold: 1.4, endHold: 4 }); await close();
}

async function tooManyToDeclare() {
  // 想把奇事一件一件數出來，天上的光愈數愈多
  openGround({ ...SKY.deepnight, stars: 1.2, place: 'upland' }, { mood: 'psalm', hill: 0.7, grass: 420, flowers: 0.2, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const man = cast('大衛', CENTRE, { z: -0.7 }), wonders = farLights(700), more = (count, seconds) => { for (let i = 0; i < count; i++) wonders.add(CENTRE + (R() - 0.5) * (P2() ? 16 : 34), 3.4 + R() * (P2() ? 13 : 8), -9 - R() * 4, ['#ffe2a0', '#c0e0ff', '#ffd0c0', '#ffffff'][i % 4], G.time + i / count * seconds, 0.18 + R() * 0.18); }; man.face('up'); await arrive(CENTRE, '走到大衛身邊', { up: [5.4, 4.3], reach: [6.6, 11.6, 9.8] });
  await tell(4, 4, { '便為有福': () => { man.face('pray'); petals(14, CENTRE, 10); play('chime'); }, '虛假之輩': 'low' });
  await tell(5, 5, { '你所行的奇事': () => { man.face('up'); more(30, 2); play('star'); }, '所懷的意念甚多': () => { more(P2() ? 70 : 120, 2.4); play('light'); play('star'); }, '若要陳明': () => { more(P2() ? 80 : 140, 2); play('chime'); }, '不可勝數': () => { more(P2() ? 120 : 220, 2.6); play('harp'); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 1.8, endHold: 5 }); await close();
}

async function hereIAm() {
  const yard = sanctuary({ ...SKY.morning, place: 'salem' }, { centre: CENTRE, altarX: CENTRE + (P2() ? 3.4 : 5.6), priests: 1, mood: 'psalm' }), man = cast('大衛', CENTRE - (P2() ? 1.4 : 2), { z: -0.8 }), ram = new Beast('ram', CENTRE + (P2() ? 1.6 : 2.6), -1, { s: 0.8 }); ram.t = 999; man.face('up'); await arrive(CENTRE, '走到聖所的院子');
  await tell(6, 6, { '你不喜悅': () => { bg(ram.go(CENTRE + 14, -1, false)); play('sheep'); }, '開通我的耳朵': () => { glint(man.p.x + 0.3, 2.3, -0.6, '#ffffff', 24); play('chime'); }, '非你所要': 'low' });
  await tell(7, 8, { '看哪，我來了': () => { bg(walkTo(man, CENTRE, -0.7).then(() => man.face('up'))); play('step'); play('horn'); }, '在經卷上': () => { const book = new Actor('openscroll', CENTRE, -2, { scale: P2() ? 0.44 : 0.52, birth: 0.001 }); bg(book.birth(1.4)); play('light'); }, '照你的旨意行': () => { man.face('pray'); bg(yard.glory.to(0.9, 2)); }, '在我心裡': 'heart' }, { hold: 1.4, endHold: 1.4 });
  const crowd = await changeScene(() => { openGround({ ...SKY.gold, place: 'moriah' }, { mood: 'psalm', hill: 1, grass: 520, flowers: 0.3, trees: [[-1, -5.8, 'olive'], [22, -5.8, 'olive']] }); const speaker = cast('大衛', CENTRE, { z: -0.9, scale: 1.06 }), folk = assembly(P2() ? 10 : 18, CENTRE, { standing: true, inner: 1.7 }); speaker.face('down'); standBy(CENTRE); return { speaker, folk }; });
  await tell(9, 10, { '宣傳公義的佳音': () => { play('horn'); poses(crowd.folk, 'up'); }, '不止住我的嘴唇': () => { crowd.speaker.face('side'); play('say2'); }, '藏在心裡': 'heart', '你的信實': () => { crowd.speaker.face('up'); play('light'); }, '慈愛和誠實': () => { cheer(crowd.folk, CENTRE); petals(24, CENTRE, 16); tune(); } }, { endHold: 3.4 }); await close();
}

async function makeHasteToHelpMe() {
  openGround({ ...SKY.storm, place: 'judea' }, { mood: 'war', hill: 1.3, grass: 160, trees: [[-9, -5.8, 'olive'], [28, -5.8, 'rock:2']], sun: null }); const man = cast('大衛', CENTRE, { z: -0.7 }), troubles = shades(Array.from({ length: P2() ? 6 : 10 }, (_, index) => { const side = index % 2 ? 1 : -1, slot = Math.floor(index / 2); return [['officer', 'scoundrel', 'counsellor'][index % 3], CENTRE + side * ((P2() ? 2 : 2.8) + slot * (P2() ? 0.9 : 1.3)), -2 - slot % 2 * 0.8]; }), { hidden: true }), light = heaven(CENTRE, { z: -1.8, rest: 0.001, width: 0.6 }); man.face('pray'); await arrive(CENTRE, '走到大衛身邊');
  await tell(11, 12, { '不要向我止住': () => { play('harp'); }, '常常保佑我': 'light', '無數的禍患': () => { troubles.appear(0.8); play('low'); play('drum'); }, '追上了我': () => { troubles.forEach(person => bg(walkTo(person, person.p.x + (person.p.x < CENTRE ? 0.6 : -0.6), person.p.z))); man.face('bow'); }, '心寒膽戰': () => { tremble([man], 0.12); play('heart'); } });
  await tell(13, 15, { '開恩搭救我': () => { man.face('pray'); play('horn'); }, '速速幫助我': () => { bg(light.to(1, 1)); shieldOfLight(man, { size: 4.4 }).to(0.9, 0.8); play('light'); bolt(CENTRE + 6, { z: -9 }); }, '抱愧蒙羞': () => { poses(troubles, 'glum'); play('low'); }, '退後受辱': () => { backAway(troubles, CENTRE, 5, 3); }, '對我說阿哈': 'say5', '因羞愧而敗亡': () => { bg(Promise.all([...troubles].map(person => vanish(person, 2)))); play('wind'); } });
  await tell(16, 17, { '因你高興歡喜': () => { skyTo('morning', 3); sunrise(4); const friends = israelites(P2() ? 6 : 10, CENTRE + 13, { z: -1.9 }); lineUp(friends, CENTRE + 0.4, P2() ? 1.2 : 1.3); play('flute'); later(3.4, () => cheer(friends, CENTRE)); }, '當尊耶和華為大': () => { play('horn'); petals(30, CENTRE, 18); }, '困苦窮乏': () => { man.face('sit'); play('low'); }, '主仍顧念我': () => { man.face('up'); light.pulse(1.3); play('harp'); }, '不要耽延': () => { man.face('pray'); tune([0, 2, 4, 7]); } }, { endHold: 5.4 }); await close(1.8);
}

export const SCENES = [outOfTheMiryClay, tooManyToDeclare, hereIAm, makeHasteToHelpMe];
