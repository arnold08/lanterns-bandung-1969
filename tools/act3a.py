# Act Three on Storyline A (the drawing path). The main path in ../story/ is this storyline with the sketchbook, so
# most parts point there (M); the diary, the hug and the other last words are written here. See act3e.py for the kinds of parts.
#   scene `md=False`   the story files already hold the whole scene on the main path
#   Q(..., None, ...)  the choice is already in the main path
import runpy
globals().update({k:v for k,v in runpy.run_path('act3e.py').items() if k in ('M','T','first_word','SUB','PLANE','Q','H','DIARY','HUG','night_en','night_id','sleep_id')})
SK = {'bp5': 'sketchbook'}
both = lambda a, b: dict(a, **b)
WRITE, CANALS, RUN = {'bp6': 'write'}, {'bp6': 'canals'}, {'bp6': 'run'}

ACT3A = {}
# ---------------------------------------------------------------- English
moon_en = ("She drew the shop:", "the hall at Santa Angela on the morning of the moon", "the shop on the morning of the moon, with half the street inside it")
look_en = ["“Is my nose that big?” said Mang Ujang, leaning over her arm.",
  "“Exactly that big,” said Cici. “Lin-Lin, did you draw this?”",
  "Alin nodded. Cici turned the paper over and ran her finger along the squares: Monday, nine o’clock, arithmetic. Tuesday, ten o’clock, singing.",
  "“So I’ll know where you are,” she said slowly. “Every hour of the day.”",
  "Alin hadn’t thought of that. She wished she had.",
  "“Lin-Lin,” said Cici. “Lin-Lin.”"]
