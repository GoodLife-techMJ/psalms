// 詩篇第六篇：夜裡的眼淚把床榻漂起來；天亮的時候，上帝聽見了
import { Actor, P2, R, bg, glint, later, onUpdate, play, ripple, tween } from './kit.js';
import { backAway, moonByNight, sunrise } from './psalmland.js';
import { afloat, layOn, nightRoom, poses, shades, sitOn, skyTo, tears, wideWater } from './psalmthings.js';
import { tremble } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { openGround } from './kingdom.js';
import { dozing } from './wild.js';

const CENTRE = 10.4;

async function haveMercyOnMe() {
  const room = nightRoom(CENTRE, { mood: 'grief' }), man = cast('大衛', CENTRE + 1.4, { z: -1.4 }); layOn(man, room.cot); dozing(man, { offset: -0.4 }); await arrive(CENTRE, '走進夜裡的房間');
  await tell(1, 3, { '不要在怒中': 'low', '求你可憐我': () => { man.dozing = false; sitOn(man, room.cot); }, '骨頭發戰': () => { tremble([man], 0.05); play('heart'); }, '大大地驚惶': () => { room.flame.to(0.6); play('heart'); }, '要到幾時': () => { man.face('glum'); play('low'); } });
  await tell(4, 5, { '求你轉回': () => { man.face('pray'); play('harp'); }, '慈愛拯救我': 'breath', '無人記念你': () => { room.flame.to(0.34, 2.4); play('wind'); }, '誰稱謝你': () => { man.face('glum'); tears(man, 4); } }, { endHold: 2 }); await close();
}

async function bedAfloatOnTears() {
  // 眼淚多到像一片水，床在上面漂
  wideWater({ ...SKY.deepnight, stars: 1.4 }, { mood: 'grief', near: -1.7 }); moonByNight(); const cot = new Actor('cot', CENTRE + 0.6, -1.9, { y: -0.5, scale: 1.1, shadow: false }), float = afloat(cot, { y: -0.5, rock: 0.03 }), man = cast('大衛', CENTRE + 0.6, { z: -1.8 }), rest = { on: true }; man.face('sit'); onUpdate(() => { if (rest.on) man.p.set(cot.p.x, cot.p.y + 0.95, -1.8); });
  await arrive(CENTRE, '走到水邊', { lane: 2.1, up: [3.7, 2.9], pitch: 12 });
  await tell(6, 6, { '唉哼而困乏': () => { man.face('glum'); play('low'); }, '每夜流淚': () => { tears(man, 9, 14); play('harp'); }, '床榻漂起': () => { play('splash'); bg(tween(3, t => { float.y = -0.5 + t * 0.42; })); }, '濕透': () => { for (let i = 0; i < 5; i++) later(i * 0.4, () => ripple(cot.p.x + (R() - 0.5) * 4, -1.9 + R())); play('splash'); } }, { hold: 1.6 });
  await tell(7, 7, { '眼睛乾癟': () => { man.face('glum'); skyTo('night', 3, { stars: 0.7 }); }, '眼睛昏花': 'wind' }, { endHold: 3.6 }); await close();
}

async function theLordHasHeard() {
  openGround({ ...SKY.night, stars: 0.5, place: 'lakes' }, { mood: 'strings', hill: 1, grass: 420, flowers: 0.2, trees: [[-8, -5.6, 'olive'], [25, -5.6, 'fig']] }); const man = cast('大衛', CENTRE, { z: -0.7 }), foes = shades([['scoundrel', CENTRE - 3, -1.8], ['officer', CENTRE + 2.6, -1.9], ['counsellor', CENTRE + 4, -1.4], ['scoundrel', CENTRE - (P2() ? 1.7 : 5), -2.4]]), light = heaven(CENTRE, { z: -2.6, rest: 0.001 }); man.face('glum'); await arrive(CENTRE, '走到大衛身邊', { lane: 1.6 });
  await tell(8, 8, { '離開我吧': () => { man.face('side'); poses(foes, 'side', index => index % 2 === 0); play('horn'); }, '聽了': () => { bg(light.to(0.9, 2)); play('light'); skyTo('dawn', 4); sunrise(5); }, '哀哭的聲音': () => man.face('up') });
  await tell(9, 10, { '聽了我的懇求': () => { man.face('pray'); play('chime'); }, '收納我的禱告': () => { play('harp'); glint(CENTRE, 2.6, -0.6, '#ffe2a0', 30); }, '我的一切仇敵': () => { tremble(foes, 0.1); play('low'); }, '必要退後': () => { backAway(foes, CENTRE, 10, 3); }, '忽然羞愧': () => { man.face('up'); play('bird'); skyTo('gold', 3); } }, { endHold: 4 }); await close(1.8);
}

export const SCENES = [haveMercyOnMe, bedAfloatOnTears, theLordHasHeard];
