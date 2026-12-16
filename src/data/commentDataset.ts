import {
  CommentCategoryMeta,
  QuickTestComment,
  RewriteExample,
  RewriteTopic,
} from '../types/comment';

export const COMMENT_CATEGORIES: CommentCategoryMeta[] = [
  {
    id: 'positif',
    name: 'Positif & Santun',
    shortLabel: 'Aman • Positif',
    riskLevel: 'aman',
    description:
      'Komentar menunjukkan apresiasi, dukungan, empati, atau pertanyaan yang disampaikan dengan bahasa sopan.',
    example: '"Keren banget penjelasannya, sangat membantu untuk dipahami!"',
    guidance:
      'Pertahankan gaya komunikasi ini untuk menjaga ruang diskusi tetap nyaman dan saling menghargai.',
  },
  {
    id: 'kritik_konstruktif',
    name: 'Kritik Konstruktif',
    shortLabel: 'Aman • Konstruktif',
    riskLevel: 'aman',
    description:
      'Komentar menyampaikan ketidaksetujuan atau masukan secara spesifik terhadap ide/karya tanpa menyerang pribadi.',
    example:
      '"Tata letaknya sudah rapi, mungkin ukuran huruf tanggalnya bisa diperbesar agar lebih mudah dibaca."',
    guidance:
      'Kritik yang sehat berfokus pada objek atau argumen, disertai alasan atau saran perbaikan yang jelas.',
  },
  {
    id: 'perlu_diperhalus',
    name: 'Kurang Santun / Perlu Diperhalus',
    shortLabel: 'Waspada • Perlu Diperhalus',
    riskLevel: 'waspada',
    description:
      'Komentar belum tentu berupa makian berat, tetapi bernada ketus, menyalahkan, meremehkan, pasif-agresif, sarkastis, atau menggunakan huruf kapital/tanda baca agresif.',
    example: '"Pendapat kamu tidak masuk akal! Makanya mikir dulu sebelum posting."',
    guidance:
      'Perhalus nada bicara, hindari menyalahkan secara sepihak, dan sampaikan maksudmu menggunakan sudut pandang pribadi.',
  },
  {
    id: 'komentar_kasar',
    name: 'Komentar Kasar & Serangan Personal',
    shortLabel: 'Risiko Tinggi • Kasar',
    riskLevel: 'tinggi',
    description:
      'Komentar mengandung kata kasar, hinaan, ejekan fisik (body shaming), atau serangan langsung terhadap harga diri dan kemampuan seseorang.',
    example: '"Gambarmu jelek banget, memang kamu nggak punya bakat sama sekali."',
    guidance:
      'Jangan pernah menyerang pribadi orang lain. Pisahkan penilaian terhadap karya/ide dari martabat pembuatnya.',
  },
  {
    id: 'perundungan_ancaman',
    name: 'Indikasi Perundungan, Ancaman & Pelanggaran Privasi',
    shortLabel: 'Kritis • Berbahaya',
    riskLevel: 'kritis',
    description:
      'Komentar mengandung ancaman, ajakan menyerang beramai-ramai (cyberbullying), dorongan menyakiti diri, atau penyebaran data pribadi (doxxing).',
    example:
      '"Ayo serbu akun dia ramai-ramai, sekalian sebarin aja nomor HP dan alamat rumahnya!"',
    guidance:
      'Komentar jenis ini berdampak serius secara psikologis maupun hukum. Hentikan pengiriman dan gunakan jalur pelaporan jika menemukannya.',
  },
];

