export const articles = [
  {
    slug: "public-traded-partnership",
    category: "Investment Structure",
    tags: ["PTP", "Tax", "Partnership", "K-1"],
    minutes: 9,
    views: 4280,
    downloads: 312,
    accent: "from-violet-500 to-cyan-400",
    title: {
      id: "Public Traded Partnership: Struktur, Distribusi, dan Pajak",
      en: "Publicly Traded Partnership: Structure, Distributions, and Taxes",
    },
    abstract: {
      id: "Penjelasan modern tentang PTP, perbedaan dengan PT, kepemilikan unit, distribusi, Form K-1, dan batasan regulasi.",
      en: "A modern explainer on PTPs, how they differ from corporations, unit ownership, distributions, Schedule K-1, and regulatory limits.",
    },
    citation:
      "Student Research Portfolio. (2026). Publicly Traded Partnership: Structure, Distributions, and Taxes.",
    sections: {
      id: [
        {
          heading: "Ringkasan",
          body: [
            "Public Traded Partnership (PTP) adalah bentuk kemitraan yang diperdagangkan di pasar publik, di mana investor dianggap sebagai partner dalam perusahaan tersebut. Struktur ini biasanya digunakan oleh perusahaan-perusahaan di Amerika Serikat dan melibatkan dua pihak utama, yaitu General Partner (GP) dan Limited Partner (LP).",
            "General Partner bertugas mengelola dan menjalankan operasional perusahaan, sementara Limited Partner adalah investor yang menanamkan modal namun tidak terlibat langsung dalam pengelolaan.",
            "Dalam pembagian keuntungan, PTP tidak menggunakan istilah dividen seperti pada PT, melainkan distribusi. Pada PT, dividen yang diterima investor umumnya sudah dipotong pajak oleh perusahaan. Pada PTP, distribusi diberikan langsung kepada investor sehingga kewajiban pajak ditanggung masing-masing individu.",
            "Investor juga bisa mendapatkan keuntungan atau kerugian dari selisih harga beli dan harga jual unit kepemilikannya di pasar. Namun, ada kompleksitas tambahan seperti laporan pajak khusus, misalnya Form K-1 di AS, yang merinci bagian pendapatan, biaya, dan kewajiban pajak masing-masing investor.",
            "Secara keseluruhan, PTP dan PT sama-sama dapat menjadi instrumen investasi publik, tetapi berbeda dalam struktur hukum, cara pembagian keuntungan, dan sistem perpajakan. PTP lebih umum di Amerika Serikat dan belum banyak diadopsi dalam sistem perusahaan di Indonesia.",
          ],
        },
        {
          heading: "FAQ",
          body: [
            "Apa bedanya dividen dan distribusi? Dividen adalah pembagian keuntungan dari PT kepada pemegang saham setelah perusahaan membayar pajak. Distribusi adalah pembagian keuntungan dari struktur kemitraan seperti PTP yang langsung diberikan ke investor, di mana pajak umumnya dihitung di tingkat investor.",
            "Apa perbedaan PT dan PTP? PT membayar pajak di tingkat perusahaan sebelum membagikan dividen. PTP menggunakan sistem pass-through, di mana laba tidak dikenakan pajak di tingkat entitas, tetapi dialirkan ke investor untuk dikenakan pajak secara individu.",
            "Bagaimana kepemilikannya? Pada PTP, investor disebut unit holder dan memiliki bagian ekonomi atas aset serta pendapatan perusahaan sesuai porsi unit. Pada PT, investor adalah shareholder yang memiliki saham, dapat menerima dividen, dan biasanya punya hak suara dalam RUPS.",
            "Apa itu Form K-1? Schedule K-1 dari Form 1065 adalah dokumen pajak kemitraan di AS yang melaporkan bagian pendapatan, kerugian, potongan, dan kredit pajak milik setiap investor. Form ini sering dianggap rumit dan dapat diterbitkan lebih lambat.",
            "Apa kekurangan PTP? Pajak lebih rumit, Form K-1 sering terlambat dan detail, serta pilihan investasi biasanya terbatas pada sektor tertentu seperti energi, sumber daya alam, real estate, atau infrastruktur.",
            "Apakah semua perusahaan Amerika menggunakan PTP? Tidak. Sebagian besar perusahaan menggunakan struktur corporation. PTP hanya digunakan oleh bisnis tertentu dengan arus kas stabil dan aset jangka panjang. Agar memenuhi syarat pass-through, minimal 90% pendapatan harus berasal dari sumber tertentu seperti sumber daya alam, real estat, atau komoditas.",
          ],
        },
      ],
      en: [
        {
          heading: "Overview",
          body: [
            "A Publicly Traded Partnership (PTP) is a partnership structure traded on public markets, where investors are considered partners in the business. It is common in the United States and involves two key parties: the General Partner (GP) and the Limited Partner (LP).",
            "The General Partner manages the company's operations, while the Limited Partner provides capital without direct involvement in management.",
            "A PTP does not use the term dividends as corporations do. It uses distributions. Corporate dividends are generally taxed through the company structure, while PTP distributions are passed to investors, who are responsible for their own tax obligations.",
            "Investors can also realize gains or losses from price differences, similar to stocks. The added complexity is specialized tax reporting such as Schedule K-1, which details each investor's share of income, expenses, and tax liabilities.",
            "Overall, PTPs and corporations can both be publicly traded investment instruments, but they differ in legal structure, profit distribution, and taxation. PTPs are more common in the United States and are not widely adopted in Indonesia.",
          ],
        },
        {
          heading: "FAQ",
          body: [
            "What is the difference between dividend and distribution? A dividend is a profit distribution from a corporation after corporate tax. A distribution is a payout from a partnership structure passed directly to investors, where taxes are generally handled at investor level.",
            "What is the difference between PT and PTP? A corporation pays taxes at the corporate level before dividends. A PTP is a pass-through entity, meaning income is passed directly to investors for personal tax reporting.",
            "How does ownership work? In a PTP, investors are unit holders who own an economic share of assets and income. In a PT, investors are shareholders who own shares, may receive dividends, and usually have voting rights.",
            "What is Form K-1? Schedule K-1 from Form 1065 is a U.S. tax document used by partnerships to report an investor's share of income, losses, deductions, and credits. It is detailed and often issued later than other tax documents.",
            "What are the disadvantages? Taxes are more complex, K-1 reports may be late and detailed, and PTPs are usually concentrated in specific sectors such as energy or natural resources.",
            "Do all U.S. companies use PTPs? No. Most companies are corporations. PTPs are limited by regulation, including the requirement that at least 90% of income come from qualifying sources such as natural resources, real estate, or commodities.",
          ],
        },
      ],
    },
  },
  {
    slug: "two-factor-authentication",
    category: "Security",
    tags: ["2FA", "TOTP", "Gotrade", "Account Security"],
    minutes: 7,
    views: 3910,
    downloads: 244,
    accent: "from-cyan-400 to-blue-500",
    title: { id: "Two-Factor Authentication di Gotrade", en: "Two-Factor Authentication on Gotrade" },
    abstract: {
      id: "Panduan mengaktifkan, menggunakan, memulihkan, dan memahami risiko 2FA berbasis aplikasi autentikator.",
      en: "A guide to enabling, using, recovering, and understanding authenticator-app based 2FA.",
    },
    citation: "Student Research Portfolio. (2026). Two-Factor Authentication on Gotrade.",
    sections: {
      id: [
        {
          heading: "Panduan 2FA",
          body: [
            "Two-Factor Authentication (2FA) menambahkan lapisan keamanan ekstra pada akun Gotrade. Meskipun seseorang memiliki akses ke email kamu, mereka tetap tidak bisa mengakses akunmu tanpa langkah verifikasi kedua.",
            "Cara mengaktifkan: buka aplikasi Gotrade, masuk ke Profile atau Profil, pilih Security atau Keamanan, lanjutkan ke Authenticator app, unduh aplikasi autentikator seperti Google Authenticator, Authy, atau Microsoft Authenticator, pindai kode QR, lalu masukkan kode 6 digit untuk konfirmasi.",
            "Saat login, masukkan email dan OTP atau magic link seperti biasa, buka aplikasi autentikator, cari entri Gotrade, lalu masukkan kode 6 digit yang diperbarui setiap 30 detik.",
            "Semua aplikasi autentikator berbasis TOTP dapat digunakan. Authy direkomendasikan karena mendukung pencadangan cloud sehingga pemulihan lebih mudah saat kehilangan ponsel.",
          ],
        },
        {
          heading: "Pemulihan dan Risiko",
          body: [
            "Jika kehilangan akses ke aplikasi autentikator, hubungi support@heygotrade.com dengan email terdaftar dan penjelasan singkat. Tim support akan memverifikasi identitas sebelum menonaktifkan atau mereset 2FA.",
            "Jika masih memiliki akses, 2FA dapat dinonaktifkan dari Profile → Security → Disable 2FA dan dikonfirmasi memakai kode autentikator saat ini.",
            "Ganti ponsel dapat memengaruhi 2FA karena kode terhubung ke aplikasi di perangkat saat ini. Sebelum ganti ponsel, transfer akun autentikator atau nonaktifkan 2FA lalu aktifkan kembali di perangkat baru.",
            "Hindari login di perangkat publik atau bersama. Risiko utama 2FA adalah phishing melalui halaman palsu dan SIM swap pada 2FA berbasis SMS. Gotrade menggunakan aplikasi autentikator, bukan SMS, sehingga tidak rentan terhadap SIM swap.",
          ],
        },
      ],
      en: [
        {
          heading: "2FA Guide",
          body: [
            "Two-Factor Authentication (2FA) adds an extra layer of security to your Gotrade account. Even if someone has access to your email, they cannot access your account without the second verification step.",
            "To enable it, open the Gotrade app, go to Profile → Security → Authenticator app, continue setup, download an authenticator app if needed, scan the QR code, and enter the 6-digit code to confirm.",
            "When logging in, enter your email and OTP or magic link as usual, open your authenticator app, find the Gotrade entry, and enter the 6-digit code that refreshes every 30 seconds.",
            "Any TOTP-compatible authenticator app works, including Google Authenticator, Authy, and Microsoft Authenticator. Authy is recommended because it supports cloud backup.",
          ],
        },
        {
          heading: "Recovery and Risks",
          body: [
            "If you lose access to your authenticator app, contact support@heygotrade.com with your registered email and a short description. Support will verify your identity before disabling or resetting 2FA.",
            "If you still have access, disable 2FA from Profile → Security → Disable 2FA and confirm with your current authenticator code.",
            "Switching phones affects 2FA because it is tied to the authenticator app on your current device. Transfer authenticator accounts or disable and re-enable 2FA on the new device.",
            "Avoid shared or public devices. Key risks include phishing through fake login pages and SIM swap for SMS-based 2FA. Gotrade uses authenticator apps rather than SMS, which avoids SIM swap exposure.",
          ],
        },
      ],
    },
  },
  {
    slug: "gotrade-social",
    category: "Social Investing",
    tags: ["Gotrade Social", "Portfolio", "Learning", "Investing"],
    minutes: 5,
    views: 2870,
    downloads: 181,
    accent: "from-fuchsia-500 to-violet-500",
    title: { id: "Gotrade Social: Belajar dari Investor Lain", en: "Gotrade Social: Learning from Other Investors" },
    abstract: {
      id: "Fitur investasi sosial untuk mengamati portofolio, mengikuti investor, dan belajar dari aktivitas investasi nyata.",
      en: "A social investing feature for observing portfolios, following investors, and learning from real investment behavior.",
    },
    citation: "Student Research Portfolio. (2026). Gotrade Social: Learning from Other Investors.",
    sections: {
      id: [
        {
          heading: "Konsep",
          body: [
            "Gotrade Social adalah fitur investasi sosial yang memungkinkan pengguna mengeksplorasi, mengamati, dan belajar dari investor lain di dalam platform.",
            "Fitur ini memberikan transparansi terhadap portofolio tertentu, termasuk saham apa saja yang dimiliki pengguna lain dan bagaimana kinerja investasinya dari waktu ke waktu.",
            "Tujuannya adalah membuat investasi lebih mudah dipahami dan edukatif, terutama bagi pemula yang ingin belajar dari praktik langsung, bukan hanya teori.",
          ],
        },
        {
          heading: "Cara Kerja",
          body: [
            "Pengguna dapat mengikuti investor lain dan melihat komposisi portofolio, transaksi, serta riwayat kinerja. Transparansi ini membantu mengenali gaya investasi seperti long-term investing atau active trading.",
            "Gotrade Social tidak memiliki fitur copy trading otomatis. Pengguna bisa meniru secara manual, tetapi harus memahami alasan di balik setiap keputusan karena tujuan, jangka waktu, dan toleransi risiko setiap investor berbeda.",
          ],
        },
      ],
      en: [
        {
          heading: "Concept",
          body: [
            "Gotrade Social is a social investing feature that allows users to explore, observe, and learn from other investors within the platform.",
            "It provides visibility into selected portfolios, including what stocks other users hold and how their investments perform over time.",
            "The feature is designed to make investing more accessible and educational, especially for beginners who want to understand real-world strategies rather than just theory.",
          ],
        },
        {
          heading: "How It Works",
          body: [
            "Users can follow other investors, track portfolio composition, see trade updates, and analyze performance history. This helps identify investing styles such as long-term investing or active trading.",
            "There is no automatic copy-trading feature. Users can manually replicate trades, but should understand the reasoning behind each decision because every investor has different goals, time horizons, and risk tolerance.",
          ],
        },
      ],
    },
  },
  {
    slug: "options-seller",
    category: "Derivatives",
    tags: ["Options", "Premium", "Risk", "Covered Call"],
    minutes: 10,
    views: 5120,
    downloads: 409,
    accent: "from-purple-500 to-rose-400",
    title: { id: "Dasar-Dasar Options Seller", en: "The Basics of Options Seller" },
    abstract: {
      id: "Panduan menjual options, premi, expiry, assignment, covered call, cash-secured put, dan risiko utama.",
      en: "A guide to selling options, premiums, expiry, assignment, covered calls, cash-secured puts, and core risks.",
    },
    citation: "Student Research Portfolio. (2026). The Basics of Options Seller.",
    sections: {
      id: [
        {
          heading: "Dasar dan Expiry",
          body: [
            "Saat kamu menjual kontrak opsi di Gotrade, kamu menerima premi di muka dari pembeli. Sebagai imbalannya, kamu menanggung kewajiban jika pembeli menggunakan haknya sebelum kontrak berakhir.",
            "Jika pembeli tidak menggunakan haknya, kontrak kadaluarsa dan kamu menyimpan seluruh premi. Setiap kontrak memiliki tanggal kadaluarsa yang ditampilkan di aplikasi sesuai ketentuan bursa, misalnya 1 minggu, 1 bulan, atau 3 bulan.",
            "Semakin panjang waktu hingga kadaluarsa, semakin besar premi yang diterima, tetapi semakin banyak waktu bagi pasar untuk bergerak melawan posisi.",
          ],
        },
        {
          heading: "Risiko dan Strategi",
          body: [
            "Risiko utama meliputi potensi untung terbatas dan potensi rugi besar, assignment risk, market shock, margin call, forced liquidation, dan early assignment pada opsi gaya Amerika.",
            "Penjual call option memberi pembeli hak membeli saham di strike price dan untung ketika saham tetap di bawah strike. Penjual put option memberi pembeli hak menjual saham di strike price dan untung ketika saham tetap di atas strike.",
            "Gotrade menawarkan covered call dan cash-secured put karena keduanya adalah strategi menjual opsi yang umum dan lebih terukur dibanding naked options selling. Covered call mengharuskan kepemilikan saham, sedangkan cash-secured put mengharuskan kas yang cukup.",
            "Ketika assignment terjadi, sistem kliring memproses otomatis. Untuk call, seller wajib menjual saham di strike price. Untuk put, seller wajib membeli saham di strike price. Tidak ada strategi yang selalu lebih menguntungkan; hasil bergantung pada kondisi pasar dan analisis.",
          ],
        },
      ],
      en: [
        {
          heading: "Basics and Expiry",
          body: [
            "When you sell an options contract on Gotrade, you collect a premium upfront from the buyer. In exchange, you take on an obligation if the buyer exercises before the contract expires.",
            "If the buyer does not exercise, the contract expires and you keep the full premium. Each contract has an expiry date shown in the app according to exchange rules, such as 1 week, 1 month, or 3 months out.",
            "The longer the time to expiry, the larger the premium you receive, but the more time the market has to move against your position.",
          ],
        },
        {
          heading: "Risks and Strategies",
          body: [
            "Core risks include limited upside, potentially large losses, assignment risk, market shock, margin calls, forced liquidation, and early assignment for American-style options.",
            "A call option seller gives the buyer the right to purchase stock at the strike price and profits when the stock stays below the strike. A put option seller gives the buyer the right to sell stock at the strike and profits when the stock stays above the strike.",
            "Gotrade offers covered calls and cash-secured puts because they are common defined-risk selling strategies compared with naked options selling. Covered calls require ownership of the stock, while cash-secured puts require enough cash to fulfill the obligation.",
            "When assignment occurs, the clearing system processes it automatically. For a call, the seller sells stock at the strike. For a put, the seller buys stock at the strike. Neither strategy is inherently more profitable; profitability depends on market conditions and analysis.",
          ],
        },
      ],
    },
  },
  {
    slug: "return-of-capital",
    category: "Tax Strategy",
    tags: ["ROC", "Dividend", "Tax Deferral", "Capital Gains"],
    minutes: 7,
    views: 3640,
    downloads: 226,
    accent: "from-emerald-400 to-cyan-400",
    title: { id: "Return of Capital: Efisiensi atau Sinyal Bahaya?", en: "Return of Capital: Efficiency or Warning Signal?" },
    abstract: {
      id: "Analisis Return of Capital, efisiensi pajak, dampak jangka panjang, dan tanda ROC yang merusak nilai investasi.",
      en: "An analysis of Return of Capital, tax efficiency, long-term impact, and warning signs that ROC is destroying value.",
    },
    citation: "Student Research Portfolio. (2026). Return of Capital: Efficiency or Warning Signal?",
    sections: {
      id: [
        {
          heading: "Pertanyaan Kunci",
          body: [
            "Bahaya nyata jika perusahaan memberikan ROC terus-menerus tanpa laba bersih adalah perusahaan sedang melikuidasi dirinya dari dalam. Mereka mengembalikan uang investor untuk menjaga tampilan yield tinggi, yang lama-kelamaan menghancurkan nilai intrinsik.",
            "ROC sering dianggap menguntungkan karena efisiensi pajak. Berbeda dengan dividen yang biasanya langsung dipajaki, ROC tidak langsung dikenakan pajak dan memberi tax deferral sampai aset dijual.",
            "Investor jangka panjang paling terdampak. Mereka menikmati arus kas tanpa pajak selama bertahun-tahun, tetapi basis biaya terus turun sehingga saat aset dijual setelah 10 atau 20 tahun, tagihan capital gains bisa menjadi sangat besar.",
          ],
        },
        {
          heading: "Tanda ROC Beracun",
          body: [
            "ROC menjadi beracun ketika perusahaan membagikan kas lebih banyak daripada yang dihasilkan dari operasi. Bandingkan distribusi dengan Distributable Cash Flow atau Free Cash Flow.",
            "Jika perusahaan terus membayar ROC sementara NAV menyusut dan utang meningkat, perusahaan sedang membayar investor memakai uang pinjaman atau menjual aset penting.",
            "Perbedaan ROC dengan menjual sebagian saham adalah kepemilikan. Saat menjual saham, persentase kepemilikan berkurang. Dengan ROC, jumlah saham dan persentase kepemilikan tetap sama, sambil tetap mempertahankan peluang pemulihan atau pertumbuhan masa depan.",
          ],
        },
      ],
      en: [
        {
          heading: "Key Questions",
          body: [
            "The real danger of a company paying ROC consistently without net income is that it may be liquidating itself from within. It returns investor capital to maintain a high-yield appearance, eventually destroying intrinsic value.",
            "ROC is often considered advantageous because of tax efficiency. Unlike dividends, which are usually taxed when received, ROC is not immediately taxable and allows tax deferral until the asset is sold.",
            "Long-term investors are most affected. They may enjoy tax-free cash flow for years, but their cost basis keeps falling, creating a potentially large capital gains bill after 10 or 20 years.",
          ],
        },
        {
          heading: "When ROC Turns Toxic",
          body: [
            "ROC becomes toxic when a company pays out more cash than it generates from operations. Compare distributions with Distributable Cash Flow or Free Cash Flow.",
            "If ROC continues while NAV shrinks and debt rises, the company may be paying investors with borrowed money or by selling important assets.",
            "The difference between ROC and selling shares is ownership. Selling shares reduces ownership percentage. ROC lets investors keep the same number of shares and the same ownership percentage while retaining future recovery potential.",
          ],
        },
      ],
    },
  },
];

export const stats = [
  { label: "Research Views", value: 19820 },
  { label: "Downloads", value: 1372 },
  { label: "Categories", value: 5 },
  { label: "Avg. Reading Time", value: 8, suffix: " min" },
];

export const timeline = [
  "Built a bilingual research writing archive for finance and product education.",
  "Completed security documentation on 2FA and account recovery workflows.",
  "Published investment explainers on PTP, ROC, options selling, and social investing.",
  "Prepared portfolio content for scholarship, internship, and university applications.",
];
