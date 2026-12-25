// 詩篇第九十四篇：耶和華啊，惡人誇勝要到幾時呢；我心裡多憂多疑，你安慰我，就使我歡樂
import { Actor, P2, bg, flock, glint, later, people, petals, play, tween, vanish } from './kit.js';
import { shieldOfLight, stirDust, sunrise } from './psalmland.js';
import { heightOf, highRock, poses, shades, skyTo, tears, tune } from './psalmthings.js';
import { birdSettles, orbOfLight } from './psalmstories.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { village } from './town.js';
import { openGround, rainfall } from './kingdom.js';
import { quake } from './battle.js';

const CENTRE = 10.4;

async function howLongShallTheWickedExult() {
  // 夜裡的街上，影子站在高處說大話；寡婦、孤兒和寄居的人縮在牆邊
  village({ ...SKY.dusk, stars: 0.3, place: 'oldcity' }, { start: CENTRE - 14, well: null, spacing: 5, mood: 'grief', sun: null }); const steps = (P2() ? [1.6, 3] : [2.6, 4.2, 5.8]).map(dx => new Actor('hallstone', CENTRE + dx, -2, { scale: 0.52 })), proud = shades(steps.map((step, index) => [['prince', 'judge', 'merchant'][index], step.p.x, -1.9, ['purple', 'crimson', 'plum'][index]]), { colour: '#847c9c' }), poor = people((P2() ? [-2.4, -1.4, -0.5] : [-4, -2.8, -1.8]).map((dx, index) => [['widow', 'boy', 'man'][index], CENTRE + dx, -0.7, ['sack', 'ash', 'dim'][index], index === 1 ? 0.7 : 1])), light = heaven(CENTRE - (P2() ? 1.4 : 2.8), { z: -2.6, rest: 0.001, width: 0.9 }); proud.forEach(person => heightOf(person, 1.7)); poses(proud, 'up'); poses(poor, 'glum'); await arrive(CENTRE, '走到夜裡的街上', { up: [4.2, 3.4] });
  await tell(1, 2, { '你是伸冤的': 'harp', '求你發出光來': () => { bg(light.to(0.5, 2)); play('light'); poses(poor, 'pray'); }, '挺身而立': 'horn', '應得的報應': 'thunder' }, { hold: 0.8 });
  await tell(3, 4, { '要到幾時呢？要': () => { play('low'); poses(poor, 'up'); }, '說傲慢的話': () => { play('say3'); later(0.6, () => play('say5')); tremble(proud, 0.08); }, '自己誇張': 'say4' });
  await tell(5, 7, { '強壓你的百姓': () => { play('thud'); poses(poor, 'bow'); }, '寡婦和寄居的': () => { skyTo('deepnight', 2, { stars: 0.24 }); play('low'); bg(light.to(0.2, 2)); }, '必不看見': 'say3', '必不思念': () => { poses(proud, 'side', () => true); play('say5'); tears(poor[0], 4, 5); } }, { hold: 1.4, endHold: 1 }); await close();
}

async function heWhoMadeTheEar() {
  // 一個孩子聽見鳥叫，轉過頭；看見一顆星，抬起頭；說大話的人站在後面，什麼也沒有發現
  openGround({ ...SKY.deepnight, stars: 1.3, place: 'moabplain' }, { mood: 'still', hill: 0.7, grass: 460, trees: [[-10, -6, 'olive'], [29, -6, 'rock:1']] }); const boasters = shades((P2() ? [1, 2.3, 3.6] : [1.6, 3.2, 4.8, 6.4]).map((dx, index) => [['prince', 'judge', 'merchant', 'counsellor'][index], CENTRE + dx, -1, ['purple', 'crimson', 'plum', 'royal'][index]]), { colour: '#a49cb8' }), child = people([['boy', CENTRE - (P2() ? 1.4 : 2), -0.6, 'sky', 0.76]])[0], perch = new Actor('baretree:1', CENTRE - (P2() ? 3 : 4.6), -1.8, { scale: 0.7 }); boasters.forEach(person => person.face('side')); child.face('down'); await arrive(CENTRE, '走到孩子旁邊', { up: [5, 4.1], reach: [6.6, 11.6, 10] });
  const star = orbOfLight(CENTRE - (P2() ? 0.4 : 0.6), P2() ? 8.6 : 6.6, -6, { colour: 'blue', size: 0.6 });
  await tell(8, 9, { '當思想': 'horn', '有智慧呢': () => { play('chime'); poses(boasters, 'side'); }, '造耳朵的': () => { bg(birdSettles('sparrow', [perch.p.x - 5, 6, -1.6], [perch.p.x, 2.9, -1.5], { seconds: 1.6, scale: 0.8 }).then(() => { play('bird'); child.face('side', true); glint(child.p.x, 1.5, -0.4, '#cfe0ff', 14); })); }, '造眼睛的': () => { bg(star.show(1)); play('star'); child.face('up'); glint(child.p.x, 1.6, -0.4, '#ffe2a0', 14); }, '自己不看見嗎': 'heart' }, { hold: 1.4 });
  await tell(10, 11, { '管教列邦': () => { star.burst(40); play('thunder'); }, '得知識的': 'light', '人的意念': () => { boasters.forEach((person, index) => later(index * 0.3, () => { const cloud = new Actor('thoughtcloud', person.p.x, -1, { y: 2.3, scale: P2() ? 0.24 : 0.3, sink: 0, shadow: false, birth: 0.001 }); bg(cloud.birth(0.5)); later(1.2, () => bg(tween(1.6, t => { cloud.u.uBirth.value = Math.max(0.001, 1 - t); cloud.p.y = 2.3 + t * 0.8; }).then(() => { cloud.mesh.visible = false; }))); })); play('pop'); }, '是虛妄的': () => { poses(boasters, 'glum'); play('wind'); play('breath'); } }, { hold: 2, endHold: 1 }); await close();
}

