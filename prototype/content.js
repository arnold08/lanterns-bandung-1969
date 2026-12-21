// Act One text, its branches and the epilogue letter, from content.py in the project files.
window.STORY = {
 "en": {
  "ui": {
   "lang": "en",
   "next": "Turn the page →",
   "prev": "Previous page",
   "size": "Change text size",
   "choose": "Choose one to continue",
   "tap": "Tap a pin in the picture.",
   "pick": "Choose one.",
   "nextscene": "Next scene →",
   "end": "Back to the start of Act One",
   "endnote": "End of Act One",
   "offpath": "This path isn’t written yet, so the mockup carries on along the main path.",
   "pins_h2": "How will Alin get to school?",
   "pins_text": "Three ways to get to school, and coins for only one. The bemo is packed to the door. A becak would be slow and dear, but comfortable. And there’s Yenny. “Morning,” she says. She’s walking to school."
  },
  "scenes": [
   {
    "eyebrow": "Scene 1 of 17 · Toko Halim",
    "title": "Scene 1: Toko Halim",
    "bg": "shop",
    "slot": null,
    "pages": [
     {
      "kind": "text",
      "paras": [
       "Toko Halim was always the first shop awake on Jalan Kiaracondong. By six o’clock sharp its shutters were folded back, and the dawn light crept in and spread across the buckets: rice in three grades, red beans, mung beans, peanuts with their papery skins, dried chillies, candlenuts, star anise. The whole shop smelled of sacks and spices."
      ]
     },
     {
      "kind": "scale"
     },
     {
      "kind": "text",
      "paras": [
       "Alin stood behind the counter in her school blouse, an apron over the top, weighing out mung beans for Bu Imas from two doors down. The brass weights clinked onto the dish of the scale. Half a kilo, a pinch more, a pinch less. The needle settled.",
       "“Pas,” she said. Exact.",
       "“Neng Alin, your hands are getting as good as Neng Maggie’s,” Bu Imas said in Sundanese. Alin stopped short. Being compared to Cici was the highest praise there was. “Thank you,” was all she said."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Above the doorway hung the shop sign. Two years ago Papa had painted over the Chinese characters at one end, and now it read only TOKO HALIM in neat white letters. If you stood in the right light, you could still see the shapes underneath. Alin liked to look for them.",
       "Nobody in the family talked about it, except once. Alin had once caught Mama gazing at the sign for a long time. “Maybe one day we can paint the shop’s real name back,” she said."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "In the corner, Mama ran her finger down the buku bon, the credit book, where the neighbours’ debts were written in pencil. “Bu Imas, Rp 40 for last week,” Mama said gently. Bu Imas laughed and promised Friday. It was always Friday.",
       "On the stool beside the till, Papa’s copy of Pikiran Rakyat lay folded open to a headline about the government’s new Five-Year Plan: roads, rice, fertiliser, progress."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Cici came down the stairs with her law-school books under one arm, kissed Mama, stole a peanut from the bucket and winked at Alin. “Don’t be late, Alin. Suster Fransiska will make you write lines.”",
       "Upstairs, breakfast ran the way it always did. Ah Hwa had already pinned the week’s list to the wall: who swept the shop, who fetched water, who walked Bun Bun to school. She was checking the lunch tins against it, one by one."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Koko sat at the end of the table, saying nothing, eating rice with one hand and turning a broken padlock over in the other. He frowned at it as though it had asked him a question. Bun Bun put Papa’s reading glasses on the end of his nose, held up a newspaper upside down and said “Hmm. Hmm. Prices,” in Papa’s deepest voice. Even Koko snorted into his rice."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Alin went round the table with the brown bottle of cod liver oil and a spoon, like a nurse on a ward. “Everyone. One spoon.” Bun Bun clutched his throat and pretended to choke. Koko swallowed his without looking up from the padlock. “And wash your hands,” Alin added. “Koko, you’ve been fiddling with that lock since dawn.” Cod liver oil had an unusual taste, and not every child in Bandung liked it, but Alin liked holding the spoon. Helping everyone stay healthy felt calming, like a calling.",
       "Then Cici said “Ayo, everyone. Late,” and everybody moved at once. When Cici spoke, they all listened, as if it had always been meant to be that way."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Cici had already been up on the flat roof before breakfast, watering her flowers: jasmine, two roses, a row of chrysanthemums in old biscuit tins, and an orchid Mama had given her years ago.",
       "Mama had grown flowers behind the shop since before any of the children were born. Cici had her hands for it. Alin hoped she did too."
      ]
     }
    ]
   },
   {
    "eyebrow": "Scene 2 of 17 · The way to school",
    "title": "Scene 2: The way to school",
    "bg": "street",
    "slot": null,
    "pages": [
     {
      "kind": "text",
      "paras": [
       "At the corner, Bun Bun was crouched by the gutter watching a column of ants, his school shorts already dusty.",
       "“Take him to the end of the road,” Mama called. “Then go.”",
       "Alin walked him to the gate of his primary school, then hurried back to the main road with her satchel bumping on her hip. Three ways to get to school, and only enough coins in her pocket for one of them."
      ]
     },
     {
      "kind": "pins",
      "text": "Three ways to get to school, and coins for only one. The bemo is packed to the door. A becak would be slow and dear, but comfortable. And there’s Yenny. “Morning,” she says. She’s walking to school.",
      "q": "How will Alin get to school?",
      "opts": [
       {
        "id": "bemo",
        "key": "A",
        "label": "The bemo",
        "hint": "Squeeze in",
        "main": true,
        "echo": "Alin squeezes in between a basket of salted fish and a boy reading a comic."
       },
       {
        "id": "becak",
        "key": "B",
        "label": "A becak",
        "hint": "A little treat",
        "main": false,
        "echo": "Alin climbs in, and the becak man pedals past the packed bemo, ringing his bell."
       },
       {
        "id": "walk",
        "key": "C",
        "label": "Yenny",
        "hint": "Walk together",
        "main": false,
        "echo": "Alin runs down the road, and Yenny takes her hand."
       }
      ]
     },
     {
      "kind": "text",
      "paras": [
       "The bemo came puttering up with its little snout and its blue smoke, already full, and the driver waved her in anyway. She folded herself onto the bench between a lady with a basket of salted fish and a schoolboy reading a comic."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "The bemo rattled west along Jalan Ahmad Yani, which became Jalan Asia Afrika. They passed the Savoy Homann Hotel, white and curved like the bow of a ship. Then they passed Gedung Merdeka."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Alin always looked at Gedung Merdeka. In 1955, before she could remember, the leaders of twenty-nine nations from Asia and Africa had met inside it. Papa said the whole city had been scrubbed and painted for them. He had stood on Jalan Asia Afrika with Cici on his shoulders, waving a little paper flag as the delegates walked by.",
       "Cici had been eight. Alin had not even been born. Sometimes it felt as though Cici had been everywhere first, and done everything first."
      ]
     }
    ]
   },
   {
    "eyebrow": "Scene 3 of 17 · Santa Angela",
    "title": "Scene 3: Santa Angela",
    "bg": "hill",
    "slot": null,
    "pages": [
     {
      "kind": "text",
      "paras": [
       "Santa Angela stood on Jalan Merdeka with its long white corridors and its green shutters. St Peter’s Cathedral was just along the road, and its bells marked the hours. You hardly ever saw the church from school, but you always heard it. The Ursuline sisters moved through the corridors in their habits, quick and quiet."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Suster Fransiska had come from Holland before the war and had never gone back. She tapped the blackboard. “Cita-citaku,” she wrote. My ambition. “Two pages. Due at the end of August. I want to know who you will become.”"
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Yenny, at the next desk, already knew: a doctor, like her uncle in Jakarta. The girl behind them wanted to be a teacher. Alin stared at the empty page. Cici was going to get her law degree and be a prosecutor or an advocate, or maybe a notary. Koko was going to be something with machines, or maybe electronics. Alin was going to be… Alin.",
       "She wrote her name at the top of the page, “Theresia Yuliana”. Then, nothing."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "After lunch a vaccination team arrived with a cool box and a queue of nervous girls. The government was trying to stamp out smallpox, the nurse explained, one village and one school at a time. Alin rolled up her sleeve first, as she always did. While the nurse worked, she asked, “Do you think one day nobody will get smallpox at all?”",
       "“That’s the idea, Neng,” said the nurse. “That’s why we’re here.”"
      ]
     }
    ]
   },
   {
    "eyebrow": "Scene 4 of 17 · The announcement",
    "title": "Scene 4: The announcement",
    "bg": "dusk",
    "slot": null,
    "pages": [
     {
      "kind": "text",
      "paras": [
       "Dinner at the Halims’ was loud. Rice, sayur asem, fried tempe, salted fish, and seven people talking over each other above the shop. Well, six. Koko had come in and put his badminton racquet away, and was listening to the talk, only now and then putting in a word. Bun Bun was explaining, with great excitement, the column of ants he had seen that morning, his eyes hunting for anyone who would listen.",
       "Then Papa tapped his glass with his chopsticks, which he had never done before."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Cici put down her spoon. Her voice wobbled, only once. “I’ve been accepted,” she said. “Leiden. To continue my law studies. I leave in August.”"
      ]
     },
     {
      "kind": "text",
      "paras": [
       "For a moment nobody said anything. Bun Bun cheered first. Then Mama smiled and hugged Cici, and the younger ones began to understand, and to wonder. Papa smiled proudly, a smile that held who knew how many hundred feelings. Koko, who never said much, reached across and squeezed Cici’s shoulder. Ah Hwa was already asking practical questions: when exactly, by plane or by ship, and what you wore when canals froze."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Alin smiled because everyone was smiling. Inside, something went very quiet, like a shop at night with the shutters down."
      ]
     },
     {
      "kind": "list",
      "q": "What does Alin do?",
      "opts": [
       {
        "id": "o0",
        "key": "A",
        "label": "Say congratulations",
        "hint": "Main path",
        "main": true,
        "echo": "Alin hugs Cici and says congratulations. The quiet feeling she keeps to herself."
       },
       {
        "id": "o1",
        "key": "B",
        "label": "Ask, maybe too loudly, “But who will help Mama with the house?”",
        "hint": "",
        "main": false,
        "echo": "The words are out before she can stop them, and the whole table turns to look."
       },
       {
        "id": "o2",
        "key": "C",
        "label": "Leave the table and go up to the roof",
        "hint": "",
        "main": false,
        "echo": "Alin goes up to the roof, where Cici’s flowers are."
       }
      ]
     }
    ]
   },
   {
    "eyebrow": "Scene 5 of 17 · Lights out",
    "title": "Scene 5: Lights out",
    "bg": "night",
    "slot": null,
    "pages": [
     {
      "kind": "text",
      "paras": [
       "That night the three sisters lay on their mattresses in the room they shared. Ah Hwa fell asleep the moment her head touched the pillow, as she always did, with tomorrow’s list tucked underneath it. Through the window came the sound of a late bajigur seller and the distant clank of trains at Kiaracondong station."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "“Lin-Lin,” Cici whispered. “Are you still awake?”",
       "“I’m happy for you.”",
       "“I know.” A pause. “It’s far, isn’t it?”",
       "“Is it cold there?”",
       "“Very. Oma Lies says the canals freeze in winter and people skate on them.” Cici laughed softly. “Imagine me on skates.”", "“But August is still zomer,” she added. “Summer. Time for me to settle in, and sort out somewhere to live, and the right clothes.”"
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Under Cici’s bed was a biscuit tin that seemed to have been there since before Alin was born. In it were postcards and pictures cut from magazines: the Eiffel Tower, a London double-decker, snow on a mountain, a windmill in a field of tulips. Cici had started collecting them when she was smaller than Bun Bun. Now one of those places was going to be real."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "“Will you write every month?” Alin whispered.",
       "“Every month.” Cici was quiet for a moment. “You know what I’d really like? A telephone with a little television in it, so we could see each other while we talk on the phone, even from opposite ends of the world. Like in the comics.”",
       "Alin giggled into her pillow. It was the silliest thing she had ever heard."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Alin could not imagine it. She could not imagine the room without Cici’s breathing in it. She lay awake after Cici fell asleep and made up her mind.",
       "Cici would not leave Bandung empty-handed. Alin would give her a keepsake, something that would remind her of home every single day, even among frozen canals, or windmills in fields of tulips."
      ]
     }
    ]
   }
  ]
 },
 "id": {
  "ui": {
   "lang": "id",
   "next": "Balik halaman →",
   "prev": "Halaman sebelumnya",
   "size": "Ubah ukuran huruf",
   "choose": "Pilih salah satu",
   "tap": "Ketuk salah satu tanda di gambar.",
   "pick": "Pilih salah satu.",
   "nextscene": "Adegan berikutnya →",
   "end": "Kembali ke awal bagian Kabar",
   "endnote": "Akhir bagian Kabar",
   "offpath": "Jalur ini belum ditulis, jadi contoh ini berlanjut lewat jalur utama.",
   "pins_h2": "Aku naik apa ke sekolah?",
   "pins_text": "Uang sakuku cuma cukup untuk sekali naik. Bemo yang lewat sudah penuh sesak sampai ke pintu. Naik becak memang enak, tapi lama, dan ongkosnya lebih mahal. Lalu ada Yenny. “Selamat pagi,” katanya. Dia mau jalan kaki ke sekolah."
  },
  "scenes": [
   {
    "eyebrow": "Adegan 1 dari 17 · Toko Halim",
    "title": "Adegan 1: Toko Halim",
    "bg": "shop",
    "slot": null,
    "pages": [
     {
      "kind": "text",
      "paras": [
       "Toko Halim selalu bangun paling pagi di seluruh Jalan Kiaracondong.",
       "Jam enam tepat, pintu-pintu lipatnya sudah didorong ke samping, berderak seperti orang tua yang menggeliat, dan cahaya fajar menyelusup dan menyebar ke atas ember-ember di depan meja. Beras tiga macam, dari yang pera sampai yang pulen. Kacang merah, kacang hijau, kacang tanah yang kulitnya rontok kalau disentuh. Cabe merah, kemiri, bunga lawang yang bentuknya seperti bintang kecil."
      ]
     },
     {
      "kind": "scale"
     },
     {
      "kind": "text",
      "paras": [
       "Kalau ada yang bertanya aroma masa kecilku, jawabannya bukan masakan Mama. Aroma masa kecilku adalah karung goni dan rempah, ditambah sedikit minyak tanah dari drum di sudut belakang.",
       "Pagi itu aku berdiri di balik meja dengan blus seragam tertutup celemek, menimbang kacang hijau untuk Bu Imas, tetangga dua pintu dari kami. Anak timbangan kuningan berdenting di piringan. Setengah kilo. Kurang sejumput, tambah sejumput. Jarumnya berhenti bergoyang."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "“Pas,” kataku.",
       "“Euleuh, Neng Alin,” kata Bu Imas, mengintip jarum itu seakan tidak percaya. “Tanganmu sudah secekatan Neng Maggie.”",
       "Aku tertegun. Disamakan dengan Cici adalah pujian tertinggi.",
       "“Terima kasih,” jawabku singkat."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Timbangan itu lebih tua daripada aku. Konon Engkong membelinya dari pedagang yang sudah pulang ke Negeri Belanda. Dia tukar dengan tiga karung gula dan sebuah janji yang tidak pernah ditagih. Papa tidak pernah membenarkan cerita itu, tapi juga tidak pernah membantahnya, dan di keluarga kami begitulah sebuah cerita menjadi benar."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Di atas pintu tergantung papan nama toko. Dua tahun lalu Papa mengecat ulang ujung kirinya, menutup aksara Tionghoa yang dulu ada di situ, sehingga yang tersisa hanya TOKO HALIM dengan huruf yang dicat rapi. Tapi cat itu tidak pernah benar-benar menang. Kalau kamu berdiri di tempat yang tepat dan matahari datang dari sudut tertentu, huruf-huruf lama itu masih samar terlihat, seperti bekas telapak tangan di kaca jendela. Aku suka mencarinya."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Di rumah tidak ada yang membicarakannya, kecuali sekali. Aku pernah memergoki Mama memperhatikan papan itu, lama sekali. “Mungkin suatu hari bisa kita cat lagi nama asli toko ini,” katanya.",
       "Ada hal-hal yang di rumah yang tidak kami bicarakan. Bukan karena tidak penting, tapi karena terlalu penting."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Di pojok ruangan, Mama menyusurkan jarinya di sepanjang buku bon, buku hutang para tetangga yang ditulis dengan pensil, supaya bisa dihapus kalau sudah lunas. “Bu Imas, empat puluh rupiah yang minggu kemarin,” katanya lembut. Bu Imas tertawa dan berjanji hari Jumat. Selalu hari Jumat. Kurasa di seluruh Kiaracondong tidak ada hari yang menyeret janji sebanyak hari Jumat."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Di bangku dekat laci uang, Pikiran Rakyat milik Papa terlipat di halaman berita tentang Repelita, rencana pembangunan lima tahun yang baru: jalan, beras, pupuk, kemajuan. Papa membaca berita semacam itu setiap pagi, seperti membaca ramalan cuaca, dengan harapan dan sedikit sangsi.",
       "Lalu Cici turun tangga dengan buku-buku sekolah hukum di kepitan lengannya. Ia mencium pipi Mama, mencomot sebutir kacang dari ember, dan mengedipkan mata kepadaku. “Jangan telat, Lin. Nanti Suster Fransiska menyuruhmu menulis seratus kalimat.”"
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Di lantai atas, sarapan berjalan seperti biasa, artinya seperti pasar kecil. Ci Hwa sudah menempelkan daftar minggu ini di dinding: siapa menyapu toko, siapa mengambil air, siapa mengantar Bun Bun ke sekolah. Ia mencocokkan rantang bekal dengan daftar itu satu per satu, bibirnya bergerak tanpa suara. Ci Hwa percaya pada daftar seperti Papa percaya pada timbangannya."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Koko duduk di ujung meja, makan nasi dengan satu tangan sementara tangan yang lain membolak-balik gembok rusak. Ia mengerutkan dahi ke arah gembok itu seolah-olah gembok itu baru saja menanyakan sesuatu yang kurang sopan. Bun Bun memasang kacamata baca Papa di ujung hidungnya, mengangkat koran terbalik, dan berkata “Hm. Hm. Harga-harga,” dengan suara Papa yang paling berat. Bahkan Koko pun mendengus ke dalam nasinya."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Aku berkeliling meja membawa botol cokelat isi minyak ikan dan sebuah sendok, seperti suster di bangsal rumah sakit. “Semua. Satu sendok.” Bun Bun mencengkeram lehernya dan pura-pura tersedak, lengkap dengan kaki menendang-nendang. Koko menelan bagiannya tanpa mengangkat mata dari gembok. “Cuci tangan,” tambahku. “Koko, gembok itu sudah diutak-atik dari subuh.”",
       "Minyak ikan itu rasanya unik, dan sepertinya tidak semua anak di Bandung suka. Tapi aku suka memegang sendoknya. Menolong orang-orang untuk hidup sehat rasanya menenangkan, seperti panggilan hidup."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Lalu Cici berkata, “Ayo, semua. Telat,” dan semua orang bergerak sekaligus. Kalau Cici bicara, kita semua mendengarkan. Seperti sudah semestinya sedari dulu.",
       "Sebelum sarapan, Cici sudah naik ke atap datar di atas toko untuk menyiram bunga-bunganya: melati, dua pohon mawar, sederet krisan di kaleng-kaleng biskuit bekas, dan sebatang anggrek pemberian Mama bertahun-tahun lalu. Mama sudah menanam bunga di belakang toko sejak sebelum kami lahir, dan Cici mewarisi bakat berkebun-nya. Apa saja yang ia tanam pasti tumbuh. Diam-diam aku berharap tanganku juga sedingin dia. Diam-diam pula aku ragu."
      ]
     }
    ]
   },
   {
    "eyebrow": "Adegan 2 dari 17 · Sekolah",
    "title": "Adegan 2: Sekolah",
    "bg": "street",
    "slot": null,
    "pages": [
     {
      "kind": "text",
      "paras": [
       "Di tikungan, Bun Bun berjongkok di pinggir selokan, memperhatikan barisan semut. Celana seragamnya sudah berdebu padahal sekolah belum mulai.",
       "“Tolong antar dia sampai ujung jalan,” seru Mama dari pintu. “Baru kamu berangkat.”",
       "Kuantar ia sampai gerbang sekolahnya, lalu bergegas kembali ke jalan besar, tas memukul-mukul pinggulku. Ada tiga cara untuk sampai ke sekolah, dan uang di sakuku hanya cukup untuk satu."
      ]
     },
     {
      "kind": "pins",
      "text": "Uang sakuku cuma cukup untuk sekali naik. Bemo yang lewat sudah penuh sesak sampai ke pintu. Naik becak memang enak, tapi lama, dan ongkosnya lebih mahal. Lalu ada Yenny. “Selamat pagi,” katanya. Dia mau jalan kaki ke sekolah.",
      "q": "Aku naik apa ke sekolah?",
      "opts": [
       {
        "id": "bemo",
        "key": "A",
        "label": "Bemo",
        "hint": "Ikut berdesakan",
        "main": true,
        "echo": "Aku menyelinap masuk, terjepit di antara keranjang ikan asin dan anak laki-laki yang asyik membaca komik."
       },
       {
        "id": "becak",
        "key": "B",
        "label": "Becak",
        "hint": "Sesekali boleh",
        "main": false,
        "echo": "Aku naik, dan tukang becak mengayuh santai melewati bemo yang penuh sesak sambil membunyikan belnya."
       },
       {
        "id": "walk",
        "key": "C",
        "label": "Yenny",
        "hint": "Jalan kaki saja",
        "main": false,
        "echo": "Aku berlari menghampirinya, dan Yenny langsung menggandeng tanganku."
       }
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Bemo datang terbatuk-batuk dengan moncongnya yang pendek dan asap birunya. Sudah penuh, tapi sopirnya tetap melambai menyuruhku naik. Di Bandung, bemo tidak pernah benar-benar penuh. Selalu ada tempat untuk satu orang lagi, asal orang itu mau melipat dirinya seperti kertas lipat. Aku melipat diri di bangku, di antara seorang ibu dengan keranjang ikan asin dan seorang anak laki-laki yang asyik membaca komik silat."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Bemo berderak ke barat menyusuri Jalan Ahmad Yani, yang di ujungnya berganti nama menjadi Jalan Asia Afrika. Kami melewati Hotel Savoy Homann, putih dan melengkung seperti haluan kapal yang sedang berlayar entah ke mana. Lalu Gedung Merdeka."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Aku selalu menoleh ke Gedung Merdeka. Tahun 1955, pemimpin dua puluh sembilan negara dari Asia dan Afrika bertemu di dalamnya. Kata Papa, seluruh kota digosok dan dicat untuk menyambut mereka. Papa berdiri di tepi Jalan Asia Afrika dengan Cici di pundaknya, melambai-lambaikan bendera kertas kecil ketika para delegasi lewat. Cici waktu itu delapan tahun. Aku bahkan belum lahir.",
       "Kadang-kadang rasanya Cici sudah lebih dulu berada di mana-mana, mengalami segala sesuatu. Aku selalu datang sesudahnya, seperti tamu yang datang ke pesta waktu setengah makanannya sudah habis."
      ]
     }
    ]
   },
   {
    "eyebrow": "Adegan 3 dari 17 · Santa Angela",
    "title": "Adegan 3: Santa Angela",
    "bg": "hill",
    "slot": null,
    "pages": [
     {
      "kind": "text",
      "paras": [
       "Santa Angela berdiri di Jalan Merdeka dengan lorong-lorongnya yang panjang dan putih, dan jendela-jendela berdaun hijau. Katedral Santo Petrus hanya beberapa langkah dari situ, dan loncengnya menandai jam demi jam. Walaupun kita jarang melihat gereja itu dari sekolah, kita selalu mendengarnya. Para suster Ursulin melintas di lorong dengan jubah mereka, cepat dan tanpa suara, seperti burung yang melesat ke mana mereka harus terbang."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Suster Fransiska datang dari Negeri Belanda sebelum perang dan tidak pernah pulang lagi. Ia mengetukkan kapur ke papan tulis. “Cita-citaku,” tulisnya. “Dua halaman. Dikumpulkan akhir Agustus. Saya ingin tahu kalian ingin menjadi siapa.”"
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Yenny, di bangku sebelah, sudah tahu jawabannya: dokter, seperti pamannya di Jakarta. Anak di belakang kami ingin jadi guru. Aku menatap kertas kosong. Cici akan menjadi sarjana hukum, mungkin jaksa atau pengacara, atau mungkin notaris. Koko akan menjadi sesuatu yang ada hubungannya dengan mesin, atau mungkin elektronik. Aku akan menjadi… Alin.",
       "Kutulis namaku di bagian atas kertas. “Theresia Yuliana”. Lalu, kosong.",
       "Ternyata kertas kosong bisa lebih berisik daripada Pasar Kosambi."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Selepas makan siang datang rombongan juru vaksin membawa kotak pendingin, disambut sebaris anak perempuan yang mendadak pucat. Pemerintah sedang berusaha memberantas cacar, jelas ibu mantri, satu desa dan satu sekolah demi satu. Seperti biasa, aku yang pertama menggulung lengan baju. Sementara ia bekerja, aku bertanya, “Bu, nanti suatu hari tidak ada lagi orang yang kena cacar, ya?”"
      ]
     },
     {
      "kind": "text",
      "paras": [
       "“Memang itu maksudnya, Neng,” kata ibu mantri. “Makanya kami datang.”",
       "Ia mengatakannya dengan yakin sekali, seperti Bu Imas berkata soal hari Jumat. Bedanya, aku percaya pada ibu mantri."
      ]
     }
    ]
   },
   {
    "eyebrow": "Adegan 4 dari 17 · Meja Makan",
    "title": "Adegan 4: Meja Makan",
    "bg": "dusk",
    "slot": null,
    "pages": [
     {
      "kind": "text",
      "paras": [
       "Makan malam di keluarga Halim selalu ramai. Nasi, sayur asem, tempe goreng, ikan asin, dan tujuh orang yang bicara bersamaan di ruang atas toko. Ralat: enam. Koko biasanya datang, menyimpan raket bulutangkisnya, dan menyimak obrolan di meja, hanya sesekali menyahut. Bun Bun sedang menjelaskan soal semut baris-berbaris yang dia lihat tadi pagi, penuh semangat, matanya memburu tatapan, mencari perhatian siapa pun yang mau mendengar.",
       "Lalu Papa mengetuk gelasnya dengan sumpit."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Papa tidak pernah melakukan itu sebelumnya. Papa adalah orang yang membiarkan meja makan ribut seperti membiarkan hujan turun.",
       "Cici meletakkan sendoknya. Suaranya bergetar, sekali saja. “Aku diterima,” katanya. “Di Leiden. Untuk melanjutkan kuliah hukum. Bulan Agustus aku berangkat.”",
       "Sejenak tidak ada yang bersuara. Bahkan sendok-sendok pun diam."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Bun Bun yang pertama bersorak. Lalu Mama tersenyum dan memeluk Cici, adik-adiknya mulai sadar dan bertanya-tanya. Papa tersenyum bangga, di balik senyum yang menyimpan entah berapa ratus macam emosi. Koko, yang jarang sekali bicara, mengulurkan tangan menyeberangi meja dan meremas bahu Cici. Ci Hwa langsung mengajukan pertanyaan praktis: kapan persisnya, naik pesawat atau kapal, dan apa yang dipakai orang kalau kanal-kanal membeku."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Aku tersenyum karena semua orang tersenyum. Di dalam, ada sesuatu yang mendadak sunyi, seperti toko pada malam hari, ketika pintu-pintu lipat sudah ditutup, lampu sudah dimatikan, dan yang tersisa hanya bau karung.",
       "Belakangan aku tahu, begitulah rasanya akan ditinggal. Mula-mula hanya sunyi. Perasaannya datang kemudian, kalau sudah tidak ada yang melihat."
      ]
     },
     {
      "kind": "list",
      "q": "Apa yang kulakukan?",
      "opts": [
       {
        "id": "o0",
        "key": "A",
        "label": "Mengucapkan selamat",
        "hint": "Jalur utama",
        "main": true,
        "echo": "Aku memeluk Cici dan mengucapkan selamat. Rasa sunyi itu kusimpan sendiri."
       },
       {
        "id": "o1",
        "key": "B",
        "label": "Bertanya, mungkin terlalu keras, “Terus siapa yang bantu Mama mengurus rumah?”",
        "hint": "",
        "main": false,
        "echo": "Kata-kata itu keluar sebelum sempat kutahan, dan seluruh meja menoleh kepadaku."
       },
       {
        "id": "o2",
        "key": "C",
        "label": "Meninggalkan meja dan naik ke atap",
        "hint": "",
        "main": false,
        "echo": "Aku naik ke atap, ke tempat bunga-bunga Cici."
       }
      ]
     }
    ]
   },
   {
    "eyebrow": "Adegan 5 dari 17 · Lampu Padam",
    "title": "Adegan 5: Lampu Padam",
    "bg": "night",
    "slot": null,
    "pages": [
     {
      "kind": "text",
      "paras": [
       "Malam itu kami bertiga berbaring di kasur masing-masing, di kamar yang kami tempati bersama. Ci Hwa langsung tertidur begitu kepalanya menyentuh bantal, seperti biasa, dengan daftar untuk besok terselip di bawahnya. Aku sering curiga Ci Hwa bisa tidur secepat itu justru karena semua yang perlu ia pikirkan sudah ditulis. Dari jendela terdengar penjual bajigur yang lewat larut malam, dan dentang kereta di stasiun Kiaracondong, jauh di sana."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "“Lin-Lin,” bisik Cici. “Kamu masih bangun?”",
       "Lin-Lin. Hanya Cici yang memanggilku begitu, dan hanya kalau lampu sudah padam.",
       "“Aku senang buat Cici.”",
       "“Aku tahu.” Hening sebentar. “Jauh, ya?”"
      ]
     },
     {
      "kind": "text",
      "paras": [
       "“Di sana dingin?”",
       "“Dingin sekali. Kata Oma Lies, kalau musim dingin kanal-kanalnya membeku dan orang-orang main sepatu es di atasnya.” Cici tertawa pelan. “Bayangkan aku pakai sepatu es.”",
       "Aku membayangkannya. Cici, yang seumur hidupnya belum pernah terjatuh dari apa pun, terpeleset di atas es di luar negeri. Aku tertawa sedikit, lalu berhenti. Rasanya tidak adil membayangkan Cici jatuh di tempat yang tidak bisa kulihat.", "“Agustus masih zomer. Musim panas. Kesempatan buatku menyesuaikan diri dan menyiapkan tempat tinggal dan pakaian-pakaian.”"
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Di bawah ranjang Cici ada sebuah kaleng biskuit yang sudah kukenal seumur hidupku. Isinya kartu pos dan gambar-gambar guntingan majalah: Menara Eiffel, bus tingkat merah di London, salju di puncak gunung, kincir angin di tengah ladang tulip. Cici mulai mengumpulkannya waktu ia lebih kecil daripada Bun Bun. Kalau sedang sedih, ia mengeluarkan kaleng itu dan menjajarkan isinya di lantai satu per satu, seperti orang membaca kartu nasib. Sekarang salah satu tempat di dalam kaleng itu akan menjadi sungguhan."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Malam itu, untuk pertama kalinya, aku iri pada sebuah kaleng biskuit.",
       "“Cici bakal kirim surat setiap bulan?” bisikku.",
       "“Setiap bulan.” Cici diam sebentar. “Kamu tahu, apa yang paling aku pingin? Telepon yang ada televisi kecilnya, supaya kita bisa saling lihat sambil bicara di telepon, biarpun kita di dua ujung dunia. Seperti di komik-komik.”",
       "Aku cekikikan ke dalam bantal. Itu hal paling konyol yang pernah kudengar."
      ]
     },
     {
      "kind": "text",
      "paras": [
       "Tapi aku tidak bisa membayangkannya. Aku tidak bisa membayangkan kamar ini tanpa suara napas Cici. Setelah ia tertidur, aku masih terjaga lama sekali, menghitung retak-retak di langit-langit yang sudah kuhafal, dan membulatkan niat.",
       "Cici tidak boleh meninggalkan Bandung dengan tangan kosong. Aku akan memberinya hadiah. Kenang-kenangan. Sesuatu yang akan mengingatkan dia akan kampung halamannya, setiap hari, biarpun di tengah kanal-kanal yang membeku atau kincir-kincir angin di ladang tulip."
      ]
     }
    ]
   }
  ]
 }
};
window.EPILOGUE = {
 "en": {
  "intro": "That night, Alin sat at the table above the shop and wrote back. She had promised to write back faster.",
  "open": "Ci, I’m seventeen now. Some days I still feel fourteen, but not as often. I’ve been thinking about 1969.",
  "close": "The jasmine has reached the end of the wall. Come home and see it. Lin-Lin.",
  "choices": {
   "bp1": {
    "title": "How Alin got to school",
    "bemo": "I still take the bemo, folded up like paper between strangers. Every time, it takes me back to that year, when all seven of us were still under one roof, squeezed in together and never short of room.",
    "becak": "I still think about that becak ride down Jalan Jawa, past the big Dutch houses where the rich people used to live. One day, when I’ve made something of myself, I’ll ride a becak anywhere I like and never count the rupiah. Maybe I’ll even have a veranda of my own.",
    "walk": "Yenny and I still walk together some mornings, and she always turns up when I need company. Whatever happens, I know my best friends will be there for me, just as she was that morning."
   },
   "bp2": {
    "title": "What Alin did at the table",
    "o0": "I said congratulations that night and kept the quiet to myself. I know now I could have told you I was sad and proud at the same time. You’d have understood. You always did.",
    "o1": "I still remember asking, far too loudly, who would help Mama run the house. I wasn’t really asking about the house. I was asking who would stay with me. I can say that now.",
    "o2": "I’m sorry I left the table and went up to the roof. I’m older now, and better at staying in the room when something hurts. But I think the jasmine heard everything I couldn’t say."
   },
   "bp3": {
    "title": "What caught Alin’s eye outside Pasar Baru",
    "A": "I never stopped drawing after that day at Pasar Baru. Mang Ujang still teases me about his portrait. I didn’t know then that a pencil could turn into a plan, but it did: the folder for ITB is on the table as I write.",
    "B": "I still think about the family portraits in that studio window. A photograph doesn’t keep people still. It just helps you remember how they stood together.",
    "C": "Selling kue with my friends taught me sums Papa’s scale never did. It also taught me I’m braver with a tray in my hands than without one.",
    "D": "When I hear angklung, I still stop walking. One bamboo on its own sounds thin. Only together do they make a song. Our family is like that too.",
    "E": "I still go into the apotek by the market just to watch. Somebody has to explain things patiently to people who are frightened. I think I’d like that somebody to be me."
   },
   "bp4": {
    "title": "Where Alin heard the moon landing",
    "hall": "I heard the moon landing in the school hall, squashed between Yenny and the window. A man so far away, and all of us holding our breath together. I still think about it.",
    "home": "I’m still a little ashamed that I pretended to be sick for the moon landing. Then again, I heard it with half the street around the shop radio, and Mama pretended not to know. Some secrets belong to everyone."
   },
   "bp5": {
    "title": "What Alin did with her money and her idea",
    "sketchbook": "Every time I see the sketchbook under your arm, I’m glad I made it myself and spent the money on all of us. The best gifts take longer than shopping.",
    "diary": "In the end I bought you the tulip diary from Braga. I used to wonder if that was the easy way out. Now I hope you write in it every day, because then it was the right gift after all.",
    "hug": "I gave the money to Mama for the shop and gave you only a hug. I used to worry it wasn’t enough. I don’t any more. A hug is the one thing you can’t pack, so you have to take it with you."
   },
   "bp6": {
    "title": "Alin’s last words to Cici",
    "write": "You wrote first, just as I asked. And here I am writing back the same night, just as I promised.",
    "canals": "You never did fall into a canal. I check every letter, just in case. I’m glad I said something silly at the station. A joke is easier to remember than a goodbye.",
    "run": "I didn’t say anything at the station. I just ran until the platform ran out. I have the words for it now: I didn’t want to be the one who stopped first."
   }
  }
 },
 "id": {
  "intro": "Malam itu aku duduk di meja di atas toko dan membalas surat Cici. Dulu aku sudah janji akan membalas lebih cepat.",
  "open": "Ci, sekarang aku sudah tujuh belas tahun. Kadang aku masih merasa empat belas, tapi tidak sesering dulu. Akhir-akhir ini aku sering teringat tahun 1969.",
  "close": "Melatinya sudah merambat sampai ujung tembok. Pulanglah dan lihat sendiri. Lin-Lin.",
  "choices": {
   "bp1": {
    "title": "Bagaimana aku pergi ke sekolah",
    "bemo": "Aku masih naik bemo, terlipat seperti kertas lipat di antara orang-orang asing. Setiap kali, aku teringat tahun itu, waktu kami bertujuh masih di bawah satu atap, berdesakan tapi selalu ada tempat.",
    "becak": "Aku masih teringat naik becak pagi itu menyusuri Jalan Jawa, melewati rumah-rumah Belanda besar tempat orang-orang kaya dulu tinggal. Suatu hari nanti, kalau aku sudah berhasil, aku mau naik becak ke mana saja aku suka, tanpa menghitung rupiah. Siapa tahu aku juga punya beranda sendiri.",
    "walk": "Kadang aku dan Yenny masih jalan kaki bersama, dan dia selalu datang kalau aku butuh teman. Apa pun yang terjadi, aku tahu sahabat-sahabatku akan selalu ada untukku, seperti Yenny pagi itu."
   },
   "bp2": {
    "title": "Apa yang kulakukan di meja makan",
    "o0": "Malam itu aku mengucapkan selamat dan menyimpan sunyiku sendiri. Sekarang aku tahu, aku boleh bilang sedih dan bangga sekaligus. Cici pasti mengerti. Cici selalu mengerti.",
    "o1": "Aku masih ingat bertanya terlalu keras siapa yang akan bantu Mama mengurus rumah. Sebenarnya bukan rumah yang kutanyakan. Aku bertanya siapa yang akan menemaniku. Sekarang aku berani mengakuinya.",
    "o2": "Maaf, malam itu aku meninggalkan meja dan naik ke atap. Sekarang aku sudah lebih besar, dan lebih bisa tetap duduk walaupun hatiku sakit. Tapi kurasa melati-melati itu mendengar semua yang tidak sanggup kuucapkan."
   },
   "bp3": {
    "title": "Apa yang menarik perhatianku di luar Pasar Baru",
    "A": "Sejak hari itu di Pasar Baru, aku tidak pernah berhenti menggambar. Mang Ujang masih suka meledekku soal potretnya. Dulu aku tidak tahu sebatang pensil bisa berubah jadi rencana, tapi ternyata bisa: map untuk ITB ada di meja selagi aku menulis surat ini.",
    "B": "Aku masih teringat potret-potret keluarga di etalase studio foto itu. Foto tidak bisa membuat orang tetap diam di tempatnya. Foto hanya membantu kita ingat bagaimana mereka dulu berdiri bersama.",
    "C": "Berjualan kue bersama teman-teman mengajariku berhitung, lebih dari timbangan Papa. Aku juga jadi tahu, aku lebih berani kalau tanganku memegang nampan.",
    "D": "Kalau mendengar angklung, aku masih suka berhenti berjalan. Satu bambu saja bunyinya tipis. Baru kalau dimainkan bersama, jadilah lagu. Keluarga kita juga begitu.",
    "E": "Aku masih suka mampir ke apotek di sebelah pasar, hanya untuk melihat. Harus ada orang yang dengan sabar menjelaskan kepada mereka yang sedang takut. Kurasa aku ingin jadi orang itu."
   },
   "bp4": {
    "title": "Di mana aku mendengar pendaratan di bulan",
    "hall": "Aku mendengar pendaratan di bulan di aula sekolah, terjepit di antara Yenny dan jendela. Seorang manusia nun jauh di sana, dan kami semua menahan napas bersama-sama. Sampai sekarang aku masih memikirkannya.",
    "home": "Aku masih agak malu karena pura-pura sakit waktu pendaratan di bulan. Tapi aku mendengarnya bersama separuh tetangga di depan radio toko, dan Mama pura-pura tidak tahu. Ada rahasia yang jadi milik semua orang."
   },
   "bp5": {
    "title": "Apa yang kulakukan dengan uang dan gagasanku",
    "sketchbook": "Setiap kali melihat buku sketsa itu di kepitan lengan Cici, aku senang dulu aku membuatnya sendiri dan memakai uangnya untuk kita semua. Hadiah yang paling baik memang butuh waktu lebih lama daripada belanja.",
    "diary": "Akhirnya aku membelikan Cici buku harian bergambar tulip dari Braga itu. Dulu aku sempat ragu, jangan-jangan itu jalan pintas. Sekarang aku berharap Cici menulis di dalamnya setiap hari, karena kalau begitu, hadiah itu memang tepat.",
    "hug": "Uangku kuberikan kepada Mama untuk toko, dan Cici hanya kuberi pelukan. Dulu aku takut itu tidak cukup. Sekarang tidak lagi. Pelukan tidak bisa dimasukkan ke koper, jadi harus dibawa sendiri."
   },
   "bp6": {
    "title": "Kata-kata terakhirku kepada Cici",
    "write": "Cici menulis duluan, persis seperti yang kuminta. Dan aku membalasnya malam ini juga, persis seperti janjiku.",
    "canals": "Cici ternyata tidak pernah kecebur kanal. Setiap surat kuperiksa, siapa tahu. Aku senang dulu aku mengucapkan sesuatu yang konyol di stasiun. Lelucon lebih mudah diingat daripada perpisahan.",
    "run": "Di stasiun aku tidak berkata apa-apa. Aku hanya berlari sampai peronnya habis. Sekarang aku punya kata-katanya: aku tidak mau jadi orang yang berhenti duluan."
   }
  }
 }
};
// Off-path picks: pages that replace the rest of their scene, and a line they change later ("swap").
window.BRANCHES = {
 "en": {
  "bp1": {
   "becak": {
    "rejoin": "Scene 3",
    "pages": [
     [
      "The driver was an old man in a faded singlet and a straw hat. “Santa Angela, Neng? Slow but sure.”",
      "It was slow. But at the next corner he turned off Jalan Ahmad Yani into Jalan Gudang Utara, where bemos didn’t usually go, and then on through Jalan Jawa, and suddenly the traffic was gone. “The bemo has to go the long way round,” he said, pleased with himself. “A becak goes where it likes.”"
     ],
     [
      "Jalan Jawa was lined with old Dutch houses: white walls, deep verandas, red-tiled roofs, tall windows with their shutters half closed. Some had new names on the gate. Some looked as if nobody lived in them at all.",
      "Alin wondered who had lived there before. Rich people, surely: Dutch officials and plantation men, families with a cook and a gardener and a driver of their own. Which children had played in those gardens? Did they ever think about Bandung now, wherever they had gone? Engkong had bought the shop’s scale from someone like that."
     ],
     [
      "She sat up high on the cushioned seat with the city sliding past, and one coin’s worth of comfort felt like a small kind of freedom. People who lived in houses like those never had to count their coins, she thought. One day, when I’m successful, I’ll ride a becak anywhere I like and never count them either. Maybe I’ll even live behind one of those verandas.",
      "The driver rang his bell at the gate of Santa Angela just as the first school bell sounded inside. Alin ran."
     ]
    ]
   },
   "walk": {
    "rejoin": "Scene 3",
    "pages": [
     [
      "“Walk with me,” Yenny said. “Better than being squashed together in a bemo.”",
      "They walked west along Jalan Ahmad Yani, swinging their satchels, past the rice stalls and the tailors pulling up their shutters. Yenny talked the whole way, as she always did."
     ],
     [
      "“I’m going to be a doctor,” she said, as if she were telling Alin the time. “Like my uncle in Jakarta. And I hope lots of our class become doctors too. Then we can run a hospital together, right here in Bandung. Everyone would come.”",
      "“Who’d be in charge?”",
      "“Me, obviously.” Yenny laughed. “And you? What will you be?”"
     ],
     [
      "Alin opened her mouth, and nothing came out. “I don’t know yet.”",
      "Yenny squeezed her hand. “Then we’ll find out together. And whatever it is, there’ll always be a bed for you in my hospital.”",
      "They were late. Suster Fransiska looked at the two of them over her glasses as they slid into their seats, and said nothing, which was worse."
     ]
    ]
   }
  },
  "bp2": {
   "o1": {
    "rejoin": "Scene 5",
    "swap": [
     "“Lin-Lin,” Cici whispered. “Are you still awake?”",
     "“Lin-Lin,” Cici whispered. “You were very loud tonight.”"
    ],
    "pages": [
     [
      "Bun Bun stopped talking about ants. Cici’s smile wavered.",
      "“There’s Koko, and there’s Ah Hwa,” Mama said gently. “We’ll all help.” Across the table, Ah Hwa simply nodded, the way she nodded at a list, as if she had already written it down. And Koko, Alin was almost sure, winked at her. A rare event. Maybe he saved signals like that for when she really needed calming down, like a superhero in the comics."
     ],
     [
      "Alin’s face burned. She gathered up the empty bowls, fled to the kitchen and dumped them all in the sink. She scrubbed the rice pot harder than usual, as if all of this were its fault.",
      "After a while Koko came in, took a cloth off the hook and began to dry beside her.", "“Don’t worry,” he said. “Cici’s amazing.”",
      "It was the most he had said to her all week."
     ]
    ]
   },
   "o2": {
    "rejoin": "Scene 5",
    "swap": [
     "“Lin-Lin,” Cici whispered. “Are you still awake?”",
     "“Lin-Lin,” Cici whispered. “Thank you for eating with me up on the roof.”"
    ],
    "pages": [
     [
      "It was getting dark, and the jasmine smelled sweeter and sweeter. Cici’s plants stood in their biscuit tins along the parapet like a row of small, patient listeners.",
      "Alin sat down among them and told them everything: that she was proud and that she was frightened, that Holland was so very far away, that she didn’t know who she would be without Cici to guide her. The jasmine didn’t answer. It just kept smelling sweet, which helped more than she expected."
     ],
     [
      "After a while the stairs creaked. Cici came up with two plates of rice and tempe, sat down beside her and handed her one.",
      "“Lin. You don’t have to say anything,” Cici said.",
      "So Alin didn’t. They ate in the dark, side by side, while the lights of Kiaracondong came on one by one."
     ]
    ]
   }
  }
 },
 "id": {
  "bp1": {
   "becak": {
    "rejoin": "Adegan 3",
    "pages": [
     [
      "Tukang becaknya seorang bapak tua berkaus kutang pudar dan bertopi caping. “Ke Santa Angela, Neng? Pelan-pelan asal selamat.”",
      "Memang pelan. Tapi di persimpangan berikutnya ia membelok dari Jalan Ahmad Yani ke Jalan Gudang Utara, lewat jalan yang tidak biasa dilalui bemo, lalu menyusuri Jalan Jawa, dan tiba-tiba keramaian lenyap. “Bemo mah harus muter jauh,” katanya, bangga. “Becak bisa lewat mana saja.”"
     ],
     [
      "Di sepanjang Jalan Jawa berdiri rumah-rumah Belanda tua: tembok putih, beranda yang dalam, atap genteng merah, jendela-jendela tinggi dengan daun jendela setengah tertutup. Ada yang papan nama di pagarnya sudah berganti. Ada yang seperti tidak berpenghuni sama sekali.",
      "Aku bertanya-tanya siapa yang dulu tinggal di sana. Pasti orang-orang kaya: pejabat Belanda, tuan-tuan kebun, keluarga yang punya koki, tukang kebun, dan sopir sendiri. Anak-anak siapa yang dulu bermain di halaman itu? Apakah mereka masih teringat Bandung, di mana pun mereka sekarang? Engkong membeli timbangan toko kami dari orang seperti itu."
     ],
     [
      "Aku duduk tinggi di jok yang empuk, kota bergeser pelan di kiri-kananku, dan kenyamanan seharga sekeping uang itu terasa seperti kebebasan kecil. Orang yang tinggal di rumah seperti itu tidak pernah perlu menghitung uang receh, pikirku. Suatu hari nanti, kalau aku sudah berhasil, aku akan naik becak ke mana saja aku suka, tanpa menghitung uang receh juga. Siapa tahu aku malah tinggal di balik salah satu beranda itu.",
      "Bapak itu membunyikan belnya di depan gerbang Santa Angela tepat ketika lonceng sekolah pertama berbunyi. Aku berlari masuk."
     ]
    ]
   },
   "walk": {
    "rejoin": "Adegan 3",
    "pages": [
     [
      "“Jalan sama aku, yuk,” kata Yenny. “Daripada dempet-dempetan di bemo.”",
      "Kami berjalan ke barat menyusuri Jalan Ahmad Yani sambil mengayun-ayunkan tas, melewati warung nasi dan tukang jahit yang baru membuka pintu tokonya. Seperti biasa, Yenny bicara sepanjang jalan."
     ],
     [
      "“Aku mau jadi dokter,” katanya, seolah-olah sedang memberi tahu jam berapa sekarang. “Kayak omku di Jakarta. Mudah-mudahan banyak anak di kelas kita yang jadi dokter juga. Nanti kita bikin rumah sakit sama-sama, di Bandung sini. Semua orang pasti datang.”",
      "“Siapa yang jadi kepalanya?”",
      "“Ya aku, dong.” Yenny tertawa. “Kalau kamu? Kamu mau jadi apa?”"
     ],
     [
      "Aku membuka mulut, tapi tidak ada yang keluar. “Belum tahu.”",
      "Yenny meremas tanganku. “Ya sudah, kita cari tahu sama-sama. Apa pun nanti jadinya, di rumah sakitku selalu ada tempat buat kamu.”",
      "Kami terlambat. Suster Fransiska memandangi kami berdua dari balik kacamatanya waktu kami menyelinap ke bangku, dan tidak berkata apa-apa. Itu lebih menakutkan."
     ]
    ]
   }
  },
  "bp2": {
   "o1": {
    "rejoin": "Adegan 5",
    "swap": [
     "“Lin-Lin,” bisik Cici. “Kamu masih bangun?”",
     "“Lin-Lin,” bisik Cici. “Kamu keras sekali tadi.”"
    ],
    "pages": [
     [
      "Bun Bun berhenti bercerita tentang semut. Senyum Cici goyah.",
      "“Ada Koko, ada Ci Hwa,” kata Mama pelan. “Kita semua bantu.” Di seberang meja, Ci Hwa hanya mengangguk, seperti caranya mengangguk pada daftar, seolah-olah semua itu sudah ia catat. Koko, sepertinya aku lihat dia mengedipkan mata kepadaku. Sebuah peristiwa langka. Mungkin dia simpan sinyal-sinyal seperti ini untuk menenangkanku, saat aku betul-betul perlu. Seperti superhero di komik-komik."
     ],
     [
      "Mukaku panas. Kukumpulkan mangkuk-mangkuk kosong lalu aku kabur ke dapur, langsung masuk semua ke wastafel dapur. Aku gosok panci nasi lebih keras daripada biasanya, seakan-akan semua ini salah dia.",
      "Tidak lama kemudian Koko masuk, mengambil lap dari gantungan, dan mulai mengeringkan piring di sebelahku.", "“Jangan khawatir,” dia bilang. “Cici itu hebat.”",
      "Itu kalimat terpanjang yang ia ucapkan kepadaku minggu itu."
     ]
    ]
   },
   "o2": {
    "rejoin": "Adegan 5",
    "swap": [
     "“Lin-Lin,” bisik Cici. “Kamu masih bangun?”",
     "“Lin-Lin,” bisik Cici. “Makasih, ya, sudah makan sama aku di atap tadi.”"
    ],
    "pages": [
     [
      "Hari mulai gelap dan harum melati semakin semerbak. Tanaman-tanaman Cici berdiri di kaleng-kaleng biskuit di sepanjang tembok pembatas, seperti sederet pendengar kecil yang sabar.",
      "Aku duduk di antara mereka dan menceritakan semuanya: bahwa aku bangga dan aku takut, bahwa Negeri Belanda itu sangat jauh, bahwa aku tidak tahu aku akan jadi siapa kalau tidak ada Cici untuk jadi pedomanku. Bunga-bunga melati itu tidak menjawab. Mereka hanya terus harum, dan ternyata itu lebih menolong daripada yang kukira."
     ],
     [
      "Tidak lama kemudian tangga berderit. Cici naik membawa dua piring nasi dan tempe, duduk di sebelahku, dan menyodorkan satu.",
      "“Lin. Kamu nggak usah ngomong apa-apa,” kata Cici.",
      "Jadi aku diam saja. Kami makan dalam gelap, berdampingan, sementara lampu-lampu Kiaracondong menyala satu per satu."
     ]
    ]
   }
  }
 }
};
