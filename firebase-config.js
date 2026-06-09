/*
  firebase-config.js
  ------------------
  File ini dipisahkan agar guru/pengembang mudah menghubungkan game ke Firebase.

  Mode awal: Firebase NONAKTIF.
  Game tetap berjalan memakai localStorage, sehingga bisa langsung dibuka oleh siswa.
*/

window.ARABLINGO_FIREBASE = {
  enabled: false, // ubah menjadi true jika konfigurasi Firebase sudah diisi
  collectionName: "arablingo_results",
  config: {
    apiKey: "ISI_API_KEY_ANDA",
    authDomain: "ISI_PROJECT.firebaseapp.com",
    projectId: "ISI_PROJECT_ID",
    storageBucket: "ISI_PROJECT.appspot.com",
    messagingSenderId: "ISI_MESSAGING_SENDER_ID",
    appId: "ISI_APP_ID"
  }
};
