// Ghép ngân hàng câu hỏi vào app, ra một file HTML duy nhất. Chạy: node src/build.js
const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
execFileSync(process.execPath, [path.join(__dirname, 'check.js')], { stdio: 'inherit' });
const data = fs.readFileSync(path.join(__dirname, 'data.js'), 'utf8');
const tpl = fs.readFileSync(path.join(__dirname, 'app.html'), 'utf8');
const out = tpl.replace('/*__DATA__*/', () => data.replace(/<\/script/gi, '<\\/script'));
if (/(src|href)\s*=\s*["']https?:/i.test(out)) throw new Error('Có tài nguyên tải từ mạng');
const dest = path.join(__dirname, '..', 'luyen-thi-tieng-anh-lop3-hk1.html');
fs.writeFileSync(dest, out);
console.log('Đã xuất', dest, Math.round(out.length / 1024) + ' KB');
