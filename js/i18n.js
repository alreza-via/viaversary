/* =========================================================
   i18n — Data Team Via 15th Anniversary
   Two locales: en (English) and id (Bahasa Indonesia).
   Strings may contain <mark>…</mark> when the element is
   marked with data-i18n-html. Team names use *asterisks* to
   mark the nickname; main.js converts them into <mark>.
   ========================================================= */
(function (global) {
  'use strict';

  var translations = {
    en: {
      doc: {
        title: 'Data Team Via.com Indonesia — 15th Anniversary',
        desc: 'Data Team presentation for Via.com Indonesia\'s 15th anniversary. One Truth. Clear Causes. Real Growth.'
      },

      ui: {
        stage: 'Data Team Via 15th anniversary presentation',
        prev: 'Previous slide',
        next: 'Next slide',
        themeToDark: 'Switch to dark theme',
        themeToLight: 'Switch to light theme',
        langSwitch: 'Switch language to Indonesian',
        langLabel: 'ID',
        fsEnter: 'Enter fullscreen',
        fsExit: 'Exit fullscreen',
        progress: 'Slide progress',
        goto: 'Go to slide {n}',
        shotPrev: 'Previous screenshot',
        shotNext: 'Next screenshot'
      },

      s1: {
        aria: 'Slide 1 of 8: Data Team Via.com Indonesia',
        kicker: 'Data Team · 15th Anniversary',
        title1: 'Data Team',
        title2: 'Via.com <mark>Indonesia</mark>',
        tagline: 'Take Complexity Out. Bring Quality and Affordability in.',
        vertical: 'One Truth · Clear Causes · Real Growth'
      },

      s2: {
        aria: 'Slide 2 of 8: Meet the team',
        kicker: '02 / Who we are',
        title: 'Meet the<br><mark>Team</mark>',
        note: 'Small team. Wide impact.'
      },
      team: {
        alt1: 'Portrait of Willy Rizkiyan, Solution Architect',
        alt2: 'Portrait of Alreza M Amror, Development',
        role1: 'Solution Architect',
        role2: 'Development',
        name1: '*Willy* Rizkiyan',
        name2: '*Alreza* M Amror'
      },

      s3: {
        aria: 'Slide 3 of 8: Our role',
        kicker: '03 / Our role',
        statement: 'Build <mark>Visibility</mark>',
        note: 'We turn raw data into one shared, trusted view of the business.',
        card1: { title: 'Reporting Automations', desc: 'Reports that run themselves.' },
        card2: { title: 'Single Source of Truth', desc: 'One number. One definition.' },
        card3: { title: 'Root Cause Analytics', desc: 'Find the why, not just the what.' },
        card4: { title: 'Revenue Optimizations', desc: 'Turn insight into action.' }
      },

      s4: {
        aria: 'Slide 4 of 8: Our contribution',
        kicker: '04 / Our contribution',
        title: 'What we <mark>shipped</mark>'
      },
      c1: {
        aria: 'SSOT screenshots',
        chip: '01',
        title: 'SSOT',
        sub: 'One trusted data layer.',
        impact: 'Easy access to information',
        alt1: 'Code editor showing the KYC dashboard automation scripts',
        alt2: 'Database client running a sales flight query with materialized views'
      },
      c2: {
        aria: 'Automated Report screenshots',
        chip: '02',
        title: 'Automated Report',
        sub: 'Automated manual eforts',
        impact: 'Reduce manual workload',
        alt1: 'Automated morning balance email with an attached spreadsheet'
      },
      c3: {
        aria: 'Dashboard Dev screenshots',
        chip: '03',
        title: 'Dashboard Dev',
        sub: 'Power BI - Data Studio - Dash',
        impact: 'Faster decision making',
        alt1: 'Power BI summary dashboard with agents, transactions and sales trend',
        alt2: 'Product funnel dashboard showing search, review and booking metrics'
      },

      s5: {
        aria: 'Slide 5 of 8: Challenges and opportunities',
        kicker: '05 / Our opportunity',
        titleA: 'Challenges',
        titleB: 'Opportunities',
        colChallenge: 'Challenges',
        colOpp: 'Opportunities',
        c1: 'High Operational Load (Data and Reporting)',
        o1: 'Automated Report and Database Management Clarity',
        c2: 'Limited Access to All Database',
        o2: 'Data Integration Main DB / Scraping',
        c3: 'Deeper Business Acumen',
        o3: 'Partnering with Other Department',
        c4: 'End to End VIA Portal Process Flow',
        o4: 'Process Understanding',
        c5: 'Request-based Workflow',
        o5: 'Data Proactive and Automated Alert'
      },

      s6: {
        aria: 'Slide 6 of 8: Our connection',
        kicker: '06 / Our connection',
        title: 'Who we <mark>connect with</mark>',
        diagram: 'Hub and spoke diagram: Data Team at the center, connected to Product Team, Marketing, IT, Commercial, Operation, Finance and Distribution.',
        center: 'Data Team',
        n1: 'Product Team',
        n2: 'Marketing',
        n3: 'IT',
        n4: 'Commercial',
        n5: 'Operation',
        n6: 'Finance',
        n7: 'Distribution'
      },

      s7: {
        aria: 'Slide 7 of 8: Our future',
        kicker: '07 / Our future',
        title: 'Where we\'re <mark>heading</mark>',
        band: 'One Truth. Clear Causes. Real Growth',
        i1: {
          tag: 'One Truth',
          title: 'Database management and optimization',
          desc: 'A clean, governed and fast data foundation.'
        },
        i2: {
          tag: 'Clear Causes',
          title: 'Automation workflow',
          desc: 'Less manual work. More repeatable results.'
        },
        i3: {
          tag: 'Real Growth',
          title: 'Predictive and Perspective Analytics',
          desc: 'From reporting the past to shaping what comes next.'
        }
      },

      s8: {
        aria: 'Slide 8 of 8: Thank you',
        kicker: 'Data Team · Via.com Indonesia',
        thanksAlt: '<mark>Terima kasih</mark>',
        tagline: 'One Truth. Clear Causes. Real Growth',
        note: '2026 · 15th Anniversary'
      }
    },

    id: {
      doc: {
        title: 'Tim Data Via.com Indonesia — Ulang Tahun ke-15',
        desc: 'Presentasi Tim Data untuk ulang tahun ke-15 Via.com Indonesia. One Truth. Clear Causes. Real Growth.'
      },

      ui: {
        stage: 'Presentasi Tim Data Via ulang tahun ke-15',
        prev: 'Slide sebelumnya',
        next: 'Slide berikutnya',
        themeToDark: 'Ganti ke tema gelap',
        themeToLight: 'Ganti ke tema terang',
        langSwitch: 'Ganti bahasa ke Inggris',
        langLabel: 'EN',
        fsEnter: 'Masuk mode layar penuh',
        fsExit: 'Keluar dari layar penuh',
        progress: 'Progres slide',
        goto: 'Buka slide {n}',
        shotPrev: 'Tangkapan layar sebelumnya',
        shotNext: 'Tangkapan layar berikutnya'
      },

      s1: {
        aria: 'Slide 1 dari 8: Tim Data Via.com Indonesia',
        kicker: 'Tim Data · Ulang Tahun ke-15',
        title1: 'Data Team',
        title2: 'Via.com <mark>Indonesia</mark>',
        tagline: 'One Truth. Clear Causes. Real Growth',
        vertical: 'One Truth · Clear Causes · Real Growth'
      },

      s2: {
        aria: 'Slide 2 dari 8: Kenali tim kami',
        kicker: '02 / Siapa kami',
        title: 'Kenali<br><mark>Tim</mark> Kami',
        note: 'Tim kecil. Dampak luas.'
      },
      team: {
        alt1: 'Foto Willy Rizkiyan, Solution Architect',
        alt2: 'Foto Alreza M Amror, Development',
        role1: 'Solution Architect',
        role2: 'Development',
        name1: '*Willy* Rizkiyan',
        name2: '*Alreza* M Amror'
      },

      s3: {
        aria: 'Slide 3 dari 8: Peran kami',
        kicker: '03 / Peran kami',
        statement: 'Bangun <mark>Visibilitas</mark>',
        note: 'Kami mengubah data mentah menjadi satu pandangan bisnis yang sama dan terpercaya.',
        card1: { title: 'Otomasi Pelaporan', desc: 'Laporan yang berjalan sendiri.' },
        card2: { title: 'Sumber Kebenaran Tunggal', desc: 'Satu angka. Satu definisi.' },
        card3: { title: 'Analitik Akar Masalah', desc: 'Temukan sebabnya, bukan hanya angkanya.' },
        card4: { title: 'Optimasi Pendapatan', desc: 'Insight menjadi aksi.' }
      },

      s4: {
        aria: 'Slide 4 dari 8: Kontribusi kami',
        kicker: '04 / Kontribusi kami',
        title: 'Yang kami <mark>kerjakan</mark>'
      },
      c1: {
        aria: 'Tangkapan layar SSOT',
        chip: '01',
        title: 'SSOT',
        sub: 'Satu lapisan data terpercaya.',
        impact: 'Kemudahan mengakses informasi',
        alt1: 'Editor kode menampilkan skrip otomasi dashboard KYC',
        alt2: 'Aplikasi database menjalankan query sales flight dengan materialized view'
      },
      c2: {
        aria: 'Tangkapan layar Automated Report',
        chip: '02',
        title: 'Automated Report',
        sub: 'Morning balance, dikirim oleh bot.',
        impact: 'Mengurangi beban kerja manual',
        alt1: 'Email morning balance otomatis dengan lampiran spreadsheet'
      },
      c3: {
        aria: 'Tangkapan layar Dashboard Dev',
        chip: '03',
        title: 'Dashboard Dev',
        sub: 'Power BI dan funnel produk.',
        impact: 'Keputusan lebih cepat',
        alt1: 'Dashboard ringkasan Power BI dengan agen, transaksi, dan tren penjualan',
        alt2: 'Dashboard funnel produk menampilkan metrik pencarian, review, dan booking'
      },

      s5: {
        aria: 'Slide 5 dari 8: Tantangan dan peluang',
        kicker: '05 / Peluang kami',
        titleA: 'Tantangan',
        titleB: 'Peluang',
        colChallenge: 'Tantangan',
        colOpp: 'Peluang',
        c1: 'Beban Operasional Tinggi (Data dan Pelaporan)',
        o1: 'Laporan Otomatis dan Kejelasan Manajemen Database',
        c2: 'Akses Terbatas ke Seluruh Database',
        o2: 'Integrasi Data Main DB / Scraping',
        c3: 'Pemahaman Bisnis yang Lebih Dalam',
        o3: 'Berkolaborasi dengan Departemen Lain',
        c4: 'Alur Proses Portal VIA End to End',
        o4: 'Pemahaman Proses',
        c5: 'Alur Kerja Berbasis Permintaan',
        o5: 'Data Proaktif dan Alert Otomatis'
      },

      s6: {
        aria: 'Slide 6 dari 8: Koneksi kami',
        kicker: '06 / Koneksi kami',
        title: 'Dengan siapa kami <mark>terhubung</mark>',
        diagram: 'Diagram hub dan spoke: Data Team di tengah, terhubung dengan Product Team, Marketing, IT, Commercial, Operation, Finance, dan Distribution.',
        center: 'Data Team',
        n1: 'Product Team',
        n2: 'Marketing',
        n3: 'IT',
        n4: 'Commercial',
        n5: 'Operation',
        n6: 'Finance',
        n7: 'Distribution'
      },

      s7: {
        aria: 'Slide 7 dari 8: Masa depan kami',
        kicker: '07 / Masa depan kami',
        title: 'Ke mana kami <mark>melangkah</mark>',
        band: 'One Truth. Clear Causes. Real Growth',
        i1: {
          tag: 'One Truth',
          title: 'Manajemen dan optimasi database',
          desc: 'Fondasi data yang rapi, terkelola, dan cepat.'
        },
        i2: {
          tag: 'Clear Causes',
          title: 'Alur kerja otomasi',
          desc: 'Lebih sedikit kerja manual. Hasil lebih konsisten.'
        },
        i3: {
          tag: 'Real Growth',
          title: 'Analitik prediktif dan perspektif',
          desc: 'Dari melaporkan masa lalu menjadi membentuk langkah berikutnya.'
        }
      },

      s8: {
        aria: 'Slide 8 dari 8: Terima kasih',
        kicker: 'Tim Data · Via.com Indonesia',
        thanksAlt: '<mark>Terima kasih</mark>',
        tagline: 'One Truth. Clear Causes. Real Growth',
        note: '2026 · Ulang Tahun ke-15'
      }
    }
  };

  global.TRANSLATIONS = translations;
})(window);
