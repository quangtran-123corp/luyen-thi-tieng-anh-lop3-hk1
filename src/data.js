// Ngân hàng câu hỏi: 10 bộ x 20 câu. Đáp án đúng luôn là o[0]; app tự xáo khi hiển thị.
// p: L = Nghe, V = Từ vựng và ngữ pháp, R = Đọc hiểu. u: U1, U2, G (Ngữ pháp).
// t: pic (nghe chọn tranh), sent (nghe câu), vpic, def, fill, class, past, conj, punct, read.
// say: lời đọc phần Nghe (không bao giờ hiện cho bé). _từ_ = gạch chân.
const QUESTION_BANK = {
  questions: [
  // ================= BỘ 1 (cơ bản) =================
  {s:1,p:'L',u:'U1',t:'pic',say:'telescope',o:['🔭','🚀','🛖'],ex:'telescope là kính thiên văn, dùng để nhìn những thứ ở rất xa.'},
  {s:1,p:'L',u:'U2',t:'pic',say:'wings',o:['🦋','🐂','🐾'],ex:'wings là đôi cánh. Con bướm dùng cánh để bay.'},
  {s:1,p:'L',u:'U2',t:'pic',say:'friendly',o:['🤗','😠','👻'],ex:'friendly là thân thiện, hiền và an toàn khi ở gần.'},
  {s:1,p:'L',u:'U1',t:'sent',say:'The rocket is in space.',q:'Where is the rocket?',o:['in space','in the shed','in the garden'],ex:'Bài nghe nói "in space", nghĩa là ở ngoài vũ trụ.'},
  {s:1,p:'L',u:'U2',t:'sent',say:'The cat has sharp claws.',q:'What does the cat have?',o:['sharp claws','big horns','long wings'],ex:'Bài nghe nói "sharp claws", nghĩa là móng vuốt sắc.'},
  {s:1,p:'L',u:'U1',t:'sent',say:'Dad keeps his bike in the shed.',q:"Where is Dad's bike?",o:['in the shed','in the rocket','in space'],ex:'Bài nghe nói xe đạp của bố ở "in the shed", tức là trong nhà kho nhỏ.'},
  {s:1,p:'V',u:'U1',t:'vpic',pic:'🧑‍🚀',q:'Which word matches the picture?',o:['astronaut','professor','machine'],ex:'Người mặc đồ bay vào vũ trụ là astronaut, nghĩa là phi hành gia.'},
  {s:1,p:'V',u:'U1',t:'def',q:'Which word means a small building outside your house to keep things in?',o:['shed','space','button'],ex:'shed là nhà kho nhỏ ở ngoài nhà, dùng để cất đồ.'},
  {s:1,p:'V',u:'U2',t:'fill',pic:'🦒',q:'Look! The giraffe has a long ___.',o:['neck','tail','horns'],ex:'Hươu cao cổ có cái cổ dài, cổ là neck.'},
  {s:1,p:'V',u:'G',t:'class',q:'What word class is the underlined word?\nThe dragon has a long _tail_.',o:['noun','verb','adjective'],ex:'tail (cái đuôi) là một đồ vật, bộ phận cơ thể, nên là danh từ (noun).'},
  {s:1,p:'V',u:'G',t:'past',q:'What is the past tense of buy?',o:['bought','buyed','buys'],ex:'buy là động từ bất quy tắc. Quá khứ của buy là bought, không thêm -ed.'},
  {s:1,p:'V',u:'G',t:'past',q:'Choose the right word.\nThe dragon ___ very big.',o:['was','were'],ex:'The dragon là một con (giống he/she/it), nên dùng was.'},
  {s:1,p:'V',u:'G',t:'conj',q:'Choose the right word.\nI like rockets ___ I like telescopes.',o:['and','but'],ex:'Hai ý giống nhau (thích + thích) nên dùng and.'},
  {s:1,p:'V',u:'G',t:'punct',q:'Which sentence is correct?',o:['My name is Billy.','my name is billy.','My name is billy'],ex:'Đầu câu và tên riêng phải viết hoa, cuối câu có dấu chấm.'},
  // ================= BỘ 2 (cơ bản) =================
  {s:2,p:'L',u:'U1',t:'pic',say:'rocket',o:['🚀','🔭','🔘'],ex:'rocket là tên lửa, dùng để bay vào vũ trụ.'},
  {s:2,p:'L',u:'U2',t:'pic',say:'horns',o:['🐂','🦒','🐻'],ex:'horns là sừng. Con bò tót có hai cái sừng trên đầu.'},
  {s:2,p:'L',u:'U2',t:'pic',say:'wise',o:['🦉','🌸','😲'],ex:'wise là thông thái, biết làm điều đúng. Cú mèo thường tượng trưng cho sự thông thái.'},
  {s:2,p:'L',u:'U1',t:'sent',say:'Press the button to start the machine.',q:'What do you press?',o:['the button','the handle','the shed'],ex:'Bài nghe nói "press the button", nghĩa là bấm cái nút.'},
  {s:2,p:'L',u:'U2',t:'sent',say:'The bear has thick brown fur.',q:"What colour is the bear's fur?",o:['brown','yellow','blue'],ex:'Bài nghe nói "brown fur", nghĩa là bộ lông màu nâu.'},
  {s:2,p:'L',u:'U1',t:'sent',say:'The astronaut went to space.',q:'Where did the astronaut go?',o:['to space','to school','to the park'],ex:'Bài nghe nói phi hành gia đã đi "to space", tức là vào vũ trụ.'},
  {s:2,p:'V',u:'U1',t:'vpic',pic:'🔘',q:'Which word matches the picture?',o:['button','rocket','handle'],ex:'Cái nút tròn trên máy là button.'},
  {s:2,p:'V',u:'U2',t:'def',q:'Which word has the same meaning as huge?',o:['giant','friendly','wise'],ex:'huge và giant đều có nghĩa là rất rất to, khổng lồ.'},
  {s:2,p:'V',u:'U2',t:'fill',q:'Birds and bats use their ___ to fly.',o:['wings','horns','claws'],ex:'Chim và dơi dùng cánh (wings) để bay.'},
  {s:2,p:'V',u:'G',t:'class',q:'Which word is a verb?',o:['push','rocket','large'],ex:'push (đẩy) là việc mình làm được, nên là động từ (verb).'},
  {s:2,p:'V',u:'G',t:'past',q:'Choose the past tense of jump.\nThe cat ___ over the fence yesterday.',o:['jumped','jumps','jump'],ex:'Có yesterday nên dùng quá khứ. jump là động từ có quy tắc, thêm -ed thành jumped.'},
  {s:2,p:'V',u:'G',t:'past',q:'Choose the right word.\nThe children ___ in the garden.',o:['were','was'],ex:'The children là nhiều bạn (giống they), nên dùng were.'},
  {s:2,p:'V',u:'G',t:'conj',q:"Choose the right word.\nI don't like ghost stories ___ I don't like scary dragons.",o:['and','but'],ex:'Hai ý giống nhau (không thích + không thích) nên dùng and.'},
  {s:2,p:'V',u:'G',t:'punct',q:'What goes at the end?\nWhat is your name ___',o:['?','!','.'],ex:'Đây là câu hỏi, nên cuối câu dùng dấu chấm hỏi (?).'},
  // ================= BỘ 3 (cơ bản) =================
  {s:3,p:'L',u:'U1',t:'pic',say:'astronaut',o:['🧑‍🚀','🧑‍🏫','🦉'],ex:'astronaut là phi hành gia, người bay vào vũ trụ.'},
  {s:3,p:'L',u:'U2',t:'pic',say:'tail',o:['🐒','🦋','🐂'],ex:'tail là cái đuôi. Con khỉ có cái đuôi dài.'},
  {s:3,p:'L',u:'U2',t:'pic',say:'beautiful',o:['🌸','👻','😠'],ex:'beautiful là đẹp. Bông hoa trông rất đẹp.'},
  {s:3,p:'L',u:'U1',t:'sent',say:'Pull the handle and the machine will start.',q:'What do you pull?',o:['the handle','the button','the rocket'],ex:'Bài nghe nói "pull the handle", nghĩa là kéo cần gạt.'},
  {s:3,p:'L',u:'U2',t:'sent',say:'The dragon can breathe fire.',q:'What can the dragon do?',o:['breathe fire','swim','sing'],ex:'Bài nghe nói rồng có thể "breathe fire", nghĩa là phun lửa.'},
  {s:3,p:'L',u:'U2',t:'sent',say:'The giraffe has a long neck.',q:'What is long?',o:["the giraffe's neck","the giraffe's tail","the giraffe's horns"],ex:'Bài nghe nói "a long neck", nghĩa là cái cổ dài.'},
  {s:3,p:'V',u:'U1',t:'vpic',pic:'🛖',q:'Which word matches the picture?',o:['shed','space','machine'],ex:'Ngôi nhà nhỏ để cất đồ là shed.'},
  {s:3,p:'V',u:'U2',t:'def',q:'What does scary mean?',o:['makes people feel scared','looks very nice','very, very big'],ex:'scary là đáng sợ, làm người ta thấy sợ.'},
  {s:3,p:'V',u:'U2',t:'fill',q:'Your ___ are above your eyes.',o:['eyebrows','claws','horns'],ex:'Hàng lông ở trên mắt là lông mày, tiếng Anh là eyebrows.'},
  {s:3,p:'V',u:'G',t:'class',q:'What word class is the underlined word?\nIt is a _huge_ rocket.',o:['adjective','noun','verb'],ex:'huge miêu tả cái tên lửa (rất to), nên là tính từ (adjective).'},
  {s:3,p:'V',u:'G',t:'past',q:'What is the past tense of break?',o:['broke','breaked','breaks'],ex:'break là động từ bất quy tắc. Quá khứ của break là broke.'},
  {s:3,p:'V',u:'G',t:'past',q:'Choose the right word.\nI ___ happy yesterday.',o:['was','were'],ex:'Với I, quá khứ của to be là was.'},
  {s:3,p:'V',u:'G',t:'conj',q:"Choose the right word.\nI like the friendly dragon ___ I don't like the scary ghost.",o:['but','and'],ex:'Hai ý khác nhau (thích + không thích) nên dùng but.'},
  {s:3,p:'V',u:'G',t:'punct',q:'Which sentence is correct?',o:['Happy birthday!','happy birthday!','Happy birthday?'],ex:'Đầu câu viết hoa. Lời chúc vui dùng dấu chấm than (!).'},
  // ================= BỘ 4 (trung bình) =================
  {s:4,p:'L',u:'U2',t:'pic',say:'It is huge.',o:['🦕','🌸','🦉'],ex:'huge là rất rất to, khổng lồ, giống con khủng long.'},
  {s:4,p:'L',u:'U1',t:'pic',say:'I can see a machine.',o:['⚙️','🔭','🛖'],ex:'machine là máy móc, có bộ phận chuyển động giúp con người làm việc.'},
  {s:4,p:'L',u:'U2',t:'pic',say:'Grandpa is very wise.',o:['🦉','👻','😠'],ex:'wise là thông thái, biết làm điều đúng.'},
  {s:4,p:'L',u:'U1',t:'sent',say:'Yesterday I broke my pencil.',q:'What did I break?',o:['my pencil','my telescope','my rocket'],ex:'Bài nghe nói "I broke my pencil", nghĩa là tớ làm gãy bút chì.'},
  {s:4,p:'L',u:'U2',t:'sent',say:'The monkey has a long tail, but it has no horns.',q:'What does the monkey have?',o:['a long tail','two horns','big wings'],ex:'Bài nghe nói khỉ có "a long tail" (đuôi dài) nhưng không có sừng.'},
  {s:4,p:'L',u:'G',t:'sent',say:'Mum bought me a red kite.',q:'What did Mum buy?',o:['a red kite','a red rocket','a yellow kite'],ex:'Bài nghe nói mẹ đã mua "a red kite", nghĩa là một con diều màu đỏ.'},
  {s:4,p:'V',u:'U1',t:'fill',q:'The astronaut can see the stars in ___.',o:['space','the shed','the button'],ex:'Các vì sao ở ngoài vũ trụ, vũ trụ là space.'},
  {s:4,p:'V',u:'U1',t:'fill',q:"The machine made a ___ noise. We didn't know what it was.",o:['strange','wise','friendly'],ex:'strange là lạ, khó hiểu. Không biết đó là tiếng gì nên đó là tiếng động lạ.'},
  {s:4,p:'V',u:'U1',t:'def',q:'Which word means a person who goes into space?',o:['astronaut','professor','rocket'],ex:'Người bay vào vũ trụ là astronaut (phi hành gia).'},
  {s:4,p:'V',u:'G',t:'class',q:'Which word is a noun?',o:['telescope','push','strange'],ex:'telescope (kính thiên văn) là một đồ vật, nên là danh từ (noun).'},
  {s:4,p:'V',u:'G',t:'past',q:'Choose the past tense of see.\nI ___ a dragon in the sky.',o:['saw','seed','sees'],ex:'see là động từ bất quy tắc. Quá khứ của see là saw.'},
  {s:4,p:'V',u:'G',t:'past',q:'Choose the right word.\nThe astronauts ___ in the rocket.',o:['were','was'],ex:'The astronauts là nhiều người (giống they), nên dùng were.'},
  {s:4,p:'V',u:'G',t:'conj',q:"Choose the right word.\nThe bear has fur ___ it doesn't have wings.",o:['but','and'],ex:'Hai ý khác nhau (có + không có) nên dùng but.'},
  {s:4,p:'V',u:'G',t:'punct',q:'Which sentence is correct?',o:['"I can fly," said the dragon.','I can fly, said the dragon.','"i can fly" said the dragon'],ex:'Lời nói đặt trong dấu ngoặc kép, có dấu phẩy bên trong. Đầu câu viết hoa I.'},
  // ================= BỘ 5 (trung bình) =================
  {s:5,p:'L',u:'U2',t:'pic',say:'Look at the fur.',o:['🐻','🦋','🐾'],ex:'fur là lông của con vật. Con gấu có bộ lông dày.'},
  {s:5,p:'L',u:'U1',t:'pic',say:'There is a button on the machine.',o:['🔘','🛖','🚀'],ex:'button là cái nút tròn trên máy. Bấm nút thì máy chạy.'},
  {s:5,p:'L',u:'U2',t:'pic',say:'That story was scary!',o:['👻','🤗','🌸'],ex:'scary là đáng sợ. Con ma làm người ta sợ.'},
  {s:5,p:'L',u:'U1',t:'sent',say:'The astronauts were in the rocket.',q:'Where were the astronauts?',o:['in the rocket','in the shed','in the garden'],ex:'Bài nghe nói các phi hành gia ở "in the rocket", tức là trong tên lửa.'},
  {s:5,p:'L',u:'U2',t:'sent',say:'The fierce dragon flew over the house.',q:'What did the dragon do?',o:['It flew over the house.','It ran to school.','It ate a pizza.'],ex:'Bài nghe nói "flew over the house". flew là quá khứ của fly (bay).'},
  {s:5,p:'L',u:'U1',t:'sent',say:'Please push the door. Move it away from you.',q:'What do you do to the door?',o:['push it','pull it','break it'],ex:'Đẩy ra xa mình là push.'},
  {s:5,p:'V',u:'U1',t:'vpic',pic:'🕹️',q:'Which word matches the picture?',o:['handle','button','rocket'],ex:'Cần gạt để kéo trên máy là handle.'},
  {s:5,p:'V',u:'U1',t:'fill',pic:'🐘',q:'Look! The elephant is very ___.',o:['large','strange','wise'],ex:'large là to, lớn. Con voi rất to.'},
  {s:5,p:'V',u:'U2',t:'fill',q:'The dragon has big ___ above its eyes.',o:['eyebrows','eyelashes','claws'],ex:'Lông ở trên mắt là eyebrows (lông mày). eyelashes là lông mi, mọc trên mí mắt.'},
  {s:5,p:'V',u:'G',t:'class',q:'What word class is the underlined word?\nThe astronaut _flew_ to space.',o:['verb','noun','adjective'],ex:'flew (đã bay) là hành động, nên là động từ (verb).'},
  {s:5,p:'V',u:'G',t:'past',q:'Choose the past tense of write.\nBilly ___ a letter to Grandpa.',o:['wrote','writed','writes'],ex:'write là động từ bất quy tắc. Quá khứ của write là wrote.'},
  {s:5,p:'V',u:'G',t:'past',q:'Choose the past tense of run.\nThe dog ___ to the shed.',o:['ran','runned','runs'],ex:'run là động từ bất quy tắc. Quá khứ của run là ran.'},
  {s:5,p:'V',u:'G',t:'conj',q:"Choose the right word.\nI have a telescope ___ I don't have a rocket.",o:['but','and'],ex:'Hai ý khác nhau (có + không có) nên dùng but.'},
  {s:5,p:'V',u:'G',t:'punct',q:'What is the name of this mark?\n,',o:['comma','question mark','exclamation mark'],ex:'Dấu , gọi là comma (dấu phẩy).'},
  // ================= BỘ 6 (trung bình) =================
  {s:6,p:'L',u:'U1',t:'pic',say:'We need a large shed.',o:['🛖','🔭','🌌'],ex:'shed là nhà kho nhỏ ở ngoài nhà để cất đồ.'},
  {s:6,p:'L',u:'U2',t:'pic',say:'Look at its long neck.',o:['🦒','🐒','🐂'],ex:'neck là cái cổ, nối đầu với thân. Hươu cao cổ có cổ rất dài.'},
  {s:6,p:'L',u:'U1',t:'pic',say:'I was surprised!',o:['😲','🤗','🦉'],ex:'surprised là ngạc nhiên, khi có chuyện mình không ngờ tới.'},
  {s:6,p:'L',u:'U1',t:'sent',say:'Professor Inkspot looked at space with his telescope.',q:'What did the professor use?',o:['his telescope','his rocket','his machine'],ex:'Bài nghe nói "with his telescope", nghĩa là bằng kính thiên văn của ông.'},
  {s:6,p:'L',u:'U1',t:'sent',say:'The dog broke my toy car.',q:'What did the dog break?',o:['my toy car','my pencil','my kite'],ex:'Bài nghe nói "broke my toy car". broke là quá khứ của break (làm vỡ).'},
  {s:6,p:'L',u:'U2',t:'sent',say:'The dragon has big eyes and long eyelashes.',q:'What does the dragon have?',o:['long eyelashes','long claws','big horns'],ex:'Bài nghe nói "long eyelashes", nghĩa là lông mi dài.'},
  {s:6,p:'V',u:'U1',t:'def',q:'What does surprised mean?',o:["how you feel when something happens that you don't expect",'very, very big','kind and safe to be around'],ex:'surprised là ngạc nhiên, cảm giác khi có chuyện mình không ngờ tới.'},
  {s:6,p:'V',u:'U1',t:'fill',q:'Professor Inkspot works at a university. He is a ___.',o:['professor','astronaut','machine'],ex:'Người dạy ở trường đại học là professor (giáo sư).'},
  {s:6,p:'V',u:'U2',t:'fill',q:'That dragon is ___. It wants to fight!',o:['fierce','friendly','wise'],ex:'fierce là hung dữ, nguy hiểm và muốn đánh nhau.'},
  {s:6,p:'V',u:'G',t:'class',q:'Which word is an adjective?',o:['beautiful','wings','pull'],ex:'beautiful (đẹp) miêu tả sự vật, nên là tính từ (adjective).'},
  {s:6,p:'V',u:'G',t:'past',q:'Choose the past tense of fly.\nThe bird ___ over the tree.',o:['flew','flied','flys'],ex:'fly là động từ bất quy tắc. Quá khứ của fly là flew.'},
  {s:6,p:'V',u:'G',t:'past',q:'Choose the past tense of pull.\nDad ___ the handle.',o:['pulled','pulls','pull'],ex:'pull là động từ có quy tắc, thêm -ed thành pulled.'},
  {s:6,p:'V',u:'G',t:'conj',q:'Choose the right word.\nThe rocket is large ___ beautiful.',o:['and','but'],ex:'large và beautiful đều là ý tốt giống nhau, nên dùng and.'},
  {s:6,p:'V',u:'G',t:'punct',q:'Which sentence is correct?',o:['"Are you there?" asked Mike.','"Are you there," asked Mike.','Are you there? asked mike.'],ex:'Dấu chấm hỏi đặt bên trong ngoặc kép. Tên Mike viết hoa.'},
  // ================= BỘ 7 (trung bình) =================
  {s:7,p:'L',u:'U2',t:'pic',say:'It has two horns.',o:['🐂','🦋','🐻'],ex:'horns là sừng, thứ cứng và nhọn trên đầu một số con vật.'},
  {s:7,p:'L',u:'U1',t:'pic',say:'He is a professor.',o:['🧑‍🏫','🧑‍🚀','⚙️'],ex:'professor là giáo sư, người dạy ở trường đại học.'},
  {s:7,p:'L',u:'U2',t:'pic',say:'What a beautiful flower!',o:['🌸','👻','🦕'],ex:'beautiful là đẹp. Bông hoa rất đẹp.'},
  {s:7,p:'L',u:'G',t:'sent',say:'I bought a new book yesterday.',q:'When did I buy the book?',o:['yesterday','today','at night'],ex:'Bài nghe nói "yesterday", nghĩa là hôm qua.'},
  {s:7,p:'L',u:'G',t:'sent',say:'The children were at the park.',q:'Where were the children?',o:['at the park','in the shed','at school'],ex:'Bài nghe nói các bạn nhỏ ở "at the park", tức là ở công viên.'},
  {s:7,p:'L',u:'U2',t:'sent',say:"The huge dragon has wings, but it can't fly.",q:'Can the dragon fly?',o:["No, it can't.",'Yes, it can.'],ex:'Bài nghe nói "it can\'t fly", nghĩa là nó không bay được.'},
  {s:7,p:'V',u:'U1',t:'vpic',pic:'🌌',q:'Which word matches the picture?',o:['space','shed','button'],ex:'Bầu trời có các ngôi sao và hành tinh ngoài Trái Đất là space (vũ trụ).'},
  {s:7,p:'V',u:'U1',t:'fill',q:'The astronaut went to space in a ___.',o:['rocket','shed','handle'],ex:'Muốn bay vào vũ trụ thì đi bằng tên lửa (rocket).'},
  {s:7,p:'V',u:'U2',t:'def',q:'What is fur?',o:["an animal's hair",'sharp nails on paws','hard, pointy things on the head'],ex:'fur là lông của con vật.'},
  {s:7,p:'V',u:'G',t:'class',q:'What word class is the underlined word?\nGrandpa is very _wise_.',o:['adjective','noun','verb'],ex:'wise miêu tả ông (thông thái), nên là tính từ (adjective).'},
  {s:7,p:'V',u:'G',t:'past',q:'Choose the past tense of eat.\nThe dragon ___ ten pizzas!',o:['ate','eated','eats'],ex:'eat là động từ bất quy tắc. Quá khứ của eat là ate.'},
  {s:7,p:'V',u:'G',t:'past',q:'Choose the right word.\nWe ___ surprised to see the dragon.',o:['were','was'],ex:'Với we, quá khứ của to be là were.'},
  {s:7,p:'V',u:'G',t:'conj',q:"Choose the right word.\nI like the dragon's wings ___ I don't like its claws.",o:['but','and'],ex:'Hai ý khác nhau (thích + không thích) nên dùng but.'},
  {s:7,p:'V',u:'G',t:'punct',q:'Which sentence is correct?\nlook at my rocket said Ben',o:['"Look at my rocket," said Ben.','Look at my rocket, said Ben.','"look at my rocket" said Ben.'],ex:'Lời nói đặt trong ngoặc kép, đầu câu viết hoa, dấu phẩy nằm trong ngoặc.'},
  // ================= BỘ 8 (sát đề thi) =================
  {s:8,p:'L',u:'U1',t:'pic',say:'Professor Inkspot looked through his telescope.',o:['🔭','🚀','⚙️'],ex:'telescope là kính thiên văn. Giáo sư nhìn qua kính thiên văn.'},
  {s:8,p:'L',u:'U2',t:'pic',say:'It flew with its beautiful wings.',o:['🦋','🐾','🦒'],ex:'wings là đôi cánh, dùng để bay.'},
  {s:8,p:'L',u:'U1',t:'pic',say:'The astronaut was in the rocket. The rocket was very large.',q:'Listen. What was very large?',o:['🚀','🧑‍🚀','🛖'],ex:'Bài nghe nói "The rocket was very large", tức là tên lửa rất to.'},
  {s:8,p:'L',u:'U1',t:'sent',say:'Billy pushed the red button and the machine started.',q:'What colour was the button?',o:['red','yellow','blue'],ex:'Bài nghe nói "the red button", nghĩa là cái nút màu đỏ.'},
  {s:8,p:'L',u:'U2',t:'sent',say:'The dragon is fierce. It has sharp claws and it can breathe fire.',q:'Which word describes the dragon?',o:['fierce','friendly','wise'],ex:'Bài nghe nói "The dragon is fierce", nghĩa là con rồng hung dữ.'},
  {s:8,p:'L',u:'G',t:'sent',say:"Mum bought a telescope, but she didn't buy a rocket.",q:'What did Mum buy?',o:['a telescope','a rocket','a telescope and a rocket'],ex:'Mẹ mua kính thiên văn (telescope) nhưng không mua tên lửa.'},
  {s:8,p:'V',u:'U1',t:'fill',q:'Oh no! The machine ___ yesterday.',o:['broke','break','breaks'],ex:'Có yesterday nên dùng quá khứ. Quá khứ của break là broke.'},
  {s:8,p:'V',u:'U2',t:'fill',q:"The bear's ___ keeps it warm.",o:['fur','horns','wings'],ex:'Bộ lông (fur) giữ ấm cho con gấu.'},
  {s:8,p:'V',u:'U1',t:'def',q:'Which word means everywhere outside Earth, where there are planets, moons and stars?',o:['space','shed','rocket'],ex:'space là vũ trụ, nơi có các hành tinh, mặt trăng và ngôi sao.'},
  {s:8,p:'V',u:'G',t:'class',q:'What word class is the underlined word?\nThe _astronaut_ looked at the moon.',o:['noun','verb','adjective'],ex:'astronaut là một người, nên là danh từ (noun).'},
  {s:8,p:'V',u:'G',t:'past',q:'Which sentence is in the past tense?',o:['I found a strange rocket.','I find a strange rocket.','I can find a strange rocket.'],ex:'found là quá khứ của find, nên câu này ở thì quá khứ.'},
  {s:8,p:'V',u:'G',t:'past',q:'Which past tense verb is regular (ends with -ed)?',o:['returned','went','saw'],ex:'returned có đuôi -ed nên là động từ có quy tắc. went và saw là bất quy tắc.'},
  {s:8,p:'V',u:'G',t:'conj',q:'Choose the right word.\nMy dragon has wings ___ it has horns.',o:['and','but'],ex:'Hai ý giống nhau (có + có) nên dùng and.'},
  {s:8,p:'V',u:'G',t:'punct',q:"Which sentence is correct?\nit's time to fly shouted the astronaut",o:['"It\'s time to fly!" shouted the astronaut.',"It's time to fly! shouted the astronaut.",'"it\'s time to fly" shouted the astronaut'],ex:'Lời nói nằm trong ngoặc kép, viết hoa chữ đầu, dấu ! nằm trong ngoặc.'},
  // ================= BỘ 9 (sát đề thi) =================
  {s:9,p:'L',u:'U2',t:'pic',say:'The fierce dog wanted to fight.',o:['😠','🤗','🌸'],ex:'fierce là hung dữ, muốn đánh nhau.'},
  {s:9,p:'L',u:'U2',t:'pic',say:"Don't touch the cat's sharp claws!",o:['🐾','🦒','🦋'],ex:'claws là móng vuốt sắc trên chân một số con vật.'},
  {s:9,p:'L',u:'U2',t:'pic',say:'It was giant! It was very, very big.',o:['🦕','🦉','🤗'],ex:'giant là khổng lồ, rất rất to.'},
  {s:9,p:'L',u:'G',t:'sent',say:'Dan threw the ball, and the dog ran after it.',q:'Who threw the ball?',o:['Dan','the dog','Ben'],ex:'Bài nghe nói "Dan threw the ball". threw là quá khứ của throw (ném).'},
  {s:9,p:'L',u:'U1',t:'sent',say:'The rocket was large, but the astronaut was small.',q:'What was small?',o:['the astronaut','the rocket','the shed'],ex:'Bài nghe nói "the astronaut was small", tức là phi hành gia nhỏ.'},
  {s:9,p:'L',u:'U2',t:'sent',say:'The wise old dragon woke up and heard a strange noise.',q:'What did the dragon hear?',o:['a strange noise','a friendly song','a big rocket'],ex:'Bài nghe nói "heard a strange noise", nghĩa là nghe thấy một tiếng động lạ.'},
  {s:9,p:'V',u:'U1',t:'fill',q:"I opened the box and saw a dragon! I didn't expect it. I was very ___.",o:['surprised','large','huge'],ex:'Gặp chuyện không ngờ tới thì mình thấy ngạc nhiên (surprised).'},
  {s:9,p:'V',u:'U2',t:'def',q:'What are eyelashes?',o:['the hair that grows on your eyelids','the row of hair above your eyes',"an animal's hair"],ex:'eyelashes là lông mi, mọc trên mí mắt. Hàng lông trên mắt là eyebrows.'},
  {s:9,p:'V',u:'U1',t:'fill',q:'The handle is far away. ___ it closer to you.',o:['Pull','Push','Break'],ex:'Kéo một vật lại gần mình là pull.'},
  {s:9,p:'V',u:'G',t:'class',q:'The huge dragon flew over the shed.\nWhich word is an adjective?',o:['huge','dragon','flew'],ex:'huge miêu tả con rồng, nên là tính từ. dragon là danh từ, flew là động từ.'},
  {s:9,p:'V',u:'G',t:'past',q:'Choose the past tense of think.\nI ___ the dragon was scary.',o:['thought','thinked','thinks'],ex:'think là động từ bất quy tắc. Quá khứ của think là thought.'},
  {s:9,p:'V',u:'G',t:'past',q:'Choose the right word.\nMy friends and I ___ in the rocket.',o:['were','was'],ex:'My friends and I là nhiều người (giống we), nên dùng were.'},
  {s:9,p:'V',u:'G',t:'conj',q:'Choose the right word.\nI hate scary stories ___ I hate ghosts.',o:['and','but'],ex:'Hai ý giống nhau (ghét + ghét) nên dùng and.'},
  {s:9,p:'V',u:'G',t:'punct',q:'Which sentence is correct?',o:['Billy and Khoi were in the park.','billy and khoi were in the park.','Billy and khoi were in the park'],ex:'Tên riêng Billy và Khoi đều viết hoa. Cuối câu có dấu chấm.'},
  // ================= BỘ 10 (sát đề thi) =================
  {s:10,p:'L',u:'U1',t:'pic',say:'There is a handle on the machine. Pull it!',q:'Listen. What do you pull?',o:['🕹️','🔘','🔭'],ex:'handle là cần gạt trên máy. Kéo cần gạt thì máy chạy.'},
  {s:10,p:'L',u:'U2',t:'pic',say:'Look! The dragon can breathe fire!',o:['🐉🔥','🐒','🦒'],ex:'breathe fire là phun lửa ra từ miệng.'},
  {s:10,p:'L',u:'U2',t:'pic',say:"The bear's fur was thick and brown.",o:['🐻','🐂','🦋'],ex:'fur là lông của con vật. Gấu có bộ lông dày màu nâu.'},
  {s:10,p:'L',u:'G',t:'sent',say:'Ben stood up. Then he said, "I can see the rocket!"',q:'What did Ben see?',o:['the rocket','the telescope','the astronaut'],ex:'Bài nghe nói "I can see the rocket", nghĩa là Ben nhìn thấy tên lửa.'},
  {s:10,p:'L',u:'U1',t:'sent',say:'Grandpa found a strange machine in the shed.',q:'Where did Grandpa find the machine?',o:['in the shed','in space','in the garden'],ex:'Bài nghe nói "in the shed". found là quá khứ của find (tìm thấy).'},
  {s:10,p:'L',u:'U2',t:'sent',say:"The dragon has long eyebrows, but it doesn't have fur.",q:'What does the dragon have?',o:['long eyebrows','thick fur','long eyelashes'],ex:'Bài nghe nói rồng có "long eyebrows" (lông mày dài) nhưng không có lông.'},
  {s:10,p:'V',u:'U1',t:'fill',q:'Professor Inkspot looked at the moon through his ___.',o:['telescope','button','handle'],ex:'Nhìn mặt trăng ở rất xa thì dùng kính thiên văn (telescope).'},
  {s:10,p:'V',u:'U2',t:'def',q:'Which word means hard, pointy things on the head of some animals?',o:['horns','claws','eyebrows'],ex:'horns là sừng, cứng và nhọn, mọc trên đầu.'},
  {s:10,p:'V',u:'U2',t:'fill',q:'The dark shed was ___ at night.',o:['scary','friendly','wise'],ex:'Nhà kho tối vào ban đêm làm mình sợ, nên là scary (đáng sợ).'},
  {s:10,p:'V',u:'G',t:'class',q:'Which group has only verbs?',o:['push, pull, climb','rocket, push, huge','wise, eat, shed'],ex:'push, pull, climb đều là hành động nên đều là động từ.'},
  {s:10,p:'V',u:'G',t:'past',q:'Choose the past tense of wake up.\nThis morning, I ___ at seven.',o:['woke up','waked up','wake up'],ex:'wake up là động từ bất quy tắc. Quá khứ của wake up là woke up.'},
  {s:10,p:'V',u:'G',t:'past',q:'Which sentence is correct?',o:['They were in the rocket.','They was in the rocket.','They is in the rocket.'],ex:'Với they, quá khứ của to be là were.'},
  {s:10,p:'V',u:'G',t:'conj',q:'Choose the right word.\nDragons can fly ___ they can breathe fire.',o:['and','but'],ex:'Hai ý giống nhau (làm được + làm được) nên dùng and.'},
  {s:10,p:'V',u:'G',t:'punct',q:'Which sentence is correct?',o:['"Help!" shouted the astronaut.','Help! shouted the astronaut.','"help?" shouted the astronaut'],ex:'Lời nói nằm trong ngoặc kép, viết hoa chữ đầu, dấu ! nằm trong ngoặc.'}
  ],

  passages: [
  // ---- Bộ 1 ----
  {s:1,u:'U1',text:'Professor Inkspot has a shed. In the shed, there is a large telescope. He looks at the stars and the moon. He is very happy.',qs:[
    {q:'What does Professor Inkspot have in his shed?',o:['a large telescope','a red rocket','a big machine'],ex:'Bài đọc viết: "In the shed, there is a large telescope."'},
    {q:'What does he look at?',o:['the stars and the moon','the cat and the dog','the flowers'],ex:'Bài đọc viết: "He looks at the stars and the moon."'},
    {q:'How does he feel?',o:['happy','scary','fierce'],ex:'Bài đọc viết: "He is very happy."'}]},
  {s:1,u:'U2',text:'This is a Chinese dragon. It is huge. It has two horns and a long tail. It has big wings. It is a friendly dragon.',qs:[
    {q:'How many horns does the dragon have?',o:['two','one','three'],ex:'Bài đọc viết: "It has two horns", tức là hai cái sừng.'},
    {q:'The dragon has a long ___.',o:['tail','neck','claws'],ex:'Bài đọc viết: "a long tail", tức là cái đuôi dài.'},
    {q:'The dragon is ___.',o:['friendly','fierce','scary'],ex:'Bài đọc viết: "It is a friendly dragon."'}]},
  // ---- Bộ 2 ----
  {s:2,u:'U1',text:'Billy has a toy rocket. It is red and yellow. He pushes the button and the rocket goes up! Billy is surprised.',qs:[
    {q:'What colour is the rocket?',o:['red and yellow','blue and green','brown'],ex:'Bài đọc viết: "It is red and yellow."'},
    {q:'What does Billy push?',o:['the button','the handle','the door'],ex:'Bài đọc viết: "He pushes the button."'},
    {q:'How does Billy feel?',o:['surprised','wise','fierce'],ex:'Bài đọc viết: "Billy is surprised", tức là Billy ngạc nhiên.'}]},
  {s:2,u:'U2',text:'Look at the bear. It has thick brown fur. It has sharp claws on its paws. The bear is big, but it is friendly.',qs:[
    {q:'What does the bear have on its paws?',o:['sharp claws','wings','horns'],ex:'Bài đọc viết: "sharp claws on its paws".'},
    {q:"The bear's fur is ___.",o:['thick and brown','short and yellow','long and blue'],ex:'Bài đọc viết: "thick brown fur", tức là lông dày màu nâu.'},
    {q:'The bear is big, but it is ___.',o:['friendly','fierce','scary'],ex:'Bài đọc viết: "The bear is big, but it is friendly."'}]},
  // ---- Bộ 3 ----
  {s:3,u:'U1',text:'Dad has a shed in the garden. In the shed, there is a big machine. It has a red button and a handle. Dad pulls the handle.',qs:[
    {q:'Where is the shed?',o:['in the garden','in space','at school'],ex:'Bài đọc viết: "a shed in the garden".'},
    {q:'What colour is the button?',o:['red','yellow','blue'],ex:'Bài đọc viết: "a red button".'},
    {q:'What does Dad pull?',o:['the handle','the button','the door'],ex:'Bài đọc viết: "Dad pulls the handle."'}]},
  {s:3,u:'U2',text:"This dragon is small. It has big eyes and long eyelashes. It can fly, but it can't breathe fire. It is friendly.",qs:[
    {q:'The dragon has long ___.',o:['eyelashes','horns','claws'],ex:'Bài đọc viết: "long eyelashes", tức là lông mi dài.'},
    {q:'Can the dragon breathe fire?',o:["No, it can't.",'Yes, it can.'],ex:'Bài đọc viết: "it can\'t breathe fire", tức là nó không phun lửa được.'},
    {q:'The dragon is ___.',o:['small','huge','giant'],ex:'Bài đọc viết: "This dragon is small."'}]},
  // ---- Bộ 4 ----
  {s:4,u:'U1',text:'Professor Inkspot was in his shed. He pushed a big button on his machine. The machine made a strange noise. Then he saw a small rocket! The professor was very surprised.',qs:[
    {q:'Where was Professor Inkspot?',o:['in his shed','in space','at school'],ex:'Bài đọc viết: "Professor Inkspot was in his shed."'},
    {q:'What did he push?',o:['a big button','a handle','a door'],ex:'Bài đọc viết: "He pushed a big button on his machine."'},
    {q:'How did the professor feel?',o:['surprised','fierce','wise'],ex:'Bài đọc viết: "The professor was very surprised."'}]},
  {s:4,u:'U2',text:'This is a Chinese dragon. It has a long body and a long tail. It has two horns on its head and sharp claws on its paws. It is not fierce. It is wise and friendly.',qs:[
    {q:'Where are the horns?',o:['on its head','on its tail','on its paws'],ex:'Bài đọc viết: "two horns on its head".'},
    {q:'The dragon has sharp ___ on its paws.',o:['claws','wings','eyebrows'],ex:'Bài đọc viết: "sharp claws on its paws".'},
    {q:'Which words describe the dragon?',o:['wise and friendly','fierce and scary','small and strange'],ex:'Bài đọc viết: "It is not fierce. It is wise and friendly."'}]},
  // ---- Bộ 5 ----
  {s:5,u:'U1',text:'Khoi went to the park with Dad. Dad bought him a toy telescope. At night, Khoi looked at the sky. "I can see a big star!" said Khoi. He was very happy.',qs:[
    {q:'Where did Khoi go?',o:['to the park','to school','to space'],ex:'Bài đọc viết: "Khoi went to the park with Dad."'},
    {q:'What did Dad buy?',o:['a toy telescope','a toy rocket','a toy car'],ex:'Bài đọc viết: "Dad bought him a toy telescope."'},
    {q:'What did Khoi see?',o:['a big star','a dragon','an astronaut'],ex:'Khoi nói: "I can see a big star!"'}]},
  {s:5,u:'U2',text:'The dragon in my book is green. It has big wings and a long neck. It can fly and it can breathe fire. It looks scary, but it is friendly to children.',qs:[
    {q:'What colour is the dragon?',o:['green','red','brown'],ex:'Bài đọc viết: "The dragon in my book is green."'},
    {q:'The dragon has a long ___.',o:['neck','eyelashes','fur'],ex:'Bài đọc viết: "a long neck", tức là cái cổ dài.'},
    {q:'The dragon looks ___, but it is friendly.',o:['scary','beautiful','wise'],ex:'Bài đọc viết: "It looks scary, but it is friendly to children."'}]},
  // ---- Bộ 6 ----
  {s:6,u:'U1',text:"Yesterday, Ben and Dan were in Grandpa's shed. They found an old machine. It had a button and a handle. Ben pushed the button, but nothing happened. Then Dan pulled the handle. The machine broke! The boys were surprised.",qs:[
    {q:'Where were Ben and Dan?',o:["in Grandpa's shed",'in space','at school'],ex:'Bài đọc viết: "Ben and Dan were in Grandpa\'s shed."'},
    {q:'Who pulled the handle?',o:['Dan','Ben','Grandpa'],ex:'Bài đọc viết: "Then Dan pulled the handle."'},
    {q:'What happened to the machine?',o:['It broke.','It flew.','It was huge.'],ex:'Bài đọc viết: "The machine broke!", tức là cái máy bị hỏng.'}]},
  {s:6,u:'U2',text:"Kim has a cat and a dog. The cat has thick fur and sharp claws. The dog has a long tail. Kim likes the cat, but she doesn't like the dog. The dog is not friendly.",qs:[
    {q:'The cat has thick ___.',o:['fur','horns','wings'],ex:'Bài đọc viết: "The cat has thick fur."'},
    {q:'Which animal has a long tail?',o:['the dog','the cat','the bird'],ex:'Bài đọc viết: "The dog has a long tail."'},
    {q:'Does Kim like the dog?',o:["No, she doesn't.",'Yes, she does.'],ex:'Bài đọc viết: "she doesn\'t like the dog".'}]},
  // ---- Bộ 7 ----
  {s:7,u:'U1',text:'Mai wants to be an astronaut. She has a toy rocket and a toy telescope. Every night, she looks at the stars. One day, she wants to fly to space. Her teacher says, "You can do it!"',qs:[
    {q:'What does Mai want to be?',o:['an astronaut','a professor','a teacher'],ex:'Bài đọc viết: "Mai wants to be an astronaut."'},
    {q:'What does Mai look at every night?',o:['the stars','the garden','the dragon'],ex:'Bài đọc viết: "Every night, she looks at the stars."'},
    {q:'Where does Mai want to fly?',o:['to space','to the park','to school'],ex:'Bài đọc viết: "she wants to fly to space".'}]},
  {s:7,u:'U2',text:'Yesterday, Lan saw a dragon show in the park. The dragon was huge. It was red and yellow, with long eyebrows and big eyes. The children were surprised, but they were not scared.',qs:[
    {q:'Where was the dragon show?',o:['in the park','at school','in a shed'],ex:'Bài đọc viết: "a dragon show in the park".'},
    {q:'What colour was the dragon?',o:['red and yellow','green and blue','brown'],ex:'Bài đọc viết: "It was red and yellow."'},
    {q:'How did the children feel?',o:['surprised','scared','fierce'],ex:'Bài đọc viết: "The children were surprised, but they were not scared."'}]},
  // ---- Bộ 8 ----
  {s:8,u:'U1',text:'Professor Inkspot had a large machine in his shed. It had a big handle and many buttons. "This machine can go to space!" said the professor. He pulled the handle. Then he pushed a green button. Bang! The machine broke. The professor was surprised, but he was not sad.',qs:[
    {q:'Where was the machine?',o:['in the shed','in space','in the garden'],ex:'Bài đọc viết: "a large machine in his shed".'},
    {q:'What did the professor do first?',o:['He pulled the handle.','He pushed a green button.','He broke the machine.'],ex:'Đầu tiên ông kéo cần gạt, sau đó (Then) mới bấm nút xanh.'},
    {q:'How did the professor feel at the end?',o:['surprised, but not sad','very sad','fierce'],ex:'Bài đọc viết: "The professor was surprised, but he was not sad."'}]},
  {s:8,u:'U2',text:"Chinese dragons are not like other dragons. They have long bodies, but they don't have wings. They can't breathe fire, but they can fly in the sky. They have horns, long eyebrows and sharp claws. People think Chinese dragons are wise and friendly.",qs:[
    {q:'Do Chinese dragons have wings?',o:["No, they don't.",'Yes, they do.'],ex:'Bài đọc viết: "they don\'t have wings".'},
    {q:'What can Chinese dragons do?',o:['fly in the sky','breathe fire','run to school'],ex:'Bài đọc viết: "they can fly in the sky". Chúng không phun lửa được.'},
    {q:'People think Chinese dragons are ___.',o:['wise and friendly','fierce and scary','huge and strange'],ex:'Bài đọc viết: "People think Chinese dragons are wise and friendly."'}]},
  // ---- Bộ 9 ----
  {s:9,u:'U1',text:'My name is Khoi. Yesterday, I met an astronaut at school. She was very friendly. "Space is beautiful," she said. "From space, you can see the Earth." After school, I wrote a letter to her. Now I want to be an astronaut too!',qs:[
    {q:'Who did Khoi meet?',o:['an astronaut','a professor','a dragon'],ex:'Bài đọc viết: "I met an astronaut at school."'},
    {q:'What did the astronaut say about space?',o:['It is beautiful.','It is scary.','It is small.'],ex:'Cô phi hành gia nói: "Space is beautiful."'},
    {q:'What did Khoi do after school?',o:['He wrote a letter.','He flew a rocket.','He bought a telescope.'],ex:'Bài đọc viết: "After school, I wrote a letter to her."'}]},
  {s:9,u:'U2',text:'In my book, there is a story about a dragon. The dragon is huge and it has big horns. At first, the children think it is scary. But the dragon is wise. It helps the children. It finds their dog! Now the children and the dragon are friends.',qs:[
    {q:'At first, what do the children think?',o:['The dragon is scary.','The dragon is small.','The dragon is friendly.'],ex:'Bài đọc viết: "At first, the children think it is scary."'},
    {q:'What does the dragon find?',o:["the children's dog",'a rocket','a telescope'],ex:'Bài đọc viết: "It finds their dog!"'},
    {q:'Which word describes the dragon in the story?',o:['wise','small','fierce'],ex:'Bài đọc viết: "But the dragon is wise." Lúc đầu các bạn chỉ nghĩ nó đáng sợ thôi.'}]},
  // ---- Bộ 10 ----
  {s:10,u:'U1',text:'On Saturday, Lan went to see Professor Inkspot. He was in his shed with a large telescope. "Look through it," said the professor. Lan looked and saw a rocket in space! "An astronaut is in that rocket," he said. Lan was surprised. She thought space was very beautiful.',qs:[
    {q:'Where was the professor?',o:['in his shed','in a rocket','at school'],ex:'Bài đọc viết: "He was in his shed with a large telescope."'},
    {q:'What did Lan see through the telescope?',o:['a rocket in space','a dragon in the sky','a shed in the garden'],ex:'Bài đọc viết: "Lan looked and saw a rocket in space!"'},
    {q:'What did Lan think about space?',o:['It was very beautiful.','It was strange and scary.','It was very small.'],ex:'Bài đọc viết: "She thought space was very beautiful."'}]},
  {s:10,u:'U2',text:"Red Dragon was huge and fierce. It had sharp claws and it breathed fire at everyone. Blue Dragon was small, but it was wise and friendly. The children liked Blue Dragon, but they didn't like Red Dragon.",qs:[
    {q:'Which dragon was huge?',o:['Red Dragon','Blue Dragon','both dragons'],ex:'Bài đọc viết: "Red Dragon was huge and fierce."'},
    {q:'Blue Dragon was small, but it was ___.',o:['wise and friendly','huge and fierce','scary'],ex:'Bài đọc viết: "Blue Dragon was small, but it was wise and friendly."'},
    {q:'Which dragon did the children like?',o:['Blue Dragon','Red Dragon','both dragons'],ex:'Bài đọc viết: "The children liked Blue Dragon".'}]}
  ]
};
if (typeof module !== 'undefined') module.exports = QUESTION_BANK;
