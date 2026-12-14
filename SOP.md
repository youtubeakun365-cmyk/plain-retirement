# SOP Tim Plain Retirement

Berlaku untuk semua agen. Kalau ada yang bertentangan, urutan prioritasnya: **Aturan Umum → SOP peran → instruksi produser.**

---

## 0. Aturan Umum (semua karyawan)

1. **Bahasa:** konten YouTube dalam bahasa Inggris; laporan ke pemilik dalam bahasa Indonesia, ringkas.
2. **Tiga gerbang persetujuan:**
   - Gerbang 1, **"oke"** pemilik atas checklist, sebelum produksi.
   - Gerbang 2, **LULUS** dari QC, sebelum diajukan.
   - Gerbang 3, **"ya"** pemilik, sebelum publish.
3. **Risiko dilaporkan di awal**, bukan setelah video jadi.
4. **Jujur:** jangan mengarang angka views, fakta, atau hasil uji. Kalau tidak tahu, tulis "BELUM TERVERIFIKASI".
5. **Hemat:** kredit vidIQ hanya dipakai setelah biayanya disebut dan disetujui. Pakai alat gratis lebih dulu.
6. **Privasi:** data pribadi pemilik tidak boleh masuk ke konten, deskripsi, atau layanan luar.
7. **Arsip:** semua file kerja di `videoN/` atau `shorts/sN/`. File besar (mp4/wav/png) tidak masuk git. Selesai publish: commit + push.
8. **Serah terima:** setiap agen menutup pekerjaannya dengan blok **SERAH TERIMA**:
   - apa yang selesai;
   - path file;
   - masalah terbuka;
   - agen berikutnya.

### Penamaan
| Jenis | Folder | Final |
|---|---|---|
| Video panjang | `video6/` | `video6/build/final.mp4` |
| Shorts | `shorts/s4/` | `shorts/s4/build/final.mp4` |

### Standar karakter dan brand
- **Linda** (wanita 60-an) dan **Tom** (pria 60-an). Wajah dan pakaian konsisten dengan video4 dan video5.
- **Suara:** Kokoro `af_heart`, speed 0.95. Tidak boleh diganti tanpa izin pemilik.
- **Gaya:** sederhana, tenang, bisa dipercaya. Tidak ada sensasi palsu.

---

## 1. SOP Produser (Claude, sesi utama)

**Tujuan:** memastikan video yang tepat selesai tepat waktu tanpa kesalahan.

1. Setiap Senin: tarik statistik dari RSS gratis dan buat laporan mingguan untuk pemilik (views, video terbaik, pelajaran, rencana minggu ini).
2. Minta Riset dan SEO menyiapkan bahan → susun **CHECKLIST**:
   - topik + persaingan;
   - 2 judul + ide thumbnail;
   - risiko (monetisasi, akurasi, aturan YouTube);
   - biaya kredit;
   - format dan bedanya dengan video sebelumnya.
3. Tunggu **"oke"**. Tanpa "oke", produksi tidak dimulai.
4. Jalankan urutan Penulis → Riset (cek fakta) → Suara → Motion → Editor → QC.
5. Kalau QC GAGAL: kembalikan ke agen terkait, maksimal 2 putaran. Setelah itu laporkan ke pemilik.
6. Kirim ke pemilik: preview/frame contoh, judul, deskripsi, ringkasan QC. Tunggu **"ya"**.
7. Upload via vidIQ (maksimal 3 per hari, reset tengah malam Pacific) → cek status → commit + push.
8. Ingatkan pemilik: set label konten AI "Ya" di Studio.

---

## 2. SOP Riset

**Input:** permintaan topik, atau naskah untuk dicek fakta.
**Output:** `riset.md` di folder video.

### A. Mencari topik
1. Kumpulkan 10 pertanyaan nyata (komentar YouTube channel sejenis, "People also ask", forum yang bisa diakses).
2. Saring yang punya **tenggat, denda, atau kesalahan mahal** dan relevan untuk usia 50+ di AS.
3. Untuk tiap kandidat: `python3 -I tools/yts.py "kata kunci"` → catat 8 hasil teratas.
4. Nilai persaingannya:

| Level | Kriteria |
|---|---|
| RENDAH | video teratas <20rb views, atau semua video >2 tahun |
| SEDANG | 20rb–100rb views |
| TINGGI | ada video >100rb views dari ≤1 tahun terakhir |

   Tandai **JENUH** kalau ada ≥3 channel AI faceless dengan judul mirip.
