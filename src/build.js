// Ghép ngân hàng câu hỏi vào app, ra một file HTML duy nhất. Chạy: node src/build.js
const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
execFileSync(process.execPath, [path.join(__dirname, 'check.js')], { stdio: 'inherit' });
const data = fs.readFileSync(path.join(__dirname, 'data.js'), 'utf8');
const tpl = fs.readFileSync(path.join(__dirname, 'app.html'), 'utf8');
// Ảnh lấy từ đề cương PDF, nhúng thẳng vào file (không tải từ mạng). Tên file -> emoji được thay.
const IMAGES = {
  'telescope.png':'🔭', 'rocket.png':'🚀', 'shed.png':'🛖', 'button.png':'🔘', 'machine.png':'⚙️', 'handle.png':'🕹️', 'space.png':'🌌',
  'professor.png':'🧑‍🏫', 'astronaut.png':'🧑‍🚀', 'large.png':'🐘', 'surprised.png':'😲', 'claws.png':'🐾', 'tail.png':'🐒', 'neck.png':'🦒',
  'horns.png':'🐂', 'wings.png':'🦋', 'fur.png':'🐻', 'breathe-fire.png':'🐉🔥', 'fierce.png':'😠', 'huge.png':'🦕', 'friendly.png':'🤗',
  'beautiful.png':'🌸', 'scary.png':'👻', 'wise.png':'🦉'
};
// Emoji nào đã dùng trong đề mà chưa có ảnh thì báo lỗi
const usedEmoji = new Set((data.match(/[\u{1F300}-\u{1FAFF}☀-➿][\u{1F300}-\u{1FAFF}☀-➿️‍]*/gu) || []));
const missing = [...usedEmoji].filter(e => !Object.values(IMAGES).includes(e));
if (missing.length) throw new Error('Emoji chưa có ảnh: ' + missing.join(' '));
const imgs = {};
for (const [f, e] of Object.entries(IMAGES)) imgs[e] = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, 'images', f)).toString('base64');
const out = tpl.replace('/*__DATA__*/', () => data.replace(/<\/script/gi, '<\\/script'))
  .replace('/*__IMAGES__*/', () => 'const PIC_IMG = ' + JSON.stringify(imgs) + ';');
if (/(src|href)\s*=\s*["']https?:/i.test(out)) throw new Error('Có tài nguyên tải từ mạng');
const dest = path.join(__dirname, '..', 'luyen-thi-tieng-anh-lop3-hk1.html');
fs.writeFileSync(dest, out);
console.log('Đã xuất', dest, Math.round(out.length / 1024) + ' KB');
