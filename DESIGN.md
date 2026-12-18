# BIRTHFLIX: Private Screening Design System

## Concept Card
- **Idea:** BIRTHFLIX adalah ruang pemutaran perdana pribadi (Private Screening) bernuansa bioskop Netflix, di mana 12 kenangan ulang tahun diputar seperti serial terbatas dengan timecode berjalan dan panggung lilin interaktif.
- **Metaphor:** Ruang proyeksi bioskop modern dan beranda aplikasi Netflix (tirai gelap, sorotan layar lebar, pita film poster, dan daftar kredit akhir).
- **Signature:** Billboard proyeksi otomatis dengan live timecode + panggung 5 lilin interaktif yang meredupkan cahaya hangat ruangan setiap kali lilin ditiup, plus ekspansi poster ke layar Cinema Player.
- **Emotion:** 3 detik pertama terasa intim, teatrikal, dan personal seperti lampu bioskop yang meredup sebelum film tentang dirimu dimulai.
- **Motion verb:** Shutter-cut dan reel-advance (bukaan tegas `expo.out`, guliran mulus, dan letter-roll presisi pada tombol utama).
- **Screenshot:** Frame hero billboard dengan tipografi display Syne berskala besar, timecode merah aktif, dan deretan poster potret di bawahnya.

## Stack
- **Static HTML/CSS/JS** (`index.html`) + **GSAP 3 + ScrollTrigger + Lenis** (via CDN `defer` dengan fallback native jika offline). Dipilih untuk mempertahankan arsitektur static zero-build proyek agar instan dibuka lokal maupun di-deploy ke Vercel.

## Palette
| Role | Hex | Usage |
|---|---|---|
| `ground` | `#050505` | Latar utama ruang proyeksi bioskop |
| `surface` | `#111113` | Kartu, composer guestbook, panel modal |
| `surface-elevated` | `#1d1d21` | Permukaan kontrol sekunder dan hover |
| `ink` | `#f5f5f7` | Teks utama dan heading |
| `muted` | `#a1a1aa` | Teks sekunder, metadata, caption (lolos WCAG AA di atas `#050505` dan `#111113`) |
| `line` | `rgba(255, 255, 255, 0.12)` | Garis pemisah tipis antar elemen |
| `accent` | `#e50914` | Netflix Red: brand mark, CTA utama, indikator aktif, titik timecode |

## Typography
- **Display:** `Syne` (700, 800) untuk judul hero (`clamp(40px, 6.4vw, 88px)`, tracking `-0.04em`, leading `0.95`), heading section, dan wordmark akhir.
- **Body & UI:** `Plus Jakarta Sans` (400, 500, 600, 700) untuk paragraf (`16px`, leading `1.55`), navigasi (`14px`), dan caption (`13px`).
- **Numerals:** `font-variant-numeric: tabular-nums` pada timecode, countdown, dan peringkat Top 5.

## Shape & Motion
- **Radius:** Tombol aksi `10px`, kartu poster `12px`, panel fitur `18px`, chip/pill `999px`, tombol ikon `50%`. Tidak ada sudut kotak tajam.
- **Micro-interactions:** Letter-roll pada CTA utama, underline draw merah pada link navbar, scale-inside-clip + drawer aksi pada kartu poster, dynamic light dimming pada panggung lilin.
- **Idle motion:** Live timecode berjalan di billboard + Ken Burns halus pada slide aktif (dapat dijeda lewat tombol pause dan berhenti otomatis pada `prefers-reduced-motion: reduce`).
- **Dials:** `ENERGY 3 / RHYTHM 3 / MOTION 2`.

## Section Rhythm
1. **Intro Aperture + Profile Gate:** Tirai pembuka -> 3 kartu pass pemutaran.
2. **Hero Billboard:** Layar penuh asimetris dengan trailer otomatis 4 babak, timecode, kontrol jeda/audio.
3. **Genre Ribbon:** Filter kategori pill + tombol konfeti.
4. **Momen Spesial Pilihan:** Rail poster potret 2:3 dengan hover-expand drawer.
5. **Top 5 Hari Ini:** Angka stroke raksasa + poster potret.
6. **Sorotan Sutradara:** Spread editorial asimetris 2 babak (`16:9` still + catatan sutradara).
7. **Karena Kamu Luar Biasa:** Strip layar lebar `16:9` (kontras ritme dari rail potret).
8. **Season Baru & Panggung Tiup Lilin:** Countdown tabular + panggung 5 lilin dengan cahaya ruangan dinamis.
9. **Ulasan & Doa:** Sticky composer + aliran ulasan Firestore real-time.
10. **End Credits Footer:** Komposisi kredit film dengan tipografi display besar.
