// 詩篇第一百一十三篇：從日出之地到日落之處；他從灰塵裡抬舉貧寒人
import { Actor, P2, bg, glint, later, people, petals, play } from './kit.js';
import { sunrise, sunset } from './psalmland.js';
import { poses, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { forestHouse } from './temple.js';
import { singers } from './choir.js';
import { ashHeap } from './ashheap.js';

const CENTRE = 10.4;

async function fromTheRisingOfTheSun() {
  // 站在同一個地方唱：天亮、正午、日落、滿天星星，歌一直沒有停
  openGround({ ...SKY.night, stars: 0.8, place: 'carmel' }, { mood: 'psalm', hill: 1, grass: 600, flowers: 0.5, trees: [[-10, -6, 'cypress'], [29, -6, 'cypress']] }); singers(CENTRE + 0.4, { count: P2() ? 4 : 7, z: -0.9 }); const light = heaven(CENTRE, { z: -6, rest: 0.001, width: 1.8 }); await arrive(CENTRE, '走到等天亮的歌隊旁邊', { up: [4.6, 3.8], reach: [6.5, 11.4, 9.6] });
  await tell(1, 2, { '你們要讚美': () => { play('horn'); tune([0, 2, 4, 5]); }, '讚美耶和華的名': () => { play('flute'); }, '從今時': () => { skyTo('dawn', 2); play('chime'); }, '直到永遠': () => { bg(light.to(0.3, 2)); play('light'); } }, { hold: 0.6 });
  await tell(3, 4, { '從日出之地': () => { sunrise(2); play('rise'); }, '到日落之處': () => { skyTo('noon', 1.4); later(1.6, () => skyTo('dusk', 1.6)); later(2.6, () => sunset(1.4)); later(3.4, () => skyTo('night', 1.6, { stars: 1.6 })); play('harp'); }, '超乎萬民': () => { bg(light.to(0.9, 2)); play('light'); play('horn'); }, '高過諸天': () => { glint(CENTRE, 9, -6, '#fff4c8', 60); tune([0, 4, 7, 12]); } }, { hold: 2.2, endHold: 1 }); await close();
}

async function heRaisesThePoorFromTheDust() {
  // 灰堆上坐著的人，光照到他，他站起來；下一刻，他坐在王子中間；空的屋子裡有了孩子的聲音
  ashHeap({ ...SKY.dust }, { centre: CENTRE, friends: false, mood: 'grief', town: false, job: {} }); const light = heaven(CENTRE, { z: -2.2, rest: 0.001, width: 0.8 }), poor = people([['man', CENTRE, -0.4, 'sack']])[0]; poor.face('sit'); await arrive(CENTRE, '走到灰堆旁邊');
  await tell(5, 6, { '至高之處': () => { skyTo('dawn', 3); play('star'); glint(CENTRE, 8, -5, '#ffffff', 40); }, '自己謙卑': () => { bg(light.to(0.9, 2.4)); play('light'); }, '天上地下': () => { poor.face('up'); play('heart'); } }, { hold: 1 });
  await tell(7, 7, { '抬舉貧寒人': () => { poor.garb = 'fine'; poor.look('up', false); glint(CENTRE, 1.6, -0.2, '#ffe2a0', 50); play('rise'); tune([0, 2, 4, 7]); }, '提拔窮乏人': () => { bg(walkTo(poor, CENTRE + 13, -0.4)); play('step'); } }, { hold: 1.4 });
  const table = await changeScene(() => { forestHouse({ centre: CENTRE, mood: 'city' }); new Actor('longtable', CENTRE + 0.4, -1.2, { scale: P2() ? 0.7 : 0.9 }); const princes = people((P2() ? [-1.6, -0.4, 0.9, 2.1] : [-2.6, -1.2, 0.2, 1.6, 3]).map((dx, index) => [['prince', 'man', 'prince', 'counsellor', 'prince'][index], CENTRE + dx, -0.5, ['purple', 'fine', 'crimson', 'azure', 'royal'][index]])); poses(princes, 'up'); standBy(CENTRE); return princes; });
  await tell(8, 8, { '與王子同坐': () => { poses(table, 'sit'); play('chime'); }, '本國的王子': () => { play('horn'); tune([0, 2, 4]); } }, { hold: 1.4 });
  const house = await changeScene(() => { home({ hemiI: 0.9, keyI: 0.8 }, { centre: CENTRE, table: false, family: false, mood: 'rest', door: 22, day: true }); const mother = people([['mother', CENTRE - 0.2, -0.8, 'teal']])[0], children = people((P2() ? [-1.6, 1, 2] : [-2.6, -1.4, 1.2, 2.4]).map((dx, index) => [['boy', 'girl', 'boy', 'girl'][index], CENTRE + dx + (dx < 0 ? -9 : 9), -0.6, ['clay', 'rose', 'moss', 'saffron'][index], 0.72]), { sp: 3.2 }); children.forEach(child => { child.goal = child.p.x + (child.p.x < CENTRE ? 9 : -9); }); mother.face('glum'); standBy(CENTRE); return { mother, children }; });
  await tell(9, 9, { '不能生育': () => { house.mother.face('sit'); play('breath'); }, '安居家中': () => { house.mother.face('up'); play('light'); }, '多子的樂母': () => { house.children.forEach(child => bg(walkTo(child, child.goal, -0.6).then(() => child.face('side', child.p.x > CENTRE)))); play('step'); later(1.4, () => { play('heart'); petals(20, CENTRE, 10); }); }, '你們要讚美': () => { cheer([house.mother, ...house.children], CENTRE); play('horn'); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [fromTheRisingOfTheSun, heRaisesThePoorFromTheDust];
