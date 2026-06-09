# ArabLingo MI

ArabLingo MI adalah game edukasi pembelajaran Bahasa Arab untuk siswa kelas 3 Madrasah Ibtidaiyah. Konsepnya terinspirasi dari aplikasi latihan bahasa seperti Duolingo, tetapi dibuat sederhana agar mudah dibuka oleh siswa, guru, dan orang tua tanpa instalasi aplikasi.

## 1. Penjelasan Konsep Game

Alur aplikasi:

1. Siswa membuka `index.html`.
2. Muncul halaman pembuka dengan logo ArabLingo MI dan indikator pemuatan.
3. Siswa masuk ke beranda.
4. Siswa mengisi nama dan boleh menambahkan foto profil.
5. Siswa membaca materi.
6. Siswa mengerjakan Level 1 sampai Level 5.
7. Level berikutnya hanya terbuka setelah level sebelumnya selesai.
8. Setiap level memiliki 3 nyawa.
9. Jawaban salah mengurangi 1 nyawa dan soal harus dicoba lagi.
10. Jika nyawa habis, level diulang dari awal.
11. Setelah Level 1–5 selesai, siswa dapat membuka halaman nilai akhir.
12. Guru dapat membuka dashboard admin untuk melihat hasil siswa, menambah materi, menambah soal, mengganti password, dan ekspor nilai.

Materi yang tersedia:

- Mufrodat nama-nama hewan lengkap dengan tulisan Arab, cara baca, arti, dan ikon.
- Cerita pendek sederhana bertema hewan.
- Tambahan kosakata angka, warna, keluarga, profesi, buah, isim isyarah, dan At-Ta’aruf.

Level soal:

- Level 1: 10 soal, mudah, pilihan ganda dan menjodohkan.
- Level 2: 15 soal, sedang, pilihan ganda, menjodohkan, mengetik, dan menyusun kalimat.
- Level 3: 20 soal, mulai sulit, menerjemahkan Arab-Indonesia dan Indonesia-Arab.
- Level 4: 25 soal, kosakata lebih lengkap dan penggunaan kalimat/isim isyarah.
- Level 5: 25 soal, latihan At-Ta’aruf.

Gamifikasi:

- Benar: +10 XP.
- Salah: -2 XP.
- Koin bertambah setelah level selesai.
- Streak bertambah ketika siswa menyelesaikan level pada hari berbeda.
- Badge diperoleh setelah level selesai.
- Progress dan grafik perkembangan muncul di dashboard siswa.

AI Tutor:

- Versi demo berbasis aturan, bukan AI online.
- Bisa menjelaskan kosakata tertentu.
- Bisa menjelaskan isim isyarah, nahwu dasar, sharaf dasar, dan contoh kalimat sederhana.
- Dapat dikembangkan menjadi AI sungguhan dengan API AI pada tahap berikutnya.

## 2. Struktur File

```text
arablingo-mi/
├── index.html
├── style.css
├── script.js
├── firebase-config.js
├── README.md
└── assets/
    └── logo.svg
```

Fungsi file:

- `index.html`: struktur halaman aplikasi.
- `style.css`: desain tampilan, warna, responsif, dark mode, dan layout mobile.
- `script.js`: logika game, data soal, dashboard, admin, AI Tutor demo, ekspor Excel/PDF, dan penyimpanan data.
- `firebase-config.js`: konfigurasi Firebase opsional.
- `assets/logo.svg`: logo buatan sendiri untuk ArabLingo MI.

## 3. Kode Lengkap Setiap File

Kode lengkap tersedia pada file masing-masing:

- `index.html`
- `style.css`
- `script.js`
- `firebase-config.js`

Kode sengaja diberi komentar agar mudah dipahami pemula.

## 4. Cara Menjalankan Game

### Cara paling mudah

1. Ekstrak folder `arablingo-mi`.
2. Klik dua kali file `index.html`.
3. Aplikasi akan terbuka di browser.
4. Siswa mengisi nama.
5. Siswa mulai dari Level 1.

### Cara lebih rapi memakai VS Code

1. Buka folder `arablingo-mi` di VS Code.
2. Pasang ekstensi **Live Server**.
3. Klik kanan `index.html`.
4. Pilih **Open with Live Server**.
5. Game akan terbuka di browser.

## 5. Cara Mengganti Soal

Buka file `script.js`, lalu cari bagian:

```js
const LEVELS = [...]
```

Format soal pilihan ganda:

```js
{
  type: "choice",
  prompt: "Apa arti وَاحِدٌ ?",
  options: ["Satu", "Dua", "Tiga", "Empat"],
  answer: "Satu",
  hint: "وَاحِدٌ dibaca waahidun."
}
```

Format soal mengetik jawaban:

```js
{
  type: "text",
  prompt: "Terjemahkan ke Bahasa Arab: rumah",
  answer: ["بيت", "بَيْتٌ", "بَيْت"],
  hint: "Rumah dalam Bahasa Arab adalah بَيْتٌ."
}
```

Format menjodohkan:

```js
{
  type: "match",
  prompt: "Jodohkan kosakata berikut.",
  pairs: [
    { left: "وَاحِدٌ", right: "Satu" },
    { left: "اِثْنَانِ", right: "Dua" }
  ]
}
```

Format menyusun kalimat:

```js
{
  type: "arrange",
  prompt: "Susun kalimat: Saya siswa rajin.",
  words: ["أَنَا", "تِلْمِيذٌ", "مُجْتَهِدٌ"],
  answer: "أَنَا تِلْمِيذٌ مُجْتَهِدٌ",
  hint: "Mulailah dari أَنَا."
}
```

