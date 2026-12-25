// 詩篇第二篇：列國為甚麼爭鬧；坐在天上的那位，在錫安的聖山上立了君
import { Actor, P2, R, bg, glint, later, people, play, refs, setMood, tweenEnv, valley } from './kit.js';
import { cord, moonByNight, stirDust, streamTree, zionAfar } from './psalmland.js';
import { sky } from './stagecraft.js';
import { israelites, tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, close, each, sway, tell } from './narrate.js';
import { cast, heaven, holding } from './actors.js';
import { cheer, openGround } from './kingdom.js';
import { bolt } from './citadel.js';
import { farLights, lightAt, quake } from './battle.js';
import { tentsBehind } from './gathering.js';

const CENTRE = 10.4, NATIONS = [['assyrianking', 'crimson'], ['pharaoh', 'linen'], ['hazaelking', 'plum'], ['edomking', 'clay']], PLACES = () => P2() ? [-4, -2.1, 2.1, 4] : [-6.2, -3.4, 3.4, 6.2];

// 荒野上，列國的王圍著一塊大石頭；他們說那是綁住他們的繩索
function councilOfKings(sky, { mood = 'war', ropes = true } = {}) {
  openGround({ ...sky, place: 'steppe' }, { mood, hill: 0.5, grass: 220, flowers: 0, trees: [], sun: null }); tentsBehind(CENTRE, { count: P2() ? 5 : 7, spread: 5.4 }); [['r', -8.6], ['b', -4.9], ['r', 5.1], ['b', 8.8]].forEach(([kind, dx]) => new Actor('banner:' + kind, CENTRE + dx * (P2() ? 0.62 : 1), -3.8, { scale: 0.92, sway: 0.03 }));
  const rock = ropes ? new Actor('monument', CENTRE, -2, { scale: 1.16 }) : null, kings = people(NATIONS.map(([kind, garb], index) => [kind, CENTRE + PLACES()[index], -0.7 - (index === 1 || index === 2 ? 0.5 : 0), garb, 1.08]), { sp: 2 }), guards = people(Array.from({ length: P2() ? 6 : 9 }, (_, index) => ['soldier', CENTRE + (index - (P2() ? 2.5 : 4)) * (P2() ? 1.7 : 2.1), -3 - index % 2 * 0.4, ['ash', 'clay', 'iron'][index % 3]])); kings.forEach((king, index) => king.face('side', index > 1)); guards.forEach(guard => holding(guard, 'spear', { dx: 0.4, dy: 0.05, scale: 0.8 }));
  const lines = ropes ? kings.map((king, index) => cord(() => [king.p.x + (index < 2 ? 0.36 : -0.36), king.p.y + 1.05, king.p.z + 0.16], () => [CENTRE + (index < 2 ? -0.7 : 0.7), 2.2 + index % 2 * 0.7, -1.85], { slack: 0.7 })) : []; return { rock, kings, guards, lines };
}

async function whyDoTheNationsRage() {
  const camp = councilOfKings({ ...SKY.storm }); await arrive(CENTRE, '走進列國的營');
  await tell(1, 1, { '外邦為甚麼爭鬧': () => { ['say0', 'say1', 'say4', 'say6'].forEach((voice, index) => later(index * 0.4, () => play(voice))); sway(camp.guards, 0.05, 5); }, '萬民為甚麼': () => play('drum'), '虛妄的事': () => { camp.kings.forEach((king, index) => king.face('down', index > 1)); play('low'); } });
  await tell(2, 3, { '一齊起來': () => { camp.kings.forEach((king, index) => bg(walkTo(king, king.p.x + (index < 2 ? 0.5 : -0.5), king.p.z, index > 1))); play('horn'); }, '臣宰一同商議': 'say2', '要敵擋耶和華': () => { camp.kings.forEach(king => king.face('up')); play('thunder'); bg(tweenEnv({ hemiI: 0.8, keyI: 0.8 }, 1.6)); }, '他的受膏者': 'low', '3:我們要掙開': () => { camp.kings.forEach((king, index) => king.face('side', index < 2)); }, '他們的捆綁': () => { camp.lines.forEach(line => line.pull(0.04, 0.5)); play('creak'); tremble(camp.kings, 0.08); }, '脫去他們的繩索': () => { play('creak'); tremble(camp.kings, 0.12); stirDust(CENTRE, 40, P2() ? 7 : 12); later(1.5, () => { camp.lines.forEach(line => line.pull(0.8, 0.9)); camp.kings.forEach((king, index) => king.face('down', index > 1)); play('thud'); }); } }, { endHold: 3.4 }); await close();
}

