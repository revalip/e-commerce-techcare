/**
 * ============================================================================
 * TECHCARE DATA STORE (CERTIFIED PRE-OWNED IT HARDWARE & IT SERVICES)
 * Semua produk merupakan perangkat IT Second Berkualitas (< Rp 10.000.000)
 * yang telah melalui 30+ titik Quality Control oleh teknisi TECHCARE.
 * ============================================================================
 */

// Certified pre-owned IT hardware catalog (< Rp 10.000.000)
export const mockProducts = [
  {
    id: 1,
    brand: 'LENOVO THINKPAD',
    nama: 'Lenovo ThinkPad X1 Carbon Gen 9',
    slug: 'lenovo-thinkpad-x1-carbon-gen-9',
    tagline: 'ULTRABOOK BISNIS CARBON • GRADE A+',
    kondisi: 'Grade A+ • Mulus 97%',
    garansi: 'Garansi Toko 60 Hari',
    qcSummary: 'Lulus 32 Titik QC • Battery Health 91% • Thermal Repasted',
    harga: 7850000,
    hargaCoret: 9500000,
    diskonPersen: 17,
    stok: 5,
    beratGram: 1850,
    koleksi: 'Laptop Second',
    koleksiSlug: 'laptop-second',
    gambar: [
      '/assets/products/thinkpad-x1-carbon-front.png',
      '/assets/products/thinkpad-x1-carbon-side.png'
    ],
    varianWarna: [
      { nama: 'Carbon Matte Black', hex: '#1c1c1e' }
    ],
    specOptions: {
      ram: [
        { label: 'RAM 8GB', priceDelta: 0 },
        { label: 'RAM 16GB', priceDelta: 550000 },
        { label: 'RAM 32GB', priceDelta: 1150000 }
      ],
      ssd: [
        { label: 'SSD 256GB NVMe', priceDelta: 0 },
        { label: 'SSD 512GB NVMe', priceDelta: 350000 },
        { label: 'SSD 1TB NVMe', priceDelta: 750000 }
      ]
    },
    specRangeLabel: 'RAM 8-32GB • SSD 256GB-1TB',
    deskripsi: 'Laptop bisnis bekas korporat dengan bodi carbon fiber ringan (1,13 kg). Sudah melalui pembersihan kipas, penggantian thermal paste baru oleh teknisi TechCare, dan pengecekan layar menyeluruh.',
    fitur: [
      'Intel Core i5-1145G7 vPro (4 Core / 8 Thread, Turbo 4.4GHz)',
      'Layar 14" FHD+ (1920x1200) IPS Anti-Glare 16:10, 400 nits',
      'Kondisi fisik Grade A+ (97% mulus), engsel kokoh & keyboard backlit responsif',
      'Dual Thunderbolt 4, HDMI 2.0, USB-A, Fingerprint Sensor',
      'Free instalasi Windows 11 Pro Original & software produktivitas',
      'Termasuk charger USB-C 65W original & garansi toko 60 hari'
    ],
    isBestseller: true,
    rating: 4.9,
    ulasan: 128
  },
  {
    id: 2,
    brand: 'APPLE',
    nama: 'MacBook Air M1 (2020) 13"',
    slug: 'macbook-air-m1-2020-second',
    tagline: 'APPLE SILICON FANLESS • GRADE A+',
    kondisi: 'Grade A+ • Mulus 96%',
    garansi: 'Garansi Toko 60 Hari',
    qcSummary: 'Lulus 32 Titik QC • Battery Cycle 142 (BH 92%) • TrueTone Aktif',
    harga: 8250000,
    hargaCoret: 9900000,
    diskonPersen: 17,
    stok: 4,
    beratGram: 1950,
    koleksi: 'Laptop Second',
    koleksiSlug: 'laptop-second',
    gambar: [
      '/assets/products/macbook-air-space-gray.png',
      '/assets/products/macbook-air-silver.png',
      '/assets/products/macbook-air-gold.png',
      '/assets/products/macbook-air-space-gray.jpg',
      '/assets/products/macbook-air-silver.jpg',
      '/assets/products/macbook-air-gold.jpg',
      '/assets/products/macbook-air-space-gray-open.jpg',
      '/assets/products/macbook-air-silver-open.jpg',
      '/assets/products/macbook-air-gold-open.jpg'
    ],
    varianWarna: [
      {
        nama: 'Space Gray',
        hex: '#4a4a4e',
        gambar: '/assets/products/macbook-air-space-gray.png',
        gallery: [
          '/assets/products/macbook-air-space-gray.png',
          '/assets/products/macbook-air-space-gray.jpg',
          '/assets/products/macbook-air-space-gray-open.jpg'
        ]
      },
      {
        nama: 'Silver',
        hex: '#d4d4d8',
        gambar: '/assets/products/macbook-air-silver.png',
        gallery: [
          '/assets/products/macbook-air-silver.png',
          '/assets/products/macbook-air-silver.jpg',
          '/assets/products/macbook-air-silver-open.jpg'
        ]
      },
      {
        nama: 'Gold',
        hex: '#e8d3c5',
        gambar: '/assets/products/macbook-air-gold.png',
        gallery: [
          '/assets/products/macbook-air-gold.png',
          '/assets/products/macbook-air-gold.jpg',
          '/assets/products/macbook-air-gold-open.jpg'
        ]
      }
    ],
    specOptions: {
      ram: [
        { label: 'RAM 8GB Unified', priceDelta: 0 },
        { label: 'RAM 16GB Unified', priceDelta: 1100000 }
      ],
      ssd: [
        { label: 'SSD 256GB', priceDelta: 0 },
        { label: 'SSD 512GB', priceDelta: 550000 }
      ]
    },
    specRangeLabel: 'RAM 8-16GB • SSD 256-512GB',
    deskripsi: 'MacBook Air M1 second pilihan tepat untuk mahasiswa, programmer, dan kreator. Baterai tahan hingga 12 jam pemakaian nyata, hening tanpa kipas, dan telah lolos pengecekan iCloud Clean serta MDM Free oleh teknisi TechCare.',
    fitur: [
      'Chip Apple M1 (8-Core CPU, 7-Core GPU, 16-Core Neural Engine)',
      'Layar 13.3" Retina Display P3 Wide Color dengan True Tone aktif',
      'Dijamin Clean iCloud, Bebas MDM, & Touch ID normal 100%',
      'Battery Cycle rendah (<180 CC) dengan Battery Health di atas 90%',
      'Gratis konsultasi migrasi data & setup aplikasi di workshop TECHCARE',
      'Kelengkapan: Unit, Charger 30W USB-C, & Garansi Toko 60 Hari'
    ],
    isBestseller: true,
    rating: 5.0,
    ulasan: 164
  },
  {
    id: 3,
    brand: 'ASUS',
    nama: 'ASUS ZenBook 14 OLED UX3402',
    slug: 'asus-zenbook-14-oled-ux3402',
    tagline: '2.8K OLED ULTRABOOK • GRADE A',
    kondisi: 'Grade A • Mulus 95%',
    garansi: 'Garansi Toko 60 Hari',
    qcSummary: 'Lulus 32 Titik QC • Layar OLED Bebas Burn-In • Repasta Baru',
    harga: 7450000,
    hargaCoret: 8950000,
    diskonPersen: 17,
    stok: 6,
    beratGram: 1900,
    koleksi: 'Laptop Second',
    koleksiSlug: 'laptop-second',
    gambar: [
      '/assets/products/asus-zenbook-14-oled.png',
      '/assets/products/asus-zenbook-14-ponder-blue.png',
      '/assets/products/asus-zenbook-14-aqua-celadon-lid.png',
      '/assets/products/asus-zenbook-14-ponder-blue-lid.png',
      '/assets/products/asus-zenbook-14-aqua-celadon-side.png',
      '/assets/products/asus-zenbook-14-ponder-blue-side.png'
    ],
    varianWarna: [
      {
        nama: 'Aqua Celadon Silver',
        hex: '#cbd5e1',
        gambar: '/assets/products/asus-zenbook-14-aqua-celadon.png',
        gallery: [
          '/assets/products/asus-zenbook-14-aqua-celadon.png',
          '/assets/products/asus-zenbook-14-aqua-celadon-lid.png',
          '/assets/products/asus-zenbook-14-aqua-celadon-side.png'
        ]
      },
      {
        nama: 'Ponder Blue',
        hex: '#283446',
        gambar: '/assets/products/asus-zenbook-14-ponder-blue.png',
        gallery: [
          '/assets/products/asus-zenbook-14-ponder-blue.png',
          '/assets/products/asus-zenbook-14-ponder-blue-lid.png',
          '/assets/products/asus-zenbook-14-ponder-blue-side.png'
        ]
      }
    ],
    specOptions: {
      ram: [
        { label: 'RAM 8GB LPDDR5', priceDelta: 0 },
        { label: 'RAM 16GB LPDDR5', priceDelta: 750000 }
      ],
      ssd: [
        { label: 'SSD 512GB NVMe', priceDelta: 0 },
        { label: 'SSD 1TB NVMe', priceDelta: 550000 }
      ]
    },
    specRangeLabel: 'RAM 8-16GB • SSD 512GB-1TB',
    deskripsi: 'Ultrabook tipis layar 2.8K OLED 90Hz dengan akurasi warna Pantone Validated 100% DCI-P3 — cocok untuk desainer grafis dan mahasiswa kreatif. Unit bekas pemakaian ringan, sudah di-tuning thermal oleh tim teknisi TECHCARE.',
    fitur: [
      'Intel Core i5-1240P Gen-12 (12 Cores / 16 Threads)',
      'Layar 14" 2.8K (2880x1800) OLED 90Hz, 100% DCI-P3 (lolos cek anti burn-in)',
      'Audio Harman Kardon dengan Dolby Atmos jernih',
      'Bodi aluminium presisi berbobot 1,39 kg dengan NumberPad 2.0',
      'Free instalasi OS bersih + pengecekan kesehatan SSD (98% Health)',
      'Garansi Toko TECHCARE 60 Hari + free konsultasi upgrade'
    ],
    isBestseller: true,
    rating: 4.9,
    ulasan: 89
  },
  {
    id: 4,
    brand: 'DELL',
    nama: 'Dell Latitude 7420 Core i7 Gen-11',
    slug: 'dell-latitude-7420-i7-second',
    tagline: 'EX-CORPORATE WORKHORSE • GRADE A',
    kondisi: 'Grade A • Mulus 94%',
    garansi: 'Garansi Toko 60 Hari',
    qcSummary: 'Lulus 32 Titik QC • Stress-Test 4 Jam Stabil • SSD Health 97%',
    harga: 5450000,
    hargaCoret: 6900000,
    diskonPersen: 21,
    stok: 9,
    beratGram: 2100,
    koleksi: 'Laptop Second',
    koleksiSlug: 'laptop-second',
    gambar: [
      '/assets/products/dell-latitude-7420.png'
    ],
    varianWarna: [
      { nama: 'Carbon Fiber Grey', hex: '#2f3237' }
    ],
    specOptions: {
      ram: [
        { label: 'RAM 8GB', priceDelta: 0 },
        { label: 'RAM 16GB', priceDelta: 220000 },
        { label: 'RAM 32GB', priceDelta: 650000 }
      ],
      ssd: [
        { label: 'SSD 256GB NVMe', priceDelta: 0 },
        { label: 'SSD 512GB NVMe', priceDelta: 280000 },
        { label: 'SSD 1TB NVMe', priceDelta: 650000 }
      ]
    },
    specRangeLabel: 'RAM 8-32GB • SSD 256GB-1TB',
    deskripsi: 'Laptop ex-kantor kelas bisnis di bawah 6 juta. Andal untuk coding, multitasking harian, dan kuliah. Sudah dibersihkan menyeluruh luar dan dalam oleh teknisi TechCare.',
    fitur: [
      'Intel Core i7-1185G7 (4 Core / 8 Thread, Turbo hingga 4.8GHz)',
      'Layar 14" Full HD IPS Anti-Glare nyaman untuk menatap layar lama',
      'Dual Thunderbolt 4, HDMI 2.0, MicroSD Reader, Webcam Privacy Shutter',
      'Baterai 63Wh sehat (ketahanan 6–8 jam pemakaian kerja normal)',
      'Siap custom upgrade RAM & SSD sebelum unit dikirim',
      'Garansi Toko 60 Hari + free service cleaning 1x di workshop'
    ],
    isBestseller: true,
    rating: 4.9,
    ulasan: 215
  },
  {
    id: 5,
    brand: 'CORSAIR',
    nama: 'Corsair Vengeance LPX Desktop RAM',
    slug: 'corsair-vengeance-lpx-desktop-ram',
    tagline: 'DESKTOP MEMORY KIT • TESTED MEMTEST86',
    kondisi: 'Second Tested 100%',
    garansi: 'Garansi Tukar Unit 90 Hari',
    qcSummary: 'Lulus MemTest86 4-Pass 0 Error • Pin Emas Bersih • XMP Stabil',
    harga: 225000,
    hargaCoret: 295000,
    diskonPersen: 24,
    stok: 24,
    beratGram: 180,
    koleksi: 'RAM & Memori',
    koleksiSlug: 'ram-memori',
    gambar: [
      '/assets/products/corsair-vengeance-lpx.webp',
      '/images/products/corsair-vengeance-ram.jpg'
    ],
    varianWarna: [
      {
        nama: 'Anodized Matte Black',
        hex: '#18181b',
        gambar: '/assets/products/corsair-vengeance-lpx.webp',
        gallery: [
          '/assets/products/corsair-vengeance-lpx.webp',
          '/images/products/corsair-vengeance-ram.jpg'
        ]
      }
    ],
    specOptions: {
      ram: [
        { label: '8GB (1x8GB)', priceDelta: 0 },
        { label: '16GB (2x8GB Dual)', priceDelta: 195000 },
        { label: '32GB (2x16GB Dual)', priceDelta: 625000 }
      ],
      tier: [
        { label: 'DDR4 3200MHz', priceDelta: 0 },
        { label: 'DDR5 5200MHz', priceDelta: 250000 }
      ]
    },
    specRangeLabel: '8GB-32GB • DDR4 / DDR5',
    deskripsi: 'RAM PC Desktop second pilihan dengan heatspreader aluminium low-profile yang muat di hampir semua CPU cooler. Setiap keping sudah melewati uji MemTest86 penuh oleh teknisi TECHCARE untuk menjamin bebas blue-screen (BSOD).',
    fitur: [
      'Lolos uji MemTest86 4-pass dengan hasil 0 error sebelum masuk stok',
      'Mendukung Intel XMP 2.0 / 3.0 & AMD EXPO otomatis di BIOS',
      'Heatspreader aluminium murni untuk pembuangan panas lebih cepat',
      'Bisa sekalian pasang & setting dual-channel gratis di workshop TECHCARE',
      'Garansi ganti unit langsung 90 hari (tidak perlu tunggu RMA lama)'
    ],
    isBestseller: true,
    rating: 4.9,
    ulasan: 173
  },
  {
    id: 6,
    brand: 'KINGSTON FURY',
    nama: 'Kingston FURY Impact Laptop SODIMM RAM',
    slug: 'kingston-fury-impact-sodimm-ram',
    tagline: 'PERFORMANCE GAMING SODIMM • INTEL XMP & RYZEN READY',
    kondisi: 'Second Like-New Tested 100%',
    garansi: 'Garansi Tukar Unit 90 Hari',
    qcSummary: 'Lulus MemTest86 4-Pass 0 Error • CL20 Low Latency 1.2V • Plug N Play PnP',
    harga: 512000,
    hargaCoret: 620000,
    diskonPersen: 17,
    stok: 24,
    beratGram: 150,
    koleksi: 'RAM & Memori',
    koleksiSlug: 'ram-memori',
    gambar: [
      '/assets/products/kingston-fury-impact-module.jpg',
      '/assets/products/kingston-fury-rear.jpg'
    ],
    varianWarna: [
      {
        nama: 'FURY Stealth Black',
        hex: '#141416',
        gambar: '/assets/products/kingston-fury-impact-module.jpg',
        gallery: [
          '/assets/products/kingston-fury-impact-module.jpg',
          '/assets/products/kingston-fury-rear.jpg'
        ]
      }
    ],
    specOptions: {
      ram: [
        { label: '8GB SODIMM', priceDelta: 0 },
        { label: '16GB SODIMM', priceDelta: 338000 },
        { label: '32GB (2x16GB Kit)', priceDelta: 1108000 }
      ],
      tier: [
        { label: 'DDR4 3200MHz', priceDelta: 0 },
        { label: 'DDR5 4800MHz', priceDelta: 180000 }
      ]
    },
    specRangeLabel: '8GB-32GB • DDR4 / DDR5',
    deskripsi: 'Modul memori laptop performa tinggi Kingston FURY Impact SODIMM dirancang untuk meminimalkan lag dan memaksimalkan FPS laptop gaming serta mobile workstation. Mengusung teknologi Plug N Play otomatis overclocking pada frekuensi 3200MT/s CL20-22-22 pada tegangan hemat daya 1.2V, kompatibel penuh dengan platform prosesor Intel Core dan AMD Ryzen.',
    fitur: [
      'Official Kingston FURY Impact SODIMM 3200MT/s (Timing CL20-22-22 @ 1.2V)',
      'Plug N Play otomatis berjalan pada frekuensi tertinggi yang diizinkan BIOS tanpa setting manual',
      'Intel XMP 2.0 Ready & AMD Ryzen Ready untuk kestabilan gaming dan rendering berat',
      'Desain low-profile dengan thermal label hitam ramping, cocok untuk laptop tipis & Mini PC',
      'Lulus pengujian MemTest86 4-pass tanpa error dengan garansi tukar unit 90 hari TECHCARE'
    ],
    isBestseller: false,
    rating: 4.9,
    ulasan: 142
  },
  {
    id: 19,
    brand: 'SAMSUNG / HYNIX',
    nama: 'Samsung & SK Hynix Laptop SODIMM RAM Second',
    slug: 'samsung-sk-hynix-sodimm-ram-second',
    tagline: 'ORIGINAL OEM COPOTAN • TESTED 100%',
    kondisi: 'Second Tested 100%',
    garansi: 'Garansi Tukar Unit 90 Hari',
    qcSummary: 'Lulus MemTest86 4-Pass 0 Error • Chip BGA Original • Kompatibilitas 100%',
    harga: 195000,
    hargaCoret: 260000,
    diskonPersen: 25,
    stok: 60,
    beratGram: 120,
    koleksi: 'RAM & Memori',
    koleksiSlug: 'ram-memori',
    gambar: [
      '/assets/products/samsung-sodimm-ram.jpg',
      '/assets/products/skhynix-sodimm-ram.jpg'
    ],
    varianWarna: [
      {
        nama: 'Samsung OEM Original',
        hex: '#15803d',
        gambar: '/assets/products/samsung-sodimm-ram.jpg',
        gallery: [
          '/assets/products/samsung-sodimm-ram.jpg',
          '/assets/products/skhynix-sodimm-ram.jpg'
        ]
      },
      {
        nama: 'SK Hynix OEM Original',
        hex: '#166534',
        gambar: '/assets/products/skhynix-sodimm-ram.jpg',
        gallery: [
          '/assets/products/skhynix-sodimm-ram.jpg',
          '/assets/products/samsung-sodimm-ram.jpg'
        ]
      }
    ],
    specOptions: {
      ram: [
        { label: '8GB DDR4 3200MHz', priceDelta: 0 },
        { label: '16GB DDR4 3200MHz', priceDelta: 210000 },
        { label: '32GB Kit (2x16GB)', priceDelta: 615000 }
      ],
      tier: [
        { label: '1.2V Low Voltage', priceDelta: 0 }
      ]
    },
    specRangeLabel: '8GB - 32GB DDR4 3200MHz',
    deskripsi: 'RAM laptop SODIMM second original copotan unit laptop bisnis (ThinkPad, Dell Latitude, HP EliteBook) dari brand tier-1 Samsung & SK Hynix. Pilihan paling hemat dan stabil untuk upgrade RAM laptop kerja maupun kantor.',
    fitur: [
      'Original copotan laptop bisnis Grade A (bukan rekondisi / bukan chip abal-abal)',
      'Lolos pengujian MemTest86 4-pass tanpa error sebelum masuk inventori',
      'Kompatibel dengan semua laptop DDR4 (ASUS, Lenovo, Dell, HP, Acer, Toshiba)',
      'Tegangan standar 1.2V hemat daya dan menjaga suhu laptop tetap dingin',
      'Garansi Tukar Unit Langsung 90 Hari dari TECHCARE'
    ],
    isBestseller: true,
    rating: 5.0,
    ulasan: 412
  },
  {
    id: 7,
    brand: 'SAMSUNG',
    nama: 'Samsung 990 PRO NVMe M.2 SSD',
    slug: 'samsung-990-pro-nvme-ssd-second',
    tagline: 'PCIE 4.0 NVME • HEALTH 97%+',
    kondisi: 'Second Health 97%+',
    garansi: 'Garansi Toko 90 Hari',
    qcSummary: 'CrystalDiskInfo Health 97-99% • TBW Rendah • Zero Bad Sector',
    harga: 980000,
    hargaCoret: 1350000,
    diskonPersen: 27,
    stok: 16,
    beratGram: 160,
    koleksi: 'SSD & Storage',
    koleksiSlug: 'ssd-storage',
    gambar: [
      '/images/products/samsung-990-pro-heatsink.png'
    ],
    varianWarna: [
      { nama: 'Stealth Heatsink Black', hex: '#18181b' }
    ],
    specOptions: {
      ssd: [
        { label: 'SSD 512GB', priceDelta: 0 },
        { label: 'SSD 1TB', priceDelta: 620000 },
        { label: 'SSD 2TB', priceDelta: 1590000 }
      ]
    },
    specRangeLabel: '512GB / 1TB / 2TB NVMe',
    deskripsi: 'SSD NVMe PCIe Gen4 berkecepatan tinggi bekas pemakaian singkat dengan kesehatan (Health) terverifikasi minimal 97% lewat CrystalDiskInfo dan Samsung Magician. Cocok untuk upgrade laptop, PC desktop, atau konsol.',
    fitur: [
      'Kecepatan baca hingga 7.450 MB/s & tulis hingga 6.900 MB/s',
      'Laporan screenshot CrystalDiskInfo & Health >97% disertakan di paket',
      'Mendukung jasa cloning Windows/data lama tanpa install ulang di TECHCARE',
      'Zero bad sector & lolos uji transfer data kontinu oleh teknisi',
      'Garansi Toko 90 Hari Tukar Unit'
    ],
    isBestseller: false,
    rating: 4.9,
    ulasan: 118
  },
  {
    id: 16,
    brand: 'RX7',
    nama: 'RX7 SATA III 2.5" SSD Internal',
    slug: 'rx7-sata-iii-25-ssd',
    tagline: 'BUDGET VALUE KING • 3D NAND FLASH',
    kondisi: 'Baru • Garansi Resmi 3 Tahun',
    garansi: 'Garansi Resmi Distributor 3 Tahun',
    qcSummary: 'Read 520MB/s • Write 450MB/s • Plug & Play SATA 6Gbps',
    harga: 175000,
    hargaCoret: 230000,
    diskonPersen: 24,
    stok: 45,
    beratGram: 120,
    koleksi: 'SSD & Storage',
    koleksiSlug: 'ssd-storage',
    gambar: [
      '/assets/products/rx7-sata-ssd-front.webp',
      '/assets/products/rx7-sata-ssd-box.jpg'
    ],
    varianWarna: [
      {
        nama: 'Matte Black Red',
        hex: '#1c1c1f',
        gambar: '/assets/products/rx7-sata-ssd-front.webp',
        gallery: [
          '/assets/products/rx7-sata-ssd-front.webp',
          '/assets/products/rx7-sata-ssd-box.jpg'
        ]
      }
    ],
    specOptions: {
      ssd: [
        { label: '128GB SATA', priceDelta: 0 },
        { label: '256GB SATA', priceDelta: 110000 },
        { label: '512GB SATA', priceDelta: 340000 },
        { label: '1TB SATA', priceDelta: 920000 }
      ]
    },
    specRangeLabel: '128GB - 1TB SATA III',
    deskripsi: 'SSD internal 2.5 inci SATA III 6Gbps merk RX7 dengan harga paling ramah di kantong untuk menghidupkan kembali laptop atau PC lama yang masih memakai harddisk lemot (HDD). Kecepatan hingga 10x lipat dibanding HDD konvensional.',
    fitur: [
      'Kecepatan Read hingga 520 MB/s & Write hingga 450 MB/s',
      'Form factor standar 2.5" ketebalan 7mm, muat di semua laptop dan PC',
      'Menggunakan teknologi 3D NAND Flash hemat daya (kurang dari 2W)',
      'Gratis jasa pasang dan cloning Windows jika datang ke workshop TECHCARE',
      'Garansi Resmi Distributor 3 Tahun Ganti Baru'
    ],
    isBestseller: true,
    rating: 4.8,
    ulasan: 289
  },
  {
    id: 17,
    brand: 'KYO',
    nama: 'KYO Kaizen SATA III 2.5" SSD',
    slug: 'kyo-kaizen-sata-iii-ssd',
    tagline: 'ULTRA SLIM 7MM • METAL CASING',
    kondisi: 'Baru • Garansi Resmi 3 Tahun',
    garansi: 'Garansi Resmi KYO Indonesia 3 Tahun',
    qcSummary: 'Metal Heat Dissipation • Read 550MB/s • S.M.A.R.T & TRIM Aktif',
    harga: 195000,
    hargaCoret: 260000,
    diskonPersen: 25,
    stok: 38,
    beratGram: 130,
    koleksi: 'SSD & Storage',
    koleksiSlug: 'ssd-storage',
    gambar: [
      '/assets/products/kyo-kaizen-ssd.jpg',
      '/assets/products/kyo-kaizen-box.jpg'
    ],
    varianWarna: [
      {
        nama: 'Gunmetal Metal Grey',
        hex: '#334155',
        gambar: '/assets/products/kyo-kaizen-ssd.jpg',
        gallery: [
          '/assets/products/kyo-kaizen-ssd.jpg',
          '/assets/products/kyo-kaizen-box.jpg'
        ]
      }
    ],
    specOptions: {
      ssd: [
        { label: '128GB SATA', priceDelta: 0 },
        { label: '256GB SATA', priceDelta: 125000 },
        { label: '512GB SATA', priceDelta: 390000 },
        { label: '1TB SATA', priceDelta: 985000 }
      ]
    },
    specRangeLabel: '128GB - 1TB SATA III',
    deskripsi: 'SSD SATA 2.5" seri Kaizen dari KYO dengan body logam (metal casing) kokoh yang membantu pelepasan panas lebih baik dibanding SSD plastik. Pilihan ideal untuk upgrade laptop harian, PC kasir, dan PC gaming budget.',
    fitur: [
      'Bodi aluminium metalik kokoh dengan pembuangan panas lebih cepat',
      'Kecepatan Read hingga 550 MB/s & Write hingga 480 MB/s',
      'Mendukung TRIM & S.M.A.R.T command untuk menjaga performa stabil jangka panjang',
      'Konsumsi daya rendah, tidak membuat laptop cepat panas',
      'Garansi Resmi KYO Indonesia 3 Tahun (Ganti Baru)'
    ],
    isBestseller: false,
    rating: 4.8,
    ulasan: 176
  },
  {
    id: 18,
    brand: 'V-GEN',
    nama: 'V-GeN Platinum SATA III 2.5" SSD',
    slug: 'vgen-platinum-sata-iii-ssd',
    tagline: 'HIGH RELIABILITY • OFFICIAL WARRANTY',
    kondisi: 'Baru • Garansi Resmi V-GeN 3 Tahun',
    garansi: 'Garansi Resmi V-GeN Indonesia 3 Tahun (Service Center Seluruh Kota)',
    qcSummary: 'Controller Silicon Motion • Garansi Resmi Mudah • Read 550MB/s',
    harga: 245000,
    hargaCoret: 320000,
    diskonPersen: 23,
    stok: 52,
    beratGram: 130,
    koleksi: 'SSD & Storage',
    koleksiSlug: 'ssd-storage',
    gambar: [
      '/assets/products/vgen-platinum-sata-clean.jpg',
      '/assets/products/vgen-platinum-box.jpg'
    ],
    varianWarna: [
      {
        nama: 'Platinum Sapphire Navy',
        hex: '#1e1e24',
        gambar: '/assets/products/vgen-platinum-sata-clean.jpg',
        gallery: [
          '/assets/products/vgen-platinum-sata-clean.jpg',
          '/assets/products/vgen-platinum-box.jpg'
        ]
      }
    ],
    specOptions: {
      ssd: [
        { label: '128GB SATA', priceDelta: 0 },
        { label: '256GB SATA', priceDelta: 145000 },
        { label: '512GB SATA', priceDelta: 395000 },
        { label: '1TB SATA', priceDelta: 835000 }
      ]
    },
    specRangeLabel: '128GB - 1TB SATA III',
    deskripsi: 'SSD SATA 2.5" kelas premium lokal paling terpercaya di Indonesia dari V-GeN seri Platinum. Menggunakan controller Silicon Motion andal dan didukung jaringan service center V-GeN resmi di hampir semua kota besar Indonesia dengan klaim garansi ganti unit langsung yang sangat mudah.',
    fitur: [
      'Controller Silicon Motion SMI2258XT dengan stabilitas baca/tulis konsisten',
      'Kecepatan Read hingga 550 MB/s & Write hingga 500 MB/s',
      'Jaringan Service Center resmi V-GeN terluas di seluruh Indonesia',
      'Dukungan fitur Smart ECC & Wear Leveling untuk proteksi data jangka panjang',
      'Garansi Resmi V-GeN Indonesia 3 Tahun (One-to-One Replacement)'
    ],
    isBestseller: true,
    rating: 4.9,
    ulasan: 342
  },
  {
    id: 20,
    brand: 'FORESEE',
    nama: 'Foresee OEM M.2 NVMe PCIe SSD (Copotan Laptop Second)',
    slug: 'foresee-oem-m2-nvme-ssd-second',
    tagline: 'SSD NVMe OEM COPOTAN LAPTOP • HEALTH 100%',
    kondisi: 'Second Like-New Copotan Laptop (Health 99-100%)',
    garansi: 'Garansi Toko TECHCARE 60 Hari',
    qcSummary: 'CrystalDiskInfo Health 99-100% • Read 2100MB/s • TBW Rendah (<10TB) • 0 Bad Sector',
    harga: 350000,
    hargaCoret: 435000,
    diskonPersen: 20,
    stok: 32,
    beratGram: 50,
    koleksi: 'SSD & Storage',
    koleksiSlug: 'ssd-storage',
    gambar: [
      '/assets/products/foresee-nvme-ssd.jpg',
      '/assets/products/foresee-ssd-label.jpg'
    ],
    varianWarna: [
      {
        nama: 'OEM Factory Matte PCB',
        hex: '#1e293b',
        gambar: '/assets/products/foresee-nvme-ssd.jpg',
        gallery: [
          '/assets/products/foresee-nvme-ssd.jpg',
          '/assets/products/foresee-ssd-label.jpg'
        ]
      }
    ],
    specOptions: {
      ssd: [
        { label: '128GB NVMe', priceDelta: 0 },
        { label: '256GB NVMe', priceDelta: 275000 }
      ],
      tier: [
        { label: 'PCIe 3.0 x4 M.2 2280', priceDelta: 0 }
      ]
    },
    specRangeLabel: '128GB - 256GB M.2 NVMe',
    deskripsi: 'SSD M.2 NVMe PCIe OEM Foresee original copotan laptop Lenovo, ASUS, HP, dan Acer saat unit di-upgrade customer. Kondisi prima dengan indikator CrystalDiskInfo Health 98%-100%, total pemakaian (TBW) sangat minim, tanpa bad sector, dan suhu operasional dingin.',
    fitur: [
      'Original OEM factory drive copotan langsung dari unit laptop baru/upgrade (Lenovo/HP/ASUS)',
      'Kesehatan prima verified (CrystalDiskInfo Health 98% - 100%, 0 Reallocated Sectors)',
      'Total Bytes Written (TBW) sangat rendah (<10 TBW), estimasi sisa usia pakai 95%+',
      'Kecepatan Read hingga 2.100 MB/s & Write hingga 1.200 MB/s (PCIe 3.0 x4 NVMe 1.3)',
      'Form factor standar M.2 2280 cocok untuk laptop, PC desktop, maupun enclosure NVMe portable',
      'Gratis instalasi OS Windows 11/10 bersih jika pasang langsung di workshop TECHCARE',
      'Garansi Tukar Unit TECHCARE 60 Hari dengan penanganan cepat'
    ],
    isBestseller: true,
    rating: 4.8,
    ulasan: 86
  },
  {
    id: 21,
    brand: 'GEONIX',
    nama: 'Geonix Supersonic1000 NVMe M.2 2280 SSD 128GB',
    slug: 'geonix-supersonic1000-nvme-128gb-ssd',
    tagline: 'M.2 2280 PCIE NVME • 5 YEARS WARRANTY',
    kondisi: 'Baru • Garansi Resmi 5 Tahun',
    garansi: 'Garansi Resmi Geonix 5 Tahun / Tukar Unit TECHCARE',
    qcSummary: 'Read up to 2.400 MB/s • Write up to 1.900 MB/s • 3D NAND SLC Cache • M.2 2280',
    harga: 275000,
    hargaCoret: 350000,
    diskonPersen: 21,
    stok: 25,
    beratGram: 50,
    koleksi: 'SSD & Storage',
    koleksiSlug: 'ssd-storage',
    gambar: [
      '/assets/products/geonix-ssd-128gb-nvme.jpg'
    ],
    varianWarna: [
      {
        nama: 'Stealth Black PCB',
        hex: '#18181b',
        gambar: '/assets/products/geonix-ssd-128gb-nvme.jpg',
        gallery: [
          '/assets/products/geonix-ssd-128gb-nvme.jpg'
        ]
      }
    ],
    specOptions: {
      ssd: [
        { label: '128GB NVMe', priceDelta: 0 }
      ],
      tier: [
        { label: 'PCIe 3.0 NVMe M.2 2280', priceDelta: 0 }
      ]
    },
    specRangeLabel: '128GB • M.2 2280 PCIe NVMe',
    deskripsi: 'SSD M.2 2280 NVMe PCIe Geonix seri Supersonic1000 kapasitas 128GB. Cocok untuk upgrade sistem operasi laptop atau PC desktop agar booting Windows dan buka-tutup aplikasi jauh lebih cepat dibanding SSD SATA maupun HDD.',
    fitur: [
      'Model SUPERSONIC1000 Form Factor M.2 2280 PCIe NVMe interface berkecepatan tinggi',
      'Kecepatan Sequential Read hingga 2.400 MB/s & Write hingga 1.900 MB/s',
      'Menggunakan teknologi 3D NAND Flash dengan dukungan SLC Caching',
      'Konsumsi daya efisien (Rated DC +3.3V - 2.91A), cocok untuk laptop & PC ringkas',
      'Gratis instalasi OS Windows 11/10 jika pasang di workshop TECHCARE',
      'Garansi 5 Tahun (sesuai label resmi) + dukungan tukar unit cepat TECHCARE'
    ],
    isBestseller: false,
    rating: 4.8,
    ulasan: 54
  },
  {
    id: 22,
    brand: 'ASUS',
    nama: 'ASUS VivoBook 14 X442UF (Core i5-8250U / MX130)',
    slug: 'asus-vivobook-14-x442uf-second',
    tagline: 'CORE I5 GEN 8 • NVIDIA MX130 2GB',
    kondisi: 'Grade A • Mulus 94%',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Lulus 30 Titik QC • Battery Health 86% • Thermal Repasted',
    harga: 3200000,
    hargaCoret: 4100000,
    diskonPersen: 22,
    stok: 4,
    beratGram: 1800,
    koleksi: 'Laptop Second',
    koleksiSlug: 'laptop-second',
    gambar: [
      '/assets/products/asus-vivobook-x442uf.png'
    ],
    varianWarna: [
      {
        nama: 'Star Grey',
        hex: '#4b5563',
        gambar: '/assets/products/asus-vivobook-x442uf.png',
        gallery: [
          '/assets/products/asus-vivobook-x442uf.png'
        ]
      },
      {
        nama: 'Icicle Gold',
        hex: '#d4af37',
        gambar: '/assets/products/asus-vivobook-x442uf.png',
        gallery: [
          '/assets/products/asus-vivobook-x442uf.png'
        ]
      },
      {
        nama: 'Pearl White',
        hex: '#f3f4f6',
        gambar: '/assets/products/asus-vivobook-x442uf.png',
        gallery: [
          '/assets/products/asus-vivobook-x442uf.png'
        ]
      },
      {
        nama: 'Matte Black',
        hex: '#18181b',
        gambar: '/assets/products/asus-vivobook-x442uf.png',
        gallery: [
          '/assets/products/asus-vivobook-x442uf.png'
        ]
      }
    ],
    specOptions: {
      ram: [
        { label: 'RAM 8GB DDR4', priceDelta: 0 },
        { label: 'RAM 12GB DDR4', priceDelta: 250000 },
        { label: 'RAM 16GB DDR4', priceDelta: 450000 }
      ],
      ssd: [
        { label: 'SSD 256GB SATA', priceDelta: 0 },
        { label: 'SSD 512GB SATA', priceDelta: 300000 }
      ]
    },
    specRangeLabel: 'RAM 8-16GB • SSD 256-512GB',
    deskripsi: 'Laptop ASUS VivoBook 14 X442UF dengan prosesor Intel Core i5-8250U (4 Core / 8 Thread) dan kartu grafis diskrit NVIDIA GeForce MX130 2GB GDDR5. Cocok untuk kuliah, kerja kantoran, desain ringan, dan multitasking harian.',
    fitur: [
      'Intel Core i5-8250U (1.60 GHz up to 3.40 GHz, 4 Core / 8 Thread)',
      'NVIDIA GeForce MX130 2GB GDDR5 VRAM untuk grafis & editing ringan',
      'Layar 14.0" FHD (1920x1080) LED-backlit Anti-Glare Panel',
      'Port lengkap: USB 3.1 Type-C, USB 3.0, USB 2.0, HDMI, VGA, RJ45 LAN, SD Card Reader',
      'Audio stereo dengan teknologi ASUS SonicMaster',
      'Termasuk charger original & garansi toko 30 hari dari TECHCARE'
    ],
    isBestseller: false,
    rating: 4.8,
    ulasan: 42
  },
  {
    id: 8,
    brand: 'LG ULTRAGEAR',
    nama: 'LG UltraGear 27" IPS 144Hz Monitor',
    slug: 'lg-ultragear-27-ips-144hz-second',
    tagline: 'FRAMELESS IPS • NO DEAD PIXEL',
    kondisi: 'Grade A • Layar 100% Bersih',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Lolos Uji Warna RGB/White • 0 Dead Pixel • 0 Whitespot',
    harga: 2150000,
    hargaCoret: 2990000,
    diskonPersen: 28,
    stok: 7,
    beratGram: 4800,
    koleksi: 'Monitor Second',
    koleksiSlug: 'display-monitor',
    gambar: [
      '/assets/products/lg-ultragear-27-ips.png'
    ],
    varianWarna: [
      { nama: 'Matte Black', hex: '#18181b' }
    ],
    specOptions: {
      tier: [
        { label: '24" FHD 144Hz', priceDelta: 0 },
        { label: '27" QHD 165Hz', priceDelta: 700000 }
      ]
    },
    specRangeLabel: '24" FHD / 27" QHD IPS',
    deskripsi: 'Monitor IPS frameless bekas setup studio desain dengan panel bersih bebas dead pixel, bebas whitespot, dan bebas garis. Cocok untuk layar kedua coding, editing warna sRGB 99%, maupun gaming mulus.',
    fitur: [
      'Panel IPS 1ms (GtG) dengan cakupan warna sRGB 99% akurat',
      'Sudah dicek teliti di ruang gelap: 0 dead pixel & 0 backlight bleed parah',
      'Port lengkap DisplayPort 1.4, Dual HDMI, & Audio Out + VESA Mount',
      'Termasuk kabel DisplayPort & adaptor power original',
      'Packing kayu opsional gratis untuk pengiriman luar kota'
    ],
    isBestseller: false,
    rating: 4.8,
    ulasan: 74
  },
  {
    id: 9,
    brand: 'LOGITECH',
    nama: 'Logitech MX Master 3S Wireless',
    slug: 'logitech-mx-master-3s-second',
    tagline: 'PRODUCTIVITY MOUSE • GRADE A+',
    kondisi: 'Grade A+ • Karet Mulus',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Switch Teruji Responsif • Scroll MagSpeed Halus • Dibersihkan Menyeluruh',
    harga: 1090000,
    hargaCoret: 1689000,
    diskonPersen: 35,
    stok: 11,
    beratGram: 320,
    koleksi: 'Peripherals Second',
    koleksiSlug: 'peripherals',
    gambar: [
      '/images/products/logitech-mx-master-3s-graphite.png',
      '/images/products/logitech-mx-master-3s-grey.png'
    ],
    varianWarna: [
      { nama: 'Graphite Black', hex: '#1f2937', gambar: '/images/products/logitech-mx-master-3s-graphite.png' },
      { nama: 'Pale Grey', hex: '#9ca3af', gambar: '/images/products/logitech-mx-master-3s-grey.png' }
    ],
    specRangeLabel: 'Include Logi Bolt Receiver',
    deskripsi: 'Mouse produktivitas pilihan programmer dan editor video dalam kondisi second terawat Grade A+. Sudah dibersihkan menyeluruh, karet grip utuh, dan setiap tombol telah diuji responsnya.',
    fitur: [
      'Sensor Darkfield 8.000 DPI bekerja mulus di kaca maupun meja kayu',
      'Quiet Clicks & MagSpeed Electromagnetic Scroll 1.000 baris/detik',
      'Koneksi Bluetooth + USB Logi Bolt Receiver (multi-device hingga 3 perangkat)',
      'Sudah disterilisasi & dicek daya baterai minimal 85%+ awet berminggu-minggu',
      'Garansi Toko TECHCARE 30 Hari'
    ],
    isBestseller: false,
    rating: 4.9,
    ulasan: 204
  },
  {
    id: 10,
    brand: 'LOGITECH G',
    nama: 'Logitech G PRO X Superlight 2 DEX',
    slug: 'logitech-g-pro-x-superlight-2-dex-second',
    tagline: '60G ESPORTS MOUSE • GRADE A',
    kondisi: 'Grade A • Mulus 95%',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Switch Lightforce Normal • Feet PTFE Baru • Dongle 8K Lengkap',
    harga: 1590000,
    hargaCoret: 2390000,
    diskonPersen: 33,
    stok: 8,
    beratGram: 280,
    koleksi: 'Peripherals Second',
    koleksiSlug: 'peripherals',
    gambar: [
      '/images/products/logitech-superlight-2-dex-black.png',
      '/images/products/logitech-superlight-2-dex-white.png'
    ],
    varianWarna: [
      { nama: 'Matte Black', hex: '#111113', gambar: '/images/products/logitech-superlight-2-dex-black.png' },
      { nama: 'Ghost White', hex: '#f4f4f6', gambar: '/images/products/logitech-superlight-2-dex-white.png' }
    ],
    specRangeLabel: 'Free New PTFE Skates',
    deskripsi: 'Mouse gaming ringan 60 gram bekas pemakaian terawat. Telah dipasangi mouse feet PTFE baru oleh tim TechCare dan diuji presisi sensor HERO 2.',
    fitur: [
      'Sensor HERO 2 hingga 44.000 DPI dengan dongle LIGHTSPEED USB-C',
      'Switch hybrid optik-mekanikal LIGHTFORCE presisi dan konsisten',
      'Sudah ganti PTFE mouse skates baru & dibersihkan menyeluruh',
      'Kelengkapan fullset kabel charging & dongle receiver original',
      'Garansi Toko TECHCARE 30 Hari'
    ],
    isBestseller: false,
    rating: 4.9,
    ulasan: 97
  },
  {
    id: 11,
    brand: 'FANTECH',
    nama: 'Fantech MAXFIT81 Frost Wireless',
    slug: 'fantech-maxfit81-frost-second',
    tagline: '75% GASKET OLED KEYBOARD • GRADE A+',
    kondisi: 'Grade A+ • Keycaps Bersih',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Semua Tombol & OLED Normal • Keycaps Bersih & Terawat • Hot-Swap',
    harga: 740000,
    hargaCoret: 1150000,
    diskonPersen: 36,
    stok: 12,
    beratGram: 1150,
    koleksi: 'Peripherals Second',
    koleksiSlug: 'peripherals',
    gambar: [
      '/assets/products/fantech-maxfit81-frost.png'
    ],
    varianWarna: [
      { nama: 'Frost White PBT', hex: '#e2e8f0' }
    ],
    specRangeLabel: 'Tri-Mode • Hot-Swap 5-Pin',
    deskripsi: 'Keyboard mekanikal 75% gasket mount dengan layar OLED mini dan rotary knob dalam kondisi second terawat. Keycaps sudah dibersihkan menyeluruh dan seluruh socket hot-swap teruji aktif.',
    fitur: [
      'Layar OLED 1" terang normal + knob volume aluminium lancar',
      'Koneksi Tri-Mode (2.4GHz Wireless, Bluetooth 5.0, Kabel USB-C)',
      'Universal Hot-Swappable 5-pin PCB & baterai 4000mAh sehat',
      'Keycaps & case sudah dibersihkan higienis sebelum dikemas',
      'Garansi Toko TECHCARE 30 Hari'
    ],
    isBestseller: false,
    rating: 4.8,
    ulasan: 81
  },
  {
    id: 12,
    brand: 'ASUS ROG',
    nama: 'ASUS ROG Azoth 75% Custom Wireless',
    slug: 'asus-rog-azoth-75-second',
    tagline: 'CUSTOM DIY KEYBOARD • GRADE A',
    kondisi: 'Grade A • Fullset Lube Kit',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'OLED & 3-Way Knob Normal • Switch NX Red Smooth • Sanitized',
    harga: 2450000,
    hargaCoret: 3999000,
    diskonPersen: 39,
    stok: 5,
    beratGram: 1350,
    koleksi: 'Peripherals Second',
    koleksiSlug: 'peripherals',
    gambar: [
      '/images/products/asus-rog-azoth.png',
      '/images/products/asus-rog-azoth-2.png'
    ],
    varianWarna: [
      { nama: 'Gunmetal Gray', hex: '#374151', gambar: '/images/products/asus-rog-azoth.png' },
      { nama: 'Moonlight White', hex: '#f3f4f6', gambar: '/images/products/asus-rog-azoth-2.png' }
    ],
    specRangeLabel: 'OLED 2" • ROG NX Red',
    deskripsi: 'Keyboard mekanikal kelas enthusiast dengan gasket silikon 3-lapis dan layar OLED 2 inci. Unit second mulus terawat, switch ROG NX linear terasa sangat halus, cocok untuk setup kerja maupun gaming minimalis.',
    fitur: [
      'Layar OLED 2" + 3-way control knob berfungsi 100%',
      'Koneksi ROG SpeedNova 2.4GHz hemat daya, Bluetooth, dan USB-C',
      'Switch ROG NX Red Linear pre-lubed halus tanpa chattering',
      'Kelengkapan kabel braided, dongle, & keycap puller lengkap',
      'Garansi Toko TECHCARE 30 Hari'
    ],
    isBestseller: false,
    rating: 4.9,
    ulasan: 62
  },
  {
    id: 13,
    brand: 'MSI',
    nama: 'MSI MAG 341CQP 34" Curved Ultrawide',
    slug: 'msi-mag-341cqp-34-curved-second',
    tagline: '34" UWQHD QD-OLED 175HZ • GRADE A+',
    kondisi: 'Grade A+ • Bebas Burn-In',
    garansi: 'Garansi Toko 60 Hari',
    qcSummary: 'Lolos Uji Warna DCI-P3 99% • 0 Dead Pixel • Stand Ergonomis Utuh',
    harga: 7650000,
    hargaCoret: 9850000,
    diskonPersen: 22,
    stok: 3,
    beratGram: 6800,
    koleksi: 'Monitor Second',
    koleksiSlug: 'display-monitor',
    gambar: [
      '/assets/products/msi-mag-341cqp-qd-oled.png'
    ],
    varianWarna: [
      { nama: 'Metallic Obsidian Black', hex: '#18181b' }
    ],
    specRangeLabel: '34" UWQHD • 175Hz • USB-C PD',
    deskripsi: 'Monitor lengkung ultrawide MSI 34 inci resolusi UWQHD (3440x1440) 175Hz bekas studio video editing. Telah lulus kalibrasi warna dan uji panel bebas dead pixel oleh tim teknisi TECHCARE.',
    fitur: [
      'Resolusi 3440x1440 (21:9) Curved 1800R untuk produktivitas multitasking',
      'Refresh rate 175Hz 0.03ms GtG mulus untuk kerja dan gaming',
      'Port HDMI 2.1, DisplayPort 1.4a, dan USB-C Power Delivery + KVM Switch',
      'Disertai laporan QC panel & packing kayu opsional untuk luar Jabodetabek',
      'Garansi Toko TECHCARE 60 Hari'
    ],
    isBestseller: false,
    rating: 4.9,
    ulasan: 41
  },
  {
    id: 14,
    brand: 'LENOVO THINKPAD',
    nama: 'Lenovo ThinkPad T480 Core i5 Gen-8',
    slug: 'lenovo-thinkpad-t480-i5-second',
    tagline: 'LEGENDARY BUSINESS LAPTOP • GRADE A',
    kondisi: 'Grade A • Mulus 95%',
    garansi: 'Garansi Toko 60 Hari',
    qcSummary: 'Lulus 32 Titik QC • Dual Battery Sehat • Thermal Repasted',
    harga: 3650000,
    hargaCoret: 4500000,
    diskonPersen: 19,
    stok: 8,
    beratGram: 1950,
    koleksi: 'Laptop Second',
    koleksiSlug: 'laptop-second',
    gambar: [
      '/assets/lenovo-thinkpad.png'
    ],
    varianWarna: [
      { nama: 'Matte Black', hex: '#1c1c1e' }
    ],
    specOptions: {
      ram: [
        { label: 'RAM 8GB', priceDelta: 0 },
        { label: 'RAM 16GB', priceDelta: 220000 }
      ],
      ssd: [
        { label: 'SSD 256GB NVMe', priceDelta: 0 },
        { label: 'SSD 512GB NVMe', priceDelta: 280000 }
      ]
    },
    specRangeLabel: 'RAM 8-16GB • SSD 256-512GB',
    deskripsi: 'ThinkPad T480 seri bisnis yang dikenal tangguh untuk mahasiswa dan pekerja dengan anggaran di bawah 4 juta. Nyaman untuk mengetik lama, mudah di-upgrade, dan sudah lolos 32 titik QC serta penggantian thermal paste baru di workshop TechCare.',
    fitur: [
      'Intel Core i5-8350U (4 Core / 8 Thread, Turbo 3.6GHz)',
      'Layar 14" Full HD IPS Anti-Glare nyaman untuk mengetik dan kuliah',
      '2 Slot RAM SO-DIMM upgradeable hingga 32GB & slot SSD NVMe',
      'Port lengkap: USB-C Thunderbolt 3, HDMI, RJ-45 LAN, SD Card Reader',
      'Free instalasi Windows 11 Pro & aplikasi dasar siap pakai',
      'Termasuk charger USB-C 65W & Garansi Toko TECHCARE 60 Hari'
    ],
    isBestseller: true,
    rating: 4.9,
    ulasan: 194
  },
  {
    id: 15,
    brand: 'HP ELITEBOOK',
    nama: 'HP EliteBook 840 G8 Core i5 Gen-11',
    slug: 'hp-elitebook-840-g8-i5-second',
    tagline: 'ALUMINUM BUSINESS ULTRABOOK • GRADE A+',
    kondisi: 'Grade A+ • Mulus 96%',
    garansi: 'Garansi Toko 60 Hari',
    qcSummary: 'Lulus 32 Titik QC • Audio Bang & Olufsen • Battery Health 90%',
    harga: 4750000,
    hargaCoret: 5950000,
    diskonPersen: 20,
    stok: 6,
    beratGram: 1750,
    koleksi: 'Laptop Second',
    koleksiSlug: 'laptop-second',
    gambar: [
      '/assets/products/hp-elitebook-840-g8.png'
    ],
    varianWarna: [
      { nama: 'Natural Silver Aluminum', hex: '#d4d4d8' }
    ],
    specOptions: {
      ram: [
        { label: 'RAM 8GB', priceDelta: 0 },
        { label: 'RAM 16GB', priceDelta: 220000 }
      ],
      ssd: [
        { label: 'SSD 256GB NVMe', priceDelta: 0 },
        { label: 'SSD 512GB NVMe', priceDelta: 280000 }
      ]
    },
    specRangeLabel: 'RAM 8-16GB • SSD 256-512GB',
    deskripsi: 'Laptop bisnis bodi full aluminium CNC ringan di bawah 5 jutaan dengan speaker Bang & Olufsen jernih untuk meeting online. Ex-korporat mulus pilihan teknisi TECHCARE, baterai awet dan layar bebas dead pixel.',
    fitur: [
      'Intel Core i5-1135G7 Gen-11 (4 Core / 8 Thread) + Intel Iris Xe Graphics',
      'Layar 14" Full HD IPS Anti-Glare bezel tipis',
      'Bodi CNC aluminium silver kokoh & ringan (1,35 kg) dengan keyboard backlit',
      'Dual Thunderbolt 4, HDMI 2.0, USB-A, & Audio by Bang & Olufsen',
      'Free instalasi OS bersih + pengecekan kesehatan SSD & baterai',
      'Termasuk charger original & Garansi Toko TECHCARE 60 Hari'
    ],
    isBestseller: true,
    rating: 4.9,
    ulasan: 112
  },
  {
    id: 23,
    brand: 'HYPERX',
    nama: 'HyperX Cloud III Wired Gaming Headset',
    slug: 'hyperx-cloud-iii-wired-gaming-headset',
    tagline: 'DTS HEADPHONE:X • MEMORY FOAM • GRADE A+',
    kondisi: 'Grade A+ • Earpad Bersih & Utuh',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Driver 53mm Normal Kiri-Kanan • Mic Boom Jernih • Kabel Braided Mulus',
    harga: 945000,
    hargaCoret: 1490000,
    diskonPersen: 37,
    stok: 7,
    beratGram: 480,
    koleksi: 'Peripherals Second',
    koleksiSlug: 'peripherals',
    gambar: [
      '/images/products/hyperx-cloud-iii-headset.svg'
    ],
    varianWarna: [
      { nama: 'Black Red', hex: '#dc2626' }
    ],
    specRangeLabel: '53mm Angled Drivers • USB-C / 3.5mm',
    deskripsi: 'Headset gaming second kondisi mulus dengan driver 53mm berorientasi sudut untuk audio presisi. Bantalan earpad memory foam sudah disterilisasi dan mikrofon noise-cancelling 10mm teruji jernih.',
    fitur: [
      'Driver dinamis 53mm yang disetel ulang dengan suara detail & bass seimbang',
      'Mikrofon 10mm ultra-clear dengan filter pop internal & tombol mute fisik',
      'Kompatibel multi-platform via jack 3.5mm, USB-C, dan adapter USB-A',
      'Frame aluminium kokoh dengan busa memory foam empuk nyaman dipakai lama',
      'Garansi Toko TECHCARE 30 Hari'
    ],
    isBestseller: false,
    rating: 4.9,
    ulasan: 54
  },
  {
    id: 24,
    brand: 'RAZER',
    nama: 'Razer DeathAdder V3 Wired Gaming Mouse',
    slug: 'razer-deathadder-v3-wired-mouse',
    tagline: '59G ULTRALIGHT • FOCUS PRO 30K • GRADE A+',
    kondisi: 'Grade A+ • PTFE Feet Mulus',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Optical Switch Gen-3 Bebas Double Click • Sensor 30K Akurat • 8000Hz Polling',
    harga: 780000,
    hargaCoret: 1190000,
    diskonPersen: 34,
    stok: 9,
    beratGram: 210,
    koleksi: 'Peripherals Second',
    koleksiSlug: 'peripherals',
    gambar: [
      '/images/products/razer-deathadder-v3-mouse.svg'
    ],
    varianWarna: [
      { nama: 'Matte Black', hex: '#18181b' }
    ],
    specRangeLabel: '59g • Focus Pro 30K • 8K Hz',
    deskripsi: 'Mouse gaming ergonomis super ringan 59 gram dengan sensor optik Focus Pro 30K dan polling rate hingga 8000Hz HyperPolling. Coating matte terawat rapi, bebas kilap berlebih, dan kabel Speedflex lentur.',
    fitur: [
      'Bobot ultra-ringan 59g dengan bentuk ergonomis nyaman untuk palm & claw grip',
      'Sensor optik Razer Focus Pro 30.000 DPI presisi tinggi di berbagai permukaan',
      'Razer Optical Mouse Switches Gen-3 responsif tanpa risiko double-click',
      'Kabel Razer Speedflex fleksibel minim hambatan gesekan di mousepad',
      'Garansi Toko TECHCARE 30 Hari'
    ],
    isBestseller: false,
    rating: 4.9,
    ulasan: 68
  },
  {
    id: 25,
    brand: 'KEYCHRON',
    nama: 'Keychron K2 Pro QMK Wireless Mechanical Keyboard',
    slug: 'keychron-k2-pro-qmk-wireless-keyboard',
    tagline: '75% QMK/VIA • HOT-SWAPPABLE • GRADE A+',
    kondisi: 'Grade A+ • Keycaps PBT Bersih',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Semua Switch & Hot-Swap Socket Normal • Bluetooth 5.1 Multi-Device • Baterai 4000mAh',
    harga: 1290000,
    hargaCoret: 1750000,
    diskonPersen: 26,
    stok: 5,
    beratGram: 1250,
    koleksi: 'Peripherals Second',
    koleksiSlug: 'peripherals',
    gambar: [
      '/images/products/keychron-k2-pro-keyboard.svg'
    ],
    varianWarna: [
      { nama: 'Carbon Black Orange', hex: '#ea580c' }
    ],
    specRangeLabel: '75% Layout • QMK/VIA • Mac & Windows',
    deskripsi: 'Keyboard mekanikal wireless 75% dengan dukungan QMK/VIA dan keycaps Double-Shot PBT profil OSA. Dilengkapi foam peredam internal sehingga suara ketikan lebih padat dan nyaman untuk coding maupun gaming.',
    fitur: [
      'Mendukung kustomisasi remap tombol & makro penuh via QMK/VIA',
      'Koneksi Bluetooth 5.1 hingga 3 perangkat sekaligus serta mode kabel USB-C',
      'PCB Hot-Swappable 5-pin kompatibel dengan switch mechanical MX populer',
      'Toggle fisik OS Windows/macOS + keycaps ekstra Command & Option',
      'Garansi Toko TECHCARE 30 Hari'
    ],
    isBestseller: false,
    rating: 4.9,
    ulasan: 79
  },
  {
    id: 26,
    brand: 'LOGITECH',
    nama: 'Logitech C920 Pro HD 1080p Webcam',
    slug: 'logitech-c920-pro-hd-webcam',
    tagline: 'FULL HD 1080P • CARL ZEISS GLASS • GRADE A+',
    kondisi: 'Grade A+ • Lensa Bening Bebas Jamur',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Autofocus Cepat • Mic Stereo Dual Normal • Klip Monitor Kokoh',
    harga: 795000,
    hargaCoret: 1290000,
    diskonPersen: 38,
    stok: 8,
    beratGram: 280,
    koleksi: 'Peripherals Second',
    koleksiSlug: 'peripherals',
    gambar: [
      '/images/products/logitech-c920-webcam.svg'
    ],
    varianWarna: [
      { nama: 'Graphite Black', hex: '#27272a' }
    ],
    specRangeLabel: '1080p 30fps • Dual Stereo Mic',
    deskripsi: 'Webcam legendaris untuk streaming, meeting Zoom, dan konten kreator dengan lensa kaca 5-elemen Full HD 1080p. Lensa bersih tanpa goresan, autofocus akurat, serta dilengkapi ulir tripod standar 1/4 inci.',
    fitur: [
      'Video tajam Full HD 1080p 30fps dengan koreksi cahaya otomatis RightLight 2',
      'Lensa kaca presisi dengan autofocus halus & bidang pandang 78 derajat',
      'Dual mikrofon stereo di sisi kiri & kanan untuk tangkapan suara natural',
      'Klip universal fleksibel untuk monitor/laptop + dukungan tripod',
      'Garansi Toko TECHCARE 30 Hari'
    ],
    isBestseller: false,
    rating: 4.8,
    ulasan: 93
  },
  {
    id: 27,
    brand: 'STEELSERIES',
    nama: 'SteelSeries QcK Heavy XXL Gaming Mousepad',
    slug: 'steelseries-qck-heavy-mousepad',
    tagline: '900×400MM DESKMAT • 4MM EXTRA THICK • GRADE A+',
    kondisi: 'Grade A+ • Permukaan Bersih & Rata',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Bebas Kerutan & Gelombang • Karet Bawah Anti-Slip Utuh • Disterilisasi',
    harga: 425000,
    hargaCoret: 649000,
    diskonPersen: 35,
    stok: 14,
    beratGram: 850,
    koleksi: 'Peripherals Second',
    koleksiSlug: 'peripherals',
    gambar: [
      '/images/products/steelseries-qck-heavy-mousepad.svg'
    ],
    varianWarna: [
      { nama: 'Matte Black Cloth', hex: '#18181b' }
    ],
    specRangeLabel: '900 × 400 × 4 mm • Micro-Woven',
    deskripsi: 'Deskmat gaming ukuran XXL ekstra tebal 4mm dengan kain micro-woven QcK untuk akurasi tracking sensor optik dan laser. Sudah dibersihkan higienis tanpa bekas noda dan memiliki alas karet non-slip yang menempel kuat di meja.',
    fitur: [
      'Dimensi ekstra luas 900 × 400 mm menampung keyboard dan mouse sekaligus',
      'Ketebalan 4 mm meredam ketidakrataan permukaan meja dan nyaman di pergelangan',
      'Kain micro-woven berkerapatan tinggi dioptimalkan untuk DPI rendah maupun tinggi',
      'Alas karet alami anti-slip menjaga deskmat tidak bergeser saat bermain',
      'Garansi Toko TECHCARE 30 Hari'
    ],
    isBestseller: false,
    rating: 4.9,
    ulasan: 105
  },
  {
    id: 28,
    brand: 'UGREEN',
    nama: 'UGREEN Revodok 7-in-1 USB-C Hub 4K HDMI',
    slug: 'ugreen-revodok-7in1-usbc-hub',
    tagline: '4K@60HZ HDMI • 100W PD • ALUMINIUM ALLOY',
    kondisi: 'Grade A+ • Port Kencang & Normal',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Uji Output HDMI 4K60Hz • PD Pass-Through 100W • Card Reader SD/TF Normal',
    harga: 345000,
    hargaCoret: 499000,
    diskonPersen: 31,
    stok: 15,
    beratGram: 160,
    koleksi: 'Peripherals Second',
    koleksiSlug: 'peripherals',
    gambar: [
      '/images/products/ugreen-revodok-usbc-hub.svg'
    ],
    varianWarna: [
      { nama: 'Space Gray Aluminum', hex: '#6b7280' }
    ],
    specRangeLabel: '7-in-1 • 4K60Hz HDMI • PD 100W',
    deskripsi: 'Adapter USB-C multi-port bodi aluminium yang ringkas untuk MacBook, ThinkPad, maupun ZenBook. Menyediakan output HDMI 4K@60Hz, transfer data USB 3.0 5Gbps, slot SD/TF card reader, serta charging USB-C PD 100W.',
    fitur: [
      'Output HDMI mendukung resolusi hingga 4K@60Hz untuk monitor eksternal tajam',
      'Port USB-C Power Delivery hingga 100W (pass-through aman untuk laptop)',
      '2 Port USB-A 3.0 + 1 Port USB-C Data dengan kecepatan transfer 5Gbps',
      'Slot SD & MicroSD Card Reader simultan untuk fotografer & editor',
      'Garansi Toko TECHCARE 30 Hari'
    ],
    isBestseller: false,
    rating: 4.9,
    ulasan: 118
  },
  {
    id: 29,
    brand: 'FIFINE',
    nama: 'Fifine Ampligame A8 RGB USB Condenser Mic',
    slug: 'fifine-ampligame-a8-usb-mic',
    tagline: 'CARDIOID USB-C MIC • SHOCK MOUNT • GRADE A+',
    kondisi: 'Grade A+ • Pop Filter & Shock Mount Lengkap',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Kapsul Cardioid Jernih • Sensor Tap-to-Mute Aktif • Gain Knob & RGB Normal',
    harga: 560000,
    hargaCoret: 850000,
    diskonPersen: 34,
    stok: 6,
    beratGram: 620,
    koleksi: 'Peripherals Second',
    koleksiSlug: 'peripherals',
    gambar: [
      '/images/products/fifine-ampligame-a8-mic.svg'
    ],
    varianWarna: [
      { nama: 'Matte Black RGB', hex: '#18181b' }
    ],
    specRangeLabel: 'USB-C Plug & Play • Cardioid • Tap Mute',
    deskripsi: 'Mikrofon kondensor USB-C cardioid untuk streaming, podcast, dan voice chat dengan shock mount dan pop filter bawaan. Sensor sentuh tap-to-mute di bagian atas bekerja responsif disertai knob gain fisik di bagian bawah.',
    fitur: [
      'Pola tangkap Cardioid fokus suara vokal depan dan meredam bising ruangan',
      'Tombol sentuh Tap-to-Mute cepat di atas bodi dengan indikator LED status',
      'Knob kontrol gain mikrofon langsung & jack headphone 3.5mm monitoring zero-latency',
      'Plug & Play via USB-C ke PC, Mac, maupun PS4/PS5 lengkap dengan shock mount',
      'Garansi Toko TECHCARE 30 Hari'
    ],
    isBestseller: false,
    rating: 4.8,
    ulasan: 74
  },
  {
    id: 30,
    brand: '8BITDO',
    nama: '8BitDo Ultimate 2C Wireless Gaming Controller',
    slug: '8bitdo-ultimate-2c-wireless-controller',
    tagline: 'HALL EFFECT STICKS • 1000HZ 2.4G • GRADE A+',
    kondisi: 'Grade A+ • Bebas Drift & Fullset Dongle',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Uji Kalibrasi 0% Circularity Error • Tombol Bumper L4/R4 Responsif • Baterai Awet',
    harga: 385000,
    hargaCoret: 549000,
    diskonPersen: 30,
    stok: 11,
    beratGram: 340,
    koleksi: 'Peripherals Second',
    koleksiSlug: 'peripherals',
    gambar: [
      '/images/products/8bitdo-ultimate-2c-controller.svg'
    ],
    varianWarna: [
      { nama: 'Dark Slate Blue', hex: '#334155' }
    ],
    specRangeLabel: 'Hall Effect • 1000Hz • 2.4G & Kabel',
    deskripsi: 'Gamepad wireless dengan analog stick & trigger Hall Effect anti-drift serta polling rate 1000Hz via dongle 2.4GHz maupun kabel USB-C. Lengkap dengan tombol ekstra L4/R4 yang bisa di-mapping langsung tanpa software.',
    fitur: [
      'Analog stick & trigger Hall Effect presisi tinggi tahan lama bebas stick drift',
      'Polling rate 1000Hz ultra-responsif pada koneksi 2.4GHz dan kabel USB-C',
      'Tambahan tombol ekstra L4 & R4 di bagian atas dengan fast-mapping instan',
      'Kompatibel Windows 10/11 (X-Input) dan Android via Bluetooth',
      'Garansi Toko TECHCARE 30 Hari'
    ],
    isBestseller: false,
    rating: 4.9,
    ulasan: 88
  },
  {
    id: 31,
    brand: 'NORTH BAYOU',
    nama: 'North Bayou NB F80 Gas Spring Monitor Arm',
    slug: 'north-bayou-nb-f80-monitor-arm',
    tagline: '17"-30" VESA 75/100 • GAS SPRING • GRADE A+',
    kondisi: 'Grade A+ • Baut VESA & Kunci L Lengkap',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Hidrolik Gas Spring Kencang • Tilt/Swivel/Rotate Lancar • Clamp Meja Utuh',
    harga: 315000,
    hargaCoret: 480000,
    diskonPersen: 34,
    stok: 10,
    beratGram: 2800,
    koleksi: 'Peripherals Second',
    koleksiSlug: 'peripherals',
    gambar: [
      '/images/products/north-bayou-f80-arm.svg'
    ],
    varianWarna: [
      { nama: 'Anodized Matte Black', hex: '#18181b' }
    ],
    specRangeLabel: '17"-30" • Beban 2-9 kg • VESA 75/100',
    deskripsi: 'Bracket lengan monitor gas spring ergonomis untuk setup meja bersih dan rapi. Mendukung rotasi 360 derajat (landscape ke portrait), manajemen kabel tersembunyi, serta pemasangan C-clamp atau grommet.',
    fitur: [
      'Mendukung monitor 17 hingga 30 inci dengan bobot 2–9 kg (VESA 75×75 & 100×100)',
      'Pegas gas hidrolik mulus untuk atur tinggi, tilt (-30° s/d +85°), dan swivel 180°',
      'Rotasi penuh 360° memudahkan mode vertikal untuk coding atau membaca dokumen',
      'Saluran cable management tersembunyi + kelengkapan baut VESA dan kunci L',
      'Garansi Toko TECHCARE 30 Hari'
    ],
    isBestseller: false,
    rating: 4.9,
    ulasan: 142
  },
  {
    id: 32,
    brand: 'BASEUS',
    nama: 'Baseus i-Wok3 Asymmetric Screen Light Bar',
    slug: 'baseus-iwok3-screen-light-bar',
    tagline: 'ASYMMETRIC OPTICS • CRI 95+ • GRADE A+',
    kondisi: 'Grade A+ • Mulus Seperti Baru',
    garansi: 'Garansi Toko 30 Hari',
    qcSummary: 'Lampu LED Bebas Flicker • Touch Dimming & 3 Warna Cahaya Normal • Klip Magnetik',
    harga: 295000,
    hargaCoret: 450000,
    diskonPersen: 34,
    stok: 12,
    beratGram: 520,
    koleksi: 'Peripherals Second',
    koleksiSlug: 'peripherals',
    gambar: [
      '/images/products/baseus-iwok3-lightbar.svg'
    ],
    varianWarna: [
      { nama: 'Space Black', hex: '#18181b' }
    ],
    specRangeLabel: 'USB-C Powered • 2700K-6500K • CRI Ra>95',
    deskripsi: 'Lampu monitor LED dengan optik asimetris yang hanya menerangi area meja dan keyboard tanpa menimbulkan pantulan silau pada layar monitor. Dilengkapi kontrol sentuh stepless dimming dan 3 pilihan temperatur warna.',
    fitur: [
      'Desain optik asimetris menerangi meja kerja tanpa glare atau pantulan di layar',
      'Indeks rendering warna tinggi Ra>95 bebas flicker untuk kenyamanan mata jangka panjang',
      '3 mode temperatur warna (Warm 2700K, Natural 4000K, Cool White 6500K) + stepless dimming',
      'Daya USB-C praktis langsung dari monitor atau adaptor 5V dengan klip penyeimbang magnetik',
      'Garansi Toko TECHCARE 30 Hari'
    ],
    isBestseller: false,
    rating: 4.9,
    ulasan: 96
  }
];

