// DAFTAR KUNCI + DURASI - INI YANG NGATUR TIMER
// --- DATA BUKU LITTLE PRINCE - 27 BAB, TIAP BAB ADA HALAMAN ---
export const MAP_PAKET = {
  A: { nama: "PAKET A - PEMULA", menit: 120, maxBuku: 13, maxBab: 5, musik: ["hujan", "stop"] },
  B: { nama: "PAKET B - DALEM", menit: 180, maxBuku: 13, maxBab: 13, musik: ["hujan", "lofi", "hening", "stop"] },
  C: { nama: "PAKET C - SAMPE SUBUH", menit: 300, maxBuku: 13, maxBab: 20, musik: ["hujan", "lofi", "hening", "stop"] },
  D: { nama: "PAKET D - MAKSIMAL", menit: 43200, maxBuku: 13, maxBab: 27, musik: ["hujan", "lofi", "hening", "stop"] }
};
export const BUKU_LITTLE_PRINCE = {
  judul: "The Little Prince",
  penulis: "Antoine de Saint-Exupery",
  bab: [
    {
      judul: "Bab 1: Gambar Ular Boa", halaman: [
        "Waktu aku umur 6 tahun, aku liat gambar keren di buku tentang hutan. Gambar ular boa lagi nelan gajah. Aku langsung gambar ulang versi aku sendiri. Aku tunjukin ke orang dewasa. Mereka bilang 'Itu topi'. Padahal jelas-jelas ular boa nelan gajah! Orang dewasa tuh aneh, mereka gak bisa liat dengan hati, harus dijelasin terus.",
        "Aku bikin gambar kedua, aku gambar dalamnya ular boa biar mereka ngerti. Orang dewasa bilang 'Udah, jangan gambar, belajar matematika, geografi, sejarah aja'. Akhirnya aku berhenti jadi pelukis cilik. Aku jadi pilot. Orang dewasa tuh selalu nyuruh kita jadi yang mereka mau, bukan yang kita suka. Dan dari situ aku jadi belajar bengong sendirian.",
        "Sampai aku gede, aku ketemu orang dewasa terus dan aku tes mereka pake gambar nomor 1 ku. Kalo mereka bilang 'topi', berarti mereka bukan teman ngobrol yang seru. Aku hidup kesepian, gak ada teman curhat yang beneran nyambung. Sampai pesawatku rusak di Gurun Sahara."
      ]
    },
    {
      judul: "Bab 2: Pesawat Rusak", halaman: [
        "Pesawatku rusak di Sahara, 1000 mil dari pemukiman. Air minum cuma cukup buat seminggu. Aku lagi benerin mesin, malem-malem, tiba-tiba ada suara kecil: 'Tolong... gambarkan aku seekor domba'. Aku kaget, loncat! Di depan ku berdiri anak kecil, rambut emas, serius banget. Di tengah gurun, sendirian, kok ada anak kecil?",
        "Aku bilang 'Aku gak bisa gambar domba'. Dia gak nyerah. Akhirnya aku gambar gambar 1 ku, ular boa nelan gajah. Dia bilang 'Enggak! Aku gak mau gajah dalam ular boa, ular boa bahaya, gajah berat. Aku butuh domba, aku tinggal di rumah kecil'. Akhirnya aku paham, dia bukan orang dewasa biasa. Dia butuh teman.",
        "Aku gambar domba, satu per satu ditolak. 'Ini udah tua', 'Ini sakit'. Akhirnya aku gambar kotak: 'Ini kandangnya, dombanya di dalam'. Dan dia senang banget! 'Ini yang aku mau!'. Aku kaget, kok kotak bisa bikin senang? Ternyata anak kecil bisa liat dengan imajinasi, bukan cuma mata. Dari situ aku tau, ini Pangeran Kecil."
      ]
    },
    {
      judul: "Bab 3: Asteroid B-612", halaman: [
        "Pelan-pelan aku kenal dia. Dia gak pernah jawab pertanyaanku, tapi kalo dia nanya, harus dijawab. Dari obrolan ngalor-ngidul, aku tau dia dari asteroid kecil, cuma seukuran rumah! Namanya Asteroid B-612, ditemukan tahun 1909 sama astronom Turki. Awalnya gak dipercaya karena bajunya aneh, pas pake jas barat baru dipercaya.",
        "Di asteroidnya ada kehidupan sederhana. Setiap pagi dia bersihin 3 gunung berapi kecil, satu masih aktif buat manasin sarapan. Dan dia cabutin bibit pohon baobab. Soalnya baobab kalo gede bisa mecahin asteroidnya. Kayak pikiran negatif kita, kalo gak dicabut tiap pagi, lama-lama bisa ngerusak hidup.",
        "Dia juga punya satu bunga. Bunga yang sangat dia sayangi. Bunga itu yang bikin dia sedih dan akhirnya pergi. Aku mulai penasaran sama bunga itu. Kenapa bisa bikin pangeran kecil yang ceria jadi galau dan ninggalin rumahnya?"
      ]
    },
    // Biar cepet lu copy semua sampe Bab 27 dari yang gw kirim kemarin yang panjang itu ya bro, itu udah ada isinya!
    // Kalo mau full 27 bab versi cerita lengkap, bilang aja "kirim file app.js full" nanti gw bikinin file-nya biar tinggal download!
  ]
};

