---
version: 1
slug: "src-views-homeview-vue"
primary_target: "src/views/HomeView.vue"
related_targets: ["src/components/NavbarComponent.vue","src/components/HeroSection.vue","src/components/FeaturedProjectsSection.vue","src/components/LearnSection.vue","src/components/TechMarquee.vue","src/components/AboutSection.vue","src/components/CollaborationSection.vue","src/components/FinalCtaSection.vue","src/components/FooterComponent.vue","src/components/BugReportButton.vue"]
---

# Surface Brief: SmartOneDev Beranda (`/`)

- **Scope:** Landing page Beranda (`frontend/src/views/HomeView.vue`) beserta seluruh komponennya (`NavbarComponent`, `HeroSection`, `TechMarquee`, `FeaturedProjectsSection`, `AboutSection`, `LearnSection`, `CollaborationSection`, `FinalCtaSection`, `FooterComponent`, `BugReportButton`).
- **Visitor Mode:** Persuade
- **Audience & Job:** Dual seimbang — (1) Mitra industri/DUDI, guru, dan calon siswa yang menilai mutu nyata jurusan RPL SMKS Antartika 1 Sidoarjo; (2) Siswa RPL aktif yang mencari proyek karya, guidebook belajar, kolaborasi GitHub, dan tracker lomba.
- **Primary Action:** Langsung mengeksplorasi Karya Siswa (`/karya` & `/project/:slug`) tepat dari layar pertama, didukung pintu cepat ke Learn Center (`/learn`) dan organisasi GitHub (`github.com/smartonesda`).
- **Real Proof & Constraints:** Logo resmi terang (`light-smartone.png`), data galeri dari `useProjectStore` (dengan 3 proyek kurasi fallback bila API offline), 2 guidebook nyata (`TypeScript Guidebook`, `HTML Guidebook`), tautan `/tracker` dan GitHub `smartonesda`. Tanpa angka klaim statis tak terverifikasi (`500+ siswa`, `120+ project`, `5K+ commits`, `15+ penghargaan`) dan tanpa simulasi CI/CD palsu. Rute lain (`/karya`, `/learn`, `/tracker`, `/dashboard`) tetap fungsional dan terjaga kontrasnya sampai giliran redesign tahap berikutnya.
- **Critique Reference:** `.impeccable/mocks/decision/swiss-release-index.png` (code-led build; chosen decision comp rides at finish review as critique reference).
- **Memorable Moment:** Tabel **Indeks Rilis Karya** interaktif langsung di layar pertama dengan filter disiplin instan (`Semua`, `Web App`, `Mobile`, `IoT`) dan baris spesifikasi yang membuka pratinjau teknis proyek secara halus dengan satu klik.

## Direction contract

THESIS: Beranda SmartOneDev adalah Indeks Rilis Rekayasa Perangkat Lunak hidup milik siswa RPL SMKS Antartika 1 Sidoarjo — menolak keras template dark-mode neon-glow maupun brosur sekolah/PPDB berkartu seragam, dan membuktikan kualitas lewat karya serta guidebook nyata di layar pertama.

OWN-WORLD: Kertas galeri putih murni (`#FFFFFF`) berselang kertas arsitektural sejuk (`#F5F6F8`) dan satu pita kontras tinta karbon (`#0E1116`), dipisahkan semata oleh garis struktural `1px` tajam (`#0E1116` / `#D8DDE6`) dan sudut `0–2px` tanpa bayangan kabur, tanpa teks gradasi, dan tanpa *pill badge* mengambang; tipografi Archivo (display industrial ketat) + Hanken Grotesk (tubuh teks) + JetBrains Mono (indeks & metadata teknis), dengan Signal Vermilion (`#E11D2E`) bedah hanya untuk penanda aktif, aksi utama, dan logo, serta Deep Teal (`#0F766E`) untuk status *open collab*.

STORY: Pengunjung dalam tiga detik paham bahwa SmartOneDev adalah rumah karya & kode siswa RPL SMKS Antartika 1 Sidoarjo, langsung memercayainya karena melihat spesifikasi proyek dan guidebook nyata (bukan slogan kosong), lalu mengklik proyek ke `/project/:slug`, membuka `/karya`, membaca guidebook di `/learn`, atau langsung menuju `github.com/smartonesda`.

FIRST VIEWPORT: Bar navigasi putih bergaris bawah `1px` (emblem transparan `smartone-mark.png` + `SmartOneDev` + `RPL — SMKS ANTARTIKA 1 SIDOARJO` kiri; tautan datar `Karya`, `Learn Center`, `Tracker Lomba`, `Kolaborasi` tengah-kanan; tombol garis karbon `GitHub ↗` kanan). Di bawahnya, **Split Architectural Stage** 12 kolom yang pas utuh pada layar laptop `1366×768` maupun desktop `1440×900`: kiri (6 kolom) menampilkan display `H1` Archivo 900 `Bangun Kode, Rilis [Karya Nyata] Siswa RPL.` dengan blok sorotan vermilion `#D6192A`, deskripsi ringkas, aksi langsung (`Jelajahi Karya →`, `Mulai Belajar`, `Tracker Lomba ↗`), dan strip indeks live 3 kolom (`Disiplin RPL 04`, `Guidebook 02`, `Repositori Open`); kanan (6 kolom) menampilkan **Panggung Arsitektur Ekosistem RPL (`#0E1116`)** berbingkai aksen geometris merah `#D6192A` dengan 3 tab interaktif (`01 SmartOneDev.ts` dengan rute portal yang dapat diklik langsung, `02 Disiplin RPL`, dan `03 Alur Git`), sedangkan proyek siswa (*Indeks Rilis Karya Siswa*) berdiri bersih pada section tersendiri tepat di bawah Hero (`FeaturedProjectsSection.vue`).

FORM: Swiss Typographic Release Index, position 4 of 7 grounded candidates, seed:befda7af2458e6de.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