export const mockCollections = [
  {
    id: 1,
    nama: 'Laptop Second',
    slug: 'laptop-second',
    tagline: 'ThinkPad, MacBook Air, ZenBook & Dell di bawah 10 Juta',
    gambar: '/assets/products/thinkpad-x1-carbon-front.png',
    buttonText: 'LIHAT LAPTOP →'
  },
  {
    id: 2,
    nama: 'RAM & Memori',
    slug: 'ram-memori',
    tagline: 'Kingston FURY Impact, Corsair & Samsung/Hynix SODIMM Tested',
    gambar: '/assets/products/corsair-vengeance-ram.png',
    buttonText: 'LIHAT RAM →'
  },
  {
    id: 3,
    nama: 'SSD & Storage',
    slug: 'ssd-storage',
    tagline: 'Samsung 990, Foresee & Geonix NVMe 128GB serta SATA SSD Teruji',
    gambar: '/images/products/samsung-990-pro-heatsink.png',
    buttonText: 'LIHAT SSD →'
  },
  {
    id: 4,
    nama: 'Monitor Second',
    slug: 'display-monitor',
    tagline: 'Monitor IPS Frameless Bebas Dead Pixel & Garansi Toko',
    gambar: '/assets/products/lg-ultragear-27-ips.png',
    buttonText: 'LIHAT MONITOR →'
  },
  {
    id: 5,
    nama: 'Peripherals Second',
    slug: 'peripherals',
    tagline: 'Mouse Logitech MX/Superlight & Keyboard Mechanical Grade A',
    gambar: '/images/products/logitech-mx-master-3s-graphite.png',
    buttonText: 'LIHAT PERIPHERAL →'
  }
];

