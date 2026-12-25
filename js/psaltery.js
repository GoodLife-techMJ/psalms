// 琴弦：開場的一百五十條弦（一篇詩一條），還有「細拉」的時候可以撥的十條弦
import { C, E, P, PLUG, paint } from './art.js';
import { G, T, camera, tween, view, wait } from './engine.js';
import { P2, bg, env, goal, later, onUpdate, rig, stage } from './kit.js';
import { GLYPH } from './world.js';
import { pluck } from './audio.js';

const WOOD = ['#3c2418', '#64402a', '#906440', '#c09464'], GOLD = ['#7c4c10', '#b87c1c', '#e8b83c', '#fff0a4'], flat = { noInk: 1 };
Object.assign(PLUG, {
  // 琴上面的橫木：一排弦軸
  harpyoke: width => { const W = +width || 200, H = 26, parts = [P([[0, 9], [10, 4], [W - 10, 4], [W, 9], [W - 6, 19], [6, 19]], WOOD), P([[14, 9], [W - 14, 9], [W - 14, 12], [14, 12]], GOLD, flat)]; for (let x = 18; x < W - 14; x += 7) parts.push(C(x, 1, x, 7, 1.4, 1.2, GOLD), C(x, 18, x, 23, 1, 0.8, WOOD)); return paint(W, H, parts); },
  // 琴兩邊彎彎的臂
  harparm: height => { const H = +height || 190, W = 54, line = t => [34 - Math.sin(t * Math.PI * 0.94 + 0.18) * 22 + t * 6, H * (1 - t)], parts = []; for (let i = 0; i < 70; i++) { const r = 8.6 - i * 0.05; parts.push(C(...line(i / 70), ...line((i + 1) / 70), r, r - 0.05, WOOD, { g: 1, noInk: 1 })); } for (const t of [0.1, 0.36, 0.62, 0.88]) { const [x, y] = line(t); parts.push(C(x - 7, y + 1, x + 7, y - 1, 2.4, 2.4, GOLD)); } return paint(W, H, parts); },
  // 小圖示：一把七弦琴
  lyreicon: () => paint(44, 44, [C(12, 34, 6, 18, 3, 2.4, WOOD), C(6, 18, 11, 6, 2.4, 2, WOOD), C(32, 34, 38, 18, 3, 2.4, WOOD), C(38, 18, 33, 6, 2.4, 2, WOOD), C(8, 7, 36, 7, 1.8, 1.8, GOLD), P([[9, 32], [35, 32], [32, 41], [12, 41]], WOOD), P([[13, 34], [31, 34], [31, 36], [13, 36]], GOLD, flat), ...[14, 18, 22, 26, 30].map(x => C(x, 9, x, 33, 0.6, 0.6, ['#fff0a4', '#ffffff'], flat)), E(22, 38, 3, 1.6, ['#241408', '#3c2418'], flat)]),
});

// 五聲音階，從低到高：怎麼撥都好聽
const SCALE = [0, 2, 4, 7, 9];
export const noteOf = (index, count, low = 50, steps = 15) => { const step = Math.round(index / Math.max(1, count - 1) * steps); return low + SCALE[step % 5] + 12 * Math.floor(step / 5); };

// ═════ 一排直的弦。mask：字的點陣，弦經過字的地方會亮、會變粗；.pluck(第幾條, 多用力) ═════
const STRING_VERTEX = `attribute float side,up,rest,order;attribute vec2 struck;uniform float clock,low,high,depth,thick,swing,shown;uniform vec4 box;varying float vSide,vUp,vOrder,vShake;varying vec2 vLetter;
  void main(){float since=max(0.,clock-struck.x),ring=struck.y*exp(-since*1.7)*step(.0001,since),wave=sin(up*3.14159265)+.35*sin(up*6.2831853+1.)*sin(since*31.);float x=rest+swing*ring*wave*sin(since*(44.+order*26.));
    vSide=side;vUp=up;vOrder=order;vShake=ring;float y=mix(low,high,up);vLetter=vec2((rest-box.x)/box.z,(y-box.y)/box.w);gl_Position=projectionMatrix*modelViewMatrix*vec4(x+side*thick,y,depth,1.);}`;
