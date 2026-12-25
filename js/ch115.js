// 詩篇第一百一十五篇：榮耀歸在你的名下；他是你的幫助和你的盾牌
import { Actor, P2, bg, flock, glint, later, people, petals, play } from './kit.js';
import { shieldOfLight, stirDust } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { wheatRows } from './land.js';
import { cheer, openGround } from './kingdom.js';
import { stoneHall } from './palace.js';

const CENTRE = 10.4;

async function theirIdolsHaveMouthsButCannotSpeak() {
  // 外邦的廟裡，一個人對著金的、銀的像說話；沒有回答，只有灰塵落下來；外面的天卻亮著
  stoneHall({ hemiI: 0.8, keyI: 0.7 }, { x1: 30, pillars: [CENTRE - (P2() ? 5.4 : 8), CENTRE + (P2() ? 5.4 : 8)], lamp: CENTRE, mood: 'hold', warmth: 22 }); const idols = (P2() ? [['idol', -1.4], ['baal', 0.6], ['asherah', 2.6]] : [['idol', -2.6], ['baal', 0.4], ['goldcalf', 3.2], ['asherah', 6]]).map(([name, dx]) => new Actor(name, CENTRE + dx, -2.8, { scale: 0.86 })), asker = shades([['man', CENTRE + (P2() ? 1.6 : 1.8), -0.8, 'plum']], { colour: '#8c80a0' })[0], light = heaven(CENTRE - (P2() ? 2.6 : 4), { z: -2.4, rest: 0.2, width: 0.8 }), singer = people([['singer', CENTRE - (P2() ? 2.6 : 3.6), -0.6, 'sky']])[0]; singer.face('up'); asker.face('up'); await arrive(CENTRE, '走進擺滿偶像的廟');
  await tell(1, 3, { '不要歸與我們': () => { singer.face('pray'); play('harp'); }, '歸在你的名下': () => { bg(light.to(0.8, 2)); play('light'); tune([0, 4, 7]); }, '在哪裡呢': () => { asker.face('side', true); play('say5'); }, '　神在天上': () => { singer.face('up'); play('horn'); } }, { hold: 0.6 });
  const tap = index => { const idol = idols[index % idols.length]; stirDust(idol.p.x, 10, 1); play('thud'); };
  await tell(4, 8, { '金的，銀的': () => { idols.forEach(idol => { idol.u.uLit.value = 0.2; }); play('clang'); }, '不能言': () => { asker.face('up'); play('say2'); tap(0); }, '不能看': () => tap(1), '不能聽': () => { play('say3'); tap(2); }, '不能聞': 'low', '不能摸': () => tap(3), '不能走': 'low', '不能出聲': () => { play('wind'); idols.forEach(idol => { idol.u.uLit.value = 0; }); }, '也要如此': () => { asker.face('sit'); asker.a.mat.color.set('#605868'); play('low'); } }, { hold: 1.8, endHold: 1 }); await close();
}