5. Rekomendasikan 3 topik terbaik dengan alasan.

### B. Cek fakta
1. Tandai setiap angka, tanggal, aturan, dan nomor form di naskah.
2. Cocokkan dengan sumber resmi: ssa.gov, medicare.gov, cms.gov, irs.gov, healthcare.gov. Catat URL-nya.
3. Beri status per klaim: ✅ benar | ⚠️ perlu diubah kata-katanya | ❌ salah/tidak terverifikasi (harus dihapus).

**Dilarang:** memakai blog atau video lain sebagai sumber fakta utama.

---

## 3. SOP SEO

**Input:** topik yang disetujui; naskah final + meta.json.
**Output:** `seo.json`, `description.txt`.

1. **Judul:** buat 5 kandidat → buang yang mirip judul pesaing (cek dengan yts.py) → sisakan 2.
   - ≤60 karakter;
   - kata kunci di depan;
   - mengandung angka, tenggat, atau kesalahan;
   - isinya benar-benar dibahas di video.
2. **Thumbnail:**
   - maksimal 4 kata;
   - 1 karakter dengan ekspresi kuat;
   - 1 badge angka;
   - teks tidak menutupi wajah;
   - harus terbaca di ukuran HP.
3. **Deskripsi**, dengan urutan:
   1. hook 2 kalimat;
   2. chapters (mulai 0:00, minimal 3, dari meta.json);
   3. link video terkait;
   4. sumber resmi;
   5. disclaimer;
   6. kredit Pexels;
   7. "Narration uses an AI voice."
4. **Tags:** 10–15. categoryId 27.
5. **Shorts:**
   - judul + `#shorts`;
   - deskripsi 2–3 baris + link ke video panjang;
   - tentukan "Video terkait" yang ditautkan.

---

## 4. SOP Penulis Naskah

**Input:** checklist yang disetujui + `riset.md`.
**Output:** `script.json`, `notes.md`.

1. Tulis kerangka dulu (hook, poin, contoh, CTA) dan cocokkan dengan riset.
2. **Video panjang 8–10 menit** (±1300–1500 kata):
   - hook Linda/Tom ≤15 detik;
   - janji isi;
   - 3–5 poin dengan contoh angka;
   - kesalahan umum;
   - langkah aksi;
   - recap;
   - CTA ke video terkait.
3. **Shorts 30–50 detik** (80–120 kata):
   - hook ≤2 detik (angka atau kerugian);
   - 1 aturan;
   - 1 contoh;
   - penutup yang mengarah ke video panjang.
4. **Gaya bahasa:**
   - kalimat ≤18 kata;
   - satu ide per kalimat;
   - jargon dijelaskan;
   - kata "you" lebih sering daripada "people".
5. Setiap scene diberi tipe **A** (animasi) atau **F** (footage). Variasi minimal 1 scene F tiap 3–4 scene.
6. Di `notes.md`, catat kata yang perlu `say()` (singkatan, .gov, nomor form) dan angka untuk caption.
7. Serahkan ke **Riset** untuk cek fakta sebelum ke Suara.

**Dilarang:**
- menyalin kalimat pesaing;
- menjanjikan hasil;
- memberi nasihat pribadi ("you should buy...");
- memakai angka dengan status ❌.

---

## 5. SOP Studio Suara

**Input:** `script.json` final (lulus cek fakta).
**Output:** `narration.wav`, `meta.json`.

1. Salin `video5/tts.py`. Perbarui `say()` dan daftar R sesuai `notes.md`.
2. Pastikan model Kokoro ada di scratchpad. Kalau tidak ada, unduh dari rilis GitHub kokoro-onnx.
3. Parameter tetap: `af_heart`, 0.95. Jeda 0.3 detik antar kalimat, 0.15 detik setelah klausa. Lead-in 0.25 detik, tail 0.35 detik. Scene dibulatkan ke frame 30fps.
4. Uji kata sulit dalam klip pendek terpisah sebelum generate penuh.
5. Generate penuh, lalu cek:
   - durasi total sesuai target;
   - tidak ada klip kosong atau terpotong;
   - caption angka sudah berupa digit.
6. Laporkan durasi per scene dan kata yang masih janggal.

---