const STRING_FRAGMENT = `varying float vSide,vUp,vOrder,vShake;varying vec2 vLetter;uniform sampler2D mask;uniform vec2 grid;uniform vec3 dim,bright;uniform float shown,power,sweep,letters,clock,fine;
  void main(){float ink=0.;if(vLetter.x>0.&&vLetter.x<1.&&vLetter.y>0.&&vLetter.y<1.)ink=step(.5,texture2D(mask,(floor(vLetter*grid)+.5)/grid).r)*letters;float reach=smoothstep(0.,.12,sweep-vOrder);
    float wide=mix(fine,1.,ink);if(abs(vSide)>wide)discard;float shade=1.-.45*abs(vSide)/wide;vec3 thin=dim*(.5+.5*reach)*(1.+vShake*2.2),word=bright*mix(.92,power,reach)*(1.+vShake*.35+.06*sin(clock*1.7+vOrder*9.));
    float edge=smoothstep(0.,.03,vUp)*smoothstep(1.,.97,vUp),a=shown*mix(min(1.,.34+.3*reach+vShake),1.,ink)*edge;if(a<.02)discard;gl_FragColor=vec4(mix(thin,word,ink)*shade,a);}`;
export function strings({ count = 10, centre = 10.4, wide = 9, low = 0.8, high = 12, z = -6, thick = 0.05, fine = 0.4, swing = 0.12, dim = '#c8a878', bright = '#ffd890', power = 1.3, shown = 1, words = null, order = 4 } = {}) {
  const ROWS = 26, side = [], up = [], rest = [], place = [], struck = [], index = [], homes = []; for (let i = 0; i < count; i++) { const x = centre + ((i + 0.5) / count - 0.5) * wide; homes.push(x); for (let row = 0; row <= ROWS; row++) for (const edge of [-1, 1]) { side.push(edge); up.push(row / ROWS); rest.push(x); place.push(i / Math.max(1, count - 1)); struck.push(-99, 0); } const first = i * (ROWS + 1) * 2; for (let row = 0; row < ROWS; row++) { const at = first + row * 2; index.push(at, at + 1, at + 2, at + 1, at + 3, at + 2); } }
  const geometry = new T.BufferGeometry(), points = side.length; geometry.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(points * 3), 3)); for (const [name, data] of [['side', side], ['up', up], ['rest', rest], ['order', place]]) geometry.setAttribute(name, new T.Float32BufferAttribute(data, 1)); const hits = new T.Float32BufferAttribute(struck, 2); hits.setUsage(T.DynamicDrawUsage); geometry.setAttribute('struck', hits); geometry.setIndex(index);
  const letter = words ? wordMask(words.text) : { texture: blank(), columns: 1, rows: 1 }, box = words ? new T.Vector4(words.x - words.wide / 2, words.y - words.wide * letter.rows / letter.columns / 2, words.wide, words.wide * letter.rows / letter.columns) : new T.Vector4(0, 0, 1, 1);
  const uniforms = { clock: { value: 0 }, low: { value: low }, high: { value: high }, depth: { value: z }, thick: { value: thick }, fine: { value: fine }, swing: { value: swing }, shown: { value: shown }, box: { value: box }, mask: { value: letter.texture }, grid: { value: new T.Vector2(letter.columns, letter.rows) }, dim: { value: new T.Color(dim) }, bright: { value: new T.Color(bright) }, power: { value: power }, sweep: { value: 0 }, letters: { value: words ? 1 : 0 } };
  const mesh = new T.Mesh(geometry, new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, side: T.DoubleSide, vertexShader: STRING_VERTEX, fragmentShader: STRING_FRAGMENT })); mesh.frustumCulled = false; mesh.renderOrder = order; stage.add(mesh); const off = onUpdate(dt => { uniforms.clock.value += dt; });
  const V = new T.Vector3(), strike = (item, strength = 1) => { const first = item * (ROWS + 1) * 2, now = uniforms.clock.value; for (let i = first; i < first + (ROWS + 1) * 2; i++) hits.setXY(i, now, strength); hits.needsUpdate = true; };
  return { mesh, uniforms, homes, count, pluck: (item, strength = 1) => { if (item >= 0 && item < count) strike(item, strength); },
    // 畫面上的橫座標（像素）→ 第幾條弦
    at(px) { const across = item => V.set(homes[item], (low + high) / 2, z).project(camera).x, left = across(0), right = across(count - 1), item = Math.round((px / view.w * 2 - 1 - left) / (right - left || 1) * (count - 1)); return item >= 0 && item < count ? item : -1; },
    show(value, seconds = 1) { const from = uniforms.shown.value; return tween(seconds, t => { uniforms.shown.value = from + (value - from) * t; }); },
    sweepAll(seconds = 2) { const from = uniforms.sweep.value; return tween(seconds, t => { uniforms.sweep.value = from + (1.2 - from) * t; }, t => t); },
    remove() { off(); stage.remove(mesh); geometry.dispose(); mesh.material.dispose(); } };
}
const blank = () => { const texture = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); texture.needsUpdate = true; return texture; };
// 幾個字排成一張點陣圖（字和字中間空兩格）
export function wordMask(text, gap = 2) { const glyphs = [...text].map(char => GLYPH[char]), columns = glyphs.reduce((sum, glyph) => sum + glyph[0].length, 0) + gap * (glyphs.length - 1), rows = Math.max(...glyphs.map(glyph => glyph.length)), data = new Uint8Array(columns * rows * 4); let left = 0; for (const glyph of glyphs) { glyph.forEach((line, j) => [...line].forEach((dot, i) => { if (dot === '#') data[((rows - 1 - j - Math.floor((rows - glyph.length) / 2)) * columns + left + i) * 4] = 255; })); left += glyph[0].length + gap; } const texture = new T.DataTexture(data, columns, rows); texture.magFilter = texture.minFilter = T.NearestFilter; texture.needsUpdate = true; return { texture, columns, rows }; }

