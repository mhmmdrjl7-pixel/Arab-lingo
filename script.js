
/*
  ArabLingo MI - script.js
  ------------------------
  Aplikasi sengaja dibuat dengan JavaScript biasa agar mudah dipahami pemula.
  Semua data soal bawaan ada di konstanta LEVELS.
  Guru dapat menambah materi/soal melalui dashboard; data tambahan disimpan di localStorage.
*/

(() => {
  "use strict";

  const APP_KEY = "arablingo_mi_v1";
  const DEFAULT_TEACHER_PASSWORD = "guru123";

  const ANIMAL_VOCAB = [
  {
    "arabic": "قِطٌّ",
    "latin": "qiththun",
    "meaning": "kucing",
    "icon": "🐱"
  },
  {
    "arabic": "كَلْبٌ",
    "latin": "kalbun",
    "meaning": "anjing",
    "icon": "🐶"
  },
  {
    "arabic": "أَسَدٌ",
    "latin": "asadun",
    "meaning": "singa",
    "icon": "🦁"
  },
  {
    "arabic": "فِيلٌ",
    "latin": "fiilun",
    "meaning": "gajah",
    "icon": "🐘"
  },
  {
    "arabic": "طَائِرٌ",
    "latin": "thaa-irun",
    "meaning": "burung",
    "icon": "🐦"
  },
  {
    "arabic": "سَمَكٌ",
    "latin": "samakun",
    "meaning": "ikan",
    "icon": "🐟"
  },
  {
    "arabic": "أَرْنَبٌ",
    "latin": "arnabun",
    "meaning": "kelinci",
    "icon": "🐰"
  },
  {
    "arabic": "دَجَاجَةٌ",
    "latin": "dajaajatun",
    "meaning": "ayam",
    "icon": "🐔"
  },
  {
    "arabic": "بَقَرَةٌ",
    "latin": "baqaratun",
    "meaning": "sapi",
    "icon": "🐄"
  },
  {
    "arabic": "حِصَانٌ",
    "latin": "hishaanun",
    "meaning": "kuda",
    "icon": "🐴"
  },
  {
    "arabic": "نَمِرٌ",
    "latin": "namirun",
    "meaning": "harimau",
    "icon": "🐯"
  },
  {
    "arabic": "قِرْدٌ",
    "latin": "qirdun",
    "meaning": "monyet",
    "icon": "🐵"
  }
];
  const TOPIC_VOCAB = {
  "Angka": [
    [
      "وَاحِدٌ",
      "waahidun",
      "satu"
    ],
    [
      "اِثْنَانِ",
      "itsnaani",
      "dua"
    ],
    [
      "ثَلَاثَةٌ",
      "tsalaatsatun",
      "tiga"
    ],
    [
      "أَرْبَعَةٌ",
      "arba‘atun",
      "empat"
    ],
    [
      "خَمْسَةٌ",
      "khamsatun",
      "lima"
    ],
    [
      "سِتَّةٌ",
      "sittatun",
      "enam"
    ],
    [
      "سَبْعَةٌ",
      "sab‘atun",
      "tujuh"
    ],
    [
      "ثَمَانِيَةٌ",
      "tsamaaniyatun",
      "delapan"
    ],
    [
      "تِسْعَةٌ",
      "tis‘atun",
      "sembilan"
    ],
    [
      "عَشَرَةٌ",
      "‘asyaratun",
      "sepuluh"
    ]
  ],
  "Warna": [
    [
      "أَحْمَرُ",
      "ahmaru",
      "merah"
    ],
    [
      "أَزْرَقُ",
      "azraqu",
      "biru"
    ],
    [
      "أَخْضَرُ",
      "akhdharu",
      "hijau"
    ],
    [
      "أَصْفَرُ",
      "ashfaru",
      "kuning"
    ],
    [
      "أَبْيَضُ",
      "abyadhu",
      "putih"
    ],
    [
      "أَسْوَدُ",
      "aswadu",
      "hitam"
    ]
  ],
  "Keluarga": [
    [
      "أَبٌ",
      "abun",
      "ayah"
    ],
    [
      "أُمٌّ",
      "ummun",
      "ibu"
    ],
    [
      "أَخٌ",
      "akhun",
      "saudara laki-laki"
    ],
    [
      "أُخْتٌ",
      "ukhtun",
      "saudara perempuan"
    ],
    [
      "جَدٌّ",
      "jaddun",
      "kakek"
    ],
    [
      "جَدَّةٌ",
      "jaddatun",
      "nenek"
    ]
  ],
  "Profesi": [
    [
      "طَبِيبٌ",
      "thabiibun",
      "dokter"
    ],
    [
      "مُدَرِّسٌ",
      "mudarrisun",
      "guru laki-laki"
    ],
    [
      "مُدَرِّسَةٌ",
      "mudarrisatun",
      "guru perempuan"
    ],
    [
      "فَلَّاحٌ",
      "fallahun",
      "petani"
    ],
    [
      "شُرْطِيٌّ",
      "syurthiyyun",
      "polisi"
    ],
    [
      "تَاجِرٌ",
      "taajirun",
      "pedagang"
    ]
  ],
  "Buah": [
    [
      "تُفَّاحٌ",
      "tuffaahun",
      "apel"
    ],
    [
      "مَوْزٌ",
      "mauzun",
      "pisang"
    ],
    [
      "بُرْتُقَالٌ",
      "burtuqaalun",
      "jeruk"
    ],
    [
      "عِنَبٌ",
      "‘inabun",
      "anggur"
    ],
    [
      "مَانْجَا",
      "maanja",
      "mangga"
    ],
    [
      "بِطِّيخٌ",
      "biththiikhun",
      "semangka"
    ]
  ],
  "Isim Isyarah": [
    [
      "هَذَا",
      "haadzaa",
      "ini laki-laki/benda mudzakkar"
    ],
    [
      "هَذِهِ",
      "haadzihi",
      "ini perempuan/benda muannats"
    ],
    [
      "ذَلِكَ",
      "dzaalika",
      "itu laki-laki/benda mudzakkar"
    ],
    [
      "تِلْكَ",
      "tilka",
      "itu perempuan/benda muannats"
    ]
  ],
  "Ta’aruf": [
    [
      "اِسْمِي",
      "ismii",
      "nama saya"
    ],
    [
      "مَا اسْمُكَ؟",
      "maa ismuka?",
      "siapa namamu?"
    ],
    [
      "أَنَا تِلْمِيذٌ",
      "anaa tilmiidzun",
      "saya siswa laki-laki"
    ],
    [
      "أَنَا تِلْمِيذَةٌ",
      "anaa tilmiidzatun",
      "saya siswa perempuan"
    ],
    [
      "كَيْفَ حَالُكَ؟",
      "kaifa haaluka?",
      "bagaimana kabarmu?"
    ]
  ]
};
  const LEVELS = [
  {
    "id": 1,
    "title": "Level 1 - Mudah",
    "description": "Pilihan ganda dan menjodohkan kosakata dasar.",
    "questions": [
      {
        "type": "choice",
        "prompt": "Apa arti وَاحِدٌ ?",
        "options": [
          "Satu",
          "Dua",
          "Tiga",
          "Empat"
        ],
        "answer": "Satu",
        "hint": "وَاحِدٌ dibaca waahidun."
      },
      {
        "type": "choice",
        "prompt": "Apa arti أَحْمَرُ ?",
        "options": [
          "Merah",
          "Biru",
          "Hijau",
          "Kuning"
        ],
        "answer": "Merah",
        "hint": "أَحْمَرُ berarti merah."
      },
      {
        "type": "choice",
        "prompt": "Apa arti أَبٌ ?",
        "options": [
          "Ayah",
          "Ibu",
          "Kakek",
          "Adik"
        ],
        "answer": "Ayah",
        "hint": "أَبٌ berarti ayah."
      },
      {
        "type": "choice",
        "prompt": "Apa arti تُفَّاحٌ ?",
        "options": [
          "Apel",
          "Pisang",
          "Jeruk",
          "Mangga"
        ],
        "answer": "Apel",
        "hint": "تُفَّاحٌ berarti apel."
      },
      {
        "type": "choice",
        "prompt": "Apa arti قَلَمٌ ?",
        "options": [
          "Pena",
          "Buku",
          "Rumah",
          "Meja"
        ],
        "answer": "Pena",
        "hint": "قَلَمٌ berarti pena."
      },
      {
        "type": "match",
        "prompt": "Jodohkan kosakata angka berikut.",
        "pairs": [
          {
            "left": "وَاحِدٌ",
            "right": "Satu"
          },
          {
            "left": "اِثْنَانِ",
            "right": "Dua"
          },
          {
            "left": "ثَلَاثَةٌ",
            "right": "Tiga"
          }
        ]
      },
      {
        "type": "match",
        "prompt": "Jodohkan kosakata warna berikut.",
        "pairs": [
          {
            "left": "أَزْرَقُ",
            "right": "Biru"
          },
          {
            "left": "أَخْضَرُ",
            "right": "Hijau"
          },
          {
            "left": "أَصْفَرُ",
            "right": "Kuning"
          }
        ]
      },
      {
        "type": "choice",
        "prompt": "كِتَابٌ artinya ...",
        "options": [
          "Buku",
          "Pintu",
          "Kursi",
          "Pensil"
        ],
        "answer": "Buku",
        "hint": "كِتَابٌ dibaca kitaabun."
      },
      {
        "type": "choice",
        "prompt": "بَيْتٌ artinya ...",
        "options": [
          "Rumah",
          "Sekolah",
          "Kelas",
          "Masjid"
        ],
        "answer": "Rumah",
        "hint": "بَيْتٌ berarti rumah."
      },
      {
        "type": "choice",
        "prompt": "مَوْزٌ artinya ...",
        "options": [
          "Pisang",
          "Apel",
          "Jeruk",
          "Anggur"
        ],
        "answer": "Pisang",
        "hint": "مَوْزٌ berarti pisang."
      }
    ]
  },
  {
    "id": 2,
    "title": "Level 2 - Sedang",
    "description": "Kosakata lebih luas dengan pilihan, menjodohkan, mengetik, dan menyusun.",
    "questions": [
      {
        "type": "choice",
        "prompt": "Apa arti أُمٌّ ?",
        "options": [
          "Ibu",
          "Ayah",
          "Nenek",
          "Kakak"
        ],
        "answer": "Ibu",
        "hint": "أُمٌّ berarti ibu."
      },
      {
        "type": "choice",
        "prompt": "Apa arti طَبِيبٌ ?",
        "options": [
          "Dokter",
          "Guru",
          "Petani",
          "Polisi"
        ],
        "answer": "Dokter",
        "hint": "طَبِيبٌ berarti dokter."
      },
      {
        "type": "choice",
        "prompt": "Apa arti بُرْتُقَالٌ ?",
        "options": [
          "Jeruk",
          "Pisang",
          "Apel",
          "Semangka"
        ],
        "answer": "Jeruk",
        "hint": "بُرْتُقَالٌ berarti jeruk."
      },
      {
        "type": "choice",
        "prompt": "Apa arti أَبْيَضُ ?",
        "options": [
          "Putih",
          "Hitam",
          "Merah",
          "Biru"
        ],
        "answer": "Putih",
        "hint": "أَبْيَضُ berarti putih."
      },
      {
        "type": "choice",
        "prompt": "Apa arti خَمْسَةٌ ?",
        "options": [
          "Lima",
          "Enam",
          "Tujuh",
          "Delapan"
        ],
        "answer": "Lima",
        "hint": "خَمْسَةٌ berarti lima."
      },
      {
        "type": "match",
        "prompt": "Jodohkan anggota keluarga berikut.",
        "pairs": [
          {
            "left": "أَخٌ",
            "right": "Saudara laki-laki"
          },
          {
            "left": "أُخْتٌ",
            "right": "Saudara perempuan"
          },
          {
            "left": "جَدٌّ",
            "right": "Kakek"
          }
        ]
      },
      {
        "type": "match",
        "prompt": "Jodohkan profesi berikut.",
        "pairs": [
          {
            "left": "مُدَرِّسٌ",
            "right": "Guru laki-laki"
          },
          {
            "left": "فَلَّاحٌ",
            "right": "Petani"
          },
          {
            "left": "شُرْطِيٌّ",
            "right": "Polisi"
          }
        ]
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Arab: rumah",
        "answer": [
          "بيت",
          "بَيْتٌ",
          "بَيْت"
        ],
        "hint": "Rumah dalam Bahasa Arab adalah بَيْتٌ."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Indonesia: عِنَبٌ",
        "answer": [
          "anggur"
        ],
        "hint": "عِنَبٌ adalah nama buah."
      },
      {
        "type": "arrange",
        "prompt": "Susun kalimat: Saya siswa rajin.",
        "words": [
          "أَنَا",
          "تِلْمِيذٌ",
          "مُجْتَهِدٌ"
        ],
        "answer": "أَنَا تِلْمِيذٌ مُجْتَهِدٌ",
        "hint": "Mulailah dari أَنَا."
      },
      {
        "type": "choice",
        "prompt": "سِتَّةٌ artinya ...",
        "options": [
          "Enam",
          "Tujuh",
          "Delapan",
          "Sembilan"
        ],
        "answer": "Enam",
        "hint": "سِتَّةٌ berarti enam."
      },
      {
        "type": "choice",
        "prompt": "أَسْوَدُ artinya ...",
        "options": [
          "Hitam",
          "Putih",
          "Hijau",
          "Merah"
        ],
        "answer": "Hitam",
        "hint": "أَسْوَدُ berarti hitam."
      },
      {
        "type": "choice",
        "prompt": "مُدَرِّسَةٌ artinya ...",
        "options": [
          "Guru perempuan",
          "Guru laki-laki",
          "Dokter",
          "Pedagang"
        ],
        "answer": "Guru perempuan",
        "hint": "Akhiran ة sering menandai bentuk perempuan."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Arab: apel",
        "answer": [
          "تفاح",
          "تُفَّاحٌ",
          "تُفَّاح"
        ],
        "hint": "Apel = تُفَّاحٌ."
      },
      {
        "type": "arrange",
        "prompt": "Susun kalimat: Ini buku.",
        "words": [
          "هَذَا",
          "كِتَابٌ"
        ],
        "answer": "هَذَا كِتَابٌ",
        "hint": "هَذَا berarti ini untuk benda mudzakkar."
      }
    ]
  },
  {
    "id": 3,
    "title": "Level 3 - Mulai Sulit",
    "description": "Latihan menerjemahkan Arab-Indonesia dan Indonesia-Arab.",
    "questions": [
      {
        "type": "text",
        "prompt": "Terjemahkan: أَنَا آكُلُ تُفَّاحًا",
        "answer": [
          "saya makan apel",
          "aku makan apel"
        ],
        "hint": "أَنَا = saya, آكُلُ = makan."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Arab: Saya siswa",
        "answer": [
          "أنا تلميذ",
          "أَنَا تِلْمِيذٌ",
          "انا تلميذ"
        ],
        "hint": "Saya = أَنَا, siswa laki-laki = تِلْمِيذٌ."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan: هَذَا بَيْتٌ",
        "answer": [
          "ini rumah",
          "ini adalah rumah"
        ],
        "hint": "هَذَا berarti ini."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Arab: Ini pena",
        "answer": [
          "هذا قلم",
          "هَذَا قَلَمٌ",
          "هذا قلمٌ"
        ],
        "hint": "Pena = قَلَمٌ."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan: أَبِي طَبِيبٌ",
        "answer": [
          "ayah saya dokter",
          "ayahku dokter",
          "ayah saya adalah dokter"
        ],
        "hint": "أَبِي = ayahku."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Indonesia: أُمِّي مُدَرِّسَةٌ",
        "answer": [
          "ibu saya guru perempuan",
          "ibuku guru",
          "ibu saya adalah guru",
          "ibuku adalah guru"
        ],
        "hint": "أُمِّي = ibuku."
      },
      {
        "type": "choice",
        "prompt": "ذَلِكَ artinya ...",
        "options": [
          "Itu",
          "Ini",
          "Saya",
          "Kamu"
        ],
        "answer": "Itu",
        "hint": "ذَلِكَ digunakan untuk menunjuk sesuatu yang jauh."
      },
      {
        "type": "choice",
        "prompt": "هَذِهِ artinya ...",
        "options": [
          "Ini untuk muannats",
          "Itu untuk mudzakkar",
          "Saya",
          "Kita"
        ],
        "answer": "Ini untuk muannats",
        "hint": "هَذِهِ dipakai untuk benda/perempuan muannats."
      },
      {
        "type": "arrange",
        "prompt": "Susun kalimat: Itu sekolah.",
        "words": [
          "ذَلِكَ",
          "مَدْرَسَةٌ"
        ],
        "answer": "ذَلِكَ مَدْرَسَةٌ",
        "hint": "Gunakan kata tunjuk di awal kalimat."
      },
      {
        "type": "arrange",
        "prompt": "Susun kalimat: Saya punya tiga buku.",
        "words": [
          "عِنْدِي",
          "ثَلَاثَةُ",
          "كُتُبٍ"
        ],
        "answer": "عِنْدِي ثَلَاثَةُ كُتُبٍ",
        "hint": "عِنْدِي berarti saya mempunyai."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan: أَنَا أُحِبُّ الْمَوْزَ",
        "answer": [
          "saya suka pisang",
          "aku suka pisang"
        ],
        "hint": "أُحِبُّ = saya suka."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Arab: Saya suka jeruk",
        "answer": [
          "أنا أحب البرتقال",
          "أَنَا أُحِبُّ الْبُرْتُقَالَ",
          "انا احب البرتقال"
        ],
        "hint": "Jeruk = بُرْتُقَالٌ."
      },
      {
        "type": "choice",
        "prompt": "سَبْعَةٌ artinya ...",
        "options": [
          "Tujuh",
          "Enam",
          "Lima",
          "Delapan"
        ],
        "answer": "Tujuh",
        "hint": "سَبْعَةٌ berarti tujuh."
      },
      {
        "type": "choice",
        "prompt": "أَصْفَرُ artinya ...",
        "options": [
          "Kuning",
          "Hijau",
          "Putih",
          "Hitam"
        ],
        "answer": "Kuning",
        "hint": "أَصْفَرُ berarti kuning."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan: أُخْتِي تِلْمِيذَةٌ",
        "answer": [
          "saudara perempuan saya siswi",
          "saudariku siswi",
          "kakak perempuan saya siswi",
          "adik perempuan saya siswi"
        ],
        "hint": "أُخْتِي = saudara perempuanku."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Arab: kakek",
        "answer": [
          "جد",
          "جَدٌّ",
          "جدي"
        ],
        "hint": "Kakek = جَدٌّ."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Indonesia: تِلْكَ دَجَاجَةٌ",
        "answer": [
          "itu ayam",
          "itu seekor ayam"
        ],
        "hint": "تِلْكَ berarti itu untuk muannats."
      },
      {
        "type": "choice",
        "prompt": "تَاجِرٌ artinya ...",
        "options": [
          "Pedagang",
          "Dokter",
          "Petani",
          "Siswa"
        ],
        "answer": "Pedagang",
        "hint": "تَاجِرٌ berarti pedagang."
      },
      {
        "type": "arrange",
        "prompt": "Susun kalimat: Ini pisang kuning.",
        "words": [
          "هَذَا",
          "مَوْزٌ",
          "أَصْفَرُ"
        ],
        "answer": "هَذَا مَوْزٌ أَصْفَرُ",
        "hint": "Kata warna diletakkan setelah benda."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan: أَنَا مِنْ إِنْدُونِيسِيَا",
        "answer": [
          "saya dari indonesia",
          "aku dari indonesia"
        ],
        "hint": "مِنْ berarti dari."
      }
    ]
  },
  {
    "id": 4,
    "title": "Level 4 - Kalimat dan Isim Isyarah",
    "description": "Kosakata lebih lengkap dan penggunaan kalimat sederhana.",
    "questions": [
      {
        "type": "choice",
        "prompt": "هَذَا وَلَدٌ artinya ...",
        "options": [
          "Ini anak laki-laki",
          "Itu anak perempuan",
          "Ini guru",
          "Saya siswa"
        ],
        "answer": "Ini anak laki-laki",
        "hint": "Perhatikan arti kata tunjuk dan kosakata bendanya."
      },
      {
        "type": "choice",
        "prompt": "هَذِهِ بِنْتٌ artinya ...",
        "options": [
          "Ini anak perempuan",
          "Itu anak laki-laki",
          "Ini buku",
          "Saya guru"
        ],
        "answer": "Ini anak perempuan",
        "hint": "Perhatikan arti kata tunjuk dan kosakata bendanya."
      },
      {
        "type": "choice",
        "prompt": "ذَلِكَ مَسْجِدٌ artinya ...",
        "options": [
          "Itu masjid",
          "Ini masjid",
          "Itu sekolah",
          "Ini rumah"
        ],
        "answer": "Itu masjid",
        "hint": "Perhatikan arti kata tunjuk dan kosakata bendanya."
      },
      {
        "type": "choice",
        "prompt": "تِلْكَ مَدْرَسَةٌ artinya ...",
        "options": [
          "Itu sekolah",
          "Ini sekolah",
          "Itu buku",
          "Ini kelas"
        ],
        "answer": "Itu sekolah",
        "hint": "Perhatikan arti kata tunjuk dan kosakata bendanya."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Arab: Ini apel",
        "answer": [
          "هذا تفاح",
          "هَذَا تُفَّاحٌ",
          "هذا تُفاح"
        ],
        "hint": "Tulis jawaban tanpa perlu harakat lengkap."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Arab: Ini pisang",
        "answer": [
          "هذا موز",
          "هَذَا مَوْزٌ",
          "هذا مَوْز"
        ],
        "hint": "Tulis jawaban tanpa perlu harakat lengkap."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan: هَذَا قَلَمٌ أَزْرَقُ",
        "answer": [
          "ini pena biru",
          "ini adalah pena biru"
        ],
        "hint": "Tulis jawaban tanpa perlu harakat lengkap."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan: هَذِهِ زَهْرَةٌ حَمْرَاءُ",
        "answer": [
          "ini bunga merah",
          "ini adalah bunga merah"
        ],
        "hint": "Tulis jawaban tanpa perlu harakat lengkap."
      },
      {
        "type": "arrange",
        "prompt": "Susun: Ini ayah saya.",
        "words": [
          "هَذَا",
          "أَبِي"
        ],
        "answer": "هَذَا أَبِي",
        "hint": "Klik kata sesuai urutan kalimat."
      },
      {
        "type": "arrange",
        "prompt": "Susun: Ini ibu saya.",
        "words": [
          "هَذِهِ",
          "أُمِّي"
        ],
        "answer": "هَذِهِ أُمِّي",
        "hint": "Klik kata sesuai urutan kalimat."
      },
      {
        "type": "arrange",
        "prompt": "Susun: Itu dokter.",
        "words": [
          "ذَلِكَ",
          "طَبِيبٌ"
        ],
        "answer": "ذَلِكَ طَبِيبٌ",
        "hint": "Klik kata sesuai urutan kalimat."
      },
      {
        "type": "arrange",
        "prompt": "Susun: Itu guru perempuan.",
        "words": [
          "تِلْكَ",
          "مُدَرِّسَةٌ"
        ],
        "answer": "تِلْكَ مُدَرِّسَةٌ",
        "hint": "Klik kata sesuai urutan kalimat."
      },
      {
        "type": "choice",
        "prompt": "Manakah kata tunjuk untuk 'ini' benda mudzakkar?",
        "options": [
          "هَذَا",
          "هَذِهِ",
          "ذَلِكَ",
          "تِلْكَ"
        ],
        "answer": "هَذَا",
        "hint": "Perhatikan arti kata tunjuk dan kosakata bendanya."
      },
      {
        "type": "choice",
        "prompt": "Manakah kata tunjuk untuk 'ini' benda muannats?",
        "options": [
          "هَذِهِ",
          "هَذَا",
          "ذَلِكَ",
          "أَنَا"
        ],
        "answer": "هَذِهِ",
        "hint": "Perhatikan arti kata tunjuk dan kosakata bendanya."
      },
      {
        "type": "choice",
        "prompt": "Manakah kata tunjuk untuk 'itu' benda mudzakkar?",
        "options": [
          "ذَلِكَ",
          "تِلْكَ",
          "هَذَا",
          "هَذِهِ"
        ],
        "answer": "ذَلِكَ",
        "hint": "Perhatikan arti kata tunjuk dan kosakata bendanya."
      },
      {
        "type": "choice",
        "prompt": "Manakah kata tunjuk untuk 'itu' benda muannats?",
        "options": [
          "تِلْكَ",
          "ذَلِكَ",
          "هَذَا",
          "أَنْتَ"
        ],
        "answer": "تِلْكَ",
        "hint": "Perhatikan arti kata tunjuk dan kosakata bendanya."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan: عِنْدِي خَمْسَةُ أَقْلَامٍ",
        "answer": [
          "saya punya lima pena",
          "aku punya lima pena",
          "saya mempunyai lima pena"
        ],
        "hint": "Tulis jawaban tanpa perlu harakat lengkap."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan: عِنْدِي عَشَرَةُ كُتُبٍ",
        "answer": [
          "saya punya sepuluh buku",
          "aku punya sepuluh buku",
          "saya mempunyai sepuluh buku"
        ],
        "hint": "Tulis jawaban tanpa perlu harakat lengkap."
      },
      {
        "type": "choice",
        "prompt": "أَخْضَرُ artinya ...",
        "options": [
          "Hijau",
          "Merah",
          "Hitam",
          "Kuning"
        ],
        "answer": "Hijau",
        "hint": "Perhatikan arti kata tunjuk dan kosakata bendanya."
      },
      {
        "type": "choice",
        "prompt": "ثَمَانِيَةٌ artinya ...",
        "options": [
          "Delapan",
          "Sembilan",
          "Sepuluh",
          "Tujuh"
        ],
        "answer": "Delapan",
        "hint": "Perhatikan arti kata tunjuk dan kosakata bendanya."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Arab: Itu rumah",
        "answer": [
          "ذلك بيت",
          "ذَلِكَ بَيْتٌ",
          "ذلك بَيْت"
        ],
        "hint": "Tulis jawaban tanpa perlu harakat lengkap."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Arab: Itu sekolah",
        "answer": [
          "تلك مدرسة",
          "تِلْكَ مَدْرَسَةٌ",
          "تلك مَدْرَسَة"
        ],
        "hint": "Tulis jawaban tanpa perlu harakat lengkap."
      },
      {
        "type": "arrange",
        "prompt": "Susun: Ini buah mangga.",
        "words": [
          "هَذَا",
          "مَانْجَا"
        ],
        "answer": "هَذَا مَانْجَا",
        "hint": "Klik kata sesuai urutan kalimat."
      },
      {
        "type": "arrange",
        "prompt": "Susun: Itu semangka besar.",
        "words": [
          "ذَلِكَ",
          "بِطِّيخٌ",
          "كَبِيرٌ"
        ],
        "answer": "ذَلِكَ بِطِّيخٌ كَبِيرٌ",
        "hint": "Klik kata sesuai urutan kalimat."
      },
      {
        "type": "choice",
        "prompt": "Kalimat yang berarti 'Ini buku' adalah ...",
        "options": [
          "هَذَا كِتَابٌ",
          "تِلْكَ كِتَابٌ",
          "أَنَا كِتَابٌ",
          "ذَلِكَ أَبٌ"
        ],
        "answer": "هَذَا كِتَابٌ",
        "hint": "Perhatikan arti kata tunjuk dan kosakata bendanya."
      }
    ]
  },
  {
    "id": 5,
    "title": "Level 5 - At-Ta’aruf",
    "description": "Latihan perkenalan diri dalam Bahasa Arab.",
    "questions": [
      {
        "type": "choice",
        "prompt": "مَا اسْمُكَ؟ artinya ...",
        "options": [
          "Siapa namamu?",
          "Apa kabarmu?",
          "Dari mana kamu?",
          "Berapa umurmu?"
        ],
        "answer": "Siapa namamu?",
        "hint": "Perhatikan ungkapan perkenalan."
      },
      {
        "type": "choice",
        "prompt": "اِسْمِي أَحْمَدُ artinya ...",
        "options": [
          "Nama saya Ahmad",
          "Saya dari Ahmad",
          "Ahmad guru saya",
          "Ini Ahmad"
        ],
        "answer": "Nama saya Ahmad",
        "hint": "Perhatikan ungkapan perkenalan."
      },
      {
        "type": "choice",
        "prompt": "كَيْفَ حَالُكَ؟ artinya ...",
        "options": [
          "Bagaimana kabarmu?",
          "Siapa namamu?",
          "Di mana rumahmu?",
          "Apa ini?"
        ],
        "answer": "Bagaimana kabarmu?",
        "hint": "Perhatikan ungkapan perkenalan."
      },
      {
        "type": "choice",
        "prompt": "أَنَا بِخَيْرٍ artinya ...",
        "options": [
          "Saya baik",
          "Saya siswa",
          "Saya dari Indonesia",
          "Saya guru"
        ],
        "answer": "Saya baik",
        "hint": "Perhatikan ungkapan perkenalan."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Arab: Nama saya Ali",
        "answer": [
          "اسمي علي",
          "اِسْمِي عَلِيٌّ",
          "اسمي عليّ"
        ],
        "hint": "Jawaban boleh tanpa harakat."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Arab: Saya dari Indonesia",
        "answer": [
          "أنا من إندونيسيا",
          "أَنَا مِنْ إِنْدُونِيسِيَا",
          "انا من اندونيسيا"
        ],
        "hint": "Jawaban boleh tanpa harakat."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan: أَنَا تِلْمِيذٌ",
        "answer": [
          "saya siswa laki-laki",
          "saya siswa",
          "aku siswa"
        ],
        "hint": "Jawaban boleh tanpa harakat."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan: أَنَا تِلْمِيذَةٌ",
        "answer": [
          "saya siswa perempuan",
          "saya siswi",
          "aku siswi"
        ],
        "hint": "Jawaban boleh tanpa harakat."
      },
      {
        "type": "arrange",
        "prompt": "Susun: Nama saya Fatimah.",
        "words": [
          "اِسْمِي",
          "فَاطِمَةُ"
        ],
        "answer": "اِسْمِي فَاطِمَةُ",
        "hint": "Klik kata sampai membentuk kalimat perkenalan."
      },
      {
        "type": "arrange",
        "prompt": "Susun: Saya dari Indonesia.",
        "words": [
          "أَنَا",
          "مِنْ",
          "إِنْدُونِيسِيَا"
        ],
        "answer": "أَنَا مِنْ إِنْدُونِيسِيَا",
        "hint": "Klik kata sampai membentuk kalimat perkenalan."
      },
      {
        "type": "arrange",
        "prompt": "Susun: Saya siswa rajin.",
        "words": [
          "أَنَا",
          "تِلْمِيذٌ",
          "مُجْتَهِدٌ"
        ],
        "answer": "أَنَا تِلْمِيذٌ مُجْتَهِدٌ",
        "hint": "Klik kata sampai membentuk kalimat perkenalan."
      },
      {
        "type": "choice",
        "prompt": "مِنْ أَيْنَ أَنْتَ؟ artinya ...",
        "options": [
          "Dari mana kamu?",
          "Siapa namamu?",
          "Apa kabarmu?",
          "Berapa umurmu?"
        ],
        "answer": "Dari mana kamu?",
        "hint": "Perhatikan ungkapan perkenalan."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan: عُمْرِي تِسْعُ سَنَوَاتٍ",
        "answer": [
          "umur saya sembilan tahun",
          "umurku sembilan tahun",
          "saya berumur sembilan tahun"
        ],
        "hint": "Jawaban boleh tanpa harakat."
      },
      {
        "type": "choice",
        "prompt": "Kalimat jawaban salam yang tepat adalah ...",
        "options": [
          "وَعَلَيْكُمُ السَّلَامُ",
          "مَا اسْمُكَ",
          "أَنَا قَلَمٌ",
          "هَذَا تُفَّاحٌ"
        ],
        "answer": "وَعَلَيْكُمُ السَّلَامُ",
        "hint": "Perhatikan ungkapan perkenalan."
      },
      {
        "type": "choice",
        "prompt": "صَبَاحُ الْخَيْرِ artinya ...",
        "options": [
          "Selamat pagi",
          "Selamat malam",
          "Terima kasih",
          "Maaf"
        ],
        "answer": "Selamat pagi",
        "hint": "Perhatikan ungkapan perkenalan."
      },
      {
        "type": "choice",
        "prompt": "شُكْرًا artinya ...",
        "options": [
          "Terima kasih",
          "Selamat pagi",
          "Sampai jumpa",
          "Maaf"
        ],
        "answer": "Terima kasih",
        "hint": "Perhatikan ungkapan perkenalan."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Arab: Saya baik",
        "answer": [
          "أنا بخير",
          "أَنَا بِخَيْرٍ",
          "انا بخير"
        ],
        "hint": "Jawaban boleh tanpa harakat."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan ke Bahasa Arab: Siapa namamu?",
        "answer": [
          "ما اسمك",
          "مَا اسْمُكَ؟",
          "ما اسمك؟"
        ],
        "hint": "Jawaban boleh tanpa harakat."
      },
      {
        "type": "arrange",
        "prompt": "Susun: Bagaimana kabarmu?",
        "words": [
          "كَيْفَ",
          "حَالُكَ؟"
        ],
        "answer": "كَيْفَ حَالُكَ؟",
        "hint": "Klik kata sampai membentuk kalimat perkenalan."
      },
      {
        "type": "arrange",
        "prompt": "Susun: Umur saya delapan tahun.",
        "words": [
          "عُمْرِي",
          "ثَمَانِي",
          "سَنَوَاتٍ"
        ],
        "answer": "عُمْرِي ثَمَانِي سَنَوَاتٍ",
        "hint": "Klik kata sampai membentuk kalimat perkenalan."
      },
      {
        "type": "choice",
        "prompt": "أَهْلًا وَسَهْلًا artinya ...",
        "options": [
          "Selamat datang",
          "Selamat tidur",
          "Maaf",
          "Terima kasih"
        ],
        "answer": "Selamat datang",
        "hint": "Perhatikan ungkapan perkenalan."
      },
      {
        "type": "choice",
        "prompt": "إِلَى اللِّقَاءِ artinya ...",
        "options": [
          "Sampai jumpa",
          "Selamat pagi",
          "Saya baik",
          "Ini rumah"
        ],
        "answer": "Sampai jumpa",
        "hint": "Perhatikan ungkapan perkenalan."
      },
      {
        "type": "text",
        "prompt": "Terjemahkan: أَنَا مِنْ مَدْرَسَةٍ إِسْلَامِيَّةٍ",
        "answer": [
          "saya dari madrasah islam",
          "aku dari madrasah islam",
          "saya dari sekolah islam"
        ],
        "hint": "Jawaban boleh tanpa harakat."
      },
      {
        "type": "arrange",
        "prompt": "Susun: Saya suka Bahasa Arab.",
        "words": [
          "أَنَا",
          "أُحِبُّ",
          "اللُّغَةَ",
          "الْعَرَبِيَّةَ"
        ],
        "answer": "أَنَا أُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ",
        "hint": "Klik kata sampai membentuk kalimat perkenalan."
      },
      {
        "type": "choice",
        "prompt": "Kalimat perkenalan yang paling tepat adalah ...",
        "options": [
          "اِسْمِي عَلِيٌّ",
          "هَذَا قَلَمٌ",
          "ذَلِكَ بَيْتٌ",
          "أَصْفَرُ"
        ],
        "answer": "اِسْمِي عَلِيٌّ",
        "hint": "Perhatikan ungkapan perkenalan."
      }
    ]
  }
];

  let db = null;
  let currentLevel = null;
  let currentQuestionIndex = 0;
  let hearts = 3;
  let correctInCurrentLevel = 0;
  let wrongInCurrentLevel = 0;
  let xpInCurrentLevel = 0;
  let levelStartTime = 0;
  let arrangeAnswer = [];

  const $ = (id) => document.getElementById(id);

  const defaultStore = {
    profile: {
      name: "Siswa Baru",
      photo: "",
      xp: 0,
      coins: 0,
      streak: 0,
      lastStudyDate: "",
      badges: [],
      highestUnlocked: 1,
      completedLevels: []
    },
    results: [],
    customMaterials: [],
    extraQuestions: [],
    teacherPassword: DEFAULT_TEACHER_PASSWORD,
    theme: "light"
  };

  function cloneDefaultStore() {
    return JSON.parse(JSON.stringify(defaultStore));
  }

  function getStore() {
    try {
      const raw = localStorage.getItem(APP_KEY);
      return raw ? { ...cloneDefaultStore(), ...JSON.parse(raw) } : cloneDefaultStore();
    } catch (error) {
      console.warn("Gagal membaca localStorage, memakai data awal.", error);
      return cloneDefaultStore();
    }
  }

  function setStore(data) {
    localStorage.setItem(APP_KEY, JSON.stringify(data));
  }

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function formatDuration(ms) {
    const total = Math.max(1, Math.round(ms / 1000));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return `${m} menit ${s} detik`;
  }

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[ًٌٍَُِّْٰـ]/g, "")
      .replace(/[إأآا]/g, "ا")
      .replace(/[ىي]/g, "ي")
      .replace(/[ة]/g, "ه")
      .replace(/[؟?.,!،]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
  }

  function showSection(id) {
    document.querySelectorAll(".page").forEach(page => page.classList.remove("active"));
    $(id).classList.add("active");
    if (id === "home") renderHome();
    if (id === "materials") renderMaterials();
    if (id === "studentDashboard") renderStudentDashboard();
    if (id === "leaderboard") renderLeaderboard();
    if (id === "admin") renderTeacherData();
  }

  function init() {
    initFirebase();
    const store = getStore();
    if (store.theme === "dark") document.body.classList.add("dark");
    updateDailyStreak(false);
    renderHome();
    renderMaterials();
    renderTutorWelcome();
    renderLevelList();

    setTimeout(() => {
      $("splash").classList.add("hidden");
      $("app").classList.remove("hidden");
    }, 1700);

    $("studentPhoto").addEventListener("change", handlePhotoUpload);
  }

  function initFirebase() {
    const fb = window.ARABLINGO_FIREBASE;
    if (!fb || !fb.enabled) return;
    if (!window.firebase) {
      console.warn("Firebase SDK belum termuat. Mode lokal tetap digunakan.");
      return;
    }
    try {
      firebase.initializeApp(fb.config);
      db = firebase.firestore();
      console.info("Firebase aktif. Hasil siswa akan dicoba dikirim ke Firestore.");
    } catch (error) {
      console.warn("Firebase gagal aktif. Mode lokal tetap digunakan.", error);
      db = null;
    }
  }

  async function saveResultOnline(result) {
    if (!db) return;
    const fb = window.ARABLINGO_FIREBASE;
    try {
      await db.collection(fb.collectionName || "arablingo_results").add(result);
    } catch (error) {
      console.warn("Gagal menyimpan ke Firebase. Data lokal tetap aman.", error);
    }
  }

  function saveStudentProfile() {
    const store = getStore();
    const name = $("studentName").value.trim();
    if (!name) return alert("Tulis nama siswa terlebih dahulu.");
    store.profile.name = name;
    setStore(store);
    renderHome();
    alert("Nama siswa berhasil disimpan. Selamat belajar!");
  }

  function handlePhotoUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const store = getStore();
      store.profile.photo = reader.result;
      setStore(store);
      renderHome();
      renderStudentDashboard();
    };
    reader.readAsDataURL(file);
  }

  function updateDailyStreak(studyFinished) {
    const store = getStore();
    const today = todayKey();
    if (!studyFinished) return;
    if (store.profile.lastStudyDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayKey = yesterday.toISOString().slice(0, 10);
      store.profile.streak = store.profile.lastStudyDate === yesterdayKey ? store.profile.streak + 1 : 1;
      store.profile.lastStudyDate = today;
      setStore(store);
    }
  }

  function renderHome() {
    const store = getStore();
    $("studentName").value = store.profile.name === "Siswa Baru" ? "" : store.profile.name;
    const completion = Math.round((store.profile.completedLevels.length / LEVELS.length) * 100);
    $("homeStats").innerHTML = `
      <div class="stat-card"><strong>${store.profile.xp}</strong><small>Total XP</small></div>
      <div class="stat-card"><strong>${store.profile.coins}</strong><small>Koin</small></div>
      <div class="stat-card"><strong>${store.profile.streak} 🔥</strong><small>Streak Harian</small></div>
      <div class="stat-card"><strong>${completion}%</strong><small>Penyelesaian</small></div>
    `;
  }

  function renderMaterials() {
    const animalsHtml = `
      <div class="vocab-grid">
        ${ANIMAL_VOCAB.map(item => `
          <div class="vocab-card">
            <div style="font-size:2rem">${item.icon}</div>
            <div class="arabic">${item.arabic}</div>
            <div class="latin">${item.latin}</div>
            <div class="meaning">${item.meaning}</div>
          </div>
        `).join("")}
      </div>`;
    $("materialAnimals").innerHTML = animalsHtml;

    $("materialTopics").innerHTML = `<div class="topic-grid">${Object.entries(TOPIC_VOCAB).map(([topic, rows]) => `
      <div class="vocab-card">
        <h3>${topic}</h3>
        ${rows.map(row => `<p><span class="question-arabic">${row[0]}</span><br><strong>${row[1]}</strong><br><span class="meaning">${row[2]}</span></p>`).join("")}
      </div>`).join("")}</div>`;

    $("materialStory").innerHTML = `
      <h3>Cerita Pendek: Di Kebun Binatang</h3>
      <p class="arabic-story">ذَهَبَ أَحْمَدُ إِلَى حَدِيقَةِ الْحَيَوَانَاتِ. رَأَى قِطًّا وَأَرْنَبًا وَفِيلًا. الْفِيلُ كَبِيرٌ. الْأَرْنَبُ صَغِيرٌ. أَحْمَدُ فَرِحٌ.</p>
      <h4>Cara baca sederhana</h4>
      <p>Dzahaba Ahmad ilaa hadiiqatil hayawaanaat. Ra-aa qiththan wa arnabaan wa fiilan. Al-fiilu kabiirun. Al-arnabu shaghiirun. Ahmad farihun.</p>
      <h4>Arti cerita</h4>
      <p>Ahmad pergi ke kebun binatang. Ia melihat kucing, kelinci, dan gajah. Gajah itu besar. Kelinci itu kecil. Ahmad merasa senang.</p>
    `;

    const store = getStore();
    $("materialCustom").innerHTML = store.customMaterials.length
      ? `<div class="vocab-grid">${store.customMaterials.map((m, i) => `<div class="vocab-card"><h3>${m.title}</h3><p>${m.body}</p><small>Materi tambahan #${i + 1}</small></div>`).join("")}</div>`
      : `<div class="card"><p>Belum ada materi tambahan dari guru.</p></div>`;
  }

  function switchMaterialTab(name, btn) {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    const target = {
      animals: "materialAnimals",
      topics: "materialTopics",
      story: "materialStory",
      custom: "materialCustom"
    }[name];
    $(target).classList.add("active");
  }

  function getLevelQuestions(levelId) {
    const store = getStore();
    const base = LEVELS.find(level => level.id === levelId)?.questions || [];
    const extra = store.extraQuestions.filter(q => Number(q.levelId) === Number(levelId)).map(q => q.question);
    return [...base, ...extra];
  }

  function renderLevelList() {
    const store = getStore();
    $("levelList").innerHTML = LEVELS.map(level => {
      const locked = level.id > store.profile.highestUnlocked;
      const done = store.profile.completedLevels.includes(level.id);
      return `<button class="level-item ${locked ? "locked" : ""}" onclick="startLevel(${level.id})">
        <span>${done ? "✅" : locked ? "🔒" : "⭐"} Level ${level.id}</span>
        <small>${getLevelQuestions(level.id).length} soal</small>
      </button>`;
    }).join("");
  }

  function startLevel(levelId) {
    const store = getStore();
    if (levelId > store.profile.highestUnlocked) {
      alert("Level ini masih terkunci. Selesaikan level sebelumnya terlebih dahulu.");
      return;
    }
    currentLevel = LEVELS.find(level => level.id === levelId);
    currentQuestionIndex = 0;
    hearts = 3;
    correctInCurrentLevel = 0;
    wrongInCurrentLevel = 0;
    xpInCurrentLevel = 0;
    levelStartTime = Date.now();
    arrangeAnswer = [];
    showSection("game");
    renderLevelList();
    renderQuestion();
  }

  function renderQuestion() {
    const questions = getLevelQuestions(currentLevel.id);
    const q = questions[currentQuestionIndex];
    $("levelBadge").textContent = `Level ${currentLevel.id}`;
    $("quizTitle").textContent = currentLevel.title;
    $("heartBox").textContent = "❤️".repeat(hearts) + "🤍".repeat(3 - hearts);
    const percent = Math.round((currentQuestionIndex / questions.length) * 100);
    $("quizProgress").style.width = `${percent}%`;
    $("quizCounter").textContent = `Soal ${currentQuestionIndex + 1}/${questions.length}`;
    $("feedback").className = "feedback";
    $("feedback").textContent = "Jawab dengan tenang. Jika salah, nyawa berkurang dan soal harus dicoba lagi.";

    if (q.type === "choice") renderChoice(q);
    if (q.type === "text") renderText(q);
    if (q.type === "match") renderMatch(q);
    if (q.type === "arrange") renderArrange(q);
  }

  function renderChoice(q) {
    $("questionArea").innerHTML = `
      <p class="question-text">${q.prompt}</p>
      <div class="option-grid">
        ${shuffle(q.options).map(option => `<button class="option-btn" onclick="checkAnswer('${escapeForJs(option)}')">${option}</button>`).join("")}
      </div>`;
  }

  function renderText(q) {
    $("questionArea").innerHTML = `
      <p class="question-text">${q.prompt}</p>
      <input id="textAnswer" type="text" placeholder="Tulis jawaban di sini" onkeydown="if(event.key==='Enter') checkTextAnswer()" />
      <button class="primary" onclick="checkTextAnswer()">Cek Jawaban</button>`;
    setTimeout(() => $("textAnswer")?.focus(), 50);
  }

  function renderMatch(q) {
    const rights = shuffle(q.pairs.map(p => p.right));
    $("questionArea").innerHTML = `
      <p class="question-text">${q.prompt}</p>
      ${q.pairs.map((pair, index) => `
        <div class="match-row">
          <div class="match-left">${pair.left}</div>
          <select id="match-${index}">
            <option value="">Pilih arti</option>
            ${rights.map(r => `<option value="${r}">${r}</option>`).join("")}
          </select>
        </div>
      `).join("")}
      <button class="primary" onclick="checkMatchAnswer()">Cek Jodohkan</button>`;
  }

  function renderArrange(q) {
    arrangeAnswer = [];
    $("questionArea").innerHTML = `
      <p class="question-text">${q.prompt}</p>
      <p>Pilih/seret kata ke kotak jawaban sesuai urutan.</p>
      <div class="chips" id="wordChips">
        ${shuffle(q.words).map(word => `<span class="chip" draggable="true" ondragstart="dragWord(event, '${escapeForJs(word)}')" onclick="pickWord('${escapeForJs(word)}')">${word}</span>`).join("")}
      </div>
      <div class="answer-zone" id="answerZone" ondragover="event.preventDefault()" ondrop="dropWord(event)">Klik atau seret kata ke sini...</div>
      <button onclick="clearArrangeAnswer()">Hapus Susunan</button>
      <button class="primary" onclick="checkArrangeAnswer()">Cek Susunan</button>`;
  }

  function escapeForJs(value) {
    return String(value).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  }

  function checkAnswer(selected) {
    const q = getLevelQuestions(currentLevel.id)[currentQuestionIndex];
    const ok = normalizeText(selected) === normalizeText(q.answer);
    processAnswer(ok, q.hint || "Coba perhatikan kembali materinya.");
  }

  function checkTextAnswer() {
    const q = getLevelQuestions(currentLevel.id)[currentQuestionIndex];
    const answer = $("textAnswer").value;
    const accepted = Array.isArray(q.answer) ? q.answer : [q.answer];
    const ok = accepted.some(item => normalizeText(item) === normalizeText(answer));
    processAnswer(ok, q.hint || "Jawaban boleh ditulis tanpa harakat lengkap.");
  }

  function checkMatchAnswer() {
    const q = getLevelQuestions(currentLevel.id)[currentQuestionIndex];
    const ok = q.pairs.every((pair, index) => normalizeText($("match-" + index).value) === normalizeText(pair.right));
    processAnswer(ok, "Cocokkan kata Arab dengan arti Indonesianya.");
  }

  function pickWord(word) {
    arrangeAnswer.push(word);
    renderArrangeZone();
  }

  function dragWord(event, word) {
    event.dataTransfer.setData("text/plain", word);
  }

  function dropWord(event) {
    event.preventDefault();
    const word = event.dataTransfer.getData("text/plain");
    if (word) pickWord(word);
  }

  function renderArrangeZone() {
    $("answerZone").innerHTML = arrangeAnswer.length
      ? arrangeAnswer.map(w => `<span class="chip">${w}</span>`).join("")
      : "Klik atau seret kata ke sini...";
  }

  function clearArrangeAnswer() {
    arrangeAnswer = [];
    renderArrangeZone();
  }

  function checkArrangeAnswer() {
    const q = getLevelQuestions(currentLevel.id)[currentQuestionIndex];
    const ok = normalizeText(arrangeAnswer.join(" ")) === normalizeText(q.answer);
    processAnswer(ok, q.hint || "Perhatikan urutan kata dalam kalimat.");
  }

  function processAnswer(ok, hint) {
    if (ok) {
      correctInCurrentLevel++;
      xpInCurrentLevel += 10;
      showFeedback("good", "Benar! +10 XP. Lanjut ke soal berikutnya.");
      setTimeout(nextQuestion, 650);
    } else {
      hearts--;
      wrongInCurrentLevel++;
      xpInCurrentLevel -= 2;
      $("heartBox").textContent = "❤️".repeat(Math.max(0, hearts)) + "🤍".repeat(3 - Math.max(0, hearts));
      if (hearts <= 0) {
        showFeedback("bad", "Nyawa habis. Level harus diulang dari awal.");
        setTimeout(() => startLevel(currentLevel.id), 1200);
      } else {
        showFeedback("bad", `Belum tepat. -2 XP. Petunjuk: ${hint}`);
      }
    }
  }

  function showFeedback(type, text) {
    $("feedback").className = `feedback ${type}`;
    $("feedback").textContent = text;
  }

  function nextQuestion() {
    const questions = getLevelQuestions(currentLevel.id);
    currentQuestionIndex++;
    if (currentQuestionIndex >= questions.length) finishLevel();
    else renderQuestion();
  }

  function finishLevel() {
    const store = getStore();
    const questions = getLevelQuestions(currentLevel.id);
    const durationMs = Date.now() - levelStartTime;
    const score = Math.max(0, correctInCurrentLevel * 10 - wrongInCurrentLevel * 2);
    const percent = Math.round((correctInCurrentLevel / questions.length) * 100);
    const stars = percent >= 90 ? "⭐⭐⭐" : percent >= 70 ? "⭐⭐" : percent >= 50 ? "⭐" : "";

    store.profile.xp = Math.max(0, store.profile.xp + xpInCurrentLevel);
    store.profile.coins += Math.max(1, currentLevel.id * 2);
    if (!store.profile.completedLevels.includes(currentLevel.id)) store.profile.completedLevels.push(currentLevel.id);
    if (currentLevel.id < LEVELS.length) store.profile.highestUnlocked = Math.max(store.profile.highestUnlocked, currentLevel.id + 1);
    const badge = `Level ${currentLevel.id} ${stars}`;
    if (!store.profile.badges.includes(badge)) store.profile.badges.push(badge);

    const result = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name: store.profile.name,
      level: currentLevel.id,
      score,
      correct: correctInCurrentLevel,
      wrong: wrongInCurrentLevel,
      xp: xpInCurrentLevel,
      percent,
      stars,
      duration: formatDuration(durationMs),
      durationMs,
      createdAt: new Date().toLocaleString("id-ID")
    };
    store.results.push(result);
    setStore(store);
    updateDailyStreak(true);
    saveResultOnline(result);

    $("questionArea").innerHTML = `
      <div class="card">
        <h2>Level ${currentLevel.id} selesai! 🎉</h2>
        <p>Skor: <strong>${score}</strong></p>
        <p>Benar: <strong>${correctInCurrentLevel}</strong> | Salah: <strong>${wrongInCurrentLevel}</strong></p>
        <p>Bintang: <strong>${stars || "Belum mendapat bintang"}</strong></p>
        <button class="primary" onclick="showSection('home')">Kembali ke Beranda</button>
        ${currentLevel.id < 5 ? `<button onclick="startLevel(${currentLevel.id + 1})">Lanjut Level ${currentLevel.id + 1}</button>` : `<button onclick="showFinalScore()">Lihat Nilai Akhir</button>`}
      </div>`;
    $("quizProgress").style.width = "100%";
    $("feedback").className = "feedback good";
    $("feedback").textContent = "Level berikutnya sudah terbuka.";
    renderLevelList();
  }

  function showFinalScore() {
    const store = getStore();
    showSection("finalScore");
    const completed = LEVELS.every(level => store.profile.completedLevels.includes(level.id));
    if (!completed) {
      $("finalScoreContent").innerHTML = `<div class="card"><h3>Nilai akhir belum terbuka 🔒</h3><p>Selesaikan semua level dari Level 1 sampai Level 5 terlebih dahulu.</p></div>`;
      return;
    }
    const latestByLevel = LEVELS.map(level => [...store.results].reverse().find(r => r.level === level.id)).filter(Boolean);
    const totalScore = latestByLevel.reduce((sum, r) => sum + r.score, 0);
    const totalCorrect = latestByLevel.reduce((sum, r) => sum + r.correct, 0);
    const totalWrong = latestByLevel.reduce((sum, r) => sum + r.wrong, 0);
    const avgPercent = Math.round(latestByLevel.reduce((sum, r) => sum + r.percent, 0) / latestByLevel.length);
    $("finalScoreContent").innerHTML = `
      <div class="stats-grid">
        <div class="stat-card"><strong>${totalScore}</strong><small>Total Skor</small></div>
        <div class="stat-card"><strong>${totalCorrect}</strong><small>Total Benar</small></div>
        <div class="stat-card"><strong>${totalWrong}</strong><small>Total Salah</small></div>
        <div class="stat-card"><strong>${avgPercent}%</strong><small>Rata-rata</small></div>
      </div>
      <div class="card table-wrap">
        <table><thead><tr><th>Level</th><th>Skor</th><th>Benar</th><th>Salah</th><th>Bintang</th><th>Waktu</th></tr></thead>
        <tbody>${latestByLevel.map(r => `<tr><td>${r.level}</td><td>${r.score}</td><td>${r.correct}</td><td>${r.wrong}</td><td>${r.stars}</td><td>${r.duration}</td></tr>`).join("")}</tbody></table>
      </div>
      <div class="card"><h3>Sertifikat Sederhana</h3><p>Selamat, <strong>${store.profile.name}</strong> telah menyelesaikan seluruh latihan ArabLingo MI.</p><button onclick="window.print()">Cetak Sertifikat/Nilai</button></div>`;
  }

  function renderStudentDashboard() {
    const store = getStore();
    const profile = store.profile;
    const completion = Math.round((profile.completedLevels.length / LEVELS.length) * 100);
    const photo = profile.photo || "assets/logo.svg";
    const latest = LEVELS.map(level => [...store.results].reverse().find(r => r.level === level.id));
    $("studentDashboardContent").innerHTML = `
      <div class="dashboard-card">
        <div class="card profile-card">
          <img class="avatar" src="${photo}" alt="Foto profil siswa" />
          <h3>${profile.name}</h3>
          <p>Level saat ini: <strong>${profile.highestUnlocked}</strong></p>
          <p>Streak: <strong>${profile.streak} hari 🔥</strong></p>
        </div>
        <div>
          <div class="stats-grid">
            <div class="stat-card"><strong>${profile.xp}</strong><small>Total XP</small></div>
            <div class="stat-card"><strong>${profile.coins}</strong><small>Koin</small></div>
            <div class="stat-card"><strong>${completion}%</strong><small>Materi selesai</small></div>
            <div class="stat-card"><strong>${profile.badges.length}</strong><small>Badge</small></div>
          </div>
          <div class="card">
            <h3>Badge/Penghargaan</h3>
            <div class="badge-list">${profile.badges.length ? profile.badges.map(b => `<span class="badge">🏅 ${b}</span>`).join("") : "Belum ada badge. Ayo selesaikan Level 1!"}</div>
          </div>
          <div class="card">
            <h3>Grafik Perkembangan</h3>
            <div class="chart">
              ${LEVELS.map((level, i) => {
                const r = latest[i];
                const p = r ? r.percent : 0;
                return `<div class="chart-row"><strong>Level ${level.id}</strong><div class="chart-bar"><span style="width:${p}%"></span></div><small>${p}%</small></div>`;
              }).join("")}
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderLeaderboard() {
    const store = getStore();
    const grouped = {};
    store.results.forEach(r => {
      if (!grouped[r.name]) grouped[r.name] = { name: r.name, score: 0, xp: 0, levels: new Set() };
      grouped[r.name].score += r.score;
      grouped[r.name].xp += r.xp;
      grouped[r.name].levels.add(r.level);
    });
    const rows = Object.values(grouped).sort((a, b) => b.score - a.score);
    $("leaderboardContent").innerHTML = rows.length ? `
      <div class="card table-wrap"><table><thead><tr><th>Peringkat</th><th>Nama</th><th>Total Skor</th><th>Total XP</th><th>Level Selesai</th></tr></thead><tbody>
      ${rows.map((r, i) => `<tr><td>${i + 1}</td><td>${r.name}</td><td>${r.score}</td><td>${r.xp}</td><td>${r.levels.size}</td></tr>`).join("")}
      </tbody></table></div>` : `<div class="card"><p>Leaderboard masih kosong.</p></div>`;
  }

  function renderTutorWelcome() {
    $("chatLog").innerHTML = `<div class="message bot">Assalamu’alaikum! Saya AI Tutor demo. Coba tanya: <strong>apa arti بيت?</strong>, <strong>jelaskan isim isyarah</strong>, atau <strong>contoh kalimat أَنَا</strong>.</div>`;
  }

  function askTutor() {
    const input = $("tutorInput");
    const text = input.value.trim();
    if (!text) return;
    appendChat("user", text);
    input.value = "";
    setTimeout(() => appendChat("bot", tutorReply(text)), 300);
  }

  function appendChat(role, text) {
    const div = document.createElement("div");
    div.className = `message ${role}`;
    div.innerHTML = text;
    $("chatLog").appendChild(div);
    $("chatLog").scrollTop = $("chatLog").scrollHeight;
  }

  function tutorReply(text) {
    const q = normalizeText(text);
    const dictionary = [
      ...ANIMAL_VOCAB.map(v => [v.arabic, v.meaning, v.latin]),
      ...Object.values(TOPIC_VOCAB).flat().map(v => [v[0], v[2], v[1]]),
      ["كِتَابٌ", "buku", "kitaabun"], ["قَلَمٌ", "pena", "qalamun"], ["بَيْتٌ", "rumah", "baitun"]
    ];
    const found = dictionary.find(([arabic, meaning, latin]) => q.includes(normalizeText(arabic)) || q.includes(normalizeText(meaning)));
    if (found) return `<strong>${found[0]}</strong> dibaca <strong>${found[2]}</strong> dan artinya <strong>${found[1]}</strong>. Contoh: هَذَا ${found[0]} = Ini ${found[1]}.`;
    if (q.includes("isim") || q.includes("isyarah") || q.includes("isyaroh")) return `Isim isyarah adalah kata tunjuk. Contoh: <strong>هَذَا</strong> = ini untuk mudzakkar, <strong>هَذِهِ</strong> = ini untuk muannats, <strong>ذَلِكَ</strong> = itu untuk mudzakkar, dan <strong>تِلْكَ</strong> = itu untuk muannats.`;
    if (q.includes("nahwu")) return `Nahwu adalah ilmu untuk memahami susunan kata dalam kalimat Arab. Untuk kelas 3 MI, mulai dari pola sederhana seperti <strong>هَذَا كِتَابٌ</strong> yang berarti “Ini buku”.`;
    if (q.includes("sharaf") || q.includes("saraf")) return `Sharaf mempelajari perubahan bentuk kata. Untuk pemula, cukup kenali kata dasar, misalnya <strong>كَتَبَ</strong> berkaitan dengan menulis, dan <strong>كِتَابٌ</strong> berarti buku.`;
    if (q.includes("contoh")) return `Contoh kalimat sederhana: <strong>أَنَا تِلْمِيذٌ</strong> = Saya siswa. <strong>هَذَا قَلَمٌ</strong> = Ini pena. <strong>أَنَا أُحِبُّ التُّفَّاحَ</strong> = Saya suka apel.`;
    return `Saya belum menemukan jawaban khusus. Coba tanyakan kosakata, isim isyarah, nahwu dasar, sharaf dasar, atau minta contoh kalimat sederhana.`;
  }

  function loginTeacher() {
    const store = getStore();
    if ($("teacherPassword").value === store.teacherPassword) {
      $("teacherLogin").classList.add("hidden");
      $("teacherPanel").classList.remove("hidden");
      renderTeacherData();
    } else {
      alert("Password guru salah.");
    }
  }

  function logoutTeacher() {
    $("teacherLogin").classList.remove("hidden");
    $("teacherPanel").classList.add("hidden");
    $("teacherPassword").value = "";
  }

  function renderTeacherData() {
    const store = getStore();
    const tbody = document.querySelector("#resultsTable tbody");
    if (tbody) {
      tbody.innerHTML = store.results.map(r => `<tr><td>${r.name}</td><td>${r.level}</td><td>${r.score}</td><td>${r.correct}</td><td>${r.wrong}</td><td>${r.xp}</td><td>${r.duration}</td><td>${r.createdAt}</td></tr>`).join("");
    }
    const totalStudents = new Set(store.results.map(r => r.name)).size;
    const avgScore = store.results.length ? Math.round(store.results.reduce((s, r) => s + r.score, 0) / store.results.length) : 0;
    if ($("teacherStats")) {
      $("teacherStats").innerHTML = `<div class="stats-grid"><div class="stat-card"><strong>${totalStudents}</strong><small>Siswa</small></div><div class="stat-card"><strong>${store.results.length}</strong><small>Riwayat Kuis</small></div><div class="stat-card"><strong>${avgScore}</strong><small>Rata-rata Skor</small></div><div class="stat-card"><strong>${store.extraQuestions.length}</strong><small>Soal Tambahan</small></div></div>`;
    }
    renderAdminMaterialList();
  }

  function renderAdminMaterialList() {
    const store = getStore();
    if (!$('adminMaterialList')) return;
    $('adminMaterialList').innerHTML = store.customMaterials.length ? store.customMaterials.map((m, i) => `
      <div class="mini-item"><span><strong>${m.title}</strong></span><button onclick="deleteCustomMaterial(${i})">Hapus</button></div>
    `).join("") : `<small>Belum ada materi tambahan.</small>`;
  }

  function addCustomMaterial() {
    const title = $("materialTitle").value.trim();
    const body = $("materialBody").value.trim();
    if (!title || !body) return alert("Judul dan isi materi wajib diisi.");
    const store = getStore();
    store.customMaterials.push({ title, body, createdAt: new Date().toISOString() });
    setStore(store);
    $("materialTitle").value = "";
    $("materialBody").value = "";
    renderTeacherData();
    renderMaterials();
  }

  function deleteCustomMaterial(index) {
    const store = getStore();
    store.customMaterials.splice(index, 1);
    setStore(store);
    renderTeacherData();
    renderMaterials();
  }

  function addQuestionFromTeacher() {
    const levelId = Number($("newQuestionLevel").value);
    const type = $("newQuestionType").value;
    const prompt = $("newQuestionPrompt").value.trim();
    const answer = $("newQuestionAnswer").value.trim();
    const optionsText = $("newQuestionOptions").value.trim();
    if (!prompt || !answer) return alert("Pertanyaan dan jawaban wajib diisi.");
    if (type === "choice" && !optionsText) return alert("Pilihan jawaban wajib diisi untuk pilihan ganda.");
    const question = type === "choice"
      ? { type, prompt, options: optionsText.split("|").map(x => x.trim()).filter(Boolean), answer, hint: "Baca kembali materi sebelum menjawab." }
      : { type, prompt, answer: [answer], hint: "Jawaban boleh tanpa harakat." };
    const store = getStore();
    store.extraQuestions.push({ levelId, question, createdAt: new Date().toISOString() });
    setStore(store);
    $("newQuestionPrompt").value = "";
    $("newQuestionOptions").value = "";
    $("newQuestionAnswer").value = "";
    renderTeacherData();
    renderLevelList();
    alert("Soal tambahan berhasil disimpan.");
  }

  function changeTeacherPassword() {
    const newPass = $("newTeacherPassword").value.trim();
    if (newPass.length < 4) return alert("Password minimal 4 karakter.");
    const store = getStore();
    store.teacherPassword = newPass;
    setStore(store);
    $("newTeacherPassword").value = "";
    alert("Password guru berhasil diganti.");
  }

  function exportExcel() {
    const store = getStore();
    const rows = store.results.map(r => `<tr><td>${r.name}</td><td>${r.level}</td><td>${r.score}</td><td>${r.correct}</td><td>${r.wrong}</td><td>${r.xp}</td><td>${r.duration}</td><td>${r.createdAt}</td></tr>`).join("");
    const html = `<table><tr><th>Nama</th><th>Level</th><th>Skor</th><th>Benar</th><th>Salah</th><th>XP</th><th>Waktu</th><th>Tanggal</th></tr>${rows}</table>`;
    downloadBlob(html, "hasil-arablingo.xls", "application/vnd.ms-excel");
  }

  function printResultsPdf() {
    showSection("admin");
    alert("Jendela cetak akan terbuka. Pilih 'Save as PDF' untuk menyimpan sebagai PDF.");
    window.print();
  }

  function downloadBlob(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function toggleTheme() {
    const store = getStore();
    document.body.classList.toggle("dark");
    store.theme = document.body.classList.contains("dark") ? "dark" : "light";
    setStore(store);
  }

  // Membuka fungsi tertentu ke global scope agar bisa dipanggil dari onclick di HTML.
  Object.assign(window, {
    showSection,
    saveStudentProfile,
    switchMaterialTab,
    startLevel,
    checkAnswer,
    checkTextAnswer,
    checkMatchAnswer,
    pickWord,
    dragWord,
    dropWord,
    clearArrangeAnswer,
    checkArrangeAnswer,
    showFinalScore,
    askTutor,
    loginTeacher,
    logoutTeacher,
    addCustomMaterial,
    deleteCustomMaterial,
    addQuestionFromTeacher,
    changeTeacherPassword,
    renderTeacherData,
    exportExcel,
    printResultsPdf,
    toggleTheme
  });

  document.addEventListener("DOMContentLoaded", init);
})();
