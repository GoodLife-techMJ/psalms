// 歷代志上的人物表：叫名字就請他上場。每個人有固定的樣子和衣服顏色
// 人物的長相在 cast.js，衣服的顏色在這裡的 ROLES
import { Actor, P, R, above, bg, carry, glint, later, onUpdate, people, play, presence, talk, tween, vanish, wait } from './kit.js';
import { nameTag, showName } from './troupe.js';

const ROLES = {
  年老的大衛: ['davidold', 'azure'], 拔示巴: ['bathsheba', 'teal'], 亞比煞: ['abishag', 'rose'], 亞多尼雅: ['adonijah', 'crimson'], 少年所羅門: ['solomonboy', 'azure'], 所羅門: ['solomon', 'purple'],
  年老的所羅門: ['solomonold', 'purple'], 王子: ['prince', 'teal'], 法老的女兒: ['princess', 'linen'], 約押: ['joab', 'armour'], 比拿雅: ['benaiah', 'iron'], 示每: ['shimei', 'dim'],
  拿單: ['nathan', 'wool'], 撒督: ['zadok', 'linen'], 亞比亞他: ['abiathar', 'linen'], 祭司約拿單: ['jonathanson', 'wool'], 書記: ['scribe', 'sky'], 亞多尼蘭: ['adoniram', 'clay'],
  這婦人: ['motherone', 'rose'], 那婦人: ['mothertwo', 'plum'], 希蘭: ['hiram', 'teal'], 戶蘭: ['huram', 'clay'], 石匠: ['mason', 'ash'], 伐木的人: ['cutter', 'moss'],
  示巴女王: ['sheba', 'coloured'], 法老: ['pharaoh', 'linen'], 哈達: ['hadad', 'crimson'], 利遜: ['rezon', 'plum'], 船家: ['sailor', 'teal'], 耶羅波安: ['jeroboam', 'ochre'],
  耶羅波安王: ['jeroboamking', 'ochre'], 亞希雅: ['ahijah', 'sky'], 年老的亞希雅: ['ahijah', 'wool'], 羅波安: ['rehoboam', 'purple'], 老年人: ['judge', 'wool'], 少年人: ['youth', 'crimson'],
  示瑪雅: ['shemaiah', 'moss'], 神人: ['manofgod', 'wool'], 老先知: ['oldprophet', 'ash'], 耶羅波安的妻: ['jeroboamwife', 'dim'], 亞比雅: ['boyking', 'sky'], 亞比央: ['rehoboam', 'plum'],
  亞撒: ['asa', 'azure'], 瑪迦: ['maacah', 'plum'], 巴沙: ['baasha', 'crimson'], 拿答: ['nadab', 'moss'], 先知耶戶: ['jehu', 'wool'], 以拉: ['nadab', 'clay'],
  心利: ['zimri', 'armour'], 暗利: ['omri', 'iron'], 撒瑪: ['shemer', 'ochre'], 亞哈: ['ahab', 'crimson'], 耶洗別: ['jezebel', 'purple'], 以利亞: ['elijah', 'camelhair'],
  以利沙: ['elisha', 'ochre'], 寡婦: ['widow', 'dim'], 寡婦的兒子: ['son', 'dim'], 俄巴底: ['obadiah', 'sky'], 僕人: ['servant', 'ash'], 便哈達: ['benhadad', 'plum'],
  先知: ['prophetb', 'wool'], 先知的門徒: ['prophetb', 'moss'], 拿伯: ['naboth', 'moss'], 匪徒: ['scoundrel', 'ash'], 米該雅: ['micaiah', 'wool'], 西底家: ['zedekiah', 'ochre'],
  約沙法: ['jehoshaphat', 'azure'], 亞哈謝: ['ahaziah', 'crimson'], 報信的人: ['messenger', 'ash'], 使女: ['maid', 'rose'], 祭司: ['priest', 'linen'], 長老: ['judge', 'wool'],
  年老的以利沙: ['elishaold', 'ochre'], 基哈西: ['gehazi', 'sky'], 先知門徒: ['prophetb', 'moss'], 少年先知: ['prophetc', 'wool'], 大兒子: ['son', 'ochre'], 小兒子: ['son', 'moss'],
  書念婦人: ['shunammite', 'teal'], 丈夫: ['husband', 'clay'], 孩子: ['son', 'sky'], 以賽亞: ['isaiah', 'wool'], 戶勒大: ['huldah', 'teal'], 彈琴的: ['harpist', 'sun'],
  長大痲瘋的: ['leper', 'dim'], 北國的亞哈謝: ['ahaziah', 'crimson'], 以色列王約蘭: ['joram', 'crimson'], 耶戶: ['jehu', 'armour'], 耶戶王: ['jehuking', 'armour'], 約拿達: ['jehonadab', 'camelhair'],
  約哈斯: ['northkingb', 'clay'], 以色列王約阿施: ['northking', 'crimson'], 撒迦利雅: ['northking', 'moss'], 沙龍: ['northkingc', 'ash'], 米拿現: ['northkingb', 'iron'], 比加轄: ['northking', 'sky'],
  比加: ['northkingc', 'armour'], 何細亞: ['hoshea', 'ochre'], 軍長: ['officer', 'armour'], 五十夫長: ['officer', 'iron'], 猶大王約蘭: ['jehoram', 'purple'], 猶大王亞哈謝: ['southahaziah', 'azure'],
  亞他利雅: ['athaliah', 'crimson'], 約示巴: ['jehosheba', 'teal'], 乳母: ['nurse', 'plum'], 耶何耶大: ['jehoiada', 'linen'], 小約阿施: ['joash', 'azure'], 約阿施: ['joashking', 'azure'],
  亞瑪謝: ['amaziah', 'purple'], 亞撒利雅: ['uzziah', 'azure'], 約坦: ['jotham', 'teal'], 亞哈斯: ['ahaz', 'plum'], 烏利亞: ['urijah', 'linen'], 希西家: ['hezekiah', 'azure'],
  以利亞敬: ['eliakim', 'ochre'], 舍伯那: ['scribe', 'sky'], 約亞: ['recorder', 'plum'], 瑪拿西: ['manasseh', 'crimson'], 亞們: ['amon', 'crimson'], 小約西亞: ['josiahboy', 'azure'],
  約西亞: ['josiah', 'azure'], 希勒家: ['hilkiah', 'linen'], 沙番: ['shaphan', 'sky'], 猶大王約哈斯: ['lastkingb', 'clay'], 約雅敬: ['lastking', 'crimson'], 約雅斤: ['lastkingb', 'plum'],
  基大利: ['gedaliah', 'moss'], 以實瑪利: ['officer', 'dim'], 米沙: ['mesha', 'crimson'], 以東王: ['edomking', 'clay'], 乃縵: ['naaman', 'armour'], 小女子: ['littlemaid', 'sky'],
  乃縵的妻: ['naamanwife', 'purple'], 亞蘭王: ['benhadad', 'plum'], 年老的便哈達: ['benhadadold', 'plum'], 哈薛: ['hazael', 'purple'], 哈薛王: ['hazaelking', 'purple'], 亞述王: ['assyrianking', 'crimson'],
  約伯: ['job', 'sack'], 從前的約伯: ['jobrich', 'purple'], 年老的約伯: ['jobold', 'azure'], 約伯的妻子: ['jobwife', 'dim'], 以利法: ['eliphaz', 'crimson'], 比勒達: ['bildad', 'teal'], 瑣法: ['zophar', 'ochre'], 以利戶: ['elihu', 'azure'], 耶米瑪: ['jemimah', 'rose'], 基洗亞: ['keziah', 'sun'], '基連‧哈樸': ['keren', 'lilac'],
  以斯帖: ['esther', 'rose'], 術士: ['counsellor', 'plum'], 王后以斯帖: ['estherqueen', 'turquoise'], 瓦實提: ['vashti', 'purple'], 末底改: ['mordecai', 'wool'], 尊貴的末底改: ['mordecai', 'azure'], 哈曼: ['haman', 'crimson'], 細利斯: ['zeresh', 'plum'], 亞哈隨魯: ['xerxes', 'purple'], 希該: ['eunuch', 'lilac'], 哈他革: ['eunuchb', 'teal'], 哈波拿: ['eunuch', 'saffron'], 米母干: ['counsellor', 'coloured'], 驛卒: ['courier', 'saffron'],
  尼希米: ['nehemiah', 'azure'], 哈拿尼: ['hanani', 'ochre'], 參巴拉: ['sanballat', 'crimson'], 多比雅: ['tobiah', 'plum'], 基善: ['geshem', 'camelhair'], 以利亞實: ['eliashib', 'linen'], 王后: ['queen', 'purple'], 閉門的示瑪雅: ['shemaiahs', 'moss'],
  以斯拉: ['ezra', 'wool'], 省長: ['sheshbazzar', 'purple'], 所羅巴伯: ['zerubbabel', 'azure'], 耶書亞: ['jeshua', 'linen'], 哈該: ['haggai', 'clay'], 撒迦利亞先知: ['zechariahp', 'moss'], 設巴薩: ['sheshbazzar', 'purple'], 達乃: ['tattenai', 'plum'], 利宏: ['rehum', 'crimson'], 米提利達: ['mithredath', 'turquoise'], 示迦尼: ['shecaniah', 'sky'], 大利烏: ['darius', 'purple'], 亞達薛西: ['artaxerxes', 'crimson'], 波斯人: ['persian', 'saffron'], 謀士: ['counsellor', 'turquoise'],
  耶利米: ['jeremiah', 'sack'], 古列: ['cyrus', 'coloured'],
  拉伯沙基: ['rabshakeh', 'purple'], 巴比倫王: ['nebuchadnezzar', 'azure'], 巴比倫的使者: ['envoy', 'coloured'], 以未米羅達: ['evil', 'azure'], 護衛長: ['babylonian', 'iron'], 法老尼哥: ['pharaoh', 'linen'],
  大衛: ['david', 'azure'], 大衛王: ['davidking', 'azure'], 牧童大衛: ['davidboy', 'ochre'], 逃難的大衛: ['davidgrey', 'sack'], 米甲: ['michal', 'sun'], 亞比該: ['abigail', 'lilac'],
  亞希暖: ['ahinoam', 'plum'], 暗嫩: ['amnon', 'clay'], 押沙龍: ['absalom', 'crimson'], 他瑪: ['tamar2', 'coloured'], 亞比篩: ['abishai', 'moss'], 亞撒黑: ['asahel', 'teal'],
  押尼珥: ['abner', 'ash'], 亞瑪撒: ['amasa', 'clay'], 以太: ['ittai', 'teal'], 以利亞撒: ['eleazar', 'clay'], 沙瑪: ['shammah2', 'moss'], 掃羅王: ['saulking', 'purple'],
  約拿單: ['jonathan', 'sky'], 伊施波設: ['ishbosheth', 'plum'], 巴拿: ['baanah', 'dim'], 利甲: ['rechab', 'ash'], 小米非波設: ['mephiboy', 'sky'], 米非波設: ['mephibosheth', 'sky'],
  洗巴: ['ziba', 'ochre'], 瑪吉: ['machir', 'moss'], 利斯巴: ['rizpah', 'sack'], 迦得: ['gadseer', 'moss'], 亞希瑪斯: ['ahimaaz', 'linen'], 亞希多弗: ['ahithophel', 'plum'],
  戶篩: ['hushai', 'ochre'], 哈嫩: ['hanun', 'lilac'], 約蘭: ['joram', 'sun'], 基遍人: ['gibeonite', 'dim'], 亞勞拿: ['araunah', 'ochre'], 古示人: ['cushite', 'sun'],
  俄別以東: ['obed', 'moss'], 亞瑪力人: ['amalekite', 'dim'], 提哥亞婦人: ['tekoa', 'sack'], 聰明婦人: ['abelwoman', 'moss'], 井邊的婦人: ['wellwoman', 'rose'], 巴西萊: ['barzillai', 'wool'],
  金罕: ['chimham', 'moss'], 朔比: ['shobi', 'lilac'], 示巴: ['sheba', 'dim'], 烏撒: ['uzzah', 'wool'], 亞希約: ['ahio', 'linen'], 亞當: ['adam', 'dim'],
  雅朔班: ['benaiah', 'armour'], 寧錄: ['nimrod', 'iron'], 挪亞: ['noah', 'clay'], 亞伯拉罕: ['abraham', 'wool'], 雅比斯: ['jabez', 'moss'], 雅比斯的母親: ['jabezmother', 'plum'],
  撒母耳: ['samuelold', 'wool'], 希幔: ['heman', 'linen'], 亞薩: ['asaph', 'sky'], 以探: ['ethan', 'moss'], 耶杜頓: ['ethan', 'moss'], 基拿尼雅: ['chenaniah', 'linen'],
  守門的: ['gatekeeper', 'ochre'], 利未人: ['levite', 'linen'], 以法蓮: ['ephraimfather', 'dim'], 舍伊拉: ['sheerah', 'rose'], 所羅巴伯: ['zerubbabel', 'ochre'], 阿珥楠: ['araunah', 'ochre'],
  示羅密: ['treasurer', 'teal'], 窯匠: ['potterman', 'clay'],
};
// 同一個人在畫面上的名牌
const LABELS = {
  年老的大衛: '大衛', 少年所羅門: '所羅門', 年老的所羅門: '所羅門', 祭司約拿單: '約拿單', 耶羅波安王: '耶羅波安', 年老的亞希雅: '亞希雅', 先知耶戶: '耶戶', 便哈達: '便‧哈達',
  年老的以利沙: '以利沙', 北國的亞哈謝: '亞哈謝', 以色列王約蘭: '約蘭', 耶戶王: '耶戶', 以色列王約阿施: '約阿施', 猶大王約蘭: '約蘭', 猶大王亞哈謝: '亞哈謝', 小約阿施: '約阿施',
  撒迦利亞先知: '撒迦利亞', 從前的約伯: '約伯', 年老的約伯: '約伯', 約伯的妻子: '妻子', 王后以斯帖: '以斯帖', 尊貴的末底改: '末底改', 閉門的示瑪雅: '示瑪雅', 小約西亞: '約西亞', 猶大王約哈斯: '約哈斯', 年老的便哈達: '便‧哈達', 哈薛王: '哈薛', 以未米羅達: '以未‧米羅達', 大衛王: '大衛', 牧童大衛: '大衛', 逃難的大衛: '大衛',
  掃羅王: '掃羅', 小米非波設: '米非波設', 俄別以東: '俄別‧以東', 提哥亞婦人: '提哥亞的婦人', 井邊的婦人: '婦人', 雅比斯的母親: '母親', 守門的: '守門的人',
};
export function cast(name, x, { z = -1.1, face = 'side', flip = false, garb, scale = 1, speed = 2.2, label = LABELS[name] || name, height = 2.35, hidden = false } = {}) {
  const [kind, cloth] = ROLES[name] || ['man', 'ochre'], person = people([[kind, x, z, garb || cloth, scale]], { sp: speed, ...(hidden ? { birth: 0.001 } : {}) })[0]; person.face(face, flip);
  person.tag = talk(label, above(person.p, height * scale)); person.named = (seconds = 2.8) => { showName(person.tag, seconds); return person; }; person.appear = (seconds = 1) => bg(person.a.birth(seconds)); person.leave = (seconds = 1) => bg(vanish(person, seconds)); return person;
}
// 換一個樣子（剪了頭髮、換了衣服）
export function recast(person, name) { const [kind, garb] = ROLES[name]; person.kind = kind; person.garb = garb; person.look(person.d || 'down', person.a.flip); return person; }
// 耶和華說話的光：.pulse() 亮一下
export function heaven(x, { z = -3, width = 0.46, rest = 0.55, lamp = 7 } = {}) { const light = presence(x, z, width, lamp); bg(light.to(rest, 1.6)); light.pulse = (peak = 1.6) => { play('light'); bg(light.to(peak, 0.9).then(() => light.to(rest + 0.2, 1.8))); }; return light; }
export const sparkle = (target, colour = '#ffe2a0', amount = 18, up = 1.4) => { const spot = target.p || target; glint(spot.x, spot.y + up, spot.z + 0.2, colour, amount); };
export const holding = (person, art, { dx = 0.4, dy = 0.1, scale = 0.8, ...rest } = {}) => carry(art, person, dx, dy, { scale, sink: 0, ...rest });
// 一排人依次做一件事
export const oneByOne = (group, gap, action) => group.forEach((person, index) => later(index * gap, () => action(person, index)));
export const exit = (group, distance, { speed, gap = 0.08 } = {}) => oneByOne(group, gap, person => { if (speed) person.sp = speed; person.rest = ['side', distance < 0]; bg(person.go(person.p.x + distance, person.p.z)); });
export const nod = (thing, angle, seconds = 0.8) => { const from = thing.mesh.rotation.z; return bg(tween(seconds, t => { thing.mesh.rotation.z = from + (angle - from) * t; })); };
export { wait, Actor, P, R };

// 在人或東西頭上亮出名字
export const callOut = (person, name, seconds = 2.6, height = 2.35) => showName(nameTag(person, name, height), seconds);