// ═════ 細拉：停一停。十條光的弦從地上升到天上，點一下、滑過去，就會響；不撥也會自己彈完 ═════
const REST_TUNES = [[0, 4, 6, 9, 7, 5, 3], [2, 5, 7, 8, 6, 4, 1], [9, 7, 5, 6, 3, 2, 0], [1, 3, 5, 7, 9, 6, 4]]; let restCount = 0;
export async function selah({ seconds = 5.2 } = {}) {
  const phone = P2(), bright = env.hemiI > 1.12 && env.stars < 0.3, harp = strings({ count: 10, centre: rig.x, wide: phone ? 12.6 : 18, low: 0.7, high: phone ? 15 : 12, z: -3.5, thick: phone ? 0.06 : 0.075, fine: 0.6, swing: phone ? 0.22 : 0.3, dim: bright ? '#a85c1c' : '#ffd894', shown: 0, order: 4 }), tune = REST_TUNES[restCount++ % REST_TUNES.length], touched = { at: -99, on: false, last: -1 }, began = G.time;
  harp.uniforms.sweep.value = 2; const ring = (item, loud = 1) => { if (item < 0) return; harp.pluck(item, 0.5 + loud * 0.5); pluck(noteOf(item, 10, 57, 9), { loud }); };
  const pad = Object.assign(document.createElement('div'), { id: 'selah' }); pad.setAttribute('aria-label', '撥一撥琴弦'); document.body.append(pad); goal('停一停，撥一撥琴弦');
  const hit = event => { const item = harp.at(event.clientX); if (item === touched.last || item < 0) return; touched.last = item; touched.at = G.time; ring(item); };
  pad.addEventListener('pointerdown', event => { touched.on = true; touched.last = -1; pad.setPointerCapture?.(event.pointerId); hit(event); }); pad.addEventListener('pointermove', event => { if (touched.on || event.pointerType === 'mouse' && event.buttons) hit(event); }); for (const kind of ['pointerup', 'pointercancel']) pad.addEventListener(kind, () => { touched.on = false; touched.last = -1; });
  const typed = event => { const item = /^[0-9]$/.test(event.key) ? (+event.key + 9) % 10 : event.key === ' ' ? Math.floor(Math.random() * 10) : -1; if (item >= 0) { touched.at = G.time; ring(item); } }; addEventListener('keydown', typed);
  const tidy = () => { pad.remove(); removeEventListener('keydown', typed); goal(''); };
  try {
    bg(harp.show(0.95, 0.9)); tune.forEach((item, index) => later(0.5 + index * 0.46, () => { if (G.time - touched.at > 1.2) ring(item, 0.62); }));
    await wait(seconds); while (G.time - touched.at < 1.6 && G.time - began < 13) await wait(0.2); goal(''); await harp.show(0, 0.9);
  } finally { tidy(); harp.remove(); }
}