Guru juga bisa menambah soal dari dashboard guru tanpa membuka kode, tetapi soal tambahan tersebut tersimpan di browser yang digunakan.

## 6. Cara Mengganti Mata Pelajaran

Aplikasi ini dapat diganti menjadi mata pelajaran lain dengan cara:

1. Buka `index.html`.
2. Ganti judul aplikasi dan teks pembuka.
3. Buka `script.js`.
4. Ubah `ANIMAL_VOCAB`, `TOPIC_VOCAB`, dan `LEVELS`.
5. Sesuaikan materi, soal, pilihan jawaban, dan kunci jawaban.
6. Buka `style.css` jika ingin mengganti warna atau tema.

Contoh perubahan:

- Bahasa Arab menjadi Bahasa Inggris.
- Materi hewan menjadi daily activities.
- Level 1 menjadi vocabulary.
- Level 2 menjadi simple sentence.

## 7. Cara Mengganti Password Guru

Password awal guru:

```text
guru123
```

Cara mengganti dari aplikasi:

1. Buka halaman **Guru**.
2. Masukkan password `guru123`.
3. Pada bagian **Ganti Password Guru**, masukkan password baru.
4. Klik **Simpan Password**.

Cara mengganti dari kode:

1. Buka `script.js`.
2. Cari:

```js
const DEFAULT_TEACHER_PASSWORD = "guru123";
```

3. Ganti `guru123` dengan password baru.

Catatan: login guru ini hanya keamanan sederhana untuk demo. Untuk penggunaan serius, gunakan Firebase Authentication atau backend khusus.

## 8. Cara Upload ke GitHub Pages

GitHub Pages cocok untuk aplikasi ini karena versi ini berupa web statis.

Langkah:

1. Buat akun GitHub.
2. Buat repository baru, misalnya `arablingo-mi`.
3. Upload semua file:
   - `index.html`
   - `style.css`
   - `script.js`
   - `firebase-config.js`
   - folder `assets`
4. Buka menu **Settings** repository.
5. Pilih **Pages**.
6. Pada bagian source, pilih branch `main` dan folder `/root`.
7. Klik **Save**.
8. Tunggu sampai muncul link website.

Contoh link biasanya seperti:

```text
https://username.github.io/arablingo-mi/
```

## 9. Cara Menghubungkan ke Firebase

Firebase bersifat opsional. Jika belum dipasang, aplikasi tetap berjalan dengan localStorage.

Langkah umum:

1. Buka Firebase Console.
2. Buat project baru.
3. Tambahkan aplikasi web.
4. Salin konfigurasi Firebase.
5. Buka file `firebase-config.js`.
6. Ubah:

```js
enabled: false
```

menjadi:

```js
enabled: true
```

7. Isi konfigurasi berikut:

```js
config: {
  apiKey: "ISI_API_KEY_ANDA",
  authDomain: "ISI_PROJECT.firebaseapp.com",
  projectId: "ISI_PROJECT_ID",
  storageBucket: "ISI_PROJECT.appspot.com",
  messagingSenderId: "ISI_MESSAGING_SENDER_ID",
  appId: "ISI_APP_ID"
}
```

8. Aktifkan Cloud Firestore.
9. Jalankan aplikasi.
10. Setelah siswa menyelesaikan level, hasil akan dicoba dikirim ke koleksi Firestore.

Nama koleksi default:

```text
arablingo_results
```

Contoh rules sementara untuk uji coba:

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /arablingo_results/{docId} {
      allow read, write: if true;
    }
  }
}
```

Peringatan: rules di atas hanya untuk uji coba. Untuk penggunaan nyata, pakai login dan aturan keamanan yang lebih ketat.

## 10. Cara Membagikan Link kepada Siswa

Jika sudah diunggah ke GitHub Pages:

1. Salin link GitHub Pages.
2. Bagikan melalui WhatsApp, Google Classroom, LMS, atau grup kelas.
3. Siswa membuka link di HP/laptop.
4. Siswa menulis nama dan mulai dari Level 1.

Jika belum diunggah:

1. Kirim folder `arablingo-mi` ke laptop sekolah.
2. Buka `index.html`.
3. Gunakan secara lokal di kelas.

## 11. Tips Penggunaan untuk Guru

- Sebelum digunakan di kelas, coba kerjakan Level 1 sampai Level 5 sebagai simulasi.
- Untuk ulangan ringan, minta siswa menulis nama asli sebelum bermain.
- Untuk rekap nilai, buka dashboard guru lalu klik **Ekspor Excel**.
- Untuk laporan PDF, klik **Ekspor PDF**, lalu pilih **Save as PDF**.
- Jika memakai satu laptop bersama, hasil semua siswa akan tersimpan di browser laptop tersebut.
- Jika ingin hasil siswa tersimpan online dari banyak perangkat, hubungkan ke Firebase.

## 12. Catatan Pengembangan Lanjutan

Fitur yang bisa dikembangkan berikutnya:

- Login siswa dengan akun Google.
- Database Firebase penuh untuk soal dan materi.
- Audio pelafalan kosakata Arab.
- Speech recognition untuk latihan pengucapan.
- OCR tulisan Arab dari foto.
- AI Tutor sungguhan dengan API AI.
- Mode kelas untuk guru.
- Sertifikat otomatis dalam bentuk PDF.
- Mini game tambahan.