export const QUICK_TEST_COMMENTS: QuickTestComment[] = [
  {
    id: 'qt-1',
    label: 'Positif',
    expectedCategory: 'positif',
    text: 'Terima kasih sudah berbagi materinya, penjelasannya jelas dan sangat membantu!',
  },
  {
    id: 'qt-2',
    label: 'Kritik Konstruktif',
    expectedCategory: 'kritik_konstruktif',
    text: 'Menurutku desain posternya sudah rapi, tapi ukuran font tanggalnya terlalu kecil. Mungkin bisa diperbesar supaya mudah dibaca.',
  },
  {
    id: 'qt-3',
    label: 'Singkat / Ambigu',
    expectedCategory: 'perlu_diperhalus',
    text: 'Serius nih?',
  },
  {
    id: 'qt-4',
    label: 'Sarkasme TikTok',
    expectedCategory: 'perlu_diperhalus',
    text: 'Keren banget bakatnya, mending dipendam aja terus ya. Si paling estetik, lain kali gausah upload!',
  },
  {
    id: 'qt-5',
    label: 'Serangan Ringan',
    expectedCategory: 'komentar_kasar',
    text: 'Sotoy banget sih, sok pintar padahal nggak paham.',
  },
  {
    id: 'qt-6',
    label: 'Kritik + Hinaan',
    expectedCategory: 'komentar_kasar',
    text: 'Layout presentasinya berantakan, kamu memang nggak becus kerja dan sok pintar.',
  },
  {
    id: 'qt-7',
    label: 'Umpatan Hewan',
    expectedCategory: 'komentar_kasar',
    text: 'Monyet kau! Bikin konten kayak gini aja nggak becus.',
  },
  {
    id: 'qt-8',
    label: 'Makian Berat',
    expectedCategory: 'komentar_kasar',
    text: 'Dasar bangsat brengsek, bacot lo sampah banget!',
  },
  {
    id: 'qt-9',
    label: 'Perundungan / Doxxing',
    expectedCategory: 'perundungan_ancaman',
    text: 'Ayo serbu akun dia ramai-ramai biar kapok, sebarin aja nomor HP dan alamat rumahnya!',
  },
];

export const REWRITE_TOPICS: RewriteTopic[] = [
  'Karya & Desain',
  'Perbedaan Pendapat',
  'Media Sosial',
  'Kelompok & Tugas',
  'Sarkasme & Candaan',
  'Privasi & Konflik',
];