async function restFromDaysOfTrouble() {
  // 老師在樹下教孩子；外面起風下雨，樹下平安；另一邊，挖坑的影子自己掉下去
  openGround({ ...SKY.mist, place: 'shechem' }, { mood: 'pipe', hill: 0.9, grass: 560, flowers: 0.5, trees: P2() ? [[-10, -6, 'oak'], [29, -6, 'oak']] : [[-1, -6, 'oak'], [22, -6, 'oak']] }); new Actor('tree:oak:3', CENTRE - (P2() ? 1 : 1.6), -2.8, { scale: P2() ? 1 : 1.24, sway: 0.02 }); const teacher = people([['elder', CENTRE - (P2() ? 1 : 1.6), -1, 'wool']])[0], pupils = people((P2() ? [-2.6, 0.4] : [-4, -2.9, 0, 1.1]).map((dx, index) => [['boy', 'youth', 'girl', 'boy'][index], CENTRE + dx, -0.5, ['clay', 'moss', 'rose', 'sky'][index], index === 1 ? 0.9 : 0.72])), rain = rainfall(), digger = shades([['scoundrel', CENTRE + (P2() ? 3 : 5.4), -0.9, 'crimson']], { colour: '#8c849c' })[0]; new Actor('pit', CENTRE + (P2() ? 3 : 5.4), -0.8, { scale: 0.76, shadow: false }); holding(teacher, 'bookroll', { dx: 0.36, dy: 0.6, scale: 0.6 }); poses(pupils, 'sit'); teacher.face('down'); digger.face('dig'); await arrive(CENTRE, '走到大樹下的老師旁邊');
  await tell(12, 13, { '用律法所教訓': () => { play('harp'); teacher.face('side'); }, '是有福的': () => { poses(pupils, 'up'); play('chime'); }, '遭難的日子': () => { bg(rain.fall(0.8, 1)); play('rain'); play('thunder'); }, '得享平安': () => { poses(pupils, 'sit'); const ring = shieldOfLight(teacher, { size: 4.2 }); ring.to(0.7, 1.6); play('light'); }, '所挖的坑中': () => { const from = digger.p.y; bg(tween(0.8, t => { digger.p.y = from - t * t * 2; }).then(() => { digger.a.mesh.visible = false; play('thud'); stirDust(digger.p.x, 20, 2); })); } }, { hold: 1.6 });
  await tell(14, 15, { '必不丟棄他的百姓': () => { bg(rain.fall(0, 2)); skyTo('gold', 3); play('heart'); }, '轉向公義': () => { play('horn'); sunrise(2); }, '必都隨從': () => { poses([teacher, ...pupils], 'up'); tune([0, 2, 4, 7]); petals(16, CENTRE, 14); } }, { hold: 1.4, endHold: 1 }); await close();
}

