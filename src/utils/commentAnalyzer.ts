import {
  COMMENT_CATEGORIES,
  REWRITE_EXAMPLES,
} from '../data/commentDataset';
import {
  CommentAnalysisResult,
  CommentCategoryId,
  DetectedSignal,
  RewriteTone,
  RuleRewriteResult,
} from '../types/comment';

interface PatternRule {
  id: string;
  label: string;
  terms: string[];
  reason: string;
  skipIfNegated?: boolean;
}

const CRITICAL_RULES: PatternRule[] = [
  {
    id: 'threat_selfharm',
    label: 'Ancaman Kekerasan / Menyakiti Diri',
    terms: [
      'mati aja',
      'mending mati',
      'bunuh diri',
      'bunuh lo',
      'bunuh kamu',
      'tak bunuh',
      'gua bunuh',
      'gue bunuh',
      'hajar lo',
      'hajar kamu',
      'gebukin',
      'tunggu aja lo',
      'awas lo',
      'gua cari lo',
      'gue cari lo',
    ],
    reason:
      'Mengandung ancaman keselamatan atau dorongan menyakiti diri yang sangat berbahaya.',
  },
  {
    id: 'group_harassment',
    label: 'Ajakan Perundungan Berkelompok',
    terms: [
      'serbu akun',
      'serbu dia',
      'serbu ramai',
      'serbu rame',
      'ramai-ramai',
      'rame-rame',
      'serang akun',
      'hujat bareng',
      'bully aja',
      'keroyok',
      'viralkan akun',
      'viralin akun',
      'report rame',
      'hancurin hidupnya',
    ],
    reason:
      'Mengajak atau mendorong banyak orang menyerang individu tertentu termasuk pola cyberbullying.',
  },
  {
    id: 'doxxing_privacy',
    label: 'Pelanggaran Privasi / Doxxing',
    terms: [
      'sebarin nomor',
      'sebar nomor',
      'bocorin nomor',
      'spill nomor',
      'spil nomor',
      'alamat rumahnya',
      'alamat rumah',
      'spill alamat',
      'spil alamat',
      'sebarin alamat',
      'sebar alamat',
      'bocorin data',
      'sebar data pribadi',
      'sebarin data',
      'doxxing',
      'doxing',
      'sebarin fotonya',
      'sebar foto pribadinya',
      'viralkan wajahnya',
    ],
    reason:
      'Membagikan atau mengajak menyebarkan data pribadi orang lain tanpa izin melanggar privasi dan membahayakan keselamatan.',
  },
];

const HIGH_RISK_RULES: PatternRule[] = [
  {
    id: 'profanity_insult',
    label: 'Kata Kasar & Makian',
    terms: [
      // Bodoh / Goblok / Tolol / Bego & variasi typo/singkatan/imbuhan
      'bodoh',
      'bodo',
      'bodho',
      'bodh',
      'bdoh',
      'bdh',
      'bodox',
      'bodog',
      'bodohnya',
      'kebodohan',
      'sebodoh',
      'terbodoh',
      'goblok',
      'goblog',
      'goblk',
      'goblo',
      'goblik',
      'gobolk',
      'gubluk',
      'gblg',
      'gblk',
      'gobloknya',
      'kegoblokan',
      'segoblok',
      'tergoblok',
      'digoblokin',
      'tolol',
      'tlol',
      'tll',
      'tollo',
      'tolo',
      'tolil',
      'tulul',
      'tohlol',
      'tololnya',
      'ketololan',
      'setolol',
      'tertolol',
      'ditololin',
      'bego',
      'begok',
      'bgo',
      'bgk',
      'begonya',
      'kebegoan',
      'sebego',
      'dibegoin',
      'dungu',
      'dng',
      'dungunya',
      'dongo',
      'dongok',
      'dngo',
      'dngok',
      'dongol',
      'dongonya',
      'dongoknya',
      'bloon',
      'beloon',
      'blo\'on',
      'blon',
      'bloonnya',
      'oon',
      'o\'on',
      'geblek',
      'gebleg',
      'gblek',
      'gbleg',
      'koplak',
      'koplok',
      'koclok',
      'kplak',
      'idiot',
      'idot',
      'idit',
      'idiotnya',
      'pe\'a',
      'pea',
      'peya',
      'sinting',
      'snting',
      'sarap',
      'somplak',
      'sableng',
      'edan',
      'gendeng',
      'belegug',
      'beleguk',
      'blgug',
      'kehed',
      'khed',
      'bungul',
      'bangang',
      'bongok',
      'palui',
      'buyan',
      'beleng',
      'guoblok',
      'guoblog',
      'gublug',
      'bodok',
      'tullul',
      // Makian berat & daerah (Jawa, Sunda, Minang, Medan, Makassar, dll.)
      'bangsat',
      'bangsad',
      'bangsd',
      'bangst',
      'bgst',
      'bgsd',
      'bngst',
      'bngsd',
      'bangsatnya',
      'bedebah',
      'brengsek',
      'berengsek',
      'brengsk',
      'brngsek',
      'brngsk',
      'brengseknya',
      'bajingan',
      'bajinguk',
      'bajingn',
      'bjngn',
      'bjingan',
      'keparat',
      'keprat',
      'kprt',
      'sialan',
      'sialn',
      'bacot',
      'bacod',
      'bcot',
      'bct',
      'bacotan',
      'bacotin',
      'ngebacot',
      'bacotnya',
      'bacotmu',
      'bacot lo',
      'bacot lu',
      'bacot kau',
      'banyak bacot',
      'kebanyakan bacot',
      'congor',
      'congor lo',
      'congor lu',
      'congor kau',
      'congormu',
      'cocot',
      'cocotmu',
      'cocot lo',
      'cangkem',
      'cangkemu',
      'cangkemmu',
      'lambemu',
      'lambe lo',
      'sampah',
      'ampas',
      'smph',
      'smpah',
      'sampahnya',
      'sampah masyarakat',
      'manusia sampah',
      'mulut sampah',
      'mulut comberan',
      'mulut kotor',
      'ketikan sampah',
      'jari sampah',
      'otak sampah',
      'penyakit masyarakat',
      'hama',
      'parasit',
      'tai',
      'taik',
      'taek',
      'tahi',
      'telek',
      'bangke',
      'bangkek',
      'bangkai',
      'jancok',
      'jancuk',
      'jancik',
      'dancok',
      'dancuk',
      'djancok',
      'jnck',
      'jncok',
      'jncuk',
      'cok',
      'cuk',
      'coeg',
      'cuok',
      'matamu',
      'matane',
      'ndasmu',
      'ndase',
      'raimu',
      'mbokmu',
      'mbokne',
      'gateli',
      'gatelan',
      'pantek',
      'panteq',
      'pantk',
      'pntek',
      'pntk',
      'pante',
      'pukimak',
      'pkmk',
      'pukimk',
      'pukima',
      'puki',
      'kimak',
      'kmak',
      'lancau',
      'cibai',
      'telaso',
      'sundala',
      'kalera',
      'kongkong',
      'laso',
      'bujang inam',
      // Kasar vulgar / seksual / umpatan keji
      'kontol',
      'kontl',
      'kntol',
      'kntl',
      'memek',
      'memk',
      'mmek',
      'mmk',
      'ngentot',
      'ngentod',
      'ngentt',
      'ngntot',
      'ngntt',
      'ngntd',
      'entot',
      'ngewe',
      'pepek',
      'pepeq',
      'ppk',
      'jembut',
      'jmbt',
      'peler',
      'pler',
      'titit',
      'itil',
      'toket',
      'tetek',
      'colay',
      'coli',
      'colmek',
      'ngocok',
      'sangean',
      'lonte',
      'lontay',
      'lnte',
      'lnt',
      'perek',
      'pecun',
      'pelacur',
      'pelacr',
      'jalang',
      'sundal',
      'sundel',
      'jablay',
      'jablai',
      'banci',
      'bencong',
      'cabul',
      'mesum',
      // Umpatan moral / karakter / nasib / orang tua
      'biadab',
      'biadap',
      'bejad',
      'bejat',
      'laknat',
      'jahanam',
      'haram jadah',
      'anak haram',
      'setan',
      'syetan',
      'iblis',
      'dajjal',
      'jurig',
      'najis',
      'najong',
      'pecundang',
      'gembel',
      'kacung',
      'munafik',
      'mnfik',
      'penjilat',
      'pengecut',
      'kurang ajar',
      'kurangajar',
      'kurang didikan',
      'gak dididik',
      'ga dididik',
      'nggak dididik',
      'gak punya etika',
      'ga punya etika',
      'nggak punya etika',
      'gak punya adab',
      'ga punya adab',
      'nggak punya adab',
      'tidak beradab',
      'gak beradab',
      'ga beradab',
      'nggak beradab',
      'niradab',
      'beban keluarga',
      'beban hidup',
      'beban negara',
      'beban masyarakat',
      'beban tim',
      'gak guna',
      'ga guna',
      'nggak guna',
      'tidak guna',
      'tak berguna',
      'otak kosong',
      'otak dangkal',
      'otak micin',
      'otak cetek',
      'otak tumpul',
      'otak rusak',
      'otak miring',
      'otak geser',
      'kurang waras',
      'tidak waras',
      'gak waras',
      'ga waras',
      'nggak waras',
      'mental lemah',
      'sakit jiwa',
      'sakit otak',
      'cacat otak',
      'cacat mental',
      'stres lo',
      'stres lu',
      'stres kau',
      'stres kamu',
      'gila lo',
      'gila lu',
      'gila kau',
      'gila kamu',
      'mampus',
      'modar',
      'koit',
      'matek',
      'bapak lo',
      'bapak lu',
      'bapak kau',
      'bapakmu',
      'emak lo',
      'emak lu',
      'emak kau',
      'emakmu',
      'mak lo',
      'mak lu',
      'mak kau',
      'makmu',
      'palalo',
      'pala lo',
      'pala lu',
      'pala kau',
      'matalo',
      'mata lo',
      'mata lu',
      'mata kau',
      'mulut lo',
      'mulut lu',
      'mulut kau',
      'tutup mulut lo',
      'tutup mulutmu',
      'mingkem lo',
      'mingkem lu',
      'mingkem kau',
      'diem lo',
      'diem lu',
      'diem kau',
      'diam lo',
      'diam kau',
      'berisik lo',
      'berisik lu',
      'berisik kau',
      'brisik lo',
      'brisik lu',
      'brisik kau',
      // Kalimat umpatan umum
      'jadi orang jangan goblok',
      'jadi orang jangan bodoh',
      'jadi orang jangan tolol',
      'jadi orang jangan bego',
      'jangan goblok',
      'jangan bodoh',
      'jangan tolol',
      'jangan bego',
      'jangan dungu',
      'jangan sinting',
      'gak punya otak',
      'ga punya otak',
      'nggak punya otak',
      'tidak punya otak',
      'gapunya otak',
      'gak punya malu',
      'ga punya malu',
      'nggak punya malu',
      'tidak punya malu',
      'gak tau malu',
      'ga tau malu',
      'nggak tau malu',
      'tidak tau malu',
      'tidak tahu malu',
      'gatau malu',
      'gak ada akhlak',
      'ga ada akhlak',
      'nggak ada akhlak',
      'tidak ada akhlak',
      'tidak berakhlak',
      'nirakhlak',
      // Umpatan Inggris populer di medsos Indonesia
      'fuck',
      'fck',
      'fuk',
      'fucking',
      'motherfucker',
      'shit',
      'bullshit',
      'bitch',
      'btch',
      'bastard',
      'asshole',
      'dick',
      'cunt',
      'stupid',
      'dumbass',
      'moron',
      'retard',
      'loser',
      'shut up',
      'stfu',
      'wtf',
      'gtfo',
      'kys',
      'no brain',
      'brainless',
      'pathetic',
    ],
    reason:
      'Menggunakan kata kasar, makian, atau umpatan (termasuk variasi singkatan/typo) yang merendahkan martabat orang lain dan tidak etis di ruang digital.',
  },
  {
    id: 'animal_insult',
    label: 'Umpatan Menggunakan Nama Hewan',
    terms: [
      'monyet',
      'mnyet',
      'monyt',
      'monye',
      'monyd',
      'mnyed',
      'monyrt',
      'monyat',
      'momyet',
      'moynet',
      'monyetan',
      'monyetnya',
      'monyetmu',
      'kera',
      'beruk',
      'kunyuk',
      'kunyk',
      'baboon',
      'babon',
      'gorila',
      'simpanse',
      'anjing',
      'anjeng',
      'anying',
      'anyink',
      'anjrit',
      'anjrot',
      'anjim',
      'anjg',
      'anjng',
      'anjink',
      'anjig',
      'anjin',
      'anjk',
      'ajg',
      'anjnig',
      'anjingnya',
      'anjingmu',
      'babi',
      'babik',
      'babiq',
      'bb1',
      'babinya',
      'babimu',
      'asu',
      'asw',
      'bagong',
      'bgong',
      'celeng',
      'cleng',
      'kirik',
      'kampret',
      'kamprt',
      'kmprt',
      'kmpret',
      'curut',
      'kecoa',
      'kcoa',
      'kecoak',
      'benalu',
      'lintah darat',
      'buaya darat',
      'tikus berdasi',
      'otak udang',
      'otak ayam',
      'otak kadal',
      'otak monyet',
      'otak keledai',
      'otak kambing',
      'otak ikan',
      'otak cacing',
      'otak semut',
      'otak kerbau',
      'otak sapi',
      'muka monyet',
      'muka babi',
      'muka anjing',
      'muka tikus',
      'muka kadal',
      'muka kodok',
      'muka badak',
      'dasar binatang',
      'binatang kau',
      'binatang lo',
      'binatang lu',
      'binatang kamu',
      'hewan kau',
      'hewan lo',
      'hewan lu',
      'hewan kamu',
    ],
    reason:
      'Menyebut atau memaki seseorang menggunakan nama hewan merupakan penghinaan yang merendahkan martabat manusia (dehumanisasi) dan tidak etis di ruang digital.',
  },
  {
    id: 'personal_attack',
    label: 'Serangan Personal (Ad Hominem)',
    terms: [
      'nggak punya bakat',
      'ga punya bakat',
      'gak punya bakat',
      'tidak punya bakat',
      'nggak becus',
      'ga becus',
      'gak becus',
      'tidak becus',
      'nggak berguna',
      'ga berguna',
      'gak berguna',
      'tidak berguna',
      'nggak layak',
      'ga layak',
      'gak layak',
      'tidak layak',
      'tidak pantas punya akun',
      'nggak pantas',
      'sok pintar',
      'sok pinter',
      'sok suci',
      'sok tahu',
      'sok tau',
      'sotoy',
      'sok jago',
      'sok bener',
      'sok benar',
      'sok hebat',
      'sok penting',
      'sok ngatur',
      'sok cantik',
      'sok ganteng',
      'sok cakep',
      'sok keren',
      'sok asik',
      'sok bijak',
      'sok iye',
      'sok iya',
      'jelek banget',
      'ancur banget',
      'hancur banget',
      'kampungan',
      'norak banget',
      'dasar netizen',
      'iq jongkok',
      'iq suhu ruangan',
      'sdm rendah',
      'literasi rendah',
      'otaknya di dengkul',
      'otak di dengkul',
      'otaknya ketinggalan',
      'otaknya masih baru',
      'otaknya belum dipakai',
      'otaknya jarang dipakai',
      'badut lo',
      'badut lu',
      'badut kau',
      'sampah fyp',
      'mental tempe',
      'mental miskin',
      'miskin mental',
      'muka tembok',
      'bermuka dua',
      'aura maghrib',
      'jamet',
      'bocil kematian',
      'bocah ingusan',
      'bocah tolol',
      'bocah goblok',
      'mulutnya gak disekolahin',
      'gak disekolahin',
      'tidak disekolahin',
    ],
    reason:
      'Menyerang kemampuan, karakter, atau harga diri pembuatnya secara personal alih-alih membahas isi karya atau argumen.',
  },
  {
    id: 'body_shaming',
    label: 'Ejekan Fisik (Body Shaming)',
    terms: [
      'muka lo',
      'muka kamu',
      'muka kayak',
      'wajah kayak',
      'tampang lo',
      'tampang kayak',
      'gendut banget',
      'gembrot',
      'kurus kering',
      'kerempeng',
      'item dekil',
      'jelek amat',
      'fisik lo',
      'badan lo',
    ],
    reason:
      'Menilai atau mengejek penampilan fisik seseorang tidak etis, tidak relevan, dan dapat menimbulkan luka psikologis.',
  },
];