bye_en = "The train pulled out. Cici leaned from the window, {}, until she was only a hand, and then only the train, and then only the sound of it."
draw_en = "Oma Lies’s sketchbook still lay in Alin’s satchel, with more than half its pages blank. One evening she sharpened her pencil and drew the station: the lamp, the wet track, the place where the platform stopped. The next evening she drew the roof, and the evening after that she drew the shop. Nobody had asked her to. It wasn’t for anyone’s suitcase. She drew them because she wanted to see how they were made."
hang_en = "She pinned the station to the wall above the table."
train_en = ["“Where’s the train?” asked Bun Bun.", "“It’s already gone,” said Alin."]
photo_en = "Under her arm was a sketchbook with a marbled cover, worn soft at the corners."
ACT3A['en'] = [
 dict(n=13, t="The empty window", bg='window', md=False, parts=[M("On the last Saturday", "She cried quietly")]),
 dict(n=14, t="The Alun-alun at night", bg='alun', md=False, parts=[
  M("Koko found her", "Alin looked at the sketchbook"),
  Q('bp5', None, "What does Alin do with her money and her idea?", [
   ('sketchbook', "Finish the sketchbook as the gift, and spend the money on something for the family", "Alin takes the sketchbook out of her satchel and counts the pages that are still blank."),
   ('diary', "Rush back to Braga and buy the tulip diary after all", "Alin thinks of the tulip on the cover. At least it is something she can hold in her hands."),
   ('hug', "Hand the money to Mama for the shop, and give Cici a long hug", "Alin knots the handkerchief again, tightly. She knows somebody who needs it more.")]),
 ]),
 dict(n=15, t="Bandung untuk Cici", bg='lamp', parts=[
  M("On Sunday evening Cici", "Alin went on sorting", 'shop'),
  H("If she finishes the sketchbook"),
  M("She drew for three nights", "She drew for three nights", when=SK),
  M("On the second night", "On the second night", 'suitcase', SK),
  M("She drew the shop:", when=both(SK, {'bp4': 'hall'})),
  SUB(*moon_en, when=both(SK, {'bp4': 'home'}), cond="if she stayed at home for the moon landing"),
  M("On the last night she drew", "With the money she bought", when=SK),
  H("If she buys the tulip diary"),
  T(["On Monday after school she took the bemo back to Braga, and this time she didn’t look at the empty square of velvet. The man behind the counter remembered her. He wrapped the tulip diary in tissue paper. It was pretty. Cici would like it. Alin told herself so all the way home.",
     "There was enough left for a stack of pale-blue airmail letter sheets, and for a new piggy bank for Bun Bun, a cat this time, with his thirty-seven rupiah back inside."], DIARY, 'braga'),
  T([night_en], DIARY, 'suitcase'),
  T(["In the morning she took her school timetable out of her satchel. It had gone soft along the folds. On one side were her lessons, in squares, Monday to Saturday. On the other sat Mang Ujang with his cap and his sacks and his scale. She could copy the lessons from Yenny. She folded the timetable once more and slipped it inside the cover of the diary, and only then did it feel like a present from her."], DIARY, 'shop'),
  H("If she gives Mama the money"),
  T(["First she counted out thirty-seven rupiah for Bun Bun. Then she untied the handkerchief on the shop counter, in front of Mama, and pushed all the rest across.",
     "“It’s for the shop,” said Alin. “For the sugar, or the school fees. Whatever needs it.”",
     "Mama looked at the money for a long time. She wrote the amount in the book, and beside it, where the customer’s name should go, she wrote *Alin*. The next day a stack of pale-blue airmail letter sheets was lying on Alin’s pillow. “That’s for answering your Cici’s letters,” said Mama."], HUG, 'shop'),
  T([night_en], HUG, 'suitcase'),
  T(["In the morning she took her school timetable out of her satchel, with her lessons on one side and Mang Ujang on the other. She looked at it for a while. Then she folded it very small and put it in her pocket, and kept it for the station."], HUG, 'shop'),
  H("In every version"),
  M("The night before Cici left", "It was due that week", bg='page'),
  H("If she drew the sketchbook"),
  M("Beside her lay", "She sharpened her pencil, and", when=SK, bg='page'),
  H("If she buys the diary, or gives Mama the money"),
  T([
     "Oma Lies’s sketchbook had come out of the satchel with it. Plenty of its pages were blank too, and they had never frightened her. Whenever she opened it, she only wondered what ought to stand there.",
     "She tried looking at the other sheet the same way. It was only a piece of ground where nobody had built anything yet.",
     "She sharpened her pencil, and put down the first line."], DIARY, 'page'),
  T([
     "Oma Lies’s sketchbook had come out of the satchel with it. Plenty of its pages were blank too, and they had never frightened her. Whenever she opened it, she only wondered what ought to stand there.",
     "She tried looking at the other sheet the same way. It was only a piece of ground where nobody had built anything yet.",
     "She sharpened her pencil, and put down the first line."], HUG, 'page', md=False),
 ]),
 dict(n=16, t="Stasiun Bandung", bg='station', parts=[
  M("The whole family went to the station", "Mang Ujang laughed so loudly"),
  M("When the guard blew the first whistle", "“Lin-Lin,” she said", when=SK),
  H("The present: the tulip diary"),
  T(["When the guard blew the first whistle, Alin pushed the diary into Cici’s hands. Bun Bun held out his button. “For emergencies,” he said.",
     "Cici stroked the tulip on the cover. “It’s lovely,” she said, and opened it, and there was the timetable. She unfolded it. She looked at the page, and she looked up at the man himself, standing there under the very same cap."] + look_en, DIARY),
  H("The present: a hug"),
  T(["When the guard blew the first whistle, Bun Bun held out his button. “For emergencies,” he said. Then everyone looked at Alin, and Alin had nothing in her hands.",
     "So she put them round Cici instead. She held on until she could feel Cici’s heart going, and while she held on she slipped the timetable, with Mang Ujang on the back, into the pocket of the winter coat over Cici’s arm. Cici felt it. She took it out and unfolded it.",
     "She looked at the page, and she looked up at the man himself, standing there under the very same cap."] + look_en, HUG),
  H("In every version"),
  M("Then she reached into her handbag", "“*Pas*,” said Cici"),
  Q('bp6', None, "What are Alin’s last words to Cici?", [
   ('write', "“Write first. I’ll write back faster.”", "Alin presses her face into Cici’s shoulder. There is time for one thing."),
   ('canals', "“Don’t forget the canals freeze. Don’t fall in.”", "Alin remembers a whisper in the dark, months ago: imagine me on skates."),
   ('run', "She says nothing and runs alongside the train as far as the platform goes", "Alin opens her mouth, and nothing comes out.")]),
  M("“Write first,” Alin said", "The train pulled out.", when=both(SK, WRITE)),
  H("“Write first. I’ll write back faster.” (the diary, then the hug)"),
  T(["“Write first,” Alin said into her shoulder. “I’ll write back faster.”", bye_en.format("with the diary held against her chest, waving")], both(DIARY, WRITE)),
  T(["“Write first,” Alin said into her shoulder. “I’ll write back faster.”", bye_en.format("waving with both hands")], both(HUG, WRITE)),
  H("“Don’t forget the canals freeze. Don’t fall in.”"),
  T(["“Don’t forget the canals freeze,” Alin said into her shoulder. “Don’t fall in.”",
     "Cici laughed so suddenly that she hiccupped. She was still laughing when the train pulled out, leaning from the window and pretending to skate with two fingers along the sill, until she was only a hand, and then only the train, and then only the sound of it."], CANALS),
  H("She says nothing and runs"),
  T(["The train began to move, and Alin found that she had no words left at all. So she ran. She ran beside the window with Cici’s hand stretched out above her, past the porters and the baskets and the last lamp, until the platform stopped and she had to. She stood there with her chest burning until the train was only a sound. Then she walked back to the others, and nobody asked her anything."], RUN),
  H("In every version"),
  M("Mama watched the empty track", "Alin thought of Ci Hwa"),
  M("On the way home, a small plane", "Bun Bun asked if he could be the pilot", when=PLANE, cond="only if Alin told Koko “Then an aeroplane” at the moon-night dinner"),
 ]),
 dict(n=17, t="Cita-citaku", bg='shop', parts=[
  M("In September the rains", "“No,” said Mama"),
  M("Every morning now", "“See,” said Ci Hwa", 'roof'),
  M("That week Koko had news", "“Must you?” said Mama", 'dusk69'),
  M("One evening Alin pinned", None, 'dusk69', SK),
  dict(k='game', kind='han', bg='dusk69', when=SK),  # hanging the timetable above the table (index.html)
  M("“He’s watching me eat", "“Good,” said Ci Hwa", 'dusk69', SK),
  H("If Cici has the timetable, the passage about pinning it to the wall becomes"),
  T([draw_en], DIARY), T([draw_en], HUG, md=False),
  T([hang_en], DIARY, 'dusk69'), T([hang_en], HUG, 'dusk69', md=False),
  dict(k='game', kind='han', bg='dusk69', when={'bp5': ['diary', 'hug']}),  # the same game, with the station
  T(train_en, DIARY, 'dusk69'), T(train_en, HUG, 'dusk69', md=False),
  H("In every version"),
  M("On Monday morning Suster", "In the margin,", 'hill', essay=[
     "On Monday morning Suster Fransiska handed back the *Cita-citaku* essays she had read. Alin was secretly proud that she had filled two whole pages.",
     "*I want to be an architect. I want to draw the buildings of Bandung, and one day build new ones.* Near the bottom she had also written: *I want other people’s sisters to have something beautiful to remember, too.*",
     "In the margin, in Suster Fransiska’s spidery red ink: *Zeer goed.* Very good. And underneath, in Indonesian: *Then begin.*"]),
  M("At the next desk, Yenny", "“So that’s a yes", 'hill'),
  M("At the end of the month", "They stayed up there", 'lantern'),
  *first_word("en"), M("Later that night, in the bedroom", "At the bottom of the page", 'night69'),
 ]),
 dict(n=18, t="April 1972", bg='letter72', parts=[
  M("Cici kept her promise", "They read the letter together"), M("*Lin-Lin,* it began", bg='leiden'),
  M("Inside was a photograph.", bg='leiden', when=SK),
  SUB("Inside was a photograph.", photo_en, "Under her arm was a diary with a tulip on the cover, so full that it no longer shut, with the corner of an old school timetable sticking out.", DIARY, 'leiden', "if she bought the tulip diary"),
  SUB("Inside was a photograph.", photo_en, "She had both arms wrapped round herself, as if somebody were hugging her, and from her coat pocket stuck the corner of an old school timetable.", HUG, 'leiden', "if she gave Mama the money"),
  M("*Tell Bun Bun,*", "*Tell Papa,*", 'leiden'),
  dict(k='letter', md="*Then her reply and the closing words, as the main path. If she gave Mama the money, the line for choice 5 is:*\n\n- Money to Mama: *{hug_A}*"),
  M("And now, before you close", "And one day, when you’ve almost", 'roof'),
 ]),
]
# ---------------------------------------------------------------- Indonesian (Alin tells it herself)
moon_id = ("Kugambar toko: ember-ember", "aula Santa Angela pada pagi orang mendarat di bulan", "toko pada pagi orang mendarat di bulan, dengan separuh tetangga di dalamnya")
look_id = ["“Hidung Mamang segede itu?” tanya Mang Ujang, melongok dari balik lengan Cici.",
  "“Persis segede itu,” kata Cici. “Lin-Lin, ini kamu yang gambar?”",
  "Aku mengangguk. Cici membalik kertas itu, dan jarinya menyusuri kotak-kotaknya: Senin, jam sembilan, Aritmatika. Selasa, jam sepuluh, menyanyi.",
  "“Jadi aku tahu kamu sedang di mana,” katanya pelan. “Setiap jam.”",
  "Aku tidak terpikir sampai ke situ. Coba kalau iya.",
  "“Lin-Lin,” kata Cici. “Lin-Lin.”"]