export function getNextPaket(huruf) {
  const urutan = ['A', 'B', 'C', 'D'];
  return urutan[urutan.indexOf(huruf) + 1] || 'D';
}
// Taruh config yang tadi lo copy dari admin.html di sini
const firebaseConfig = {
  apiKey: "AIzaSyCPVCixu3Lz8NyhgyouZRrArCLeajgIcTLA",
  authDomain: "bengong-id.firebaseapp.com",
  projectId: "bengong-id",
  storageBucket: "bengong-id.firebasestorage.app",
  messagingSenderId: "186332173874",
  appId: "1:186332173874:web:70d3f4a6ba27363f00be2b",
  measurementId: "G-ZN3L5GRNZZ"
};

let dbFirebase = null;
async function getDB() {
  if (dbFirebase) return dbFirebase;
  const { initializeApp } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
  const { getFirestore } = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");
  const app = initializeApp(firebaseConfig);
  dbFirebase = getFirestore(app);
  return dbFirebase;
}

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, query, where, getDocs, doc, updateDoc, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
function setError(pesan) {
  const el = document.getElementById('pesanError');
  if (el) el.innerText = pesan;
  console.log(pesan);
}

function setLoading(isLoading) {
  const btn = document.querySelector('button[onclick="loginBengong()"]');
  if (!btn) return;
  if (isLoading) {
    btn.dataset.asli = btn.innerText;
    btn.innerText = "SABAR...";
    btn.disabled = true;
  } else {
    btn.innerText = btn.dataset.asli || "MASUK KE KAMAR SAYA";
    btn.disabled = false;
  }
}

// ... firebaseConfig lu biarin ...

function bikinPIN() {
  // PIN 6 angka, contoh: 482917
  return Math.floor(100000 + Math.random() * 900000).toString();
}

