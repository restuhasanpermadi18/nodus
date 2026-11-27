export const INITIAL_USER_DEALS = [
  {
    id: 'deal-1',
    brandName: 'Somethinc',
    sourceType: 'AGENCY',
    agencyName: 'Nusantaratalent Agency',
    amount: 2500000,
    deadlineDate: '2026-11-28',
    paymentDueDate: '2026-12-28',
    status: 'IN_PROGRESS',
    deliverables: ['1x TikTok Video', '1x IG Reels Mirror'],
    picName: 'Kak Dinda (NT)',
    picWhatsapp: '6281234567890',
    isPublicCv: false,
  },
  {
    id: 'deal-2',
    brandName: 'Skintific Indonesia',
    sourceType: 'AGENCY',
    agencyName: 'Nusantaratalent Agency',
    amount: 3200000,
    deadlineDate: '2026-11-10',
    paymentDueDate: '2026-11-20',
    status: 'WAITING_PAYMENT',
    deliverables: ['1x TikTok Dedicated', 'Spark Ads Code 30 Hari'],
    picName: 'Kak Dinda (NT)',
    picWhatsapp: '6281234567890',
    isPublicCv: true,
  },
  {
    id: 'deal-3',
    brandName: 'Tokopedia',
    sourceType: 'AGENCY',
    agencyName: 'SociaBuzz',
    amount: 4500000,
    deadlineDate: '2026-10-18',
    paymentDueDate: '2026-11-05',
    status: 'COMPLETED',
    deliverables: ['1x IG Reels', '2x IG Story + Link'],
    picName: 'Mas Reza',
    picWhatsapp: '6281298765432',
    isPublicCv: true,
  },
  {
    id: 'deal-4',
    brandName: 'Kopi Kenangan',
    sourceType: 'DIRECT',
    agencyName: '',
    amount: 1800000,
    deadlineDate: '2026-09-25',
    paymentDueDate: '2026-10-02',
    status: 'COMPLETED',
    deliverables: ['1x TikTok Video', '1x IG Story'],
    picName: 'Rina (Brand Team)',
    picWhatsapp: '6281311223344',
    isPublicCv: true,
  },
  {
    id: 'deal-5',
    brandName: 'Wardah Beauty',
    sourceType: 'AGENCY',
    agencyName: 'Nusantaratalent Agency',
    amount: 2800000,
    deadlineDate: '2026-08-14',
    paymentDueDate: '2026-09-14',
    status: 'COMPLETED',
    deliverables: ['1x IG Reels', '1x TikTok Video'],
    picName: 'Kak Dinda (NT)',
    picWhatsapp: '6281234567890',
    isPublicCv: true,
  },
  {
    id: 'deal-6',
    brandName: 'Fore Coffee',
    sourceType: 'DIRECT',
    agencyName: '',
    amount: 1500000,
    deadlineDate: '2026-12-05',
    paymentDueDate: '2026-12-20',
    status: 'PITCHING',
    deliverables: ['1x UGC Video Only'],
    picName: 'Bima Marketing',
    picWhatsapp: '6285712349876',
    isPublicCv: false,
  },
];

export const INITIAL_USER_PACKAGES = [
  {
    id: 'pkg-1',
    title: '1x TikTok Dedicated Review + Link Keranjang Kuning',
    platform: 'TikTok',
    description:
      'Video review jujur durasi 45-60 detik, konsep storytelling natural, termasuk 1x revisi minor & hak pakai organik.',
    price: 1500000,
    deliveryDays: 3,
  },
  {
    id: 'pkg-2',
    title: 'Bundling Editorial: 1x IG Reels + 1x TikTok Mirror + 2x IG Story',
    platform: 'Instagram',
    description:
      'Eksposur di dua platform sekaligus dengan hook naratif tinggi dan tautan langsung di IG Story.',
    price: 2500000,
    deliveryDays: 4,
  },
  {
    id: 'pkg-3',
    title: 'UGC Video Asset (Tanpa Posting di Akun Kreator)',
    platform: 'UGC',
    description:
      'Video mentah + edited siap pakai untuk kebutuhan kampanye Meta Ads / TikTok Ads brand Anda.',
    price: 950000,
    deliveryDays: 2,
  },
];

