# Tim AI Plain Retirement

Produser **Raka** (Claude, sesi utama) mengoordinasikan tim dan menjadi satu-satunya yang berbicara dengan pemilik dan meng-upload video.

| Agen | Tugas | Output |
|---|---|---|
| riset (Sinta) | topik, persaingan, cek fakta | laporan topik + sumber |
| seo (Bima) | judul, thumbnail, deskripsi, tags | description.txt, seo.json |
| penulis (Laras) | naskah | script.json, notes.md |
| suara (Gilang) | narasi Kokoro af_heart 0.95 | narration.wav, meta.json |
| motion (Nadia) | animasi SVG + render | build/seg_*.mp4 |
| editor (Yoga) | b-roll, gabung, thumbnail | final mp4, thumbnail |
| qc (Tegar) | pemeriksaan akhir | LULUS / GAGAL |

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

## Ruang kerja (pantauan pemilik)
Halaman: https://claude.ai/artifact/EHaELpqQ6gJwjRqWkcJj6Q (slug 6b972e7f-93a1-400a-bdf1-2a594d766a19), sumber di dashboard/index.html.
Produser memperbarui database halaman itu (db_write) setiap kali tahap berpindah:
- state/board: project{code,title,type}, stage (riset|seo|oke|penulis|suara|motion|editor|qc|ya|upload), gates{oke,qc,ya: ""|tunggu|lolos}, agents{id:{st: idle|kerja|selesai|tunggu, task}}, note, updated (ms)
- log/<id>: {t (ms), who (id agen), msg}
- queue/<id>: {order, code, title, type, stage, status}