async function heWhoSitsInHeaven() {
  // 同一塊荒野，天變得很大，人變得很小；遠處有一座山
  const camp = councilOfKings({ ...SKY.storm, hemiI: 0.72, keyI: 0.7 }, { mood: 'still', ropes: false }), zion = zionAfar(CENTRE + (P2() ? 0 : 0.4), -21, { y: 1, scale: P2() ? 0.62 : 0.86 }), king = new Actor('human:davidking:down:azure', zion.p.x, -20.8, { y: zion.top, scale: P2() ? 1 : 1.2, sink: 0, shadow: false, birth: 0.001 }), light = heaven(zion.p.x, { z: -21.4, rest: 0.001, width: 0.9 }); moonByNight(); refs.sky.u.moonOn.value = 0; await arrive(CENTRE, '抬頭看天', { reach: [7, 12, 11], up: [6.4, 5.2] });
  await tell(4, 5, { '坐在天上': () => { bg(tweenEnv({ ...SKY.deepnight, stars: 1.8 }, 2.6)); play('star'); play('light'); }, '必發笑': () => { [0, 0.4, 0.8, 1.3].forEach(after => later(after, () => play('star'))); camp.kings.forEach(person => person.face('up')); }, '主必嗤笑他們': 'breath', '在怒中': () => { play('thunder'); bolt(CENTRE - (P2() ? 3 : 7), { z: -10 }); }, '責備他們': () => { camp.kings.forEach(person => person.face('glum')); tremble([...camp.kings, ...camp.guards], 0.1); }, '在烈怒中': () => { bolt(CENTRE + (P2() ? 4 : 8), { z: -11 }); quake(0.14, 1.6); }, '驚嚇他們': () => { camp.kings.forEach(person => person.face('bow')); camp.guards.forEach(person => person.face('bow')); } });
  await tell(6, 6, { '我已經立我的君': () => { bg(light.to(0.9, 2)); play('horn'); }, '在錫安': () => { zion.shine(); glint(zion.p.x, zion.top, -20, '#ffe2a0', 60); }, '我的聖山上了': () => { king.u.uLit.value = 0.6; bg(king.birth(1.4)); play('harp'); camp.kings.forEach(person => person.face('up')); } }, { endHold: 4.6 }); await close();
}

async function toTheEndsOfTheEarth() {
  // 錫安山頂往外看：地上一處一處亮起來，一直亮到天邊
  valley({ ...SKY.night, stars: 0.8, hemiI: 0.86, keyI: 0.9, dof: 0.1, fogN: 60, fogF: 240, place: 'salem' }); setMood('psalm'); const king = cast('大衛王', CENTRE - 0.4, { z: -1.2, scale: 1.1, label: '受膏者' }), scroll = holding(king, 'scroll', { dx: 0.5, dy: 0.7, scale: 0.5 }), jars = [2.2, 3.4, 4.6].map((dx, index) => new Actor('clayjar:0', CENTRE + dx * (P2() ? 0.86 : 1.2), -1.7 + index % 2 * 0.5, { scale: 0.62 })), light = heaven(king.p.x, { z: -2.4, rest: 0.2 }), lights = farLights(1500); king.face('up'); void scroll;
  await arrive(CENTRE, '走到聖山頂上', { up: [3.7, 2.5], reach: [6.4, 10.4, 8.4], lane: 1.4 });
  await tell(7, 7, { '受膏者說': () => { king.named(2.6); king.face('down'); }, '我要傳聖旨': 'horn', '耶和華曾對我說': () => { king.face('up'); light.pulse(1.3); }, '你是我的兒子': () => { play('harp'); bg(tweenEnv({ top: '#1c2c68', mid: '#6c5c90', bot: '#f0a078', fog: '#7c6c90', hemiI: 0.96, keyI: 1.05, stars: 0.4 }, 5)); }, '我今日生你': 'chime' });
  await tell(8, 8, { '你求我': () => { king.face('pray'); play('breath'); }, '我就將列國': () => { for (let i = 0; i < 150; i++) { const far = i / 150, z = -14 - far * 24, x = CENTRE + (R() - 0.5) * (26 + far * 40); lightAt(lights, x, z, { size: 0.2 + R() * 0.2, lift: 0.3 + R() * 0.7, delay: far * 2.4, colour: i % 4 ? '#ffc460' : '#fff0c0' }); } play('star'); }, '賜你為基業': 'chime', '將地極': () => { for (let i = 0; i < 300; i++) { const far = i / 300, z = -38 - far * 24, x = CENTRE + (R() - 0.5) * (64 + far * 40); lightAt(lights, x, z, { size: 0.24 + R() * 0.26, lift: 0.4 + R() * 1.2, delay: far * 2.6, colour: i % 5 ? '#ffd070' : '#ffffff' }); } play('light'); }, '賜你為田產': 'horn' }, { endHold: 2.6 });
  await tell(9, 9, { '你必用鐵杖': () => { scroll.drop(); holding(king, 'ironrod', { dx: 0.52, dy: 0.06, scale: 0.5 }); king.face('side'); play('clang'); }, '如同窯匠的瓦器': () => { jars.forEach(jar => glint(jar.p.x, jar.p.y + 0.8, jar.p.z, '#e8b088', 5)); }, '摔碎': () => { each(jars, 0.3, jar => { jar.setArt('clayjar:1'); jar.mesh.scale.set(1, 0.5, 1); play('crash'); stirDust(jar.p.x, 10, 1); }); bg(tweenEnv({ ...SKY.dawn, dof: 0.1, fogN: 60, fogF: 240 }, 4)); } }, { endHold: 3.6 }); await close();
}

