// 開場畫面：一把很大的琴，立在天亮以前的曠野，一百五十條弦，一篇詩一條；書名就寫在弦上。手指滑過去，弦會響；點一下，整排弦從左到右響一遍，天就亮了；章節清單出現時，書名移到旁邊
import { T, rig, camera, view, tween, tweenEnv, wait, bg, onUpdate, lerp, flash, abortAll, NOISE } from './engine.js';
import { refs, stage, shared, GLYPH } from './world.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R, P } from './stagecraft.js';
import { play, pluck, setMood, unlock } from './audio.js';
import { BOOK } from './book.js';
import { Actor, G, fire, glow, later } from './kit.js';
import { cast, holding } from './actors.js';
import { SKY } from './skies.js';
import { openGround } from './kingdom.js';
import { noteOf, strings, wordMask } from './psaltery.js';

const TITLE = BOOK.name, { uTime } = shared, MIDDLE = 9; // 畫面的中間
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: MIDDLE, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ═════════ 一百五十條弦 ═════════
const PREDAWN = { top: '#0e1a4c', mid: '#4a4684', bot: '#f0a47c', fog: '#7c6484', key: '#ffd0a8', hemi: '#d8c8e8', hemiI: 0.96, keyI: 1.05, stars: 0.5, bloom: 0.44, vig: 0.44 };
export function openingScene() {
  start(); const tall = view.portrait, lift = tall ? (view.h < 680 ? 0.08 : 0) : view.h < 480 ? 0.13 : 0; // 螢幕矮的手機，畫面往上移，經文才不會蓋到人
  openGround({ ...SKY.deepnight, place: 'ridge', stars: 1.5, hemiI: 0.62, keyI: 0.6 }, { mood: 'still', trees: [], grass: tall ? 160 : 300, hill: 0.5, flowers: 0 }); setMood('still'); refs.sky.u.moonOn.value = 0;
  spawn(MIDDLE - (tall ? 1.4 : 2), 1, { bounds: [0, 18, -3, 4] }); face('up'); input.lock = true; cam({ half: tall ? 5.2 : 9.6, dist: 10, pitch: 8, up: tall ? 4.6 : 3, ly: -lift });
  // 書名和琴多大：放得進畫面，上緣對齊畫面上方
  const { columns, rows } = wordMask(TITLE), depth = -5, top = parseFloat(getComputedStyle($('cover')).paddingTop) || 20, wanted = tall ? Math.min(view.w * 0.74, view.h * 0.2 * columns / rows) : Math.min(view.w * 0.5, view.h * 0.32 * columns / rows), heightAt = py => { let y = 6; for (let i = 0; i < 30; i++) { const now = spot(y, depth); y += (now.py - py) / now.u; } return y; };
  const unit = wanted / columns / spot(tall ? 7 : 5, depth).u, yoke = heightAt(top + (tall ? 16 : 14) + lift * view.h), middle = heightAt(top + (tall ? 74 : 54) + lift * view.h + rows * unit * spot(tall ? 7 : 5, depth).u / 2), wide = columns * unit * (tall ? 1.1 : 1.46), low = 0.7, half = wide / 2;
  const harp = strings({ count: 150, centre: MIDDLE, wide, low, high: yoke + 0.3, z: depth, thick: wide / 150 * 0.4, fine: 0.32, swing: wide / 150 * 3.2, dim: '#d0b088', bright: '#ffd680', power: 1.2, words: { text: TITLE, x: MIDDLE, y: middle, wide: columns * unit } });
  const arm = Math.round((yoke - low + 0.7) * 16), frame = [new Actor('harpyoke:' + Math.round((wide + 2.2) * 16), MIDDLE, depth + 0.1, { y: yoke - 0.4, sink: 0, shadow: false }), ...[-1, 1].map(side => { const beam = new Actor('harparm:' + arm, MIDDLE + side * (half + (tall ? 0.72 : 0.5)), depth + 0.05, { y: low - 0.3, sink: 0, shadow: false, flip: side > 0 }); beam.u.uFlip.value = side > 0 ? 1 : 0; return beam; })]; void frame;
  const man = cast('大衛', MIDDLE + (tall ? 0.5 : 0.8), { z: 0.3, face: 'sit', scale: 1.12 }), lyre = holding(man, 'lyre', { dx: 0.5, dy: 0.5, scale: 0.6 }), warm = { k: 0.8 }; void lyre; [[MIDDLE + (tall ? 2.7 : 4.4), -0.7]].forEach(([x, z]) => fire(x, z, 0.8, 0.4, 1)); glow(MIDDLE + 1.4, 2.6, 2.4, () => warm.k, { c: '#ffb070', dist: tall ? 13 : 19, k: tall ? 9 : 15 });
  // 手指滑過去就撥到弦；沒有人撥的時候，風也會輕輕撥一下
  const cover = $('cover'), hand = { down: false, last: -1, crossed: 0, at: -9 }, sound = (item, loud) => pluck(noteOf(item, 150, 50, 14), { loud }), touch = event => { const item = harp.at(event.clientX); if (item < 0 || item === hand.last) return; const from = hand.last < 0 ? item : hand.last, step = Math.sign(item - from) || 1; for (let i = from; ; i += step) { harp.pluck(i, 0.8); if (i === item) break; } if (Math.floor(item / 9) !== Math.floor(from / 9) || hand.last < 0) sound(item, 0.7); if (hand.down) hand.crossed += Math.abs(item - from); hand.last = item; hand.at = G.time; };
  cover.onpointerdown = event => { unlock(); Object.assign(hand, { down: true, last: -1, crossed: 0 }); touch(event); }; cover.onpointermove = touch; cover.onpointerup = cover.onpointercancel = () => { hand.down = false; hand.last = -1; }; cover.onpointerleave = () => { hand.last = -1; };
  let breeze = 1.6; onUpdate(dt => { breeze -= dt; if (breeze > 0) return; breeze = 0.5 + R() * 0.9; if (G.time - hand.at > 1.5) { const item = Math.floor(R() * 150); for (let i = -2; i < 3; i++) harp.pluck(item + i, 0.5 - Math.abs(i) * 0.12); } });
  onUpdate(dt => { if (R() < dt * 7) P().emit({ x: MIDDLE + (R() - 0.5) * (tall ? 9 : 19), y: 0.9 + R() * 3, z: -2 + R() * 3, vx: 0.24, vy: 0.14, life: 3.4, size: 0.045, color: R() < 0.5 ? '#ffe0a0' : '#b8c8ff', bright: 1, sw: 0.6 }); });
  dawn(1.6); later(1, () => play('harp')); let risen = false;
  const reveal = () => { if (risen) return; risen = true; const SWEEP = 2.6; bg(harp.sweepAll(SWEEP)); let done = 0; bg(tween(SWEEP, t => { const reach = Math.min(149, Math.floor(t * 1.2 * 150)); while (done <= reach) { harp.pluck(done, 1); if (done % 10 === 0) sound(done, 0.9); done++; } }, t => t)); bg(tweenEnv(PREDAWN, 3.6)); later(0.4, () => play('light')); later(SWEEP * 0.8, () => { man.face('up'); play('bird'); setMood('psalm'); }); };
  return { reveal, strummed: () => hand.crossed > 6, enter: () => { cover.onpointermove = cover.onpointerdown = null; reveal(); return dock({ y: middle, z: depth, w: columns * unit * 1.12, h: rows * unit * (tall ? 1.5 : 2.2) }, 1.9); } };
}