export const REWRITE_EXAMPLES: RewriteExample[] = [
  {
    id: 'rw-01',
    topic: 'Perbedaan Pendapat',
    categoryId: 'perlu_diperhalus',
    categoryLabel: 'Kurang Santun / Perlu Diperhalus',
    original: 'Pendapat kamu tidak masuk akal!',
    improved:
      'Aku punya pandangan yang berbeda. Boleh kita diskusikan bersama?',
    alternativeImproved:
      'Menurutku ada sudut pandang lain yang perlu dipertimbangkan. Boleh aku sampaikan alasanku?',
    whyProblematic:
      'Langsung melabeli pendapat orang lain "tidak masuk akal" dengan tanda seru terasa menolak secara sepihak, memicu sikap defensif, dan menutup ruang dialog.',
    whatChanged: [
      'Mengganti penilaian negatif menjadi pernyataan sudut pandang pribadi ("Aku punya pandangan yang berbeda").',
      'Menghilangkan tanda seru agresif.',
      'Menambahkan ajakan dialog yang terbuka dan menghargai lawan bicara.',
    ],
    ethicsPrinciple: 'Hargai perbedaan pendapat dengan dialog setara',
  },
  {
    id: 'rw-02',
    topic: 'Karya & Desain',
    categoryId: 'komentar_kasar',
    categoryLabel: 'Komentar Kasar & Serangan Personal',
    original: 'Gambarmu jelek banget. Memang kamu nggak punya bakat.',
    improved:
      'Bagian komposisi dan kontras warnanya masih bisa ditingkatkan. Coba tambahkan variasi shading supaya objek utamanya lebih menonjol.',
    alternativeImproved:
      'Semangat terus berkaryanya! Menurutku proporsi bagian tengahnya masih bisa diperbaiki agar hasilnya lebih seimbang.',
    whyProblematic:
      'Menghina hasil karya secara kasar dan menyimpulkan pembuatnya "tidak punya bakat" adalah serangan personal (ad hominem) yang menjatuhkan mental tanpa memberi masukan berguna.',
    whatChanged: [
      'Menghapus hinaan personal ("jelek banget", "nggak punya bakat").',
      'Mengarahkan komentar ke aspek teknis karya (komposisi & kontras warna).',
      'Memberikan saran perbaikan yang konkret dan bisa diterapkan.',
    ],
    ethicsPrinciple: 'Kritik karya, bukan martabat pembuatnya',
  },
  {
    id: 'rw-03',
    topic: 'Karya & Desain',
    categoryId: 'perlu_diperhalus',
    categoryLabel: 'Kritik Bernada Merendahkan',
    original:
      'Kamu harus belajar dasar desain dulu sebelum pamer. Layout ini berantakan.',
    improved:
      'Menurutku tata letak teksnya masih agak padat sehingga agak sulit diikuti. Mungkin bisa diberi jarak antar bagian agar lebih rapi.',
    alternativeImproved:
      'Idenya sudah menarik, tapi layout-nya bisa dirapikan lagi supaya hierarki informasinya lebih jelas.',
    whyProblematic:
      'Meski ada masukan relevan soal layout, kalimat pembukanya ("belajar dulu sebelum pamer") merendahkan niat kreator sehingga pesan konstruktifnya justru melukai.',
    whatChanged: [
      'Menghapus kalimat merendahkan ("sebelum pamer").',
      'Menjelaskan secara spesifik bagian mana yang berantakan (jarak antar bagian/kepadatan teks).',
      'Menawarkan solusi visual yang jelas.',
    ],
    ethicsPrinciple: 'Pisahkan masukan teknis dari nada merendahkan',
  },
  {
    id: 'rw-04',
    topic: 'Media Sosial',
    categoryId: 'perlu_diperhalus',
    categoryLabel: 'Menyalahkan & Kurang Empati',
    original: 'Makanya latihan yang benar, jangan cuma bisa ngeluh gagal lomba.',
    improved:
      'Turut prihatin belum berhasil kali ini. Semoga pengalaman ini jadi bahan evaluasi untuk persiapan lomba berikutnya, semangat ya!',
    alternativeImproved:
      'Wajar kok merasa kecewa setelah gagal. Kalau butuh teman latihan atau evaluasi bersama untuk kesempatan berikutnya, kabari saja ya.',
    whyProblematic:
      'Saat seseorang berbagi kekecewaan, langsung menyalahkan tanpa memahami situasinya menunjukkan kurangnya empati digital dan memperberat perasaan kecewa.',
    whatChanged: [
      'Mengganti nada menyalahkan dengan validasi perasaan.',
      'Menyampaikan dukungan dan harapan yang membangun.',
      'Menawarkan bantuan secara sukarela tanpa menggurui.',
    ],
    ethicsPrinciple: 'Utamakan empati sebelum memberi penilaian',
  },
  {
    id: 'rw-05',
    topic: 'Perbedaan Pendapat',
    categoryId: 'komentar_kasar',
    categoryLabel: 'Komentar Kasar & Serangan Personal',
    original: 'Pendapatmu bodoh dan nggak layak didengar siapa pun.',
    improved:
      'Aku kurang setuju dengan pendapat tersebut karena data yang digunakan menurutku belum cukup mendukung kesimpulannya.',
    alternativeImproved:
      'Maaf, aku melihat hal ini dari sudut berbeda. Menurutku argumennya perlu diperkuat dengan referensi tambahan.',
    whyProblematic:
      'Menyebut pendapat orang lain "bodoh" dan "tidak layak didengar" menyerang kecerdasan pribadi serta membungkam hak orang lain untuk berpartisipasi.',
    whatChanged: [
      'Menghilangkan label menghina ("bodoh", "nggak layak didengar").',
      'Menyampaikan ketidaksetujuan secara sopan ("Aku kurang setuju").',
      'Menyertakan alasan objektif berbasis data dan argumen.',
    ],
    ethicsPrinciple: 'Bantah argumennya dengan alasan, bukan hinaan',
  },
  {
    id: 'rw-06',
    topic: 'Kelompok & Tugas',
    categoryId: 'perlu_diperhalus',
    categoryLabel: 'Nada Agresif (ALL CAPS & Menyalahkan)',
    original: 'GARA-GARA KAMU TUGAS KITA TELAT!! KERJA YANG BENER DONG!!',
    improved:
      'Halo, bagian ini perlu segera kita selesaikan karena tenggat waktunya sudah dekat. Ada kendala yang bisa kita bantu bersama?',
    alternativeImproved:
      'Teman-teman, progres bagian ini agak tertinggal dari jadwal. Yuk kita bagi ulang langkah cepat supaya bisa selesai tepat waktu.',
    whyProblematic:
      'Penggunaan huruf kapital penuh (ALL CAPS) dan tanda seru ganda terbaca seperti berteriak di ruang publik, sementara menyalahkan satu orang memperburuk kerja sama tim.',
    whatChanged: [
      'Menghilangkan huruf kapital berlebihan dan tanda seru ganda.',
      'Mengubah fokus dari menyalahkan orang ke mencari solusi tim.',
      'Menanyakan kendala untuk membuka kolaborasi.',
    ],
    ethicsPrinciple: 'Fokus pada solusi, bukan meluapkan amarah di teks',
  },
  {
    id: 'rw-07',
    topic: 'Sarkasme & Candaan',
    categoryId: 'perlu_diperhalus',
    categoryLabel: 'Sarkasme & Meremehkan',
    original:
      'Cuma segini doang hasilnya? Mending hapus aja deh daripada malu-maluin.',
    improved:
      'Hasil awalnya sudah mulai terlihat, tapi masih bisa dikembangkan lebih detail lagi. Menurutku bagian akhirnya bisa diperkuat.',
    alternativeImproved:
      'Terima kasih sudah berani membagikan karyamu. Jika berkenan, ada beberapa bagian yang menurutku bisa disempurnakan lagi.',
    whyProblematic:
      'Pertanyaan retoris yang meremehkan ("cuma segini doang") dan menyuruh menghapus unggahan dapat membuat pembuatnya malu dan enggan berkarya lagi.',
    whatChanged: [
      'Menghapus sindiran dan ajakan menghapus unggahan.',
      'Mengakui usaha awal yang sudah dilakukan.',
      'Menyampaikan saran pengembangan dengan nada suportif.',
    ],
    ethicsPrinciple: 'Hindari meremehkan usaha orang lain di ruang publik',
  },
  {
    id: 'rw-08',
    topic: 'Media Sosial',
    categoryId: 'komentar_kasar',
    categoryLabel: 'Body Shaming / Ejekan Fisik',
    original: 'Muka kayak gitu aja pede banget tampil di depan kamera, norak.',
    improved:
      'Keren keberaniannya tampil percaya diri di depan kamera! Materinya juga disampaikan dengan cukup menarik.',
    alternativeImproved:
      'Jika tidak memiliki masukan yang membangun terhadap isi konten, lebih baik tidak meninggalkan komentar yang menilai fisik seseorang.',
    whyProblematic:
      'Mengomentari penampilan fisik untuk mempermalukan (body shaming) tidak relevan dengan isi konten dan dapat meninggalkan luka psikologis mendalam.',
    whatChanged: [
      'Menghapus seluruh penilaian dan ejekan terhadap fisik.',
      'Mengalihkan fokus pada keberanian serta isi konten.',
      'Menerapkan prinsip: jika tidak membantu, lebih baik tidak menyakiti.',
    ],
    ethicsPrinciple: 'Hormati martabat dan fisik setiap individu',
  },
  {
    id: 'rw-09',
    topic: 'Sarkasme & Candaan',
    categoryId: 'perlu_diperhalus',
    categoryLabel: 'Candaan Berisiko Menyakiti',
    original: 'Haha dasar baperan, gitu aja tersinggung, nggak asik banget sih.',
    improved:
      'Maaf ya kalau candaanku tadi terasa kurang nyaman. Aku tidak bermaksud menyinggung, lain kali aku akan lebih hati-hati.',
    alternativeImproved:
      'Terima kasih sudah jujur bilang kalau itu tidak nyaman. Aku hargai batasanmu dan tidak akan mengulanginya.',
    whyProblematic:
      'Melabeli orang lain "baperan" atau "terlalu sensitif" saat mereka merasa tidak nyaman mengabaikan batasan personal dan dapat menormalisasi perundungan berkedok candaan.',
    whatChanged: [
      'Menghilangkan label meremehkan ("baperan", "nggak asik").',
      'Mengakui dampak kata-kata dan menyampaikan permintaan maaf tulus.',
      'Menghormati batasan kenyamanan lawan bicara.',
    ],
    ethicsPrinciple: 'Candaan berhenti saat pihak lain merasa tidak nyaman',
  },
  {
    id: 'rw-10',
    topic: 'Kelompok & Tugas',
    categoryId: 'perlu_diperhalus',
    categoryLabel: 'Ketus & Kurang Sabar',
    original: 'Gitu aja nggak bisa? Mikir dong, jangan nyusahin orang terus.',
    improved:
      'Bagian ini memang cukup membingungkan di awal. Mau aku jelaskan langkah-langkahnya pelan-pelan supaya lebih mudah diikuti?',
    alternativeImproved:
      'Coba mulai dari langkah pertama dulu ya, kalau masih ada bagian yang belum jelas silakan tanya saja.',
    whyProblematic:
      'Kalimat "gitu aja nggak bisa" dan "nyusahin" merendahkan proses belajar seseorang dan membuatnya takut bertanya atau berdiskusi kembali.',
    whatChanged: [
      'Menghapus kalimat merendahkan kemampuan belajar.',
      'Menunjukkan kesabaran dan empati terhadap kesulitan orang lain.',
      'Menawarkan bantuan secara konkret dan ramah.',
    ],
    ethicsPrinciple: 'Ciptakan ruang aman untuk bertanya dan belajar',
  },
  {
    id: 'rw-11',
    topic: 'Privasi & Konflik',
    categoryId: 'perundungan_ancaman',
    categoryLabel: 'Pelanggaran Privasi & Ajakan Serangan',
    original:
      'Ayo serbu akun dia ramai-ramai biar jera, sekalian sebarin aja nomor HP-nya!',
    improved:
      'Kalau unggahan atau komentarnya memang melanggar aturan, sebaiknya kita gunakan fitur laporkan ke platform tanpa menyerang pribadi atau menyebarkan data pribadinya.',
    alternativeImproved:
      'Mari tetap tenang dan selesaikan lewat jalur moderasi resmi. Menyebarkan data pribadi atau menyerang beramai-ramai justru melanggar etika dan privasi.',
    whyProblematic:
      'Mengajak serangan massa (cyberbullying) dan menyebarkan informasi pribadi tanpa izin (doxxing) berbahaya bagi keselamatan target serta berpotensi melanggar hukum.',
    whatChanged: [
      'Menghapus ajakan penyerangan massal dan penyebaran data pribadi.',
      'Mengarahkan tindakan ke mekanisme pelaporan/moderasi yang sah.',
      'Menjaga prinsip perlindungan privasi digital.',
    ],
    ethicsPrinciple: 'Lindungi privasi dan hindari main hakim sendiri di internet',
  },
  {
    id: 'rw-12',
    topic: 'Privasi & Konflik',
    categoryId: 'komentar_kasar',
    categoryLabel: 'Balasan Provokatif / Eskalasi',
    original:
      'Dasar netizen sampah, sok suci lo! Mending lo tutup akun aja sekalian!',
    improved:
      'Aku menghargai hak setiap orang berpendapat, tapi aku memilih tidak melanjutkan diskusi jika bahasanya sudah menyerang pribadi.',
    alternativeImproved:
      'Terima kasih atas tanggapannya. Mari kita kembali membahas topiknya secara objektif tanpa saling menghina.',
    whyProblematic:
      'Membalas komentar kasar dengan makian yang sama kerasnya hanya memperbesar eskalasi konflik dan menciptakan lingkaran toksik di kolom komentar.',
    whatChanged: [
      'Menghilangkan makian balik ("sampah", "sok suci").',
      'Menetapkan batasan komunikasi dengan tegas namun tetap tenang.',
      'Menghentikan eskalasi konflik secara bermartabat.',
    ],
    ethicsPrinciple: 'Putus rantai provokasi dengan batasan yang tenang',
  },
  {
    id: 'rw-13',
    topic: 'Media Sosial',
    categoryId: 'komentar_kasar',
    categoryLabel: 'Umpatan Menggunakan Nama Hewan',
    original: 'Monyet kau! Ngomong aja nggak jelas, bikin emosi orang.',
    improved:
      'Maaf, aku agak bingung dengan poin yang kamu sampaikan. Boleh dijelaskan ulang bagian utamanya supaya tidak salah paham?',
    alternativeImproved:
      'Aku kurang setuju dengan penyampaiannya karena menurutku masih kurang jelas. Mari kita bahas pelan-pelan secara tenang.',
    whyProblematic:
      'Memaki seseorang dengan nama hewan ("monyet kau") adalah bentuk penghinaan martabat manusia (dehumanisasi) yang melanggar etika komunikasi dan memicu konflik.',
    whatChanged: [
      'Menghapus umpatan berbasis nama hewan ("monyet kau").',
      'Mengubah luapan emosi menjadi permintaan klarifikasi yang sopan.',
      'Menjaga fokus percakapan pada kejelasan pesan, bukan menyerang pribadi.',
    ],
    ethicsPrinciple: 'Hormati martabat manusia; hindari makian dan umpatan hewan',
  },
  {
    id: 'rw-14',
    topic: 'Sarkasme & Candaan',
    categoryId: 'perlu_diperhalus',
    categoryLabel: 'Sarkasme & Sindiran TikTok',
    original:
      'Keren banget bakatnya, mending dipendam aja terus ya. Si paling estetik, lain kali gausah upload!',
    improved:
      'Terima kasih sudah berani membagikan karyamu! Menurutku konsep visualnya masih bisa dikembangkan lagi agar terlihat lebih rapi.',
    alternativeImproved:
      'Kalau kontennya kurang sesuai seleraku, lebih baik aku melewati dengan tenang atau memberi masukan spesifik tanpa menyindir.',
    whyProblematic:
      'Pujian palsu dan sindiran pasif-agresif khas kolom komentar TikTok ("bakat mending dipendam", "si paling...", "lain kali gausah") tetap melukai dan mempermalukan pembuat konten meski tidak memakai kata makian vulgar.',
    whatChanged: [
      'Menghapus pujian sarkastis dan label merendahkan ("si paling estetik").',
      'Menghilangkan larangan merendahkan ("lain kali gausah upload").',
      'Menggantinya dengan apresiasi jujur serta saran pengembangan yang membangun.',
    ],
    ethicsPrinciple: 'Sampaikan masukan secara jujur dan santun, bukan lewat sarkasme',
  },
  {
    id: 'rw-15',
    topic: 'Sarkasme & Candaan',
    categoryId: 'perlu_diperhalus',
    categoryLabel: 'Sarkasme Halus / Ironi (Twitter/X & IG)',
    original:
      'Wah, argumen berkelas sekali. Kapan-kapan jangan dipakai lagi ya, rugi kapasitas otak.',
    improved:
      'Aku punya pandangan yang berbeda mengenai argumen tersebut. Menurutku kesimpulannya masih perlu diperkuat dengan data yang lebih jelas.',
    alternativeImproved:
      'Maaf, aku kurang sependapat dengan poin ini. Boleh aku sampaikan sudut pandang lain sebagai bahan diskusi?',
    whyProblematic:
      'Pujian palsu yang dibalikkan menjadi ejekan terhadap kecerdasan ("rugi kapasitas otak") adalah sarkasme pasif-agresif yang merendahkan lawan diskusi tanpa memberikan argumen balasan yang sehat.',
    whatChanged: [
      'Menghapus pujian palsu dan sindiran terhadap kecerdasan.',
      'Menyampaikan ketidaksetujuan secara jujur dan objektif.',
      'Mengarahkan fokus pada penguatan data serta argumen.',
    ],
    ethicsPrinciple: 'Bantah argumen secara objektif, bukan lewat pujian palsu',
  },
  {
    id: 'rw-16',
    topic: 'Media Sosial',
    categoryId: 'perlu_diperhalus',
    categoryLabel: 'Sindiran Nyinyir (Instagram / Threads)',
    original:
      'Keren banget kak, tiap hari kerjanya pamer mulu, kapan kerjanya buat bayar cicilan? 😇',
    improved:
      'Semoga selalu lancar rezekinya ya. Kalau boleh berbagi tips pengelolaan keuangan yang sehat juga, pasti bakal bermanfaat untuk followers.',
    alternativeImproved:
      'Jika konten gaya hidup orang lain membuat kurang nyaman, lebih bijak menggunakan tombol lewati atau mute daripada meninggalkan komentar nyinyir.',
    whyProblematic:
      'Komentar nyinyir yang mengasumsikan kondisi keuangan orang lain ("bayar cicilan") sambil dibungkus pujian dan emoji malaikat tetap bersifat menyindir dan mencampuri urusan pribadi.',
    whatChanged: [
      'Menghapus tuduhan nyinyir terhadap urusan finansial pribadi orang lain.',
      'Menghilangkan penggunaan emoji kontras yang bernada menyindir.',
      'Mengubah menjadi harapan baik atau memilih menjaga batasan konsumsi konten.',
    ],
    ethicsPrinciple: 'Hindari berkomentar nyinyir terhadap urusan pribadi orang lain',
  },
  {
    id: 'rw-17',
    topic: 'Sarkasme & Candaan',
    categoryId: 'perlu_diperhalus',
    categoryLabel: 'Majas Ironi / Sindiran Sehari-hari',
    original:
      'Rajin sekali kamu, baru bangun jam 12 siang. Acaranya sudah bubar dari tadi!',
    improved:
      'Tadi acaranya sudah selesai ya. Lain kali kalau memang kesulitan bangun pagi atau ada kendala, kabari kami lebih awal supaya bisa disesuaikan.',
    alternativeImproved:
      'Sayang banget kamu terlambat datang hari ini. Semoga ke depannya kita bisa koordinasi jadwal lebih awal biar tidak ketinggalan lagi.',
    whyProblematic:
      'Majas ironi yang memuji padahal menyindir ("rajin sekali" untuk orang yang terlambat) dapat memicu rasa malu atau defensif dibandingkan teguran yang jujur dan solutif.',
    whatChanged: [
      'Menghapus pujian ironis ("rajin sekali") yang bertentangan dengan maksud sebenarnya.',
      'Menyampaikan fakta keterlambatan secara tenang tanpa merendahkan.',
      'Memberikan solusi koordinasi yang jelas untuk ke depannya.',
    ],
    ethicsPrinciple: 'Tegur secara jujur dan konstruktif, bukan dengan sindiran ironis',
  },
];