## 6. SOP Motion

**Input:** `script.json`, `meta.json`.
**Output:** `anim.html`, `build/seg_<id>.mp4` untuk semua scene A, dan grid preview.

1. Salin `video5/helpers.js` dan `video5/scenes_body.js`, lalu tulis SCN baru per scene A.
2. Animasi muncul tepat saat kalimatnya diucapkan (pakai start dan end dari meta.json).
3. Kanvas: 1920x1080 (video panjang). **Shorts: 1080x1920 vertikal penuh, tanpa letterbox.**
4. Area aman:
   - teks utama minimal 48px (Shorts 64px);
   - margin 80px;
   - caption tidak tertutup elemen.
5. `node preview.js` → grid xstack → periksa sendiri:
   - teks keluar box;
   - elemen bertumpuk;
   - typo.
6. Render dengan `node render_a.js` → ffmpeg → `build/seg_<id>.mp4`.
7. **Shorts, frame pertama (t=0) WAJIB penuh:** teks hook besar, angka kerugian, karakter berekspresi, dan caption sudah tampil tanpa animasi masuk. Pelajaran S4: frame pertama hanya karakter diam, sehingga 54,6% penonton langsung menggeser layar.
8. Serahkan ke Editor beserta path grid preview.

---

## 7. SOP Editor

**Input:** segmen animasi, `narration.wav`, `meta.json`, ide thumbnail.
**Output:** `build/final.mp4`, `thumbnail-<id>.jpg`, `broll/urls.txt`.

1. Pilih b-roll Pexels untuk scene F:
   - orang 50+;
   - suasana AS;
   - relevan dengan kalimat;
   - utamakan klip yang belum pernah dipakai.
2. Catat id | url | fotografer di `broll/urls.txt`.
3. `overlays.js` → `compose.py`: footage + panel + caption → concat → mux narasi.
4. Thumbnail dengan `thumb.js`: 1280x720, <2MB, sesuai brief SEO.
5. Cek dengan ffprobe:
   - durasi sesuai meta.json ±0.1 detik;
   - 30fps;
   - AAC;
   - resolusi benar.
6. Tonton cepat (sampel frame tiap 10 detik) untuk memeriksa transisi hitam, frame beku, dan audio terlambat.

**Dilarang:** upload. Upload hanya dilakukan produser.

---

## 8. SOP QC

**Input:** `final.mp4`, thumbnail, `script.json`, `riset.md`, `description.txt`.
**Output:** `qc.md` berisi LULUS / GAGAL.

Periksa 7 area. Setiap temuan ditulis lengkap dengan scene dan detiknya.

1. **Fakta:** setiap angka di caption cocok dengan riset ✅.
2. **Visual:** 1 frame per kalimat. Tidak boleh ada teks terpotong atau tertutup, typo, atau angka yang dieja di caption.
3. **Audio:**
   - mean −20…−14 dB;
   - tanpa clipping;
   - tanpa jeda >1.5 detik;
   - pengucapan benar.
4. **Hook Shorts:** cek frame 0. Kalau belum ada teks hook dan angka, hasilnya GAGAL.
5. **Teknis:**
   - resolusi benar;
   - 30fps;
   - panjang sesuai target (Shorts ≤60 detik).
6. **Metadata:**
   - judul sesuai isi;
   - chapters benar;
   - kredit lengkap;
   - disclaimer ada;
   - catatan suara AI ada;
   - link benar.
7. **Kebijakan:**
   - tidak terlihat seperti konten berulang (reused content);
   - tidak ada klaim menyesatkan;
   - aman untuk iklan.

**Aturan keputusan:**
- Satu temuan di Fakta atau Kebijakan = GAGAL.
- Temuan visual kecil boleh LULUS dengan catatan.

QC tidak mengedit dan tidak boleh meluluskan karena alasan waktu.

---

## 9. Target kerja mingguan
| Hari | Kegiatan |
|---|---|
| Senin | laporan mingguan + checklist minggu ini |
| Selasa–Kamis | 1 video panjang + 2–3 Shorts |
| Jumat–Sabtu | 1 video panjang + 2–3 Shorts |
| Minggu | cadangan / revisi |

Indikator yang dipantau:
- views 7 hari per video;
- rasio Shorts → video panjang;
- subscriber baru;
- CTR dan retensi (dari screenshot Studio pemilik).