async function yourConsolationsCheerMySoul() {
  // 一個人走在滑的坡上，腳一滑，有光托住；心裡的烏雲一朵一朵變成亮的
  openGround({ ...SKY.bronze, place: 'foothill' }, { mood: 'grief', hill: 1.3, grass: 300, trees: [[-10, -6, 'rock:2'], [29, -6, 'cypress']], sun: null }); const man = people([['father', CENTRE - (P2() ? 1.6 : 2.6), -0.7, 'coat']], { sp: 1.6 })[0], light = heaven(CENTRE + 0.4, { z: -2.4, rest: 0.001, width: 0.9 }); man.face('up'); await arrive(CENTRE, '走到一個人的旁邊', { up: [4.4, 3.6] });
  await tell(16, 17, { '誰肯為我起來': () => { man.face('side', true); play('low'); }, '誰肯為我站起': () => { man.face('side'); play('breath'); }, '耶和華幫助我': () => { man.face('pray'); play('harp'); }, '寂靜之中': 'wind' }, { hold: 0.8 });
  await tell(18, 18, { '我失了腳': () => { bg(walkTo(man, CENTRE + 0.4, -0.7).then(() => { man.a.mesh.rotation.z = -0.5; play('crack'); stirDust(man.p.x, 14, 1.6); })); }, '扶助我': () => { bg(light.to(0.9, 1.4)); play('light'); play('chime'); bg(tween(1.2, t => { man.a.mesh.rotation.z = -0.5 * (1 - t); })); } }, { hold: 1.4 });
  const clouds = (P2() ? [-1.3, 0, 1.3] : [-2, 0, 2]).map((dx, index) => { const cloud = new Actor('thoughtcloud', CENTRE + 0.4 + dx, -1.4, { y: 2.8 + index % 2 * 0.7, scale: P2() ? 0.26 : 0.34, sink: 0, shadow: false, birth: 0.001 }); cloud.mat.color.set('#4c4860'); return cloud; });
  await tell(19, 19, { '多憂多疑': () => { clouds.forEach((cloud, index) => later(index * 0.3, () => bg(cloud.birth(0.6)))); man.face('glum'); play('low'); }, '你安慰我': () => { clouds.forEach((cloud, index) => later(index * 0.5, () => { const from = cloud.mat.color.clone(); bg(tween(1, t => { cloud.mat.color.copy(from).lerp({ r: 1, g: 0.94, b: 0.78 }, t); })); glint(cloud.p.x, cloud.p.y + 0.6, -1.2, '#ffe2a0', 20); play('chime'); })); play('harp'); }, '使我歡樂': () => { man.face('up'); skyTo('dawn', 3); petals(20, CENTRE, 14); tune([0, 2, 4, 5, 7]); } }, { hold: 2, endHold: 1 }); await close();
}

async function myHighTowerAndRock() {
  // 歪了的寶座；大家聚集來攻擊；高臺上的人平安，影子散了
  openGround({ ...SKY.night, stars: 0.4, place: 'judea' }, { mood: 'war', hill: 1, grass: 360, trees: [[-10, -6, 'olive'], [29, -6, 'olive']] }); const crag = highRock(CENTRE, -2.8, { scale: P2() ? 0.66 : 0.84 }), man = people([['father', CENTRE, -2.7, 'coat']])[0], throne = new Actor('seathigh', CENTRE + (P2() ? 3 : 6), -2.4, { scale: 0.8 }), crowd = shades((P2() ? [-3.4, -2.4, 2.4, 3.6] : [-6, -4.8, -3.6, 3.6, 5, 6.4]).map((dx, index) => [['judge', 'soldier', 'officer', 'prince', 'counsellor', 'soldier'][index], CENTRE + dx, -0.9 - index % 2 * 0.4, ['crimson', 'iron', 'plum', 'purple', 'royal', 'ash'][index]])), light = heaven(CENTRE, { z: -3.4, rest: 0.2, width: 1 }); heightOf(man, crag.top); man.face('pray'); throne.mat.color.set('#8c8498'); crowd.forEach(person => person.face('side', person.p.x > CENTRE)); await arrive(CENTRE, '走到高臺底下', { up: [4.4, 3.6] });
  await tell(20, 21, { '架弄殘害': 'low', '與你相交嗎': 'horn', '聚集攻擊': () => { crowd.forEach(person => bg(walkTo(person, person.p.x + (person.p.x < CENTRE ? 0.8 : -0.8), person.p.z))); play('step'); play('drum'); tremble(crowd, 0.08); }, '定為死罪': () => { play('say3'); play('thud'); } }, { hold: 1 });
  await tell(22, 23, { '作了我的高臺': () => { bg(light.to(1, 1.6)); play('light'); man.face('up'); }, '投靠的磐石': () => { glint(CENTRE, crag.top, -2, '#ffe2a0', 40); play('horn'); }, '歸到他們身上': () => { bg(tween(1.4, t => { throne.mesh.rotation.z = -t * t * 1.4; }).then(() => { play('crash'); stirDust(throne.p.x, 24, 2); })); quake(0.12, 1.2); }, '要剪除他們': () => { bg(Promise.all([...crowd].map(person => vanish(person, 2.4)))); play('wind'); }, '把他們剪除': () => { skyTo('dawn', 3); sunrise(4); flock('dove', 6, { y: 8, z: -8 }); petals(20, CENTRE, 16); tune([0, 2, 4, 5, 7, 9]); } }, { hold: 2.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [howLongShallTheWickedExult, heWhoMadeTheEar, restFromDaysOfTrouble, yourConsolationsCheerMySoul, myHighTowerAndRock];
