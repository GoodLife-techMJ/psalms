// 詩篇第五十三篇：上帝從天上垂看世人；但願救恩從錫安而出
import { Actor, P2, beam, bg, flock, glint, petals, play, tween } from './kit.js';
import { chaffWind, stirDust, way, zionAfar } from './psalmland.js';
import { lineUp, poses, shades, skyTo, tune } from './psalmthings.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { bonfire, village } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { dance } from './choir.js';
import { quake } from './battle.js';
import { pilgrims } from './sanctuary.js';


const CENTRE = 10.4;

async function lookingDownFromHeaven() {
  // 一道光在街上慢慢移過去，找有沒有人抬頭
  village({ ...SKY.ember, stars: 0.3 }, { place: 'beer', mood: 'hold', well: null, sun: null }); const crowd = shades((P2() ? [-3, -1.6, -0.2, 1.4, 2.8] : [-6, -4.2, -2.4, -0.4, 1.8, 3.8, 5.8]).map((dx, index) => [['merchant', 'prince', 'officer', 'lady', 'scoundrel', 'counsellor', 'elder'][index], CENTRE + dx, -0.9 - index % 2 * 0.6, ['ochre', 'purple', 'ash', 'lilac', 'dim', 'plum', 'sack'][index]]), { colour: '#a49cb4' }), search = beam(CENTRE, -1.4, { h: P2() ? 16 : 11, w: P2() ? 1.9 : 2.4, k: 0.8 }); poses(crowd, 'side', index => index % 2 === 0); await arrive(CENTRE, '走到街上的人群裡');
  await tell(1, 1, { '（大衛的訓誨詩': 'harp', '沒有　神': () => { crowd[1].face('up'); play('say5'); }, '他們都是邪惡': 'low', '沒有一個人行善': () => { poses(crowd, 'down'); play('say3'); } });
  await tell(2, 2, { '從天上垂看世人': () => { search.ring.position.x = search.mesh.position.x = CENTRE - (P2() ? 3.6 : 7); bg(search.show(1)); play('light'); const from = search.mesh.position.x, to = CENTRE + (P2() ? 3.6 : 7); bg(tween(5.4, t => { search.ring.position.x = search.mesh.position.x = from + (to - from) * t; }, t => t)); }, '有明白的沒有': 'chime', '有尋求他的沒有': 'harp' }, { hold: 2 });
  await tell(3, 3, { '各人都退後': () => { crowd.forEach((person, index) => { person.face('side', index % 2 === 0); bg(walkTo(person, person.p.x + (index % 2 ? 1 : -1) * 1.4, person.p.z, index % 2 === 0)); }); play('step'); }, '連一個也沒有': () => { bg(search.hide(3)); play('low'); play('wind'); } }, { hold: 1, endHold: 3.4 }); await close();
}

async function terrorWhereThereWasNone() {
  // 夜裡的敵營，風吹過草，自己嚇自己
  openGround({ ...SKY.night, stars: 0.8, place: 'dothan' }, { mood: 'war', hill: 0.9, grass: 420, trees: [[-10, -6, 'oak'], [29, -6, 'oak']] }); const tents = (P2() ? [-3.4, 0.4, 3.8] : [-7, -2.6, 2.6, 7]).map((dx, index) => new Actor('tent:' + (1 + index % 3), CENTRE + dx, -3.8, { scale: 0.7 })), embers = bonfire(CENTRE, -1.8, 0.66), troops = shades(Array.from({ length: P2() ? 5 : 8 }, (_, index) => { const side = index % 2 ? 1 : -1; return [['soldier', 'officer'][index % 2], CENTRE + side * (1.4 + Math.floor(index / 2) * (P2() ? 1 : 1.4)), -1.2 - index % 3 * 0.3]; }), { colour: '#8c86a4' }); void tents; void embers; poses(troops, 'sit'); await arrive(CENTRE, '走到夜裡的營邊', { up: [4, 3.2] });
  await tell(4, 4, { '沒有知識嗎': 'low', '如同吃飯一樣': () => { poses(troops, 'down'); play('say3'); }, '並不求告': 'say5' });
  await tell(5, 5, { '在無可懼怕之處': () => { play('wind'); chaffWind(CENTRE, { seconds: 3, rate: 40 }); }, '大大害怕': () => { poses(troops, 'up'); tremble(troops, 0.14); play('horn'); quake(0.1, 1.4); }, '骨頭散開了': () => { play('crash'); troops.forEach(person => { person.sp = 4.4; bg(walkTo(person, person.p.x < CENTRE ? CENTRE - 15 : CENTRE + 15, person.p.z, person.p.x < CENTRE)); }); stirDust(CENTRE, 40, 10); }, '使他們蒙羞': 'low', '棄絕了他們': () => { play('wind'); skyTo('dawn', 5); } }, { hold: 1.4, endHold: 3.4 }); await close();
}

async function salvationOutOfZion() {
  // 救恩從錫安出來：一條光的路，被擄的人走回來
  openGround({ ...SKY.dawn, place: 'gerar' }, { mood: 'psalm', hill: 0.8, grass: 560, flowers: 0.6, trees: P2() ? [[-10, -6, 'palm'], [29, -6, 'fig']] : [[-1.2, -6, 'palm'], [22.6, -6, 'fig']] }); const hill = zionAfar(CENTRE + (P2() ? 1.6 : 4.4), -15, { y: 1, scale: P2() ? 0.54 : 0.74 }), road = way(t => [CENTRE + (P2() ? 1.6 : 4.4) - t * (P2() ? 3 : 7) + Math.sin(t * 6) * 0.6, -13 + t * 13.6], { wide: 1.3, shown: 0, gold: '#ffe49c' }), captives = pilgrims(P2() ? 6 : 9, CENTRE - 14, { z: -0.7, spacing: 1.2, speed: 2.8 }); await arrive(CENTRE, '走到看得見錫安的路上', { up: [4.8, 3.9], reach: [6.5, 11.4, 9.8] });
  await tell(6, 6, { '救恩從錫安而出': () => { hill.shine(2); bg(road.unroll(1, 3)); bg(road.lit(1, 3)); play('horn'); play('light'); }, '救回他被擄的': () => { lineUp(captives, CENTRE, P2() ? 1.2 : 1.6); play('step'); play('flute'); }, '雅各要快樂': () => { cheer(captives, CENTRE); dance(captives, 0.16); play('drum'); tune([0, 2, 4, 5, 7, 9]); }, '以色列要歡喜': () => { skyTo('morning', 3); flock('dove', 7, { y: 8, z: -8 }); petals(40, CENTRE, 18); glint(CENTRE, 4, -2, '#ffe2a0', 30); tune([7, 9, 11, 12]); } }, { hold: 2.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [lookingDownFromHeaven, terrorWhereThereWasNone, salvationOutOfZion];