export const INITIAL_CURRENT_CREATOR = {
  id: 'creator-me',
  catalogNo: 'NO. 01',
  username: 'alyaputri',
  fullName: 'Alya Putri',
  tagline: 'Beauty, Lifestyle & Daily Essay Creator',
  bio: 'Membantu brand kecantikan dan gaya hidup lokal bercerita secara autentik kepada audiens Gen-Z & Milenial Indonesia melalui pendekatan visual yang tenang dan jujur.',
  location: 'Jakarta Selatan',
  niches: ['Beauty', 'Lifestyle', 'F&B'],
  platforms: ['TikTok', 'Instagram', 'UGC'],
  igHandle: '@alyaputri.id',
  igFollowers: 48500,
  tiktokHandle: '@alyaputri.daily',
  tiktokFollowers: 165000,
  youtubeHandle: 'Alya Putri Vlog',
  youtubeSubs: 12000,
  publicWhatsapp: '6281234567890',
  frameTone: 'bg-[#E9E2D6] text-[#2A2622]',
  avatarInitials: 'AP',
  isCurrentUser: true,
  manualPortfolio: [
    {
      id: 'man-1',
      brandName: 'Avoskin',
      campaignDate: '2026-07-12',
      deliverables: ['1x TikTok Video'],
      isVerified: false,
    },
    {
      id: 'man-2',
      brandName: 'Emina Cosmetics',
      campaignDate: '2026-06-04',
      deliverables: ['1x IG Reels', '2x IG Story'],
      isVerified: false,
    },
  ],
};

export const OTHER_CREATORS = [
  {
    id: 'creator-2',
    catalogNo: 'NO. 02',
    username: 'dimaspratama',
    fullName: 'Dimas Pratama',
    tagline: 'Industrial Design, Desk Setup & Tech Critique',
    bio: 'Mengulas perangkat kerja, audio, dan aplikasi produktivitas dengan sinematografi minimalis dan penjelasan teknis yang jernih.',
    location: 'Bandung',
    niches: ['Tech', 'Lifestyle'],
    platforms: ['TikTok', 'YouTube', 'Instagram'],
    igHandle: '@dimastech.id',
    igFollowers: 62000,
    tiktokHandle: '@dimaspratama.tech',
    tiktokFollowers: 240000,
    youtubeHandle: 'Dimas Tech Lab',
    youtubeSubs: 89000,
    publicWhatsapp: '6281222334455',
    frameTone: 'bg-[#DCE1E3] text-[#1D262B]',
    avatarInitials: 'DP',
    startingPrice: 1800000,
    completedDealsCount: 27,
    brandsWorkedWith: ['Logitech Indonesia', 'Asus ROG', 'Tokopedia', 'Keychron', 'Baseus'],
    packages: [
      {
        id: 'dp-1',
        title: '1x TikTok & IG Reels Tech Showcase (60s)',
        platform: 'TikTok',
        description: 'B-roll estetik + penjelasan fitur utama produk teknologi Anda.',
        price: 1800000,
        deliveryDays: 4,
      },
      {
        id: 'dp-2',
        title: 'YouTube Dedicated Review (8-10 Menit)',
        platform: 'YouTube',
        description: 'Ulasan mendalam unboxing, pengujian performa, dan tautan pembelian.',
        price: 4500000,
        deliveryDays: 7,
      },
    ],
    portfolio: [
      { id: 'p-dp-1', brandName: 'Logitech Indonesia', campaignDate: '2026-11-02', deliverables: ['1x YouTube Dedicated', '1x TikTok'], isVerified: true },
      { id: 'p-dp-2', brandName: 'Asus ROG', campaignDate: '2026-10-15', deliverables: ['1x IG Reels', '1x TikTok'], isVerified: true },
      { id: 'p-dp-3', brandName: 'Tokopedia', campaignDate: '2026-09-20', deliverables: ['1x TikTok Video'], isVerified: true },
    ],
  },
  {
    id: 'creator-3',
    catalogNo: 'NO. 03',
    username: 'nadiafauziah',
    fullName: 'Nadia Fauziah, CFP',
    tagline: 'Personal Finance, Investasi & Karier Anak Muda',
    bio: 'Edukator finansial tersertifikasi yang membedah pengelolaan gaji, reksadana, dan perencanaan keluarga muda secara membumi.',
    location: 'Jakarta Pusat',
    niches: ['Finance', 'Lifestyle'],
    platforms: ['Instagram', 'TikTok', 'YouTube'],
    igHandle: '@nadia.finansial',
    igFollowers: 115000,
    tiktokHandle: '@nadiafauziah.cfp',
    tiktokFollowers: 190000,
    youtubeHandle: 'Nadia Finansial',
    youtubeSubs: 45000,
    publicWhatsapp: '6281399887766',
    frameTone: 'bg-[#DFE4DC] text-[#1F291E]',
    avatarInitials: 'NF',
    startingPrice: 2200000,
    completedDealsCount: 34,
    brandsWorkedWith: ['Bibit', 'Bank Jago', 'BCA', 'Ajaib', 'GoPay'],
    packages: [
      {
        id: 'nf-1',
        title: '1x IG Reels Edukasi Finansial + Carousel Ringkasan',
        platform: 'Instagram',
        description: 'Konten edukasi terstruktur dengan tingkat save & share tinggi.',
        price: 2200000,
        deliveryDays: 5,
      },
      {
        id: 'nf-2',
        title: '1x TikTok Storytelling Case Study Produk Keuangan',
        platform: 'TikTok',
        description: 'Simulasi studi kasus penggunaan aplikasi finansial secara natural.',
        price: 2500000,
        deliveryDays: 4,
      },
    ],
    portfolio: [
      { id: 'p-nf-1', brandName: 'Bibit', campaignDate: '2026-11-12', deliverables: ['1x IG Reels', '1x TikTok'], isVerified: true },
      { id: 'p-nf-2', brandName: 'Bank Jago', campaignDate: '2026-10-08', deliverables: ['1x IG Carousel', '2x IG Story'], isVerified: true },
      { id: 'p-nf-3', brandName: 'GoPay Indonesia', campaignDate: '2026-09-19', deliverables: ['1x TikTok Video'], isVerified: true },
    ],
  },
  {
    id: 'creator-4',
    catalogNo: 'NO. 04',
    username: 'rizkykuliner',
    fullName: 'Rizky Ramadhan',
    tagline: 'Slow Coffee, Artisan Bakery & Culinary Journal',
    bio: 'Mendokumentasikan budaya kopi, kedai kuliner lokal, dan produk F&B kemasan dengan narasi hangat yang menggugah selera.',
    location: 'Yogyakarta',
    niches: ['F&B', 'Lifestyle'],
    platforms: ['TikTok', 'Instagram', 'UGC'],
    igHandle: '@rizky.makanterus',
    igFollowers: 78000,
    tiktokHandle: '@rizkykulineran',
    tiktokFollowers: 320000,
    youtubeHandle: '',
    youtubeSubs: 0,
    publicWhatsapp: '6285677889900',
    frameTone: 'bg-[#EBDDD3] text-[#2E2018]',
    avatarInitials: 'RR',
    startingPrice: 850000,
    completedDealsCount: 42,
    brandsWorkedWith: ['Kopi Kenangan', 'Janji Jiwa', 'GrabFood', 'ShopeeFood', 'Fore Coffee'],
    packages: [
      {
        id: 'rr-1',
        title: '1x TikTok Culinary Story + Pin Lokasi',
        platform: 'TikTok',
        description: 'Video review makanan/minuman dengan angle close-up natural & tag lokasi.',
        price: 1200000,
        deliveryDays: 2,
      },
      {
        id: 'rr-2',
        title: 'Paket UGC Produk F&B Kemasan (Kirim ke Studio)',
        platform: 'UGC',
        description: '1 video vertikal HD siap iklan tanpa perlu kunjungan lokasi.',
        price: 850000,
        deliveryDays: 3,
      },
    ],
    portfolio: [
      { id: 'p-rr-1', brandName: 'GrabFood', campaignDate: '2026-11-18', deliverables: ['1x TikTok', '1x IG Reels'], isVerified: true },
      { id: 'p-rr-2', brandName: 'Kopi Kenangan', campaignDate: '2026-10-22', deliverables: ['1x TikTok Video'], isVerified: true },
      { id: 'p-rr-3', brandName: 'ShopeeFood', campaignDate: '2026-09-30', deliverables: ['1x IG Reels', '2x IG Story'], isVerified: true },
    ],
  },
];