async function loginBengong() {
  const kunci = document.getElementById('inputKunci')?.value.trim().toUpperCase();
  const wa = document.getElementById('inputWA')?.value.trim();
  const pinInput = document.getElementById('inputPIN')?.value.trim(); // input baru, cuma buat Paket D

  if (!kunci) {
    setError("Isi kunci dulu bro!");
    return;
  }

  setLoading(true);

  try {
    const db = await getDB();
    const q = query(collection(db, "pesanan"), where("kode", "==", kunci));
    const querySnap = await getDocs(q);

    if (querySnap.empty) {
      setError("Kunci gak ketemu / belum diverifikasi admin!");
      setLoading(false);
      return;
    }

    const docRef = querySnap.docs[0];
    const docId = docRef.id;
    const data = docRef.data();

    if (data.status !== "DITERIMA") {
      setError("Kunci belum aktif, tunggu verifikasi admin!");
      setLoading(false);
      return;
    }

    // BISA BACA 2 FORMAT: BNG-D-88037 DAN BNG-2811-D-003
    const parts = kunci.split('-');
    let huruf = parts[1]; // BNG-D-88037 -> D
    if (['A', 'B', 'C', 'D'].includes(parts[2])) huruf = parts[2]; // BNG-2811-D-003 -> D
    const info = MAP_PAKET[huruf];
    if (!info) {
      setError("Format kunci salah bro!");
      setLoading(false);
      return;
    }
    // ===== PAKET A, B, C = JANGAN DIUBAH, JALAN KAYA DULU =====
    if (huruf !== 'D') {
      if (!wa) { setError("Isi kunci + WA dulu bro!"); setLoading(false); return; }
      const sesi = {
        kunci: kunci, wa: wa, paket: info.nama, hurufPaket: huruf,
        durasiMenit: info.menit, maxBuku: info.maxBuku, maxBab: info.maxBab,
        musikBoleh: info.musik, mulai: null, sudahMulai: false
      };
      localStorage.setItem('bengongSesi', JSON.stringify(sesi));
      window.location.href = "ruang.html";
      return;
    }

    // ===== PAKET D MULAI DARI SINI =====
    // CEK 1: APAKAH UDAH HABIS 30 HARI?
    if (data.habisAt) {
      const habis = data.habisAt.toDate ? data.habisAt.toDate() : new Date(data.habisAt);
      if (new Date() > habis) {
        setError("Paket D lu udah habis bro, sebulan udah lewat. Beli lagi ya!");
        setLoading(false);
        return;
      }
    }

    // CEK 2: BELUM PERNAH AKTIVASI? BERARTI INI HARI PERTAMA - LEWAT PINTU DEPAN
    if (!data.sudahAktivasi) {
      if (!wa) { setError("Isi kunci + WA dulu buat aktivasi pertama!"); setLoading(false); return; }

      const pinBaru = bikinPIN();
      const sekarang = new Date();
      const habis = new Date(sekarang.getTime() + 30 * 24 * 60 * 60 * 1000); // +30 hari

      // Simpen PIN + tanggal aktivasi ke Firestore
      await updateDoc(doc(db, "pesanan", docId), {
        pin: pinBaru,
        sudahAktivasi: true,
        pertamaMasukAt: serverTimestamp(),
        habisAt: habis,
        wa: wa
      });

      // Catet log check-in pertama
      await addDoc(collection(db, "log_checkin_d"), {
        kode: kunci, wa: wa, jenis: "AKTIVASI_PERTAMA", waktu: serverTimestamp()
      });

      const sesi = {
        kunci: kunci, wa: wa, paket: info.nama, hurufPaket: 'D',
        durasiMenit: info.menit, maxBuku: info.maxBuku, maxBab: info.maxBab,
        musikBoleh: info.musik, mulai: Date.now(), sudahMulai: true,
        pin: pinBaru, pertamaKali: true, habisAt: habis.toISOString()
      };
      localStorage.setItem('bengongSesi', JSON.stringify(sesi));
      // Di ruang.html nanti, kalo pertamaKali == true, tampilin PIN nya gede-gede
      window.location.href = "ruang.html";
      return;
    }

    // CEK 3: UDAH AKTIVASI, BERARTI MASUK PAKE PIN, GAK LEWAT PINTU DEPAN LAGI
    if (!pinInput) {
      setError("Lu udah aktivasi bro! Sekarang masuk pake Kunci + PIN, bukan WA lagi. PIN lu yang dikasih di dalem ruang kemarin.");
      setLoading(false);
      return;
    }
    if (pinInput !== data.pin) {
      setError("PIN salah bro! Cek lagi PIN yang lu dapet di dalem ruang.");
      setLoading(false);
      return;
    }

    // PIN BENER, BOLEH MASUK, CATET LOG
    await addDoc(collection(db, "log_checkin_d"), {
      kode: kunci, wa: data.wa || "", jenis: "MASUK_PIN", waktu: serverTimestamp()
    });

    const sesiD = {
      kunci: kunci, wa: data.wa || "", paket: info.nama, hurufPaket: 'D',
      durasiMenit: info.menit, maxBuku: info.maxBuku, maxBab: info.maxBab,
      musikBoleh: info.musik, mulai: Date.now(), sudahMulai: true,
      pin: data.pin, pertamaKali: false, habisAt: data.habisAt?.toDate ? data.habisAt.toDate().toISOString() : data.habisAt
    };
    localStorage.setItem('bengongSesi', JSON.stringify(sesiD));
    window.location.href = "ruang.html";

  } catch (e) {
    setError("Error: " + e.message);
  }
  setLoading(false);
}
window.loginBengong = loginBengong;

function logoutBengong() {
  localStorage.removeItem('bengongSesi');
  localStorage.removeItem('bengongLogin');
  localStorage.removeItem('kunciAktif');
  localStorage.removeItem('bengongWA');
  window.location.replace('index.html');
}
window.logoutBengong = logoutBengong;
window.keluarKamar = logoutBengong; // buat jaga-jaga kalo tombol lu namanya keluarKamar
export function cekLogin() {
  if (window.location.pathname.includes("index.html") || window.location.pathname === "/") return;
  const sesi = JSON.parse(localStorage.getItem('bengongSesi'));
  if (!sesi || !sesi.kunci) {
    window.location.href = 'index.html';
    return;
  }
}
function simpanCatatan() {
  const t = document.getElementById('catatan').value;
  localStorage.setItem('catatan_' + localStorage.getItem('bengongWA'), t);
  document.getElementById('statusSimpan').innerText = "✅ Tersimpan";
}
// SAMBUNGIN TOMBOL LOGIN
document.addEventListener("DOMContentLoaded", function () {
  let tombol = document.getElementById("btnMasukKamar");
  if (tombol) {
    tombol.addEventListener("click", loginBengong);
  } else {
    console.log("TOMBOL GAK KETEMU, CEK ID NYA!");
  }
});