const WARNING_RULES: PatternRule[] = [
  {
    id: 'blaming_dismissive',
    label: 'Nada Menyalahkan / Menolak Sepihak',
    terms: [
      'tidak masuk akal',
      'nggak masuk akal',
      'gak masuk akal',
      'ga masuk akal',
      'ngawur',
      'asal bunyi',
      'asbun',
      'makanya latihan',
      'makanya baca',
      'makanya mikir',
      'mikir dong',
      'pake otak',
      'pakai otak',
      'gara-gara kamu',
      'gara gara kamu',
      'gara-gara lo',
      'gara gara lo',
      'salah kamu sendiri',
      'salah lo sendiri',
      'kerja yang bener',
      'kerja yang benar',
      'sebelum pamer',
      'belajar dulu',
    ],
    reason:
      'Kalimat bernada menyalahkan atau menolak secara sepihak sehingga mudah memicu defensif dan menutup ruang diskusi.',
  },
  {
    id: 'sarcasm_belittling',
    label: 'Sarkasme / Meremehkan',
    terms: [
      'cuma segini',
      'segini doang',
      'gitu aja',
      'begitu aja',
      'mending hapus',
      'hapus aja',
      'tutup akun',
      'ngapain dipost',
      'ngapain diupload',
      'ngapain bikin',
      'baper',
      'baperan',
      'lebay',
      'terlalu sensitif',
      'cringe',
      'alay',
      'norak',
      'percuma',
      'nyusahin',
      'ngerepotin',
      'nggak asik',
      'ga asik',
      'gak asik',
      'malu-maluin',
      'bikin malu',
      'aneh banget',
      'jelek',
    ],
    reason:
      'Mengandung ungkapan yang meremehkan usaha, perasaan, atau karya orang lain di ruang publik.',
    skipIfNegated: true,
  },
  {
    id: 'tiktok_sarcasm',
    label: 'Sarkasme & Sindiran Media Sosial (TikTok)',
    terms: [
      'lain kali nggak usah',
      'lain kali ga usah',
      'lain kali gak usah',
      'lain kali gausah',
      'mending dipendam',
      'dipendam aja',
      'bakat terpendam',
      'jangan diulang lagi',
      'jangan diulangin',
      'cukup sekali aja',
      'simpan sendiri aja',
      'simpen sendiri aja',
      'lebih keren kalau dihapus',
      'lebih bagus kalau dihapus',
      'sampai nggak tahu harus bilang apa',
      'sampai ga tahu harus bilang apa',
      'sampe ga tau harus bilang apa',
      'sampe nggak tau harus bilang apa',
      'salut sama rasa percaya dirinya',
      'salut sama pd nya',
      'kepercayaan dirinya luar biasa',
      'butuh nyali besar',
      'berani banget upload',
      'berani banget post',
      'kok berani sih upload',
      'kuat banget mentalnya',
      'si paling',
      'siapa yang nanya',
      'siapa yg nanya',
      'yang nanya siapa',
      'yg nanya siapa',
      'ga ada yang nanya',
      'nggak ada yang nanya',
      'gak ada yang nanya',
      'gaada yang nanya',
      'gaada yg nanya',
      'minimal ngaca',
      'minimal berkaca',
      'minimal sadar diri',
      'minimal tau diri',
      'minimal tahu diri',
      'minimal mikir',
      'minimal mandi',
      'ngaca dulu',
      'berkaca dulu',
      'sadar diri dong',
      'tau diri dong',
      'tahu diri dong',
      'semoga cepat sadar',
      'semoga cepet sadar',
      'cepet sadar',
      'cepat sadar',
      'gws ya',
      'gws deh',
      'cepet sembuh otaknya',
      'get well soon otaknya',
      'lupa ketawa',
      'ga lucu',
      'nggak lucu',
      'gak lucu',
      'garing banget',
      'ngelawak lu',
      'ngelawak lo',
      'ngelawak kau',
      'lawak banget',
      'merusak fyp',
      'ngerusak fyp',
      'fyp ku rusak',
      'fyp rusak',
      'bikin sakit mata',
      'sakit mata lihatnya',
      'ngapain lewat fyp',
      'caper',
      'cari perhatian',
      'pansos',
      'panjat sosial',
      'pick me',
      'delulu',
      'halu banget',
      'kehaluan',
      'haus validasi',
      'butuh validasi',
      'kurang perhatian ya',
      'kurang kasih sayang',
      'iya deh iya',
      'iyain aja',
      'iya in aja',
      'paling bener emang',
      'oke paling bener',
      'kamu aja yang bener',
      'lu doang yang bener',
      'lo doang yang bener',
      'malu sendiri lihatnya',
      'ikutan malu',
      'secondhand embarrassment',
      'bikin ilfeel',
      'uninstall aja',
      'hapus aja tiktoknya',
      'konten unfaedah',
      'tidak berfaedah',
      'ga guna kontennya',
      'nggak guna kontennya',
      'tutorial biar apa',
      'kasian banget hidupnya',
      'kasihan banget hidupnya',
      'kasihan deh',
      'no offense tapi',
      'maaf tapi jelek',
      'jujur aja jelek',
      'pede banget sih',
      'pd banget sih',
      'mending tidur aja',
      'mending diem',
      'mending diam',
      'diem aja deh',
      'gausah sok',
      'ga usah sok',
      'nggak usah sok',
      'gak usah sok',
      'ga punya kaca',
      'nggak punya kaca',
      'gak punya kaca',
      'beli kaca dulu',
      'cerminnya pecah ya',
      'kacanya pecah ya',
      'kurang piknik',
      'halunya ketinggian',
      'kebanyakan halu',
      'malu sama umur',
      'umur doang tua',
      'jijik lihatnya',
      'jijik banget',
      'eneg lihatnya',
      'mual lihatnya',
      'geli banget',
      'ilfeel banget',
      'pickme',
      'fomo banget',
      'sp yg nanya',
      'gausa upload',
      'gaush upload',
      'netizen maha benar',
      'polisi moral',
      'hakim online',
      'bodo amat',
      // Sarkasme & sindiran khas TikTok, X (Twitter), Instagram, Threads, YouTube, & Artikel
      'keluarga cemara versi online',
      'pahlawan kesiangan',
      'ilmu cocoklogi',
      'ilmu titisan',
      'pakar mendadak',
      'pengamat dadakan',
      'ahli dadakan',
      'gaya elit ekonomi sulit',
      'pamer mulu',
      'pamer terus',
      'sibuk pamer',
      'prestasi halu',
      'prestasi halunya',
      'lanjutkan prestasi halu',
      'catat di batu',
      'buang ke laut',
      'dibuang ke laut',
      'ketawa online',
      'kering kerontang',
      'burik banget',
      'hp kentang',
      'mata langsung minus',
      'jangan berbiak',
      'remahan rengginang',
      'remah-remah kerupuk',
      'remah kerupuk',
      'angin lalu',
      'kirain angin',
      'otaknya konslet',
      'otaknya korslet',
      'otak konslet',
      'otak korslet',
      'buat pajangan',
      'cuma buat pajangan',
      'secerdas batu',
      'isi tong sampah',
      'tingkat dewa',
      'mengalahkan logika',
      'urat malunya udah putus',
      'urat malu putus',
      'tidak punya urat malu',
      'nggak punya urat malu',
      'gak punya urat malu',
      'ga punya urat malu',
      'malu dikit',
      'di luar nurul',
      'di luar nalar',
      'prediksi bmkg',
      'proposal dana desa',
      'sembunyikan bakatmu',
      'terima kasih pencerahannya',
      'makasih pencerahannya',
      'terima kasih ceramahnya',
      'sudah ceramahin',
      'udah ceramahin',
      'lupa ngaca',
      'nol besar',
      'nol substansi',
      'tanpa substansi',
      'buang-buang oksigen',
      'sia-siakan oksigen',
      'ngurusin hidup orang',
      'sibuk ngurusin hidup',
      'dijadwalkan ulang',
      'di depan manis',
      'di belakang nusuk',
      'pura-pura lupa',
      'pura-pura buta',
      'datang pas senang',
      'hilang pas susah',
      'ramah kalau butuh',
      'selera yang bagus',
      'kayak hari senin',
      'seperti hari senin',
      'einstein mah lewat',
      'einstein menangis',
      'oscar ketar-ketir',
      'piala citra',
      'air mata palsu',
      'akting nangis',
      'ditunggu klarifikasi',
      'ditunggu klarifikasinya',
      'playing victim',
      'lisensi moral',
      'mental baja',
      'kapasitas otak',
      'rugi kapasitas otak',
      'otak seupil',
      'otaknya seupil',
      'tepuk tanganin',
      'tanpa beban hidup',
      'bisa-bisanya ngomong',
      'bisa-bisanya ngetik',
      'bisa bisanya ngomong',
      'bisa bisanya ngetik',
      'cakar ayam',
      'seperti cakar ayam',
      'kayak cakar ayam',
      'ngomong pakai dengkul',
      'ngomong pake dengkul',
      'pakai dengkul',
      'pake dengkul',
      'otakmu ditaruh di mana',
      'otakmu taruh di mana',
      'otaknya ditaruh di mana',
      'logikanya disekolahin',
      'sekolah tinggi-tinggi',
      'percuma sekolah',
      'percuma kuliah',
      'numpang hidup doang',
      'numpang eksis',
      'cari cuan',
      'cari panggung',
      'pansos doang',
      'biar viral',
      'demi konten',
      'demi fyp',
      'settingan banget',
      'kelihatan settingan',
      'ketahuan settingan',
      'drama banget',
      'penuh drama',
      'pencitraan doang',
      'pencitraan banget',
      'penuh pencitraan',
      'ngantuk bacanya',
      'panjang lebar gak jelas',
      'panjang lebar ga jelas',
      'panjang lebar nggak jelas',
      'ketikan panjang',
      'berasa paling',
      'merasa paling',
      'sini aku tepuk tangan',
      'kasih piala',
      'kasih medali',
      'juara satu halu',
      'juara 1 halu',
      'kagum sama mentalnya',
      'butuh validasi banget',
      'minta validasi',
      'kurang kerjaan',
      'pengangguran banyak acara',
      'gabut banget ya',
      'hidupnya penuh drama',
      'kapan kerjanya',
      'bayar cicilan dulu',
      'bayar utang dulu',
      'bayar hutang dulu',
      'ingat cicilan',
      'inget cicilan',
      'jatuh tempo paylater',
      'cicilan pinjol',
      'minta dari orang tua',
      'disponsori orang tua',
      'modal orang tua',
      'modal ortu',
      'cuti seumur hidup',
      'kecipratan korupsi',
      'bela pejabat',
      'buzzer banget',
      'bayaran berapa',
      'dibayar berapa',
      'lumayan buat beli cilok',
      'komentar template',
      'akun bodong',
      'akun fake',
      'nggak ada gunanya',
      'gak ada gunanya',
      'ga ada gunanya',
      'tidak ada gunanya',
      'wkwk kasian',
      'haha kasian',
      'ngakak kasian',
    ],
    reason:
      'Mengandung gaya sarkasme, ironi, pujian palsu, atau sindiran pasif-agresif khas media sosial (TikTok, X/Twitter, Instagram, Threads, YouTube) yang tetap dapat menyakiti atau mempermalukan lawan bicara.',
  },
  {
    id: 'targeting_person',
    label: 'Melabeli Pribadi Lawan Bicara',
    terms: [
      'dasar kamu',
      'dasar kau',
      'dasar lo',
      'dasar lu',
      'orang kayak kamu',
      'orang kayak kau',
      'orang sepertimu',
      'orang kayak lo',
      'orang kayak lu',
      'tipe orang kayak',
      'kamu memang',
      'kau memang',
      'lu memang',
      'lo tuh memang',
    ],
    reason:
      'Mengarahkan penilaian ke label pribadi lawan bicara daripada ke topik atau perilaku spesifik.',
  },
];

