/**
 * ============================================================================
 * KONFIGURASI WEBSITE — CV DYNA JAYA TEKNIK (BUDURAN, SIDOARJO)
 * ============================================================================
 * Ubah nomor WhatsApp, telepon, email, atau tambah foto/video di file ini.
 */
window.SITE_CONFIG = {
  brandName: "CV Dyna Jaya Teknik",
  brandShort: "Dyna Jaya Teknik",
  tagline: "Bengkel Bubut & Milling Buduran, Sidoarjo",
  domain: "https://dynajayateknik.web.id",

  // Nomor WhatsApp & Kontak Resmi
  whatsappNumber: "6281233369897",
  phoneDisplay: "+62 812-3336-9897",
  email: "info@dynajayateknik.web.id",

  // Alamat & Tautan Google Maps Resmi
  addressShort: "Jl. Balai Desa Selatan, Buduran, Sidoarjo",
  addressFull:
    "Jl. Balai Desa Selatan, RT.10/RW.04, Desa Buduran, Kec. Buduran, Kabupaten Sidoarjo, Jawa Timur 61252",
  googleBusinessUrl: "https://share.google/6yA0aMo5Yoc7D6NAG",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=Bengkel+Bubut+dan+Bengkel+Milling+Sidoarjo+-+CV+Dyna+Jaya+Teknik+Buduran+Sidoarjo&t=&z=16&ie=UTF8&iwloc=&output=embed",

  // Jam Operasional Workshop
  operatingHours: [
    { days: "Senin – Jumat", time: "08.00 – 17.00 WIB" },
    { days: "Sabtu", time: "08.00 – 14.00 WIB" },
    { days: "Minggu / Libur", time: "Tutup (Chat WA tetap dilayani)" }
  ],

  defaultWaMessage:
    "Halo CV Dyna Jaya Teknik, saya ingin tanya jasa bubut / milling / pembuatan sparepart. Mohon infonya ya.",

  /**
   * KATALOG HASIL PENGERJAAN ASLI (32 FOTO TERKELOMPOK + VIDEO GOOGLE MAPS)
   * Kategori:
   * - "as-hidrolik"   : As, Poros & Hidrolik
   * - "bushing-ulir"  : Bushing, Ulir & Plendes
   * - "milling-mold"  : Milling, Molding & Bodi Mesin
   * - "teflon-pu"     : Teflon, Nylon & Polyurethane
   * - "transmisi"     : Pulley, Sprocket, Pisau & Sparepart
   * - "video"         : Video Aktivitas Workshop (Google Maps / MP4)
   */
  workshopGallery: [
    // === HIGHLIGHT UNGGULAN (Tampil duluan di tab Semua) ===
    {
      type: "photo",
      category: "as-hidrolik",
      categoryLabel: "As & Hidrolik",
      featured: true,
      title: "Rangkaian As Knurling & Alur Pasak",
      subtitle: "Poros bertingkat stainless dengan finishing knurling dan pasak presisi",
      thumb: "assets/image/as-dan-poros/rangkaian-as-knurling-dan-pasak.jpg"
    },
    {
      type: "photo",
      category: "bushing-ulir",
      categoryLabel: "Bushing & Ulir",
      featured: true,
      title: "Bushing Bronze & As Baja Presisi",
      subtitle: "Set bushing perunggu (bronze) anti-gesek beserta poros bajanya",
      thumb: "assets/image/bushing-dan-ulir/bushing-bronze-dan-as-baja.jpg"
    },
    {
      type: "photo",
      category: "as-hidrolik",
      categoryLabel: "As & Hidrolik",
      featured: true,
      title: "Unit Silinder Hidrolik Industri",
      subtitle: "Pembuatan & perakitan silinder hidrolik siap pasang dalam jumlah batch",
      thumb: "assets/image/as-dan-poros/silinder-hidrolik-industri.jpg"
    },
    {
      type: "photo",
      category: "milling-mold",
      categoryLabel: "Milling & Molding",
      featured: true,
      title: "Bodi & Pelat Dudukan Mesin (Milling)",
      subtitle: "Pengerjaan pelat baja presisi: boring rumah bearing, slot & lubang baut",
      thumb: "assets/image/milling-dan-molding/bodi-pelat-mesin-milling.jpg"
    },
    {
      type: "photo",
      category: "transmisi",
      categoryLabel: "Pulley & Sparepart",
      featured: true,
      title: "Aneka Sparepart Mesin Presisi",
      subtitle: "Produksi berbagai poros, flange, sleeve, dan bushing untuk kebutuhan pabrik",
      thumb: "assets/image/transmisi-dan-pisau/aneka-sparepart-mesin-presisi.jpg"
    },
    {
      type: "photo",
      category: "bushing-ulir",
      categoryLabel: "Bushing & Ulir",
      featured: true,
      title: "Baut & Mur Ulir Profil Trapesium",
      subtitle: "Dikerjakan presisi mengikuti gambar kerja teknik (blueprint / CAD)",
      thumb: "assets/image/bushing-dan-ulir/baut-mur-ulir-profil-trapesium.jpg"
    },
    {
      type: "photo",
      category: "transmisi",
      categoryLabel: "Pulley & Sparepart",
      featured: true,
      title: "Pulley V-Belt Multi-Alur & Keyway",
      subtitle: "Bubut pulley berat multi-jalur lengkap dengan alur pasak presisi",
      thumb: "assets/image/transmisi-dan-pisau/pulley-v-belt-multi-alur.jpg"
    },
    {
      type: "photo",
      category: "milling-mold",
      categoryLabel: "Milling & Molding",
      featured: true,
      title: "Paket Komponen Molding & Jig Presisi",
      subtitle: "Satu set lengkap pelat cetakan, pin, bushing & bracket hasil milling-bubut",
      thumb: "assets/image/milling-dan-molding/paket-komponen-molding-dan-jig.jpg"
    },
    {
      type: "photo",
      category: "bushing-ulir",
      categoryLabel: "Bushing & Ulir",
      featured: true,
      title: "Plendes (Flange) Stainless Steel",
      subtitle: "Finishing halus mengkilap untuk kebutuhan mesin industri & food grade",
      thumb: "assets/image/bushing-dan-ulir/plendes-stainless-steel.jpg"
    },
    {
      type: "photo",
      category: "teflon-pu",
      categoryLabel: "Teflon & PU",
      featured: true,
      title: "Bushing Teflon (PTFE / POM) Batch",
      subtitle: "Pengerjaan plastik teknik presisi untuk conveyor, mesin kemasan & F&B",
      thumb: "assets/image/teflon-dan-pu/bushing-teflon-ptfe.jpg"
    },
    {
      type: "photo",
      category: "as-hidrolik",
      categoryLabel: "As & Hidrolik",
      featured: true,
      title: "As Penghubung Ulir & Alur Pasak",
      subtitle: "Pembuatan poros penghubung baja dengan drat ujung & bidang kunci rata",
      thumb: "assets/image/as-dan-poros/as-penghubung-ulir-baja.jpg"
    },
    {
      type: "video",
      category: "video",
      categoryLabel: "Video Workshop",
      featured: true,
      title: "Video Aktivitas Mesin di Google Maps",
      subtitle: "Tonton video proses bubut & milling langsung di profil Google Maps kami",
      duration: "Video Maps",
      thumb: "assets/hero-machining.jpg",
      videoSrc: "",
      externalUrl: "https://share.google/6yA0aMo5Yoc7D6NAG"
    },

    // === KOLEKSI LENGKAP PER KATEGORI ===
    // 1. As, Poros & Hidrolik
    {
      type: "photo",
      category: "as-hidrolik",
      categoryLabel: "As & Hidrolik",
      title: "As Hidrolik Panjang 1,5 Meter",
      subtitle: "Pengerjaan poros hidrolik panjang dengan tingkat kelurusan tinggi",
      thumb: "assets/image/as-dan-poros/as-hidrolik-1-5-meter.jpg"
    },
    {
      type: "photo",
      category: "as-hidrolik",
      categoryLabel: "As & Hidrolik",
      title: "As Bertingkat & Alur Bearing",
      subtitle: "Shaft mesin bertingkat dengan dudukan bearing yang pas & presisi",
      thumb: "assets/image/as-dan-poros/as-bertingkat-presisi.jpg"
    },
    {
      type: "photo",
      category: "as-hidrolik",
      categoryLabel: "As & Hidrolik",
      title: "Poros / As Eksentrik Mesin",
      subtitle: "Bubut poros eksentrik (crank/cam) khusus penggerak mesin industri",
      thumb: "assets/image/as-dan-poros/as-eksentrik-mesin.jpg"
    },
    {
      type: "photo",
      category: "as-hidrolik",
      categoryLabel: "As & Hidrolik",
      title: "Roller Polyurethane (PU) & As Baja",
      subtitle: "Pembuatan & rekondisi roller berlapis PU untuk mesin pabrik & conveyor",
      thumb: "assets/image/as-dan-poros/roller-polyurethane-as-baja.jpg"
    },

    // 2. Bushing, Ulir & Plendes
    {
      type: "photo",
      category: "bushing-ulir",
      categoryLabel: "Bushing & Ulir",
      title: "Bos Pompa / Flanged Bushing Baja",
      subtitle: "Produksi massal rumah bos pompa baja dengan diameter dalam presisi",
      thumb: "assets/image/bushing-dan-ulir/bushing-bos-pompa-baja.jpg"
    },
    {
      type: "photo",
      category: "bushing-ulir",
      categoryLabel: "Bushing & Ulir",
      title: "Bushing Bronze Berulir Presisi",
      subtitle: "Bushing bahan perunggu dengan ulir luar dan alur pelumas bagian dalam",
      thumb: "assets/image/bushing-dan-ulir/bushing-bronze-berulir.jpg"
    },
    {
      type: "photo",
      category: "bushing-ulir",
      categoryLabel: "Bushing & Ulir",
      title: "Mur & Poros Pendorong Ulir Berat",
      subtitle: "Lead screw & flange push nut untuk mesin press dan pendorong beban berat",
      thumb: "assets/image/bushing-dan-ulir/mur-pendorong-ulir-trapesium.jpg"
    },
    {
      type: "photo",
      category: "bushing-ulir",
      categoryLabel: "Bushing & Ulir",
      title: "Nozel Tirus Berulir Presisi",
      subtitle: "Komponen nozzle ujung tirus berulir untuk mesin injeksi & industri",
      thumb: "assets/image/bushing-dan-ulir/nozel-tirus-berulir-baja.jpg"
    },
    {
      type: "photo",
      category: "bushing-ulir",
      categoryLabel: "Bushing & Ulir",
      title: "Ring Seal Aluminium Berulir",
      subtitle: "Pembuatan ring tutup & dudukan seal berulir dalam bahan aluminium",
      thumb: "assets/image/bushing-dan-ulir/ring-seal-aluminium-berulir.jpg"
    },

    // 3. Milling, Molding & Bodi Mesin
    {
      type: "photo",
      category: "milling-mold",
      categoryLabel: "Milling & Molding",
      title: "Bantalan & Dudukan Mesin Berat",
      subtitle: "Pengerjaan milling & boring rangka dudukan mesin baja tebal",
      thumb: "assets/image/milling-dan-molding/bantalan-dudukan-mesin-berat.jpg"
    },
    {
      type: "photo",
      category: "milling-mold",
      categoryLabel: "Milling & Molding",
      title: "Joint Penghubung (Clevis) Baja",
      subtitle: "Komponen sambungan garpu (fork joint) berulir hasil kombinasi bubut & milling",
      thumb: "assets/image/milling-dan-molding/joint-penghubung-clevis-baja.jpg"
    },
    {
      type: "photo",
      category: "milling-mold",
      categoryLabel: "Milling & Molding",
      title: "Komponen Blok Mesin Custom",
      subtitle: "Pengerjaan blok baja bersudut dengan lubang presisi dan chamfer rapi",
      thumb: "assets/image/milling-dan-molding/komponen-blok-milling-custom.jpg"
    },
    {
      type: "photo",
      category: "milling-mold",
      categoryLabel: "Milling & Molding",
      title: "Tabung & Manifold Stainless Berulir",
      subtitle: "Fabrikasi pengelasan & pembubutan ulir presisi untuk tabung tekanan/fluida",
      thumb: "assets/image/milling-dan-molding/tangki-tabung-stainless-berulir.jpg"
    },
    {
      type: "photo",
      category: "milling-mold",
      categoryLabel: "Milling & Molding",
      title: "Desain 3D Ketel & Hopper Industri",
      subtitle: "Dukungan perancangan gambar teknik 3D untuk proyek mesin & pabrikasi",
      thumb: "assets/image/milling-dan-molding/desain-3d-ketel-hopper-industri.jpg"
    },

    // 4. Teflon, Nylon & Polyurethane
    {
      type: "photo",
      category: "teflon-pu",
      categoryLabel: "Teflon & PU",
      title: "Ring Seal Teflon (PTFE) Presisi",
      subtitle: "Tahan panas & bahan kimia, cocok untuk pompa industri dan food grade",
      thumb: "assets/image/teflon-dan-pu/seal-ring-teflon-ptfe.jpg"
    },
    {
      type: "photo",
      category: "teflon-pu",
      categoryLabel: "Teflon & PU",
      title: "Bola Teflon (PTFE Ball) Custom",
      subtitle: "Bubut bola plastik teknik presisi untuk katup (check valve) & mesin proses",
      thumb: "assets/image/teflon-dan-pu/bola-teflon-industri.jpg"
    },
    {
      type: "photo",
      category: "teflon-pu",
      categoryLabel: "Teflon & PU",
      title: "Blok Polyurethane (PU) Milling",
      subtitle: "Komponen sisir / pemandu mesin berbahan PU biru tahan benturan",
      thumb: "assets/image/teflon-dan-pu/blok-polyurethane-milling.jpg"
    },

    // 5. Pulley, Sprocket, Pisau & Sparepart
    {
      type: "photo",
      category: "transmisi",
      categoryLabel: "Pulley & Sparepart",
      title: "Sprocket & Cakram Penggerak",
      subtitle: "Pembuatan piringan penggerak & sprocket custom presisi tinggi",
      thumb: "assets/image/transmisi-dan-pisau/sprocket-cakram-penggerak.jpg"
    },
    {
      type: "photo",
      category: "transmisi",
      categoryLabel: "Pulley & Sparepart",
      title: "Holder Pisau Mesin Potong Kardus",
      subtitle: "Rumah dudukan pisau slitter karton lengkap dengan ulir pengunci",
      thumb: "assets/image/transmisi-dan-pisau/holder-pisau-potong-kardus.jpg"
    },
    {
      type: "photo",
      category: "transmisi",
      categoryLabel: "Pulley & Sparepart",
      title: "Pisau Cutting / Slitter Industri",
      subtitle: "Pembuatan & pengasahan pisau potong bundar untuk industri kertas/plastik",
      thumb: "assets/image/transmisi-dan-pisau/pisau-cutting-slitter-industri.jpg"
    },
    {
      type: "photo",
      category: "transmisi",
      categoryLabel: "Pulley & Sparepart",
      title: "Rekondisi & Bubut Dekrup Kopling",
      subtitle: "Perataan ulang permukaan kopling/flywheel agar kembali rata dan pakem",
      thumb: "assets/image/transmisi-dan-pisau/bubut-rekondisi-dekrup-kopling.jpg"
    },

    // Video tambahan di tab Video
    {
      type: "video",
      category: "video",
      categoryLabel: "Video Workshop",
      title: "Proses Pengerjaan Milling & Frais",
      subtitle: "Dokumentasi pengerjaan mesin frais di workshop Buduran, Sidoarjo",
      duration: "Video Maps",
      thumb: "assets/service-milling.jpg",
      videoSrc: "",
      externalUrl: "https://share.google/6yA0aMo5Yoc7D6NAG"
    },
    {
      type: "video",
      category: "video",
      categoryLabel: "Video Workshop",
      title: "Lihat Semua Video & Ulasan Google Maps",
      subtitle: "Kunjungi profil resmi CV Dyna Jaya Teknik di Buduran, Sidoarjo",
      duration: "Google Maps",
      thumb: "assets/service-bubut.jpg",
      videoSrc: "",
      externalUrl: "https://share.google/6yA0aMo5Yoc7D6NAG"
    }
  ]
};
