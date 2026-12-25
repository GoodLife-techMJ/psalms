// 詩篇第一百四十九篇：你們要向耶和華唱新歌；願他們跳舞讚美他的名，擊鼓彈琴歌頌他
import { Actor, P2, bg, glint, later, people, petals, play } from './kit.js';
import { layOn, nightRoom, poses, shades, sitOn, skyTo, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { village } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { harpNotes } from './elah.js';
import { dance } from './choir.js';
import { lineOfLight } from './wonders.js';

const CENTRE = 10.4;

async function letThemPraiseHisNameWithDancing() {
  // 廣場上，有人打鼓，有人彈琴，大家牽著手跳起舞來；夜裡回到家，躺在床上還在笑
  village({ ...SKY.gold, place: 'nod' }, { start: CENTRE - 14, well: null, spacing: 5, mood: 'pipe' }); const drummers = people((P2() ? [['maid', -1.9, 'rose'], ['girl', 2.7, 'saffron', 0.72]] : [['maid', -2.6, 'rose'], ['girl', 3.6, 'saffron', 0.72], ['mother', 4.8, 'teal']]).map(([kind, dx, garb, size]) => [kind, CENTRE + dx, -0.6, garb, size || 1])), dancers = people((P2() ? [-0.8, 0.4, 1.6] : [-1.4, -0.2, 1, 2.2]).map((dx, index) => [['youth', 'cushite', 'father', 'elder'][index], CENTRE + dx, -0.9, ['moss', 'saffron', 'ochre', 'wool'][index]])), harpist = cast('彈琴的', CENTRE + (P2() ? 3.7 : 6.2), { z: -0.9 }); drummers.forEach(person => holding(person, 'timbrel', { dx: 0.4, dy: 0.9, scale: 0.56 })); harpist.face('harp'); await arrive(CENTRE, '走進熱鬧的廣場');
  await tell(1, 2, { '唱新歌': () => { harpNotes(harpist, { side: -1 }); play('harp'); tune([0, 2, 4, 5]); }, '造他的主歡喜': () => { cheer(dancers, CENTRE); play('horn'); }, '他們的王快樂': 'heart' }, { hold: 0.4 });
  await tell(3, 4, { '願他們跳舞': () => { dance([...dancers, ...drummers], 0.24); play('drum'); }, '擊鼓彈琴': () => { play('drum'); later(0.6, () => play('harp')); tune([0, 2, 4, 7, 9, 7, 4]); petals(22, CENTRE, 16); }, '喜愛他的百姓': 'heart', '謙卑人的妝飾': () => { [...dancers, ...drummers].forEach((person, index) => later(index * 0.12, () => glint(person.p.x, 2, -0.5, '#ffe2a0', 14))); play('light'); play('chime'); } }, { hold: 1.2 });
  const room = await changeScene(() => { const night = nightRoom(CENTRE, { mood: 'rest', bright: 9 }), sleeper = people([['youth', CENTRE, -0.8, 'moss']])[0]; layOn(sleeper, night.cot); standBy(CENTRE); return { night, sleeper }; });
  await tell(5, 5, { '高興': () => { play('heart'); tune([0, 2, 4]); }, '在床上歡呼': () => { sitOn(room.sleeper, room.night.cot); room.night.flame.to(1.2, 1); play('pop'); glint(CENTRE, 2.4, -0.6, '#ffe2a0', 40); tune([4, 5, 7, 9]); } }, { hold: 2.4, endHold: 1 }); await close();
}

async function theJudgmentWritten() {
  // 難懂的四節，只畫光：一把兩面發亮的光劍立在天上，聖民站在下面唱歌；戴冠冕的影子低下頭，鐵鐐放在地上，審判已經寫在書上
  openGround({ ...SKY.dusk, stars: 0.5, place: 'jordanbank' }, { mood: 'war', hill: 0.9, grass: 320, trees: [[-10, -6, 'rock:2'], [29, -6, 'cypress']], sun: null }); const saints = people((P2() ? [-1.9, -0.9, 0.1] : [-2.6, -1.4, -0.2, 1]).map((dx, index) => [['elder', 'maid', 'father', 'levite'][index], CENTRE + dx, -0.6, ['wool', 'rose', 'ochre', 'linen'][index]])), kings = shades((P2() ? [2.4, 3.6] : [3.8, 5.2, 6.6]).map((dx, index) => [['king', 'officer', 'prince'][index], CENTRE + dx, -1.2, ['crimson', 'iron', 'purple'][index]])), light = heaven(CENTRE + (P2() ? 0.4 : 0.6), { z: -5, rest: 0.001, width: 1 }); kings.forEach(king => king.face('side', true)); await arrive(CENTRE, '走到約旦河邊的平地', { up: [4.6, 3.8], reach: [6.4, 11.4, 9.8] });
  await tell(6, 7, { '口中': () => { poses(saints, 'up'); play('horn'); }, '兩刃的刀': () => { const x = CENTRE + (P2() ? 0.4 : 0.6), y = P2() ? 5 : 4.2; lineOfLight([[x - 0.22, y], [x - 0.3, y + 4.4], [x, y + 5.4], [x + 0.3, y + 4.4], [x + 0.22, y]], { z: -5, seconds: 1.2 }); lineOfLight([[x - 1, y], [x + 1, y]], { z: -5, seconds: 0.6 }); lineOfLight([[x, y], [x, y - 1.1]], { z: -5, seconds: 0.6 }); play('clang'); play('light'); bg(light.to(0.3, 2)); }, '刑罰萬民': () => { play('low'); play('rumble'); } }, { hold: 1.4 });
  const roll = new Actor('openscroll', CENTRE - (P2() ? 2.6 : 4.4), -4, { y: P2() ? 5.4 : 4.4, scale: 0.6, sink: 0, shadow: false, birth: 0.001 });
  await tell(8, 9, { '用鍊子': () => { kings.forEach((king, index) => { const chain = new Actor('fetters', king.p.x, -0.7, { scale: 0.44, shadow: false, birth: 0.001 }); later(index * 0.3, () => { bg(chain.birth(0.6)); play('clang'); }); }); }, '他們的大臣': () => { poses(kings, 'bow'); play('thud'); }, '所記錄的審判': () => { bg(roll.birth(1.2)); play('scribble'); }, '這榮耀': () => { skyTo('dawn', 3); play('light'); saints.forEach(person => glint(person.p.x, 1.8, -0.3, '#ffe2a0', 14)); }, '讚美耶和華！': () => { cheer(saints, CENTRE); play('horn'); petals(24, CENTRE, 18); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [letThemPraiseHisNameWithDancing, theJudgmentWritten];