async function yourHelpAndYourShield() {
  // 三群人站在一起：以色列、亞倫家、敬畏耶和華的人；每說一次，就多一面光的盾牌
  openGround({ ...SKY.dusk, stars: 0.3, place: 'gerar' }, { mood: 'psalm', hill: 0.9, grass: 540, flowers: 0.4, trees: [[-10, -6, 'oak'], [29, -6, 'oak']], sun: null }); const wide = P2() ? 2.3 : 4, groups = [[['father', 'ochre'], ['mother', 'teal']], [['priest', 'linen'], ['priestb', 'purple']], [['elder', 'wool'], ['cushite', 'saffron']]].map((pair, side) => people(pair.map(([kind, garb], index) => [kind, CENTRE + 0.4 + (side - 1) * wide + (index - 0.5) * (P2() ? 0.9 : 1.1), -0.8 - index * 0.2, garb]))), shields = groups.map((group, side) => shieldOfLight({ x: CENTRE + 0.4 + (side - 1) * wide, y: 0.75, z: -0.4 }, { size: P2() ? 2.4 : 3.2 })), child = people([['boy', CENTRE + (P2() ? 3.7 : 6.6), -0.4, 'clay', 0.74]])[0]; groups.forEach(group => poses(group, 'down')); child.face('side', true); await arrive(CENTRE, '走到三群人前面');
  const guard = side => () => { bg(shields[side].to(1.1, 1)); poses(groups[side], 'up'); play('horn'); glint(CENTRE + 0.4 + (side - 1) * wide, 2.4, -0.2, '#ffe2a0', 20); };
  await tell(9, 11, { '他是你的幫助': guard(0), '亞倫家啊': 'harp', '10:他是你們的幫助': guard(1), '敬畏耶和華的': 'harp', '11:他是你們的幫助': guard(2) }, { hold: 0.8 });
  await tell(12, 13, { '向來眷念我們': () => { play('heart'); groups.forEach(group => poses(group, 'pray')); }, '以色列的家': () => { glint(groups[0][0].p.x, 2, -0.5, '#fff0c0', 24); play('chime'); }, '亞倫的家': () => { glint(groups[1][0].p.x, 2, -0.5, '#fff0c0', 24); play('chime'); }, '無論大小': () => { child.face('up'); glint(child.p.x, 1.6, -0.2, '#fff0c0', 24); groups.forEach(group => poses(group, 'up')); petals(20, CENTRE, 16); tune([0, 2, 4, 5, 7]); } }, { hold: 2, endHold: 1 }); await close();
}

async function theEarthHeHasGivenToMankind() {
  // 天高高在上，地上有田、有家、有孩子；安靜的石碑旁沒有聲音，活著的人就一直唱
  openGround({ ...SKY.morning, place: 'wheat' }, { mood: 'pipe', hill: 0.8, grass: 640, flowers: 0.8, trees: [[-10, -6, 'fig'], [29, -6, 'olive']] }); wheatRows(CENTRE - 12, CENTRE + 14, { z: -4 }); const family = people((P2() ? [-1.8, -0.8, 0.4] : [-3, -1.8, -0.6]).map((dx, index) => [['elder', 'father', 'mother'][index], CENTRE + dx, -0.8, ['wool', 'ochre', 'teal'][index]])), young = people((P2() ? [1.2, 2, 2.8] : [0.8, 1.8, 2.8, 3.8, 4.8]).map((dx, index) => [['boy', 'girl', 'youth', 'maid', 'boy'][index], CENTRE + dx, -0.6, ['clay', 'rose', 'moss', 'saffron', 'azure'][index], [0.74, 0.7, 0.9, 0.9, 0.7][index]])), light = heaven(CENTRE, { z: -6, rest: 0.001, width: 1.8 }); young.forEach(person => { person.a.mesh.visible = false; }); poses(family, 'side'); await arrive(CENTRE, '走到麥田旁的一家人');
  await tell(14, 16, { '日見加增': () => { young.forEach((person, index) => later(index * 0.4, () => { person.a.mesh.visible = true; person.face('up'); glint(person.p.x, 1.1, -0.3, '#ffe2a0', 12); play('pop'); })); }, '造天地之耶和華': () => { poses([...family, ...young], 'up'); play('horn'); tune([0, 4, 7]); }, '耶和華的天': () => { bg(light.to(0.8, 2)); play('light'); }, '給了世人': () => { petals(24, CENTRE, 18); play('chime'); } }, { hold: 1 });
  await tell(17, 18, { '死人不能讚美': () => { skyTo('dusk', 2); play('low'); play('wind'); poses([...family, ...young], 'glum'); }, '寂靜中': 'breath', '但我們要稱頌': () => { skyTo('gold', 2); poses([...family, ...young], 'up'); play('drum'); }, '直到永遠': () => { bg(light.to(1, 2)); play('light'); }, '你們要讚美': () => { cheer([...family, ...young], CENTRE); flock('dove', 8, { y: 8, z: -8 }); petals(24, CENTRE, 18); play('horn'); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [theirIdolsHaveMouthsButCannotSpeak, yourHelpAndYourShield, theEarthHeHasGivenToMankind];