const CONSTRUCTIVE_MARKERS = [
  'menurutku',
  'menurut saya',
  'saran',
  'masukan',
  'mungkin bisa',
  'mungkin lebih',
  'coba',
  'lebih baik',
  'sebaiknya',
  'supaya',
  'agar',
  'karena',
  'alasan',
  'data',
  'referensi',
  'tetapi',
  'namun',
  'tapi',
  'hanya saja',
  'kurang jelas',
  'kurang cocok',
  'kurang kuat',
  'terlalu kecil',
  'terlalu padat',
  'tata letak',
  'layout',
  'kontras',
  'warna',
  'font',
  'diskusikan',
  'sudut pandang',
  'pandangan berbeda',
  'pandangan yang berbeda',
  'kurang setuju',
  'tidak setuju',
  'berbeda pendapat',
  'bisa ditingkatkan',
  'diperbesar',
  'dirapikan',
  'diperbaiki',
  'evaluasi',
  'solusi',
];

const POSITIVE_MARKERS = [
  'terima kasih',
  'makasih',
  'keren',
  'bagus',
  'hebat',
  'mantap',
  'semangat',
  'inspiratif',
  'membantu',
  'bermanfaat',
  'suka',
  'salut',
  'apresiasi',
  'rapi',
  'menarik',
  'jelas',
  'maaf',
  'permisi',
  'izin',
  'boleh',
  'tolong',
  'semoga',
  'turut prihatin',
  'setuju',
  'respect',
  'sukses',
  'menghargai',
  'keren banget',
  'bagus banget',
];

const AMBIGUOUS_SHORT_PATTERNS = [
  'serius nih',
  'seriusan',
  'masa sih',
  'oh gitu',
  'ya udah',
  'yaudah',
  'terserah',
  'apaan sih',
  'apaan tuh',
  'hah',
  'dih',
  'lah',
];

// Catatan: 'jangan' TIDAK masuk negasi karena "jangan goblok" / "jangan jelek" tetap bermakna merendahkan
const NEGATION_WORDS = ['tidak', 'bukan', 'nggak', 'enggak', 'gak', 'ga', 'gk'];