bye_id = "Kereta mulai bergerak. Cici mencondongkan badan dari jendela, {}, sampai yang terlihat tinggal tangannya, lalu tinggal keretanya, lalu tinggal suaranya, lalu tidak ada apa-apa lagi selain rel yang berkilat basah."
draw_id = "Buku sketsa Oma Lies masih ada di dalam tasku, lebih dari separuh halamannya masih kosong. Suatu malam kuraut pensilku dan kugambar stasiun: lampunya, relnya yang basah, tempat peronnya habis. Malam berikutnya kugambar atap, dan malam sesudahnya kugambar toko. Tidak ada yang menyuruh. Bukan untuk koper siapa-siapa. Kugambar semuanya karena aku ingin tahu bagaimana semua itu dibuat."
hang_id = "Gambar stasiun itu kutempelkan di dinding di atas meja."
train_id = ["“Keretanya mana?” tanya Bun Bun.", "“Sudah berangkat,” kataku."]
photo_id = "Di kepitan lengannya ada buku sketsa bersampul marmer, sudut-sudutnya sudah lembut karena sering dipegang."
ACT3A['id'] = [
 dict(n=13, t="Etalase yang Kosong", bg='window', md=False, parts=[M("Hari Sabtu terakhir", "Sepanjang jalan pulang")]),
 dict(n=14, t="Alun-alun di Malam Hari", bg='alun', md=False, parts=[
  M("Selesai makan malam", "Aku memandangi buku sketsa itu"),
  Q('bp5', None, "Apa yang kulakukan dengan uang dan ide hadiahku?", [
   ('sketchbook', "Menyelesaikan buku sketsa itu sebagai hadiah, dan memakai uangnya untuk keluarga", "Kukeluarkan buku sketsa itu dari tas, dan kuhitung halaman yang masih kosong."),
   ('diary', "Kembali ke Braga dan membeli buku harian bergambar tulip itu", "Aku teringat gambar tulip di sampulnya. Setidaknya itu sesuatu yang bisa kupegang."),
   ('hug', "Menyerahkan uangnya kepada Mama untuk toko, dan memberi Cici sebuah pelukan yang lama", "Kuikat lagi saputangan itu, kencang-kencang. Aku tahu siapa yang lebih memerlukannya.")]),
 ]),
 dict(n=15, t="Bandung untuk Cici", bg='lamp', parts=[
  M("Minggu malam, Cici", "Aku terus memilah", 'shop'),
  H("Kalau aku menyelesaikan buku sketsa"),
  M("Tiga malam aku menggambar", "Tiga malam aku menggambar", when=SK),
  M("Pada malam kedua aku terbangun", "Aku pura-pura tidur", 'suitcase', SK),
  M("Malam berikutnya aku menggambar", "Malam berikutnya aku menggambar", when=SK),
  M("Kugambar toko: ember-ember", when=both(SK, {'bp4': 'hall'})),
  SUB(*moon_id, when=both(SK, {'bp4': 'home'}), cond="kalau aku tinggal di rumah waktu pendaratan di bulan"),
  M("Pada malam terakhir kugambar", "Dengan uangku kubeli", when=SK),
  H("Kalau aku membeli buku harian tulip"),
  T(["Hari Senin sepulang sekolah aku naik bemo lagi ke Braga, dan kali ini aku tidak menoleh ke beludru yang kosong itu. Bapak di balik mejanya masih ingat. Dia bungkus buku harian bersampul tulip itu dengan kertas tipis. Bukunya cantik. Cici pasti suka. Begitu kataku kepada diriku sendiri, sepanjang jalan pulang.",
     "Sisa uangnya masih cukup untuk setumpuk kertas surat pos udara berwarna biru muda, dan untuk celengan baru buat Bun Bun, kali ini berbentuk kucing, dengan tiga puluh tujuh rupiahnya kembali di dalam."], DIARY, 'braga'),
  T([night_id, sleep_id], DIARY, 'suitcase'),
  T(["Paginya kukeluarkan jadwal pelajaranku dari tas. Kertasnya sudah lemas di bekas lipatannya. Di satu sisi ada pelajaran-pelajaranku, dalam kotak-kotak, Senin sampai Sabtu. Di sisi lain duduk Mang Ujang dengan peci, karung-karung, dan timbangannya. Pelajarannya bisa kusalin dari Yenny. Kulipat kertas itu sekali lagi dan kuselipkan di balik sampul buku harian, dan baru saat itulah rasanya hadiah itu benar-benar dariku."], DIARY, 'shop'),
  H("Kalau uangnya kuberikan kepada Mama"),
  T(["Mula-mula kuhitung tiga puluh tujuh rupiah untuk Bun Bun. Lalu kubuka ikatan saputangan itu di atas meja toko, di depan Mama, dan kudorong semua sisanya.",
     "“Buat toko,” kataku. “Buat gula, atau uang sekolah. Yang mana saja yang perlu.”",
     "Lama Mama memandangi uang itu. Dia menulis jumlahnya di buku, dan di sebelahnya, di tempat nama pelanggan, dia menulis *Alin*. Besoknya ada setumpuk kertas surat pos udara berwarna biru muda di atas bantalku. “Buat balas surat dari cicimu nanti,” kata Mama."], HUG, 'shop'),
  T([night_id, sleep_id], HUG, 'suitcase'),
  T(["Paginya kukeluarkan jadwal pelajaranku dari tas, pelajaranku di satu sisi, Mang Ujang di sisi lain. Kupandangi sebentar. Lalu kulipat kecil-kecil, kumasukkan ke saku, dan kusimpan untuk di stasiun."], HUG, 'shop'),
  H("Di semua versi"),
  M("Malam terakhir sebelum", "Karangan itu harus", bg='page'),
  H("Kalau aku menggambar buku sketsa itu"),
  M("Di sebelahku tergeletak", "Kuraut pensilku", when=SK, bg='page'),
  H("Kalau kubeli buku harian, atau uangnya kuberikan kepada Mama"),
  T([
     "Buku sketsa Oma Lies ikut keluar dari tas. Di situ juga banyak halaman kosong, tapi halaman-halaman itu tidak pernah membuatku takut. Setiap kali membukanya, yang kupikirkan cuma apa yang sebaiknya berdiri di situ.",
     "Kucoba memandang kertas yang satu lagi dengan cara yang sama. Ternyata cuma sebidang tanah yang belum dibangun apa-apa.",
     "Kuraut pensilku, lalu kutulis baris pertama."], DIARY, 'page'),
  T([
     "Buku sketsa Oma Lies ikut keluar dari tas. Di situ juga banyak halaman kosong, tapi halaman-halaman itu tidak pernah membuatku takut. Setiap kali membukanya, yang kupikirkan cuma apa yang sebaiknya berdiri di situ.",
     "Kucoba memandang kertas yang satu lagi dengan cara yang sama. Ternyata cuma sebidang tanah yang belum dibangun apa-apa.",
     "Kuraut pensilku, lalu kutulis baris pertama."], HUG, 'page', md=False),
 ]),
 dict(n=16, t="Stasiun Bandung", bg='station', parts=[
  M("Seluruh keluarga ikut", "Mang Ujang tertawa keras"),
  M("Ketika kondektur meniup peluit pertama", "“Lin-Lin,” katanya", when=SK),
  H("Hadiahnya: buku harian tulip"),
  T(["Ketika kondektur meniup peluit pertama, kusodorkan buku harian itu ke tangan Cici. Bun Bun mengulurkan kancingnya. “Buat keadaan darurat,” katanya.",
     "Cici mengusap gambar tulip di sampulnya. “Bagus sekali,” katanya, lalu dia membukanya, dan di dalamnya ada jadwal pelajaranku. Dia membuka lipatannya. Dia memandangi gambar itu, lalu memandangi orangnya, yang berdiri di situ dengan peci yang sama persis."] + look_id, DIARY),
  H("Hadiahnya: pelukan"),
  T(["Ketika kondektur meniup peluit pertama, Bun Bun mengulurkan kancingnya. “Buat keadaan darurat,” katanya. Lalu semua orang menoleh kepadaku, dan tanganku kosong.",
     "Jadi tangan itu kulingkarkan ke Cici. Kupeluk dia sampai terasa detak jantungnya, dan sambil memeluk kuselipkan jadwal pelajaranku, yang ada gambar Mang Ujang di baliknya, ke saku mantel musim dingin yang tersampir di lengannya. Cici merasakannya. Dia mengeluarkannya dan membuka lipatannya.",
     "Dia memandangi gambar itu, lalu memandangi orangnya, yang berdiri di situ dengan peci yang sama persis."] + look_id, HUG),
  H("Di semua versi"),
  M("Lalu dia merogoh tasnya", "“Pas,” kata Cici"),
  Q('bp6', None, "Apa kata-kata terakhirku kepada Cici?", [
   ('write', "“Tulis surat duluan. Nanti aku balas lebih cepat.”", "Kubenamkan mukaku di bahu Cici. Waktunya cuma cukup untuk satu kalimat."),
   ('canals', "“Ingat, kanalnya bisa beku. Jangan sampai kecebur.”", "Aku teringat bisikan Cici dalam gelap, berbulan-bulan lalu, tentang orang yang meluncur di atas kanal beku."),
   ('run', "Aku tidak berkata apa-apa, dan berlari di samping kereta sampai ujung peron", "Aku membuka mulut, dan tidak ada yang keluar.")]),
  M("“Tulis surat duluan,” kataku", "Kereta mulai bergerak.", when=both(SK, WRITE)),
  H("“Tulis surat duluan. Nanti aku balas lebih cepat.” (buku harian, lalu pelukan)"),
  T(["“Tulis surat duluan,” kataku di bahunya. “Nanti aku balas lebih cepat.”", bye_id.format("buku harian itu didekap di dada, melambai")], both(DIARY, WRITE)),
  T(["“Tulis surat duluan,” kataku di bahunya. “Nanti aku balas lebih cepat.”", bye_id.format("melambai dengan kedua tangan")], both(HUG, WRITE)),
  H("“Ingat, kanalnya bisa beku. Jangan sampai kecebur.”"),
  T(["“Ingat, kanalnya bisa beku,” kataku di bahunya. “Jangan sampai kecebur.”",
     "Cici tertawa begitu mendadak sampai cegukan. Dia masih tertawa waktu kereta mulai bergerak, mencondongkan badan dari jendela, dua jarinya pura-pura meluncur di atas kusennya, sampai yang terlihat tinggal tangannya, lalu tinggal keretanya, lalu tinggal suaranya, lalu tidak ada apa-apa lagi selain rel yang berkilat basah."], CANALS),
  H("Aku tidak berkata apa-apa, dan berlari"),
  T(["Kereta mulai bergerak, dan ternyata aku tidak punya kata-kata lagi. Jadi aku berlari. Aku berlari di samping jendela, tangan Cici terulur di atasku, melewati kuli-kuli angkut dan keranjang-keranjang dan lampu yang terakhir, sampai peronnya habis dan aku terpaksa berhenti. Aku berdiri di situ dengan dada terbakar sampai kereta itu tinggal suara. Lalu aku berjalan kembali ke keluargaku, dan tidak ada yang bertanya apa-apa."], RUN),
  H("Di semua versi"),
  M("Lama Mama memandangi rel", "Aku teringat Ci Hwa"),
  M("Dalam perjalanan pulang, sebuah pesawat kecil", "Bun Bun bertanya apa ia boleh", when=PLANE, cond="hanya kalau malam itu aku bilang kepada Koko “Kalau begitu, pesawat”"),
 ]),
 dict(n=17, t="Cita-citaku", bg='shop', parts=[
  M("Bulan September hujan", "Dua kata."),
  M("Sekarang setiap pagi", "“Tuh,” kata Ci Hwa", 'roof'),
  M("Minggu itu Koko juga", "“Harus, ya?” kata Mama", 'dusk69'),
  M("Suatu malam kutempelkan", None, 'dusk69', SK),
  dict(k='game', kind='han', bg='dusk69', when=SK),  # hanging the timetable above the table (index.html)
  M("“Dia memandangi aku makan", "“Bagus,” kata Ci Hwa", 'dusk69', SK),
  H("Kalau jadwal pelajaranku ada pada Cici, bagian tentang menempelkannya di dinding menjadi"),
  T([draw_id], DIARY), T([draw_id], HUG, md=False),
  T([hang_id], DIARY, 'dusk69'), T([hang_id], HUG, 'dusk69', md=False),
  dict(k='game', kind='han', bg='dusk69', when={'bp5': ['diary', 'hug']}),  # the same game, with the station
  T(train_id, DIARY, 'dusk69'), T(train_id, HUG, 'dusk69', md=False),
  H("Di semua versi"),
  M("Hari Senin pagi, Suster", "Di pinggir kertas,", 'hill', essay=[
     "Hari Senin pagi, Suster Fransiska mengembalikan karangan *Cita-citaku* yang sudah dia baca. Aku diam-diam bangga bisa menulis dua halaman penuh.",
     "Di bagian bawah karanganku, kutulis juga: *Saya ingin kakak-kakak orang lain juga punya sesuatu yang indah untuk dikenang.*",
     "Di pinggir kertas, dengan tinta merah Suster Fransiska yang tipis-tipis seperti kaki laba-laba: *Zeer goed.* Bagus sekali. Dan di bawahnya, dalam bahasa Indonesia: *Kalau begitu, mulailah.*"]),
  M("Di bangku sebelah, Yenny", "“Berarti boleh", 'hill'),
  M("Akhir bulan itu tiba malam", "Kami tinggal di atas sana", 'lantern'),
  *first_word("id"), M("Malamnya, di kamar", "Di bagian bawah kertas", 'night69'),
 ]),
 dict(n=18, t="April 1972", bg='letter72', parts=[
  M("Cici menepati janjinya", "Kami membaca surat itu"), M("*Lin-Lin,* begitu surat", bg='leiden'),
  M("Di dalamnya ada selembar foto.", bg='leiden', when=SK),
  SUB("Di dalamnya ada selembar foto.", photo_id, "Di kepitan lengannya ada buku harian bersampul tulip, begitu penuh sampai tidak bisa ditutup lagi, dan dari sela-selanya menyembul ujung jadwal pelajaran yang sudah tua.", DIARY, 'leiden', "kalau aku membeli buku harian tulip"),
  SUB("Di dalamnya ada selembar foto.", photo_id, "Kedua lengannya memeluk badannya sendiri, seperti sedang dipeluk seseorang, dan dari saku mantelnya menyembul ujung jadwal pelajaran yang sudah tua.", HUG, 'leiden', "kalau uangnya kuberikan kepada Mama"),
  M("*Bilang sama Bun Bun,*", "*Bilang sama Papa,*", 'leiden'),
  dict(k='letter', md="*Lalu surat balasanku dan kata penutup, sama dengan jalur utama. Kalau uangnya kuberikan kepada Mama, bagian untuk Pilihan 5 menjadi:*\n\n- Uang untuk Mama: *{hug_A}*"),
  M("Foto Cici di Floriade itu masih kusimpan", "Dan suatu hari, ketika kamu", 'roof'),
 ]),
]
