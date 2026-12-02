// Kiểm tra ngân hàng câu hỏi theo checklist. Chạy: node src/check.js
const B = require('./data.js');
let errors = [], warns = [];

const FOCUS = ['professor','shed','telescope','strange','button','machine','large','space','pull','push','handle','astronaut','rocket','break','broke','surprised',
  'claws','eyebrows','eyelashes','tail','neck','horns','wings','fur','breathe fire','fierce','giant','huge','friendly','beautiful','scary','wise','bought','was','were'];
const EMOJI = {'🔭':'telescope','🚀':'rocket','🛖':'shed','🔘':'button','⚙️':'machine','🕹️':'handle','🌌':'space','🧑‍🏫':'professor','🧑‍🚀':'astronaut','🐘':'large','😲':'surprised',
  '🐾':'claws','🐒':'tail','🦒':'neck','🐂':'horns','🦋':'wings','🐻':'fur','🐉🔥':'breathe fire','😠':'fierce','🦕':'huge','🤗':'friendly','🌸':'beautiful','👻':'scary','🦉':'wise'};

// Từ trong đề cương (Vocabulary + Grammar) và từ chức năng cơ bản
const ALLOWED = new Set((`
professor shed telescope strange button machine large space pull push handle astronaut rocket break broke surprised
claws eyebrows eyelashes tail neck horns wings fur breathe fire fierce giant huge friendly beautiful scary wise bought buy was were am is are
inkspot chinese dragon dragons university building outside house store keep keeps things thing round part parts press pressed moving help people task big everywhere earth planets moons moon stars star
move closer away person goes get use separate two more yesterday pencil feel happens happen happened expect animal animals body sharp nails paws paw row hair face above eyes eye eyelids grows grow long sticks out back joins head hard pointy some birds bats fly blow mouth
dangerous wants want wanted fight kind safe around looks look looked very nice makes make made scared knows know knew right do past
dad bike tools garden elephant planets noise heard hear didn't what it billy toy car giraffe bull butterfly cat monkey bear thick brown warm grandpa lot always ghost story stories flowers flower opposite
mum kite children park hungry
eat shout strong short sleep happy sing pencil fast tree doctor dog school weak see girl cat pizza pizzas teacher climb run drink small yellow slow word words noun verb adjective
jump jumped pushed pulled turn turned looked press belong belonged return returned ran ate saw wrote flew met said went threw woke wake up stood swam found thought throw write meet say go swim find think stand
horse over fence letter late helpful
like likes liked football basketball badminton tennis broccoli carrots hate blue pink eraser ruler got can can't swim
name khoi where live halloween mike love are there asked go shouted it's time play dan ben book birthday boy girl
red green
a an the and but or i you he she it we they my your his her its their our me him them us this that these those there here
in on at to of with from for by into through after before then now first end not no yes don't doesn't didn't isn't wasn't
has have had does did do done be been being will would could
what where who when which how why many much
one two three ten seven
very too also only just all both every each other others
please oh bang watch out look let's
`).split(/\s+/).filter(Boolean));
// Từ chức năng / từ cơ bản bổ sung (cấp tiểu học), cần phụ huynh nắm
const BASIC_EXTRA = new Set(['new','old','today','night','morning','day','saturday','dark','sky','ball','box','opened','touch','need','body','bodies','sad','show','helps','finds','friends','tell','china','children','word','class','underlined','sentence','correct','choose','listen','matches','picture','mean','means','meaning','same','colour','group','tense','regular','irregular','ends','verbs','mark','goes','describe','describes','describing','true','pizza','pizzas','went','keep','keeps','start','started','starts','will','window','again','sweet','away','far','near','door','windows','everyone','nothing','many','other','like','not','after','came','cannot','looks','talk','hi','go','fly','flies','see','sees','find','swim','sing','eat','eats','breathed','breathing','worked','works','pushes','pulls','buys','buyed','breaked','breaks','seed','writed','writes','runned','runs','flied','flys','thinked','thinks','waked','eated','fight','scared','song','looked','question','exclamation','comma','speech','marks','name','yes','no','who','want','wants','wanted','mai','lan','kim','red','blue','green','first','end','now','then','her','she','learn','expect','ghosts','lives','are','there','mum','dad','ben','dan','billy','khoi','mike','inkspot','professor','ten','seven','pizza','three','monkey','bird','fence','letter','story','stories','kite','hungry','book','car','house','zoo','something','ed','about']);