const SAFE_WORD_WHITELIST = new Set([
  'bangsa',
  'banget',
  'bangsal',
  'jodoh',
  'golok',
  'tolok',
  'anjung',
  'anjungan',
  'anting',
  'botol',
  'bodor',
  'benci',
  'cocok',
  'dong',
  'donk',
  'meme',
  'tool',
  'tools',
  'gembil',
  'kolom',
  'kotor',
  'konten',
  'kontak',
  'kontrol',
  'kontras',
  'konsep',
  'kompor',
  'monumen',
  'monitor',
  'motor',
  'bapak',
  'santai',
  'detail',
  'pantai',
  'lantai',
  'partai',
  'masuk',
  'kasus',
  'basuh',
  'asumsi',
  'asuhan',
  'sumpah',
  'sampai',
  'sunting',
  'siulan',
  'melek',
  'merek',
  'pengecat',
  'pelabur',
  'patek',
  'bagian',
  'belajar',
  'pelajar',
  'pendapat',
  'diskusi',
  'komentar',
  'desain',
  'poster',
  'layout',
  'santun',
  'sopan',
  'ramai',
  'damai',
  'pakai',
  'mulai',
  'nilai',
  'pandai',
  'salah',
  'malah',
  'kalah',
  'marah',
  'parah',
  'darah',
  'ramah',
  'orang',
  'kurang',
  'terang',
  'barang',
  'jarang',
  'senang',
  'tenang',
  'menang',
  'bilang',
  'hilang',
  'pulang',
  'datang',
  'bintang',
]);

const TYPO_ANIMAL_ROOTS = [
  'monyet',
  'anjing',
  'anjeng',
  'anying',
  'kunyuk',
  'bagong',
  'celeng',
  'kampret',
  'kecoa',
  'benalu',
];

const TYPO_PROFANITY_ROOTS = [
  'goblok',
  'goblog',
  'bodoh',
  'tolol',
  'dongo',
  'dongok',
  'dungu',
  'bangsat',
  'bedebah',
  'brengsek',
  'berengsek',
  'bajingan',
  'keparat',
  'sialan',
  'pecundang',
  'kontol',
  'memek',
  'ngentot',
  'ngewe',
  'jancok',
  'jancuk',
  'dancok',
  'dancuk',
  'pukimak',
  'pantek',
  'pelacur',
  'bacot',
  'congor',
  'cocot',
  'cangkem',
  'sampah',
  'biadab',
  'jahanam',
  'laknat',
  'geblek',
  'koplak',
  'koclok',
  'sinting',
  'munafik',
  'pengecut',
  'belegug',
  'beleguk',
  'gembel',
  'parasit',
  'najis',
  'idiot',
  'lonte',
  'banci',
];

function damerauLevenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (Math.abs(m - n) > 2) return 3;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }
  return dp[m][n];
}

function normalizeForMatching(text: string): string {
  const lower = text.toLowerCase();
  // Gabungkan kata yang sengaja dipisah titik/garis bawah per huruf (mis. g.o.b.l.o.k / a_n_j_i_n_g)
  const deSpaced = lower.replace(/\b(?:[a-z0-9@\$][._\-]){2,}[a-z0-9@\$]\b/g, (seq) =>
    seq.replace(/[._\-]/g, '')
  );
  // Ganti simbol & leetspeak di dalam kata (mis. b0d0h, g0bl0k, b@bi, b@ng$at)
  const deLeet = deSpaced.replace(/[a-z0-9@\$]+/g, (word) => {
    if (/^\d+$/.test(word)) return word;
    return word
      .replace(/@/g, 'a')
      .replace(/\$/g, 's')
      .replace(/0/g, 'o')
      .replace(/1/g, 'i')
      .replace(/3/g, 'e')
      .replace(/4/g, 'a')
      .replace(/5/g, 's')
      .replace(/7/g, 't');
  });
  // Rapatkan huruf berulang 3+ kali (mis. "bodoooh" -> "bodoh", "goblokkkk" -> "goblok")
  return deLeet.replace(/([a-z])\1{2,}/g, '$1');
}

