// 詩篇第六十四篇：他們磨舌如刀；上帝要射他們
import { Actor, G, P2, R, bg, glint, later, petals, play, tween, vanish } from './kit.js';
import { shieldOfLight, stirDust } from './psalmland.js';
import { lineUp, poses, shades, skyTo, tune, volley } from './psalmthings.js';
import { israelites } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, tell } from './narrate.js';
import { cast, heaven } from './actors.js';
import { village } from './town.js';
import { cheer, openGround } from './kingdom.js';
import { farLights, quake } from './battle.js';

const CENTRE = 10.4;

async function theirSecretPlots() {
  // 暗巷裡幾個影子圍著磨刀石；牆外的人正直地走過
  village({ ...SKY.night, stars: 0.4 }, { place: 'gerar', mood: 'war', well: null }); const corner = CENTRE + (P2() ? 2 : 3.4), plotters = shades((P2() ? [-1, 0, 1] : [-1.8, -0.6, 0.6, 1.8]).map((dx, index) => [['counsellor', 'scoundrel', 'officer', 'merchant'][index], corner + dx, -1.6 + Math.abs(dx) * 0.3, ['plum', 'coat', 'iron', 'ochre'][index]]), { colour: '#847c9c' }), man = cast('大衛', CENTRE - (P2() ? 2 : 3), { z: -0.6 }), net = new Actor('huntnet:0', CENTRE - 0.4, 0.2, { scale: 0.5, shadow: false, birth: 0.001 }); new Actor('millstone', corner, -0.7, { scale: 0.6 }); poses(plotters, 'side', index => index >= plotters.length / 2); man.face('pray'); await arrive(CENTRE, '走到夜裡的巷子口');
  const sharpen = count => { for (let i = 0; i < count; i++) later(i * 0.24, () => { glint(corner + 0.3, 1.2, -0.4, '#ffd070', 8); if (i % 2 === 0) play('clang'); }); };
  await tell(1, 2, { '（大衛的詩': 'harp', '求你聽我的聲音': 'heart', '仇敵的驚恐': 'low', '求你把我隱藏': () => { shieldOfLight(man, { size: 3.8 }).to(0.5, 2); play('light'); }, '作惡之人的暗謀': () => { play('say3'); poses(plotters, 'down'); } });
  await tell(3, 4, { '磨舌如刀': () => { sharpen(9); poses(plotters, 'side', index => index >= plotters.length / 2); }, '好像比準了的箭': 'creak', '忽然射他': () => { volley([corner - 1, 1.8, -1.2], [CENTRE - (P2() ? 1 : 1.6), 1.2, -0.8], 3, { gap: 0.2, seconds: 0.6 }); }, '並不懼怕': () => { play('say5'); } }, { hold: 1 });
  await tell(5, 6, { '商量暗設網羅': () => { bg(net.birth(0.8)); play('creak'); }, '誰能看見': () => { play('say2'); poses(plotters, 'up'); }, '極力圖謀': 'say3', '是深的': () => { play('low'); const lamps = farLights(60); for (let i = 0; i < 40; i++) lamps.add(corner + (R() - 0.5) * 3, 3 + R() * 1.6, -1.8, '#8c70c0', G.time + i * 0.03, 0.14); } }, { endHold: 3.4 }); await close();
}

async function suddenlyStruck() {
  // 一道一道的光箭從上面落下；影子被自己的舌頭絆倒
  openGround({ ...SKY.storm, place: 'machpelah' }, { mood: 'war', hill: 0.9, grass: 360, trees: [[-10, -6, 'oak'], [29, -6, 'oak']], sun: null }); const proud = shades(Array.from({ length: P2() ? 5 : 8 }, (_, index) => [['counsellor', 'officer', 'scoundrel', 'merchant'][index % 4], CENTRE + (index - (P2() ? 1 : 2.4)) * (P2() ? 0.96 : 1.3) + 0.6, -1.3 - index % 2 * 0.5, ['plum', 'iron', 'coat', 'ochre'][index % 4]]), { colour: '#847c9c' }), man = cast('大衛', CENTRE - (P2() ? 1.9 : 3.8), { z: -0.6 }); poses(proud, 'side'); man.face('up'); await arrive(CENTRE, '走到大衛身邊');
  const shafts = count => { for (let i = 0; i < count; i++) later(i * 0.22, () => { const target = proud[i % proud.length], x = target.p.x, lamps = farLights(40); for (let j = 0; j < 22; j++) lamps.add(x + (22 - j) * 0.12, 1.2 + (22 - j) * 0.34, -1.6, '#ffe8a0', G.time + j * -0.012 + 0.26, 0.2); play('star'); later(0.3, () => { glint(x, 1.2, -1, '#ffe8a0', 14); target.face('glum'); bg(tween(1.2, t => { lamps.u.k.value = 1 - t; })); }); }); };
  await tell(7, 7, { '要射他們': () => { play('thunder'); shafts(proud.length); }, '忽然被箭射傷': () => { poses(proud, 'bow'); play('thud'); quake(0.12, 1); } }, { hold: 1.8 });
  const crowd = israelites(P2() ? 4 : 6, CENTRE - 14, { z: -0.4, spacing: 1.1, speed: 3.4 });
  await tell(8, 9, { '必然絆跌': () => { stirDust(CENTRE + 1, 30, 7); play('crash'); }, '必都搖頭': () => { bg(Promise.all([...proud].map(person => vanish(person, 3)))); play('wind'); }, '眾人都要害怕': () => { lineUp(crowd, CENTRE + (P2() ? 1.2 : 1.4), P2() ? 1.1 : 1.4); play('step'); skyTo('dawn', 4); }, '傳揚　神的工作': () => { poses(crowd, 'up'); play('horn'); }, '明白他的作為': 'chime' }, { hold: 1 });
  await tell(10, 10, { '歡喜': () => { const light = heaven(CENTRE, { z: -3, rest: 0.001, width: 1 }); bg(light.to(1, 2)); play('light'); cheer(crowd, CENTRE); }, '投靠他': () => { man.face('pray'); play('harp'); }, '都要誇口': () => { petals(30, CENTRE, 16); tune([0, 2, 4, 5, 7, 9, 12]); } }, { hold: 1.8, endHold: 5 }); await close(1.8);
}

export const SCENES = [theirSecretPlots, suddenlyStruck];
