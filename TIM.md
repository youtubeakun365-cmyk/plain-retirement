# Tim AI Plain Retirement

Produser (Claude, sesi utama) mengoordinasikan tim dan menjadi satu-satunya yang berbicara dengan pemilik dan meng-upload video.

| Agen | Tugas | Output |
|---|---|---|
| riset | topik, persaingan, cek fakta | laporan topik + sumber |
| seo | judul, thumbnail, deskripsi, tags | description.txt, seo.json |
| penulis | naskah | script.json, notes.md |
| suara | narasi Kokoro af_heart 0.95 | narration.wav, meta.json |
| motion | animasi SVG + render | build/seg_*.mp4 |
| editor | b-roll, gabung, thumbnail | final mp4, thumbnail |
| qc | pemeriksaan akhir | LULUS / GAGAL |

## Alur per video
1. riset + seo → produser mengirim CHECKLIST ke pemilik → tunggu **"oke"**
2. penulis → riset (cek fakta naskah)
3. suara → motion → editor
4. qc → kalau GAGAL, kembali ke agen terkait
5. produser mengirim preview + laporan QC → tunggu **"ya"** → upload via vidIQ → commit + push ke GitHub

## Aturan tetap
- Tidak publish tanpa "ya". Risiko dilaporkan SEBELUM produksi.
- Kredit vidIQ: sebutkan biaya sebelum memakainya.
- Jadwal: 2 video panjang (8–10 menit) + 5 Shorts per minggu, laporan setiap Senin.

SOP lengkap per peran: lihat SOP.md.