const tokens = s => (s||'').toLowerCase().replace(/[’]/g,"'").match(/[a-z]+(?:'[a-z]+)?/g) || [];

const all = []; // {id, set, part, type, unit, texts[], correct}
for (const [i,q] of B.questions.entries()) {
  all.push({id:`s${q.s}-${q.p}-${i}`, s:q.s, p:q.p, t:q.t, u:q.u, q, texts:[q.q,q.say,...q.o.filter(o=>!EMOJI[o])], correct:q.o[0]});
}
for (const [i,ps] of B.passages.entries()) {
  for (const [j,q] of ps.qs.entries()) all.push({id:`s${ps.s}-R-${i}-${j}`, s:ps.s, p:'R', t:'read', u:ps.u, q, texts:[q.q,...q.o], correct:q.o[0], passage:ps.text});
}

// 1. Số câu từng bộ
for (let s=1;s<=10;s++){
  const L = all.filter(x=>x.s===s&&x.p==='L').length, V = all.filter(x=>x.s===s&&x.p==='V').length, R = all.filter(x=>x.s===s&&x.p==='R').length;
  const P = B.passages.filter(p=>p.s===s).length;
  if (L!==6||V!==8||R!==6||P!==2) errors.push(`Bộ ${s}: Nghe ${L}, TV-NP ${V}, Đọc ${R} (${P} đoạn)`);
}
// 2. Phương án: 2-3 lựa chọn, không trùng, có giải thích ≤2 câu
for (const x of all){
  const o = x.q.o;
  if (o.length<2||o.length>3) errors.push(`${x.id}: ${o.length} lựa chọn`);
  if (new Set(o.map(v=>x.t==='punct'?v:v.toLowerCase())).size!==o.length) errors.push(`${x.id}: lựa chọn trùng`);
  if (!x.q.ex) errors.push(`${x.id}: thiếu giải thích`);
  else { const n = x.q.ex.replace(/"[^"]*"/g,'""').split(/[.!?](?=\s|$)/).filter(t=>t.trim()).length; if (n>2) errors.push(`${x.id}: giải thích ${n} câu`); }
  if (x.p==='L' && !x.q.say) errors.push(`${x.id}: thiếu lời đọc`);
  if (x.t==='pic' && !o.every(v=>EMOJI[v])) errors.push(`${x.id}: lựa chọn tranh không phải emoji đã biết`);
  if (x.t==='pic') { // lời đọc phải chứa đúng từ của tranh đúng, không chứa từ của tranh nhiễu
    const said = x.q.say.toLowerCase();
    const w0 = EMOJI[o[0]]; if (!said.includes(w0.split(' ')[0]) && !(w0==='huge'&&said.includes('giant'))) errors.push(`${x.id}: lời đọc không chứa "${w0}"`);
    if (!x.q.q) for (const d of o.slice(1)) if (said.includes(EMOJI[d])) errors.push(`${x.id}: lời đọc chứa cả từ nhiễu "${EMOJI[d]}"`);
  }
  // Lời đọc không được lộ trên câu hỏi
  if (x.q.say && x.q.q && x.q.q.toLowerCase().includes(x.q.say.toLowerCase())) errors.push(`${x.id}: câu hỏi lộ lời đọc`);
}
// 3. Không trùng câu giữa các bộ
const seen = new Map();
for (const x of all){
  const key = [x.q.q||'', x.q.say||'', x.q.pic||'', x.passage||'', x.q.o.join('|')].join('#').toLowerCase();
  if (seen.has(key)) errors.push(`Trùng câu: ${x.id} và ${seen.get(key)}`); else seen.set(key,x.id);
}
// 4. Từ trọng tâm xuất hiện ≥2 lần ở ≥2 dạng câu
const cov = {};
for (const w of FOCUS) cov[w] = {n:0, types:new Set()};
for (const x of all){
  const txt = ' '+[...x.texts, x.passage||'', ...x.q.o.map(v=>EMOJI[v]||'')].join(' ').toLowerCase().replace(/[^a-z' ]/g,' ')+' ';
  for (const w of FOCUS){ if (txt.includes(' '+w+' ')) { cov[w].n++; cov[w].types.add(x.t); } }
}
const covLines = [];
for (const w of FOCUS){ const c=cov[w]; covLines.push(`${w}: ${c.n} lần, ${c.types.size} dạng`); if (c.n<2||c.types.size<2) errors.push(`Từ "${w}" chỉ ${c.n} lần / ${c.types.size} dạng`); }
// 5. Từ ngoài danh sách
const unknown = {};
for (const x of all){
  for (const s of [...x.texts, x.passage||'']) for (const t of tokens(s)){
    const base = t.replace(/'s$/,'');
    if (ALLOWED.has(t)||ALLOWED.has(base)||BASIC_EXTRA.has(t)||BASIC_EXTRA.has(base)) continue;
    if (base.endsWith('s') && (ALLOWED.has(base.slice(0,-1))||BASIC_EXTRA.has(base.slice(0,-1)))) continue;
    (unknown[base] = unknown[base]||new Set()).add(x.id.split('-')[0]);
  }
}
// 6. Phân bố vị trí đáp án không áp dụng (app tự xáo). Thống kê dạng V theo bộ
const byType = {}; for (const x of all.filter(x=>x.p==='V')) byType[x.t]=(byType[x.t]||0)+1;

console.log('Tổng câu:', all.length, '| Đoạn đọc:', B.passages.length);
console.log('Dạng TV-NP:', JSON.stringify(byType));
console.log('Phủ từ trọng tâm:\n  ' + covLines.join('\n  '));
console.log('Từ ngoài danh sách (cần duyệt):', Object.keys(unknown).length ? Object.entries(unknown).map(([k,v])=>`${k}(${[...v].join(',')})`).join(', ') : 'không có');
if (errors.length){ console.log('\nLỖI ('+errors.length+'):\n  '+errors.join('\n  ')); process.exit(1); }
console.log('\nKhông có lỗi.');