export const mockDiscounts = [
  {
    id: 1,
    kode: 'TECHCARE10',
    nama: 'Diskon Pelanggan Baru 10% (Maks. Rp 300rb)',
    tipe: 'persen',
    nilai: 10,
    minBelanja: 500000,
    maksDiskon: 300000,
    aktif: true,
    kuota: 100,
    terpakai: 38,
    berlakuSampai: '2026-12-31'
  },
  {
    id: 2,
    kode: 'UPGRADERAM',
    nama: 'Potongan Rp 50.000 Khusus Upgrade RAM & SSD',
    tipe: 'nominal',
    nilai: 50000,
    minBelanja: 300000,
    maksDiskon: 50000,
    aktif: true,
    kuota: 80,
    terpakai: 24,
    berlakuSampai: '2026-12-31'
  },
  {
    id: 3,
    kode: 'LAPTOP250K',
    nama: 'Hemat Rp 250.000 Pembelian Laptop Second',
    tipe: 'nominal',
    nilai: 250000,
    minBelanja: 5000000,
    maksDiskon: 250000,
    aktif: true,
    kuota: 40,
    terpakai: 15,
    berlakuSampai: '2026-12-31'
  }
];

export const mockOrders = [
  {
    id: 'ord-101',
    nomorPesanan: 'TC-261117-9102',
    tanggal: '2026-11-17T07:15:00Z',
    userEmail: 'buyer@techcare.id',
    customer: {
      nama: 'Budi Santoso',
      email: 'buyer@techcare.id',
      telepon: '081298765432',
      alamat: 'Jl. Senopati No. 42, Kebayoran Baru',
      kota: 'Jakarta Selatan',
      kodePos: '12190'
    },
    items: [
      {
        id: 1,
        nama: 'Lenovo ThinkPad X1 Carbon Gen 9',
        brand: 'LENOVO THINKPAD',
        slug: 'lenovo-thinkpad-x1-carbon-gen-9',
        harga: 8750000,
        jumlah: 1,
        warna: 'Carbon Matte Black',
        specLabel: 'RAM 16GB • SSD 512GB NVMe',
        gambar: '/assets/products/thinkpad-x1-carbon-front.png'
      }
    ],
    subtotal: 8750000,
    diskon: 250000,
    kodeDiskon: 'LAPTOP250K',
    ongkir: 48000,
    uniqueCode: 214,
    total: 8548214,
    totalWeightGram: 1850,
    shippingZone: 'Jabodetabek',
    paymentDeadline: '2026-11-18T07:15:00Z',
    metodeBayar: 'QRIS Instan',
    paymentMethodKey: 'qris',
    paymentStatus: 'paid',
    paymentProofUrl: null,
    paymentNotes: 'Pembayaran QRIS terverifikasi oleh Admin TECHCARE.',
    kurir: 'JNE YES + Packing Kayu (Gratis)',
    resi: 'JNE9812739182ID',
    status: 'Sedang Dikirim',
    statusKey: 'shipped',
    trackingHistory: [
      {
        waktu: '2026-11-18T02:30:00Z',
        status: 'Sedang Diantar Kurir',
        lokasi: 'Jakarta Selatan (Hub Kebayoran)',
        keterangan: 'Paket sedang dibawa kurir JNE menuju alamat penerima.'
      },
      {
        waktu: '2026-11-17T16:40:00Z',
        status: 'Paket Diserahkan ke Kurir',
        lokasi: 'Depok (Workshop TECHCARE)',
        keterangan: 'Paket diserahkan ke JNE YES dengan resi JNE9812739182ID + asuransi penuh.'
      },
      {
        waktu: '2026-11-17T11:20:00Z',
        status: 'Upgrade Spec & 32 Titik QC Teknisi',
        lokasi: 'Depok (Workshop TECHCARE)',
        keterangan: 'Upgrade RAM 16GB + SSD 512GB selesai, lulus stress-test thermal & layar.'
      },
      {
        waktu: '2026-11-17T08:00:00Z',
        status: 'Pembayaran Diverifikasi',
        lokasi: 'Sistem TECHCARE',
        keterangan: 'Pembayaran QRIS sebesar Rp 8.500.000 telah diverifikasi admin.'
      },
      {
        waktu: '2026-11-17T07:15:00Z',
        status: 'Pesanan Dibuat',
        lokasi: 'Online Store TECHCARE',
        keterangan: 'Pesanan #TC-261117-9102 berhasil dibuat.'
      }
    ]
  },
  {
    id: 'ord-102',
    nomorPesanan: 'TC-261118-5521',
    tanggal: '2026-11-18T01:05:00Z',
    userEmail: 'buyer@techcare.id',
    customer: {
      nama: 'Budi Santoso',
      email: 'buyer@techcare.id',
      telepon: '081298765432',
      alamat: 'Jl. Senopati No. 42, Kebayoran Baru',
      kota: 'Jakarta Selatan',
      kodePos: '12190'
    },
    items: [
      {
        id: 5,
        nama: 'Corsair Vengeance LPX Desktop RAM',
        brand: 'CORSAIR',
        slug: 'corsair-vengeance-lpx-desktop-ram',
        harga: 725000,
        jumlah: 1,
        warna: 'Anodized Matte Black',
        specLabel: '16GB (2x8GB Dual) • DDR4 3200MHz',
        gambar: '/assets/products/corsair-vengeance-ram.png'
      }
    ],
    subtotal: 725000,
    diskon: 50000,
    kodeDiskon: 'UPGRADERAM',
    ongkir: 16000,
    uniqueCode: 487,
    total: 691487,
    totalWeightGram: 180,
    shippingZone: 'Jabodetabek',
    paymentDeadline: new Date(Date.now() + 18 * 60 * 60 * 1000).toISOString(),
    metodeBayar: 'Transfer Bank (BCA)',
    paymentMethodKey: 'bank_transfer',
    paymentStatus: 'awaiting_verification',
    paymentProofUrl: '/images/qris-techcare.svg',
    paymentNotes: 'Transfer BCA a.n. Budi Santoso pukul 08:10 WIB',
    kurir: 'SiCepat BEST (Gratis Ongkir)',
    resi: null,
    status: 'Menunggu Verifikasi',
    statusKey: 'awaiting_verification',
    trackingHistory: [
      {
        waktu: '2026-11-18T01:12:00Z',
        status: 'Bukti Pembayaran Diunggah',
        lokasi: 'Online Store TECHCARE',
        keterangan: 'Pembeli mengunggah bukti transfer BCA. Menunggu verifikasi Admin.'
      },
      {
        waktu: '2026-11-18T01:05:00Z',
        status: 'Pesanan Dibuat',
        lokasi: 'Online Store TECHCARE',
        keterangan: 'Pesanan #TC-261118-5521 berhasil dibuat, menunggu pembayaran.'
      }
    ]
  },
  {
    id: 'ord-103',
    nomorPesanan: 'TC-261115-4310',
    tanggal: '2026-11-15T14:30:00Z',
    userEmail: 'siti.rahma@email.com',
    customer: {
      nama: 'Siti Rahmawati',
      email: 'siti.rahma@email.com',
      telepon: '085712398412',
      alamat: 'Jl. Dago Asri V No. 12',
      kota: 'Bandung',
      kodePos: '40135'
    },
    items: [
      {
        id: 9,
        nama: 'Logitech MX Master 3S Wireless',
        brand: 'LOGITECH',
        slug: 'logitech-mx-master-3s-second',
        harga: 1090000,
        jumlah: 1,
        warna: 'Graphite Black',
        specLabel: 'Grade A+ • Include Logi Bolt',
        gambar: '/images/products/logitech-mx-master-3s-graphite.png'
      }
    ],
    subtotal: 1090000,
    diskon: 109000,
    kodeDiskon: 'TECHCARE10',
    ongkir: 16000,
    uniqueCode: 319,
    total: 997319,
    totalWeightGram: 320,
    shippingZone: 'Jawa Barat & Banten',
    paymentDeadline: '2026-11-16T14:30:00Z',
    metodeBayar: 'Transfer Bank (BCA)',
    paymentMethodKey: 'bank_transfer',
    paymentStatus: 'paid',
    paymentProofUrl: null,
    paymentNotes: 'Pembayaran lunas terverifikasi.',
    kurir: 'JNE Reguler (Gratis Ongkir)',
    resi: 'JNE7712093811ID',
    status: 'Selesai',
    statusKey: 'completed',
    trackingHistory: [
      {
        waktu: '2026-11-17T06:20:00Z',
        status: 'Pesanan Diterima & Selesai',
        lokasi: 'Bandung',
        keterangan: 'Pembeli mengonfirmasi barang diterima dalam kondisi mulus.'
      },
      {
        waktu: '2026-11-16T04:10:00Z',
        status: 'Paket Dikirim',
        lokasi: 'Depok (Workshop TECHCARE)',
        keterangan: 'Diserahkan ke JNE Reguler dengan resi JNE7712093811ID.'
      },
      {
        waktu: '2026-11-15T15:00:00Z',
        status: 'Pembayaran Diverifikasi & QC',
        lokasi: 'Workshop TECHCARE',
        keterangan: 'Pembayaran dikonfirmasi admin, unit disterilisasi & dikemas.'
      },
      {
        waktu: '2026-11-15T14:30:00Z',
        status: 'Pesanan Dibuat',
        lokasi: 'Online Store TECHCARE',
        keterangan: 'Pesanan #TC-261115-4310 berhasil dibuat.'
      }
    ]
  }
];