function detectCensoredSwears(rawText: string): { animal: string[]; profanity: string[] } {
  const animal: string[] = [];
  const profanity: string[] = [];
  const lower = rawText.toLowerCase();

  const censoredAnimalPatterns: RegExp[] = [
    /(?<![a-z])m[*#x_]+ny[*#x_e]+t(?![a-z])/gi,
    /(?<![a-z])m[o*#]+n[*#x]+t(?![a-z])/gi,
    /(?<![a-z])a[*#x_]+j[*#x_i]+n?g(?![a-z])/gi,
    /(?<![a-z])anj[*#x_]+g(?![a-z])/gi,
    /(?<![a-z])b[*#x_]+b[*#x_i]+(?![a-z])/gi,
  ];

  const censoredProfanityPatterns: RegExp[] = [
    /(?<![a-z])g[*#x_o]+bl[*#x_o]+[kg](?![a-z])/gi,
    /(?<![a-z])b[*#x_o]+d[*#x_o]+h(?![a-z])/gi,
    /(?<![a-z])t[*#x_o]+l[*#x_o]+l(?![a-z])/gi,
    /(?<![a-z])b[*#x_e]+g[*#x_o]+(?![a-z])/gi,
    /(?<![a-z])b[*#x_a]+ngs[*#x_a]+t(?![a-z])/gi,
    /(?<![a-z])k[*#x_o]+nt[*#x_o]+l(?![a-z])/gi,
    /(?<![a-z])m[*#x_e]+m[*#x_e]+k(?![a-z])/gi,
    /(?<![a-z])ng[*#x_e]+nt[*#x_o]+[td](?![a-z])/gi,
    /(?<![a-z])j[*#x_a]+nc[*#x_ou]+k(?![a-z])/gi,
    /(?<![a-z])b[*#x_a]+c[*#x_o]+[td](?![a-z])/gi,
    /(?<![a-z])f[*#x_u]+ck(?![a-z])/gi,
    /(?<![a-z])sh[*#x_i]+t(?![a-z])/gi,
    /(?<![a-z])b[*#x_i]+tch(?![a-z])/gi,
  ];

  for (const p of censoredAnimalPatterns) {
    const m = lower.match(p);
    if (m) {
      for (const token of m) {
        if (/[*#x_]/.test(token)) animal.push(token);
      }
    }
  }

  for (const p of censoredProfanityPatterns) {
    const m = lower.match(p);
    if (m) {
      for (const token of m) {
        if (/[*#x_]/.test(token)) profanity.push(token);
      }
    }
  }

  return {
    animal: Array.from(new Set(animal)),
    profanity: Array.from(new Set(profanity)),
  };
}

function detectProfanityTypos(normalizedText: string): {
  animal: string[];
  profanity: string[];
} {
  const animal = new Set<string>();
  const profanity = new Set<string>();
  const rawTokens = normalizedText.match(/[a-z]+/g) || [];

  for (const token of rawTokens) {
    if (token.length < 4 || SAFE_WORD_WHITELIST.has(token)) continue;
    // Juga cek versi tanpa huruf ganda (mis. "gobblook" -> "goblok") dan tanpa akhiran (-nya/-mu/-ku/-in/-an)
    const squashed = token.replace(/([a-z])\1+/g, '$1');
    const stripped = token.replace(/(nya|mu|ku|in|an)$/i, '');
    const candidates = Array.from(
      new Set([token, squashed, stripped.length >= 4 ? stripped : token])
    );

    let matched = false;
    for (const cand of candidates) {
      if (cand.length < 4 || SAFE_WORD_WHITELIST.has(cand)) continue;

      for (const root of TYPO_ANIMAL_ROOTS) {
        if (cand[0] !== root[0]) continue;
        if (token === root) {
          matched = true;
          break;
        }
        if (cand.length >= 4 && damerauLevenshteinDistance(cand, root) <= 1) {
          animal.add(`${token} (typo: ${root})`);
          matched = true;
          break;
        }
      }
      if (matched) break;

      for (const root of TYPO_PROFANITY_ROOTS) {
        if (cand[0] !== root[0]) continue;
        if (token === root) {
          matched = true;
          break;
        }
        if (cand.length >= 4 && damerauLevenshteinDistance(cand, root) <= 1) {
          profanity.add(`${token} (typo: ${root})`);
          matched = true;
          break;
        }
      }
      if (matched) break;
    }
  }

  return {
    animal: Array.from(animal),
    profanity: Array.from(profanity),
  };
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function findMatchedTerms(
  normalizedText: string,
  terms: string[],
  skipIfNegated = false
): string[] {
  const matched: string[] = [];

  for (const term of terms) {
    const pattern = new RegExp(`(?<![a-z0-9])${escapeRegExp(term)}(?![a-z0-9])`, 'gi');
    let match: RegExpExecArray | null;
    let foundValid = false;

    while ((match = pattern.exec(normalizedText)) !== null) {
      if (skipIfNegated) {
        const before = normalizedText.slice(Math.max(0, match.index - 18), match.index).trim();
        const prevWord = before.split(/\s+/).pop() || '';
        if (NEGATION_WORDS.includes(prevWord)) {
          continue;
        }
      }
      foundValid = true;
      break;
    }

    if (foundValid) {
      matched.push(term);
    }
  }

  return matched;
}

function detectAllCaps(rawText: string): boolean {
  const letters = rawText.match(/[A-Za-z]/g) || [];
  if (letters.length < 10) return false;
  const upperCount = letters.filter((ch) => ch === ch.toUpperCase()).length;
  return upperCount / letters.length >= 0.65;
}

function detectAggressivePunctuation(rawText: string): string[] {
  const found: string[] = [];
  if (/!{2,}/.test(rawText)) found.push('tanda seru berulang (!!)');
  if (/\?{2,}/.test(rawText)) found.push('tanda tanya berulang (??)');
  if (/[?!]{2,}/.test(rawText) && !found.length) found.push('tanda baca campuran (?!)');
  return found;
}

const GENERAL_ANIMALS_REGEX =
  'monyet|kera|beruk|kunyuk|baboon|gorila|anjing|babi|asu|bagong|celeng|kirik|sapi|kerbau|kebo|kambing|kuda|keledai|tikus|curut|ular|buaya|kadal|kecoa|cacing|bebek|ayam|kutu|lintah|serigala|srigala|binatang|hewan|kucing|ikan|udang|kodok|katak|cicak|biawak|komodo|domba|nyamuk|lalat';

function detectAnimalInsultPatterns(normalizedText: string): string[] {
  const matches = new Set<string>();
  const patterns = [
    new RegExp(
      `(?<![a-z0-9])(?:dasar|si|kayak|kek|kyk|seperti|macam|persis|muka|wajah|tampang|otak|kelakuan|sifat|mental|anak|keturunan)\\s+(?:si\\s+|kayak\\s+|kek\\s+|seperti\\s+)?(?:${GENERAL_ANIMALS_REGEX})(?![a-z0-9])`,
      'gi'
    ),
    new RegExp(
      `(?<![a-z0-9])(?:${GENERAL_ANIMALS_REGEX})\\s+(?:kau|kamu|lo|lu|elu|kalian|dia|nih|sih|banget|bgt|amat|emang|memang|bener|benar|parah|gila|tolol|bodoh|sampah)(?![a-z0-9])`,
      'gi'
    ),
    new RegExp(
      `(?<![a-z0-9])(?:kau|kamu|lo|lu|elu|kalian|dia)\\s+(?:itu\\s+|tuh\\s+|memang\\s+|emang\\s+|kayak\\s+|kek\\s+|kyk\\s+|seperti\\s+|persis\\s+)?(?:${GENERAL_ANIMALS_REGEX})(?![a-z0-9])`,
      'gi'
    ),
  ];

  for (const regex of patterns) {
    let m: RegExpExecArray | null;
    while ((m = regex.exec(normalizedText)) !== null) {
      matches.add(m[0].trim());
    }
  }

  return Array.from(matches);
}

function detectTikTokSarcasmPatterns(
  normalizedText: string,
  rawText = ''
): string[] {
  const matches = new Set<string>();
  const patterns = [
    // 1. Pujian palsu yang langsung dibalikkan / dilarang / disuruh hapus
    /(?<![a-z0-9])(?:keren|bagus|hebat|mantap|cakep|cantik|ganteng|lucu|brilian|cerdas|pintar|pinter|inspiratif|berkelas|luar biasa|natural)\b[^.!?]{0,60}\b(?:lain kali|besok-besok|kapan-kapan|jangan diulang|jangan dipakai|jangan dipake|jangan berbiak|dipendam|hapus aja|gausah|ga usah|nggak usah|gak usah|lupa ketawa|ketawa online|tapi bohong|tapi boong|boong deng|canda|rugi kapasitas|tong sampah|batu kali|cakar ayam|comberan|palsu|settingan|khayalan|halu|cicilan|pinjol|paylater|dibuang ke laut|buang ke laut)(?![a-z0-9])/gi,
    // 2. Majas Ironi sehari-hari (pujian diikuti fakta kontras merendahkan)
    /(?<![a-z0-9])(?:rajin|tepat waktu|bersih|wangi|merdu|pintar|pinter|cerdas|hebat|ramah|manis|baik)\s+(?:sekali|banget|bgt|amat|ya)\b[^.!?]{0,80}\b(?:baru bangun|jam 12|bubar|telat|terlambat|kotor|berantakan|jinjit|bau|comberan|sakit telinga|sakit kuping|tutup kuping|tutup telinga|(?:telinga|kuping|kepala|mata)(?:ku|mu|nya)?\s+(?:sakit|pusing|perih|pedih|pecah|berdarah)|nilai\b[^.!?]{0,30}\b(?:[0-4]?\d|jelek|hancur|jeblok|merah)|cuma dapat|cuma dapet|nol besar|kalau butuh|lagi butuh|pura-pura lupa|nusuk|gagal terus)(?![a-z0-9])/gi,
    // 3. Pola "si paling ..." / "yang paling ... sedunia / di muka bumi"
    /(?<![a-z0-9])(?:si|yang|yg)\s+paling\s+[a-z]+(?:\s+(?:sedunia|di muka bumi|sejagat|seindonesia|se-indonesia|deh|ya|nih|emang|memang))?(?![a-z0-9])/gi,
    /(?<![a-z0-9])paling\s+(?:bener|benar|suci|bijak|pintar|pinter|paham|tersakiti|hebat|sempurna|percaya diri|pede)\s+(?:sedunia|di muka bumi|sejagat|se-indonesia|tanpa alasan|versi khayalan)(?![a-z0-9])/gi,
    // 4. Pola "minimal ..." sindiran
    /(?<![a-z0-9])minimal\s+(?:ngaca|berkaca|sadar|tau diri|tahu diri|mikir|bisa|bagus|mandi|rapi|punya otak|pakai otak|pake otak|baca dulu|cek fakta|punya malu|malu dikit)(?![a-z0-9])/gi,
    // 5. Pola "gws / semoga lekas sembuh" sarkas
    /(?<![a-z0-9])(?:gws|semoga lekas sembuh|cepet sembuh|cepat sembuh|semoga cepat sadar|semoga cepet sadar)\b[^.!?]{0,30}\b(?:ya|deh|kak|bro|bang|otak|otaknya|mental|jiwa|fyp|sadar)(?![a-z0-9])/gi,
    // 6. Pola "no offense tapi..." / "tanpa mengurangi rasa hormat tapi..."
    /(?<![a-z0-9])(?:no offense|tanpa mengurangi rasa hormat)\b[^.!?]{0,35}\b(?:tapi|tp|cuma|cm)\b/gi,
    // 7. Pola "bakat / talenta ... dipendam / sembunyikan"
    /(?<![a-z0-9])(?:bakat|talenta)\b[^.!?]{0,35}\b(?:pendam|dipendam|disimpan|simpan sendiri|sembunyikan|rapat-rapat|bikin emosi)(?![a-z0-9])/gi,
    // 8. Pola "terima kasih / makasih ... (sindiran)"
    /(?<![a-z0-9])(?:terima kasih|makasih|makasi|thanks|thank you)\b[^.!?]{0,55}\b(?:catat di batu|buang ke laut|iq|ngerusak|merusak|suhu|paduka|yang mulia|otak kita|pas-pasan|ceramahin|nggak ada gunanya|gak ada gunanya|ga ada gunanya|hari-hariku jadi rusak)(?![a-z0-9])/gi,
    // 9. Pola "positif thinking aja ... khilaf / kesekian"
    /(?<![a-z0-9])(?:positif|positive)\s+thinking\b[^.!?]{0,45}\b(?:khilaf|kesekian|mungkin lupa|biar gak|biar ga|cuan|drama|settingan)(?![a-z0-9])/gi,
    // 10. Pola "kita mah apa / aku mah apa cuma ..."
    /(?<![a-z0-9])(?:kita|aku|gue|gua)\s+mah\s+apa\b[^.!?]{0,40}\b(?:cuma|hanya|remah|remahan|npc|debu|butiran|numpang)(?![a-z0-9])/gi,
    // 11. Pola "otak ... pajangan / konslet / belum dipakai / turun / seupil"
    /(?<![a-z0-9])otak(?:nya|mu|ku|lo|lu)?\b[^.!?]{0,40}\b(?:pajangan|konslet|korslet|dengkul|ditaruh di mana|taruh di mana|seupil|turun|pas-pasan|lepas|belum dipakai|jarang dipakai|masih baru|mulus|rugi kapasitas|dijual|nggak dipakai|ga dipakai|gak dipakai|tanpa perlu memakainya|ketinggalan)(?![a-z0-9])/gi,
    // 12. Pola "panjang umur / semangat terus ... (sindiran)"
    /(?<![a-z0-9])(?:panjang umur|semangat terus|lanjutkan|lanjut terus|tolong dipertahankan)\b[^.!?]{0,55}\b(?:halu|nggak ada gunanya|gak ada gunanya|ga ada gunanya|urusan belakang|cari cuan|kecipratan|jangan berbiak|gagal|kalau lepas|minta orang tua)(?![a-z0-9])/gi,
    // 13. Pola "percuma / buat apa ... kalau ..."
    /(?<![a-z0-9])(?:percuma|buat apa)\b[^.!?]{0,45}\b(?:sekolah tinggi|kuliah|pakai baju|ngomong|tidur di kantor|dengkul|pamer|nol|kosong)(?![a-z0-9])/gi,
    // 14. Pola "ngaku / katanya ... tapi / padahal ... cuma / palsu / utang"
    /(?<![a-z0-9])(?:ngaku|mengaku|katanya|bilangnya)\b[^.!?]{0,45}\b(?:tapi|tp|padahal)\b[^.!?]{0,45}\b(?:cuma|hanya|nol|palsu|utang|hutang|cicilan|bohong|minta|nggak|gak|ga|pura-pura)(?![a-z0-9])/gi,
    // 15. Pola "einstein / oscar / piala citra / google" sindiran
    /(?<![a-z0-9])(?:einstein|oscar|piala citra|google)\b[^.!?]{0,40}\b(?:lewat|ketar-ketir|menangis|nangis|kalah|tahu segalanya|nominasi|akting)(?![a-z0-9])/gi,
    // 16. Pola "iq ... turun / minus"
    /(?<![a-z0-9])iq(?:-?ku|-?mu|-?nya)?\b[^.!?]{0,25}\b(?:turun|minus|jongkok|suhu ruangan|hilang|menguap)(?![a-z0-9])/gi,
    // 17. Pola "panjang banget ... proposal / ngantuk / nol substansi / pamer"
    /(?<![a-z0-9])panjang\s+banget\b[^.!?]{0,40}\b(?:proposal|ngantuk|nol substansi|pamer|gak jelas|ga jelas|nggak jelas|basi|drama)(?![a-z0-9])/gi,
    // 18. Pola "bisa-bisanya ... tanpa beban / begitu / beginian"
    /(?<![a-z0-9])(?:bisa-bisanya|bisa bisanya)\b[^.!?]{0,45}\b(?:tanpa beban|urat malu|pede|begitu|begini|beginian|ngomong|ngetik|komen|upload)(?![a-z0-9])/gi,
  ];

  for (const regex of patterns) {
    let m: RegExpExecArray | null;
    while ((m = regex.exec(normalizedText)) !== null) {
      matches.add(m[0].trim());
    }
  }

  // Emoji sarkas / mengejek khas media sosial
  if (/🤡/.test(rawText)) {
    matches.add('emoji badut (🤡)');
  }
  if (/😇/.test(rawText) && /(?:pamer|cicilan|utang|hutang|salah|khilaf|klarifikasi|ngaca|sadar|halu|drama|cuan)/i.test(normalizedText)) {
    matches.add('emoji sindiran (😇)');
  }

  return Array.from(matches);
}

function computeTokenSimilarity(a: string, b: string): number {
  const tokensA = new Set(
    normalizeForMatching(a)
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length > 2)
  );
  const tokensB = new Set(
    normalizeForMatching(b)
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((t) => t.length > 2)
  );
  if (tokensA.size === 0 || tokensB.size === 0) return 0;

  let overlap = 0;
  tokensA.forEach((token) => {
    if (tokensB.has(token)) overlap += 1;
  });

  return overlap / Math.max(tokensA.size, tokensB.size);
}

function findClosestDatasetExample(rawText: string) {
  let best = null as (typeof REWRITE_EXAMPLES)[number] | null;
  let bestScore = 0;

  for (const example of REWRITE_EXAMPLES) {
    const score = computeTokenSimilarity(rawText, example.original);
    if (score > bestScore) {
      bestScore = score;
      best = example;
    }
  }

  return bestScore >= 0.55 ? best : null;
}

function buildContextualRewrites(
  rawText: string,
  normalizedText: string,
  categoryId: CommentCategoryId,
  signals: DetectedSignal[]
): Record<RewriteTone, string> {
  // 1. Jika sangat mirip dengan contoh di dataset, gunakan referensi terkurasi
  const matchedExample = findClosestDatasetExample(rawText);
  if (matchedExample && categoryId !== 'positif' && categoryId !== 'kritik_konstruktif') {
    return {
      empatik: matchedExample.improved,
      konstruktif: matchedExample.alternativeImproved,
      netral: `Menurutku kita bisa membahas hal ini secara lebih tenang dan saling menghargai. ${matchedExample.improved}`,
    };
  }

  // 2. Jika komentar sudah baik/aman
  if (categoryId === 'positif') {
    return {
      empatik: rawText.trim(),
      konstruktif: `${rawText.trim()} Jika ada bagian yang ingin didiskusikan lebih lanjut, aku siap ikut menyimak.`,
      netral: rawText.trim(),
    };
  }

  if (categoryId === 'kritik_konstruktif') {
    return {
      empatik: `Terima kasih sudah berbagi. ${rawText.trim()}`,
      konstruktif: rawText.trim(),
      netral: rawText.trim(),
    };
  }

  const signalIds = new Set(signals.map((s) => s.id));

  // 3. Kasus kritis: doxxing / ajakan bully / ancaman
  if (signalIds.has('doxxing_privacy') || signalIds.has('group_harassment') || signalIds.has('threat_selfharm')) {
    return {
      empatik:
        'Aku memahami situasinya memancing emosi, tetapi mari kita tetap tenang dan tidak menyerang pribadi maupun menyebarkan data pribadi siapa pun.',
      konstruktif:
        'Jika memang ada pelanggaran aturan, sebaiknya kita simpan bukti seperlunya dan gunakan fitur pelaporan resmi di platform tanpa mengajak serangan massal.',
      netral:
        'Mari selesaikan masalah ini melalui jalur moderasi atau fitur laporkan yang tersedia, bukan dengan ancaman atau penyebaran data pribadi.',
    };
  }

  // 4. Kasus body shaming
  if (signalIds.has('body_shaming')) {
    return {
      empatik:
        'Keren sudah berani tampil dan berbagi konten! Mari fokus mengapresiasi isi pesan yang disampaikan.',
      konstruktif:
        'Jika ingin memberi masukan, fokuskan pada kualitas materi atau penyampaian kontennya, bukan pada penampilan fisik pembuatnya.',
      netral:
        'Terima kasih sudah berbagi konten ini. Penampilan fisik setiap orang patut dihormati dan tidak perlu dijadikan bahan ejekan.',
    };
  }

  // 4b. Kasus umpatan nama hewan
  if (signalIds.has('animal_insult')) {
    return {
      empatik:
        'Aku sedang kurang setuju atau kesal dengan hal ini, tetapi mari kita bicarakan baik-baik tanpa menggunakan kata-kata kasar.',
      konstruktif:
        'Menurutku ada bagian yang perlu diperbaiki di sini. Akan lebih efektif jika kita sampaikan kritik secara spesifik tanpa memaki pribadi.',
      netral:
        'Aku kurang sependapat dengan hal tersebut. Mari kita diskusikan pokok masalahnya secara tenang dan saling menghargai.',
    };
  }

  // 4c. Kasus sarkasme khas TikTok / media sosial
  if (signalIds.has('tiktok_sarcasm')) {
    return {
      empatik:
        'Terima kasih sudah berani membuat konten ini! Kalau boleh kasih saran, ada beberapa bagian yang menurutku masih bisa ditingkatkan lagi.',
      konstruktif:
        'Menurutku kontennya akan lebih menarik jika penyampaian atau detailnya diperkuat. Semoga masukan jujur ini bermanfaat ya.',
      netral:
        'Jika kontennya kurang sesuai seleraku, lebih baik aku melewati dengan tenang atau memberi masukan yang jujur tanpa sindiran.',
    };
  }

  // 5. Deteksi topik kontekstual untuk rewrite rule-based yang relevan
  const isWorkOrDesign = /(gambar|desain|poster|layout|karya|video|konten|tulisan|presentasi|slide|warna|font)/i.test(
    normalizedText
  );
  const isOpinionOrDebate = /(pendapat|opini|argumen|setuju|masuk akal|komentar|diskusi|teori|pemikiran)/i.test(
    normalizedText
  );
  const isTeamOrTask = /(tugas|kelompok|kerja|telat|deadline|tim|presentasi|proyek|project)/i.test(
    normalizedText
  );
  const isFailureOrSad = /(gagal|kalah|lomba|ngeluh|sedih|kecewa|menangis|malu)/i.test(
    normalizedText
  );
  const isJokeOrSensitive = /(baper|sensitif|canda|bercanda|becanda|tersinggung)/i.test(
    normalizedText
  );

  if (isWorkOrDesign) {
    return {
      empatik:
        'Terima kasih sudah berani membagikan karyamu! Menurutku masih ada beberapa detail visual yang bisa ditingkatkan lagi agar hasilnya makin maksimal.',
      konstruktif:
        'Secara keseluruhan idenya sudah terlihat, tetapi bagian tata letak dan keterbacaannya bisa dirapikan lagi supaya pesannya lebih mudah dipahami.',
      netral:
        'Menurutku karya ini masih bisa dikembangkan di beberapa bagian teknis. Semoga masukan ini membantu untuk revisi berikutnya.',
    };
  }

  if (isOpinionOrDebate) {
    return {
      empatik:
        'Aku menghargai pendapatmu, meski aku punya sudut pandang yang berbeda. Boleh kita diskusikan bersama?',
      konstruktif:
        'Aku kurang setuju dengan bagian tersebut karena menurutku masih perlu didukung alasan atau data yang lebih kuat. Bagaimana pandanganmu?',
      netral:
        'Aku melihat topik ini dari sudut pandang berbeda. Mari kita bahas berdasarkan argumen masing-masing secara objektif.',
    };
  }

  if (isTeamOrTask) {
    return {
      empatik:
        'Halo, tenggat tugas kita sudah dekat. Apakah ada kendala di bagian ini supaya kita bisa saling bantu menyelesaikannya?',
      konstruktif:
        'Progres bagian ini masih perlu dikejar agar tidak melewati tenggat. Yuk kita atur ulang pembagian langkahnya supaya selesai tepat waktu.',
      netral:
        'Bagian tugas ini perlu segera diselesaikan sesuai jadwal. Mari kita koordinasikan langkah tercepatnya bersama.',
    };
  }

  if (isFailureOrSad) {
    return {
      empatik:
        'Turut prihatin atas hasil kali ini. Wajar merasa kecewa, semoga pengalaman ini bisa jadi pelajaran berharga untuk kesempatan berikutnya.',
      konstruktif:
        'Tetap semangat ya! Kalau sudah siap, pengalaman ini bisa dijadikan bahan evaluasi latihan agar persiapan berikutnya makin matang.',
      netral:
        'Kegagalan adalah bagian dari proses belajar. Semoga di kesempatan berikutnya hasilnya bisa lebih baik.',
    };
  }

  if (isJokeOrSensitive) {
    return {
      empatik:
        'Maaf ya kalau ucapanku tadi terasa kurang nyaman. Aku menghargai batasanmu dan akan lebih hati-hati lain kali.',
      konstruktif:
        'Terima kasih sudah menyampaikan ketidaknyamananmu secara terbuka. Aku akan memastikan candaan tidak melewati batas lagi.',
      netral:
        'Aku tidak bermaksud menyinggung. Mari kita jaga percakapan tetap nyaman bagi semua pihak.',
    };
  }

  if (signalIds.has('ambiguous_short')) {
    return {
      empatik:
        'Wah, serius nih? Boleh ceritakan sedikit konteksnya supaya aku tidak salah paham?',
      konstruktif:
        'Boleh dijelaskan lebih detail maksudnya? Aku ingin memastikan pemahamanku sudah sesuai konteks.',
      netral:
        'Maaf, boleh minta kejelasan konteksnya agar diskusi kita nyambung?',
    };
  }

  // Default fallback rewrite untuk komentar kasar / kurang santun umum
  return {
    empatik:
      'Aku memahami maksud yang ingin disampaikan, tetapi mungkin kita bisa membahasnya dengan bahasa yang lebih tenang dan saling menghargai.',
    konstruktif:
      'Menurutku ada hal yang perlu dievaluasi di sini. Akan lebih membantu jika kita membahas poin spesifiknya disertai saran perbaikan.',
    netral:
      'Aku punya pandangan yang sedikit berbeda mengenai hal ini. Mari kita diskusikan secara baik-baik dan fokus pada topiknya.',
  };
}

export function analyzeComment(rawInput: string): CommentAnalysisResult {
  const originalComment = rawInput.trim();
  const normalized = normalizeForMatching(originalComment);

  const detectedSignals: DetectedSignal[] = [];

  // 1. Deteksi sinyal kritis (perundungan, ancaman, doxxing)
  for (const rule of CRITICAL_RULES) {
    const matched = findMatchedTerms(normalized, rule.terms, rule.skipIfNegated);
    if (matched.length > 0) {
      detectedSignals.push({
        id: rule.id,
        label: rule.label,
        severity: 'kritis',
        matchedTerms: matched,
        reason: rule.reason,
      });
    }
  }

  // 2. Deteksi sinyal risiko tinggi (kata kasar, umpatan hewan, serangan personal, body shaming)
  for (const rule of HIGH_RISK_RULES) {
    const matched = findMatchedTerms(normalized, rule.terms, rule.skipIfNegated);
    if (matched.length > 0) {
      detectedSignals.push({
        id: rule.id,
        label: rule.label,
        severity: 'tinggi',
        matchedTerms: matched,
        reason: rule.reason,
      });
    }
  }

  // 2b. Deteksi pola dinamis umpatan berbasis nama hewan (mis. "monyet kau", "sapi lo", "dasar ular")
  const animalPatternMatches = detectAnimalInsultPatterns(normalized);
  if (animalPatternMatches.length > 0) {
    const existingAnimalSignal = detectedSignals.find((s) => s.id === 'animal_insult');
    if (existingAnimalSignal) {
      const merged = new Set([...existingAnimalSignal.matchedTerms, ...animalPatternMatches]);
      existingAnimalSignal.matchedTerms = Array.from(merged);
    } else {
      detectedSignals.push({
        id: 'animal_insult',
        label: 'Umpatan Menggunakan Nama Hewan',
        severity: 'tinggi',
        matchedTerms: animalPatternMatches,
        reason:
          'Menyebut atau memaki seseorang menggunakan nama hewan merupakan penghinaan yang merendahkan martabat manusia (dehumanisasi) dan tidak etis di ruang digital.',
      });
    }
  }

  // 2c. Deteksi umpatan yang disensor simbol (mis. "g*blok", "a*jing", "m*nyet") dan variasi typo (mis. "goblk", "gobolk", "monyt", "tollo")
  const censoredHits = detectCensoredSwears(originalComment);
  const typoHits = detectProfanityTypos(normalized);

  const extraAnimalHits = [...censoredHits.animal, ...typoHits.animal];
  if (extraAnimalHits.length > 0) {
    const existingAnimalSignal = detectedSignals.find((s) => s.id === 'animal_insult');
    if (existingAnimalSignal) {
      const merged = new Set([...existingAnimalSignal.matchedTerms, ...extraAnimalHits]);
      existingAnimalSignal.matchedTerms = Array.from(merged);
    } else {
      detectedSignals.push({
        id: 'animal_insult',
        label: 'Umpatan Menggunakan Nama Hewan',
        severity: 'tinggi',
        matchedTerms: extraAnimalHits,
        reason:
          'Menyebut atau memaki seseorang menggunakan nama hewan (meski disensor atau typo) tetap merupakan penghinaan yang merendahkan martabat manusia.',
      });
    }
  }

  const extraProfanityHits = [...censoredHits.profanity, ...typoHits.profanity];
  if (extraProfanityHits.length > 0) {
    const existingProfanitySignal = detectedSignals.find((s) => s.id === 'profanity_insult');
    if (existingProfanitySignal) {
      const merged = new Set([...existingProfanitySignal.matchedTerms, ...extraProfanityHits]);
      existingProfanitySignal.matchedTerms = Array.from(merged);
    } else {
      detectedSignals.push({
        id: 'profanity_insult',
        label: 'Kata Kasar & Makian (Termasuk Typo / Sensor)',
        severity: 'tinggi',
        matchedTerms: extraProfanityHits,
        reason:
          'Menggunakan kata kasar atau umpatan (meskipun dengan ejaan typo, singkatan, atau disensor simbol) tetap melanggar etika komunikasi digital.',
      });
    }
  }

  // 3. Deteksi sinyal waspada (menyalahkan, sarkasme, sindiran TikTok, pelabelan pribadi)
  for (const rule of WARNING_RULES) {
    const matched = findMatchedTerms(normalized, rule.terms, rule.skipIfNegated);
    if (matched.length > 0) {
      detectedSignals.push({
        id: rule.id,
        label: rule.label,
        severity: 'waspada',
        matchedTerms: matched,
        reason: rule.reason,
      });
    }
  }

  // 3b. Deteksi pola dinamis sarkasme khas TikTok / media sosial & majas ironi
  const tiktokSarcasmMatches = detectTikTokSarcasmPatterns(normalized, originalComment);
  if (tiktokSarcasmMatches.length > 0) {
    const existingSarcasmSignal = detectedSignals.find((s) => s.id === 'tiktok_sarcasm');
    if (existingSarcasmSignal) {
      const merged = new Set([...existingSarcasmSignal.matchedTerms, ...tiktokSarcasmMatches]);
      existingSarcasmSignal.matchedTerms = Array.from(merged);
    } else {
      detectedSignals.push({
        id: 'tiktok_sarcasm',
        label: 'Sarkasme & Sindiran Media Sosial (TikTok)',
        severity: 'waspada',
        matchedTerms: tiktokSarcasmMatches,
        reason:
          'Mengandung gaya sarkasme, pujian palsu, atau sindiran pasif-agresif khas media sosial (seperti komentar TikTok) yang tetap dapat menyakiti atau mempermalukan pembuat konten.',
      });
    }
  }

  // 4. Deteksi gaya penulisan agresif (ALL CAPS & tanda baca berulang)
  if (detectAllCaps(originalComment)) {
    detectedSignals.push({
      id: 'all_caps',
      label: 'Penggunaan Huruf Kapital Berlebihan (ALL CAPS)',
      severity: 'waspada',
      matchedTerms: ['HURUF KAPITAL PENUH'],
      reason:
        'Dalam etika komunikasi digital, teks berhuruf kapital penuh terbaca seperti berteriak atau meluapkan kemarahan.',
    });
  }

  const aggressivePunct = detectAggressivePunctuation(originalComment);
  if (aggressivePunct.length > 0) {
    detectedSignals.push({
      id: 'aggressive_punctuation',
      label: 'Tanda Baca Berlebihan',
      severity: 'waspada',
      matchedTerms: aggressivePunct,
      reason:
        'Tanda seru atau tanda tanya berulang dapat membuat komentar terasa agresif, mendesak, atau membentak.',
    });
  }

  // 5. Deteksi sinyal positif & kritik konstruktif
  const constructiveMatches = findMatchedTerms(normalized, CONSTRUCTIVE_MARKERS);
  const positiveMatches = findMatchedTerms(normalized, POSITIVE_MARKERS);
  const wordCount = normalized.split(/\s+/).filter(Boolean).length;
  const ambiguousMatches =
    wordCount <= 4 ? findMatchedTerms(normalized, AMBIGUOUS_SHORT_PATTERNS) : [];

  const hasCritical = detectedSignals.some((s) => s.severity === 'kritis');
  const hasHigh = detectedSignals.some((s) => s.severity === 'tinggi');
  const hasWarning = detectedSignals.some((s) => s.severity === 'waspada');

  // Filter: jika hanya tanda baca berulang tapi bernada sangat positif (mis. "Keren banget!!"), jangan jadikan warning
  const onlyPunctuationWarning =
    !hasCritical &&
    !hasHigh &&
    detectedSignals.length === 1 &&
    detectedSignals[0].id === 'aggressive_punctuation' &&
    positiveMatches.length > 0;

  if (onlyPunctuationWarning) {
    detectedSignals.length = 0;
  }

  let categoryId: CommentCategoryId;
  let ethicsScore: number;
  let isMixedFeedback = false;

  const EXTREME_VULGAR_PATTERNS =
    /(?:kontol|kontl|kntol|kntl|memek|memk|mmek|mmk|ngentot|ngentod|ngentt|ngntot|entot|ngewe|pepek|jembut|peler|lonte|perek|pelacur|jalang|sundal|jablay|pukimak|pkmk|pantek|jancok|jancuk|dancok|dancuk|bangsat|bangsad|bgst|bgsd|bngst|bajingan|brengsek|berengsek|keparat|haram jadah|anak haram|mampus|modar|fuck|motherfucker|bitch|cunt|asshole|kys|f\*ck|k\*ntol|m\*mek|ng\*ntot|b\*ngsat)/i;

  if (hasCritical) {
    categoryId = 'perundungan_ancaman';
    let score = 22;
    for (const sig of detectedSignals) {
      if (sig.id === 'threat_selfharm') score -= 14;
      else if (sig.id === 'doxxing_privacy') score -= 11;
      else if (sig.id === 'group_harassment') score -= 9;
      else if (sig.severity === 'tinggi') score -= 5;
      else score -= 2;
      score -= Math.min(4, Math.max(0, sig.matchedTerms.length - 1) * 2);
    }
    ethicsScore = Math.max(3, Math.min(22, score));
  } else if (hasHigh) {
    categoryId = 'komentar_kasar';
    isMixedFeedback = constructiveMatches.length >= 1;

    let score = 48;
    const isExtremeVulgar = EXTREME_VULGAR_PATTERNS.test(normalized) || EXTREME_VULGAR_PATTERNS.test(originalComment);
    if (isExtremeVulgar) {
      score -= 12;
    }

    for (const sig of detectedSignals) {
      const extraTerms = Math.min(4, Math.max(0, sig.matchedTerms.length - 1));
      if (sig.id === 'animal_insult') {
        score -= 17 + extraTerms * 3;
      } else if (sig.id === 'body_shaming') {
        score -= 15 + extraTerms * 3;
      } else if (sig.id === 'profanity_insult') {
        score -= 12 + extraTerms * 3;
      } else if (sig.id === 'personal_attack') {
        score -= 8 + extraTerms * 3;
      } else if (sig.severity === 'waspada') {
        score -= 3;
      }
    }

    if (isMixedFeedback) {
      score += 4;
    }

    ethicsScore = Math.max(12, Math.min(47, score));
  } else if (hasWarning && !onlyPunctuationWarning) {
    categoryId = 'perlu_diperhalus';
    let score = 74;

    for (const sig of detectedSignals) {
      const extraTerms = Math.min(4, Math.max(0, sig.matchedTerms.length - 1));
      if (sig.id === 'blaming_dismissive') {
        score -= 10 + extraTerms * 3;
      } else if (sig.id === 'tiktok_sarcasm') {
        score -= 9 + extraTerms * 3;
      } else if (sig.id === 'sarcasm_belittling') {
        score -= 8 + extraTerms * 2;
      } else if (sig.id === 'targeting_person') {
        score -= 7 + extraTerms * 2;
      } else if (sig.id === 'all_caps') {
        score -= 6;
      } else if (sig.id === 'aggressive_punctuation') {
        score -= 4;
      } else {
        score -= 6;
      }
    }

    if (constructiveMatches.length > 0) {
      score += 3;
    }

    ethicsScore = Math.max(48, Math.min(73, score));
  } else if (ambiguousMatches.length > 0 && positiveMatches.length === 0 && constructiveMatches.length === 0) {
    categoryId = 'perlu_diperhalus';
    detectedSignals.push({
      id: 'ambiguous_short',
      label: 'Komentar Singkat & Ambigu',
      severity: 'waspada',
      matchedTerms: ambiguousMatches,
      reason:
        'Komentar terlalu singkat tanpa konteks tertulis sehingga mudah disalahartikan sebagai sindiran atau nada ketus.',
    });
    ethicsScore = 72;
  } else if (constructiveMatches.length >= 2 || (constructiveMatches.length >= 1 && /(kurang|terlalu|tidak setuju|berbeda|perbaiki|tingkatkan|rapikan|perbesar)/i.test(normalized))) {
    categoryId = 'kritik_konstruktif';
    ethicsScore = Math.min(97, 83 + constructiveMatches.length * 3 + (positiveMatches.length > 0 ? 4 : 0));
  } else if (positiveMatches.length > 0) {
    categoryId = 'positif';
    ethicsScore = Math.min(100, 88 + positiveMatches.length * 3 + (wordCount >= 8 ? 2 : 0));
  } else {
    categoryId = 'positif';
    ethicsScore = wordCount >= 6 ? 84 : 80;
  }

  const categoryMeta =
    COMMENT_CATEGORIES.find((c) => c.id === categoryId) || COMMENT_CATEGORIES[0];

  // Susun penjelasan mengapa perlu diperbaiki (atau mengapa sudah baik)
  const whyNeedsImprovement: string[] = [];

  if (categoryId === 'perundungan_ancaman') {
    whyNeedsImprovement.push(
      'Komentar ini mengandung indikasi perundungan, ancaman, atau pelanggaran privasi yang dapat membahayakan korban secara psikologis maupun nyata.'
    );
    whyNeedsImprovement.push(
      'Di ruang digital, ajakan menyerang beramai-ramai dan penyebaran data pribadi (doxxing) melanggar etika komunikasi sekaligus berpotensi melanggar hukum.'
    );
  } else if (categoryId === 'komentar_kasar') {
    if (isMixedFeedback) {
      whyNeedsImprovement.push(
        'Komentar ini sebenarnya memuat masukan yang relevan, tetapi tercampur dengan serangan personal atau kata kasar sehingga pesan baiknya tidak akan diterima dengan baik.'
      );
    } else {
      whyNeedsImprovement.push(
        'Komentar menyerang pribadi atau menggunakan kata kasar, bukan memberikan masukan yang dapat membantu perbaikan.'
      );
    }
    whyNeedsImprovement.push(
      'Serangan terhadap harga diri atau kemampuan seseorang dapat menurunkan rasa aman di ruang diskusi dan memicu konflik berkepanjangan.'
    );
  } else if (categoryId === 'perlu_diperhalus') {
    whyNeedsImprovement.push(
      'Nada penyampaian masih terasa ketus, menyalahkan, meremehkan, atau rawan disalahartikan karena komunikasi teks tidak memiliki intonasi suara dan ekspresi wajah.'
    );
    whyNeedsImprovement.push(
      'Mengubah sudut pandang menjadi lebih tenang dan spesifik akan membuat pendapatmu lebih dihargai tanpa menyakiti penerima.'
    );
  } else if (categoryId === 'kritik_konstruktif') {
    whyNeedsImprovement.push(
      'Komentarmu sudah berfokus pada aspek karya, ide, atau alasan yang spesifik tanpa menyerang pribadi pembuatnya.'
    );
    whyNeedsImprovement.push(
      'Tidak ditemukan kata kasar atau nada agresif. Kamu tetap bisa menambahkan apresiasi singkat agar penerima makin terbuka menerima masukan.'
    );
  } else {
    whyNeedsImprovement.push(
      'Komentarmu menggunakan bahasa yang sopan, aman, dan tidak mengandung unsur penghinaan, ancaman, maupun serangan personal.'
    );
    if (positiveMatches.length === 0) {
      whyNeedsImprovement.push(
        'Komentar bersifat netral. Pastikan konteksnya jelas agar tidak menimbulkan salah paham bagi pembaca lain.'
      );
    }
  }

  // Tambahkan alasan spesifik dari tiap sinyal yang terdeteksi
  for (const sig of detectedSignals) {
    if (!whyNeedsImprovement.includes(sig.reason)) {
      whyNeedsImprovement.push(sig.reason);
    }
  }

  const tipsByCategory: Record<CommentCategoryId, string[]> = {
    positif: [
      'Pertahankan kebiasaan memberi apresiasi dan bahasa yang santun.',
      'Pastikan komentar relevan dengan topik yang sedang dibahas.',
    ],
    kritik_konstruktif: [
      'Gunakan pola "Apresiasi + Masukan Spesifik + Saran" agar kritik mudah diterima.',
      'Tetap jaga diskusi berfokus pada karya atau argumen, bukan orangnya.',
    ],
    perlu_diperhalus: [
      'Gunakan kalimat "Menurutku..." atau "Aku punya pandangan berbeda..." agar tidak terkesan menghakimi.',
      'Hindari huruf kapital penuh (ALL CAPS) dan tanda baca berulang (!! / ??).',
      'Baca ulang komentarmu seolah-olah kamu yang menerimanya sebelum menekan tombol kirim.',
    ],
    komentar_kasar: [
      'Berhenti sejenak sebelum membalas jika sedang emosi — jangan mengetik saat marah.',
      'Pisahkan ketidaksukaan terhadap karya/ide dari penghinaan terhadap pribadi orangnya.',
      'Ganti kata kasar dengan penjelasan objektif tentang bagian apa yang kurang sesuai menurutmu.',
    ],
    perundungan_ancaman: [
      'Jangan pernah mengirimkan ancaman, ajakan menyerang akun lain, atau menyebarkan data pribadi (doxxing).',
      'Jika kamu menghadapi konten bermasalah, gunakan fitur Laporkan / Blokir daripada main hakim sendiri.',
      'Ingat bahwa selalu ada manusia nyata di balik setiap akun media sosial.',
    ],
  };

  const summaryByCategory: Record<CommentCategoryId, string> = {
    positif:
      'Komentar tergolong aman dan santun. Kamu sudah menjaga etika komunikasi digital dengan baik.',
    kritik_konstruktif:
      'Komentar tergolong kritik konstruktif yang sehat — menyampaikan masukan atau perbedaan pendapat tanpa menyerang pribadi.',
    perlu_diperhalus:
      'Komentar berpotensi menyinggung atau memicu salah paham. Sebaiknya perhalus nada dan pilihan katanya sebelum dikirim.',
    komentar_kasar: isMixedFeedback
      ? 'Terdeteksi kritik yang tercampur serangan personal/kata kasar. Pisahkan masukan teknis dari kalimat yang merendahkan.'
      : 'Terdeteksi kata kasar atau serangan personal. Komentar ini tidak etis untuk dipublikasikan dan sangat disarankan untuk diubah.',
    perundungan_ancaman:
      'Peringatan kritis! Terdeteksi indikasi perundungan berkelompok, ancaman, atau pelanggaran privasi. Jangan kirim komentar ini.',
  };

  const suggestedRewrites = buildContextualRewrites(
    originalComment,
    normalized,
    categoryId,
    detectedSignals
  );

  return {
    originalComment,
    categoryId,
    categoryName: categoryMeta.name,
    riskLevel: categoryMeta.riskLevel,
    ethicsScore,
    summary: summaryByCategory[categoryId],
    whyNeedsImprovement,
    detectedSignals,
    suggestedRewrites,
    tips: tipsByCategory[categoryId],
    isMixedFeedback,
  };
}

export function rewriteCommentRuleBased(rawInput: string): RuleRewriteResult {
  const analysis = analyzeComment(rawInput);
  const needsRewrite =
    analysis.categoryId === 'perlu_diperhalus' ||
    analysis.categoryId === 'komentar_kasar' ||
    analysis.categoryId === 'perundungan_ancaman';

  const changesApplied: string[] = [];
  const signalIds = new Set(analysis.detectedSignals.map((s) => s.id));

  if (!needsRewrite) {
    changesApplied.push(
      'Komentar sudah tergolong santun/konstruktif sehingga tidak memerlukan perubahan besar.'
    );
    changesApplied.push(
      'Variasi kalimat di samping dapat digunakan jika ingin menambah nuansa empati atau ruang diskusi.'
    );
  } else {
    if (signalIds.has('all_caps')) {
      changesApplied.push('Menghilangkan huruf kapital penuh (ALL CAPS) agar tidak terkesan membentak.');
    }
    if (signalIds.has('aggressive_punctuation')) {
      changesApplied.push('Menghapus tanda seru/tanya berlebihan agar intonasi teks lebih tenang.');
    }
    if (signalIds.has('animal_insult')) {
      changesApplied.push('Menghapus umpatan berbasis nama hewan yang merendahkan martabat manusia.');
    }
    if (signalIds.has('profanity_insult') || signalIds.has('personal_attack')) {
      changesApplied.push('Menghapus kata kasar dan serangan personal terhadap harga diri lawan bicara.');
    }
    if (signalIds.has('body_shaming')) {
      changesApplied.push('Menghilangkan ejekan fisik dan mengalihkan fokus ke apresiasi atau isi konten.');
    }
    if (signalIds.has('tiktok_sarcasm')) {
      changesApplied.push('Menghilangkan sindiran/sarkasme pasif-agresif khas media sosial dan menggantinya dengan bahasa yang jujur serta santun.');
    }
    if (signalIds.has('blaming_dismissive') || signalIds.has('sarcasm_belittling')) {
      changesApplied.push('Mengubah nada menyalahkan/meremehkan menjadi pernyataan sudut pandang yang objektif.');
    }
    if (signalIds.has('doxxing_privacy') || signalIds.has('group_harassment') || signalIds.has('threat_selfharm')) {
      changesApplied.push('Menghapus ancaman, ajakan serangan massal, dan pelanggaran privasi; mengarahkan ke jalur moderasi resmi.');
    }
    if (signalIds.has('ambiguous_short')) {
      changesApplied.push('Menambahkan konteks dan klarifikasi sopan agar kalimat singkat tidak disalahartikan.');
    }
    changesApplied.push('Menambahkan ruang dialog dan saran perbaikan yang menghargai penerima komentar.');
  }

  return {
    original: analysis.originalComment,
    rewritten: analysis.suggestedRewrites,
    analysis,
    changesApplied,
    needsRewrite,
  };
}