export const formatRupiah = (number: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(number || 0);

export const formatCompactNumber = (num: number) => {
  if (!num) return '0';
  if (num >= 1000000) return `${(num / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  return num.toString();
};

export const formatMonthYear = (dateStr: string) => {
  if (!dateStr) return 'Baru saja';
  return new Date(dateStr).toLocaleDateString('id-ID', { month: 'short', year: 'numeric' });
};

export const getDaysRemaining = (dateStr: string) => {
  if (!dateStr) return null;
  const today = new Date('2026-11-26');
  const target = new Date(dateStr);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
};

export const STATUS_META: Record<
  string,
  { label: string; dot: string; next: string; nextLabel: string }
> = {
  PITCHING: {
    label: 'Nego / Pitching',
    dot: 'bg-[#8C857B]',
    next: 'IN_PROGRESS',
    nextLabel: 'Mulai Produksi',
  },
  IN_PROGRESS: {
    label: 'On Going',
    dot: 'bg-[#2C5E8A]',
    next: 'WAITING_PAYMENT',
    nextLabel: 'Tayang → Tagih',
  },
  WAITING_PAYMENT: {
    label: 'Tunggu Cair',
    dot: 'bg-[#C25934]',
    next: 'COMPLETED',
    nextLabel: 'Tandai Lunas',
  },
  COMPLETED: {
    label: 'Lunas & Arsip',
    dot: 'bg-[#3A6B4C]',
    next: 'IN_PROGRESS',
    nextLabel: 'Buka Kembali',
  },
};

export const DELIVERABLE_OPTIONS = [
  '1x TikTok Video',
  '1x IG Reels',
  '2x IG Story',
  'YouTube Dedicated',
  '1x UGC Video Only',
  'Spark Ads Code',
];