async function blessedAreAllWhoTakeRefuge() {
  // 早晨，王們把冠冕放在地上；第一篇的那棵樹也在這裡
  openGround({ ...SKY.morning, place: 'moriah' }, { mood: 'psalm', hill: 1, grass: 520, flowers: 0.3, trees: [[-9, -5.8, 'olive'], [28, -5.8, 'olive']] }); streamTree(CENTRE + (P2() ? 3.6 : 7.4), -4.2, { stage: 4, scale: P2() ? 0.5 : 0.56 }); const ruler = cast('大衛王', CENTRE + (P2() ? 1.9 : 2.6), { z: -1.4, scale: 1.1, label: '受膏者' }), kings = people(NATIONS.map(([kind, garb], index) => [kind, CENTRE - 1 - index * (P2() ? 1.2 : 1.5), -0.8 - index % 2 * 0.7, garb, 1.05]), { sp: 2 }), folk = israelites(P2() ? 5 : 8, CENTRE + 15, { hidden: false }), light = heaven(ruler.p.x, { z: -3, rest: 0.4 }); ruler.face('side', true); kings.forEach(king => king.face('side'));
  await arrive(CENTRE, '走到王的面前'); 
  await tell(10, 11, { '應當省悟': () => { play('horn'); kings.forEach(king => king.face('up')); }, '該受管教': () => { each(kings, 0.3, king => { king.kind = 'judge'; king.face('side'); const crown = new Actor('goldcrown', king.p.x + 0.62, king.p.z + 1, { scale: 0.62, shadow: false }); glint(crown.p.x, crown.p.y + 0.5, crown.p.z, '#ffe08a', 8); play('chime'); }); }, '當存畏懼': () => { kings.forEach(king => king.face('bow')); play('low'); }, '事奉耶和華': 'breath', '而快樂': () => { kings.forEach(king => king.face('pray')); play('harp'); } });
  await tell(12, 12, { '當以嘴親子': () => { each(kings, 0.2, king => king.face('bow')); ruler.named(2.2); play('breath'); }, '恐怕他發怒': () => { play('thunder'); bg(tweenEnv({ ...SKY.storm }, 1.6)); }, '道中滅亡': 'wind', '快要發作': 'rumble', '凡投靠他的': () => { bg(tweenEnv({ ...SKY.glory }, 2)); light.pulse(1.4); folk.forEach((person, index) => bg(walkTo(person, CENTRE - (P2() ? 3.4 : 5) + index * (P2() ? 1.5 : 1.45), 0.2 + index % 2 * 0.5, true).then(() => person.face('up')))); }, '都是有福的': () => { later(1.4, () => { cheer(folk, CENTRE); play('harp'); kings.forEach(king => king.face('up')); }); } }, { endHold: 5.4 }); await close(1.8);
}

export const SCENES = [whyDoTheNationsRage, heWhoSitsInHeaven, toTheEndsOfTheEarth, blessedAreAllWhoTakeRefuge];
