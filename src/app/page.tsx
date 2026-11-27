// @ts-nocheck
"use client";
import React, { useState, useEffect, useMemo } from 'react';
import {
  Search, Plus, CheckCircle2, Sparkles, ArrowRight, Bookmark, Copy, Check,
  ExternalLink, MessageCircle, Calendar, DollarSign, Building2, UserCheck,
  TrendingUp, AlertCircle, Filter, SlidersHorizontal, Briefcase, Award,
  Share2, Edit3, Trash2, X, ChevronRight, BarChart3, Clock, MapPin,
  Instagram, Youtube, Video, ShieldCheck, Layers, Menu
} from 'lucide-react';

// ============================================================================
// 1. INITIAL SEED DATA (REALISTIC INDONESIAN CREATORS, BRANDS & AGENCIES)
// ============================================================================

const INITIAL_USER_DEALS = [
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
    briefUrl: 'https://notion.so/brief-somethinc',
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
    briefUrl: '',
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
    briefUrl: '',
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
    briefUrl: '',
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
    briefUrl: '',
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
    briefUrl: '',
    isPublicCv: false,
  },
];

const INITIAL_USER_PACKAGES = [
  {
    id: 'pkg-1',
    title: '1x TikTok Dedicated Review + Link Keranjang Kuning',
    platform: 'TikTok',
    description: 'Video review jujur durasi 45-60 detik, konsep storytelling natural, termasuk 1x revisi minor & hak pakai organik.',
    price: 1500000,
    deliveryDays: 3,
  },
  {
    id: 'pkg-2',
    title: 'Bundling Hemat: 1x IG Reels + 1x TikTok Mirror + 2x IG Story',
    platform: 'Instagram',
    description: 'Eksposur maksimal di dua platform sekaligus dengan hook tinggi dan link swipe-up di IG Story.',
    price: 2500000,
    deliveryDays: 4,
  },
  {
    id: 'pkg-3',
    title: 'UGC Video Asset (Tanpa Posting di Akun Kreator)',
    platform: 'UGC',
    description: 'Video mentah + edited siap pakai untuk kebutuhan iklan Meta Ads / TikTok Ads brand Anda.',
    price: 950000,
    deliveryDays: 2,
  },
];

const INITIAL_CURRENT_CREATOR = {
  id: 'creator-me',
  username: 'alyaputri',
  fullName: 'Alya Putri',
  tagline: 'Beauty, Lifestyle & Daily Vlog Creator',
  bio: 'Membantu brand kecantikan & gaya hidup lokal bercerita secara autentik kepada audiens Gen-Z & Milenial Indonesia. Fokus pada konten edukatif dengan konversi tinggi.',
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
  avatarGradient: 'from-rose-400 via-pink-500 to-indigo-500',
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

const OTHER_CREATORS = [
  {
    id: 'creator-2',
    username: 'dimaspratama',
    fullName: 'Dimas Pratama',
    tagline: 'Tech Reviewer, Desk Setup & Productivity',
    bio: 'Review gadget, periferal kerja, dan aplikasi produktivitas dengan sinematografi bersih dan penjelasan teknis yang mudah dipahami.',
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
    avatarGradient: 'from-slate-800 via-indigo-900 to-blue-700',
    avatarInitials: 'DP',
    startingPrice: 1800000,
    completedDealsCount: 27,
    brandsWorkedWith: ['Logitech Indonesia', 'Asus ROG', 'Tokopedia', 'Keychron', 'Jete Indonesia', 'Baseus'],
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
        description: 'Ulasan mendalam unboxing, pengujian performa, dan link pembelian di deskripsi.',
        price: 4500000,
        deliveryDays: 7,
      },
    ],
    portfolio: [
      { id: 'p-dp-1', brandName: 'Logitech Indonesia', campaignDate: '2026-11-02', deliverables: ['1x YouTube Dedicated', '1x TikTok'], isVerified: true },
      { id: 'p-dp-2', brandName: 'Asus ROG', campaignDate: '2026-10-15', deliverables: ['1x IG Reels', '1x TikTok'], isVerified: true },
      { id: 'p-dp-3', brandName: 'Tokopedia', campaignDate: '2026-09-20', deliverables: ['1x TikTok Video'], isVerified: true },
      { id: 'p-dp-4', brandName: 'Baseus Indonesia', campaignDate: '2026-08-11', deliverables: ['1x UGC Video'], isVerified: true },
    ],
  },
  {
    id: 'creator-3',
    username: 'nadiafauziah',
    fullName: 'Nadia Fauziah, CFP',
    tagline: 'Personal Finance, Investasi & Karier Anak Muda',
    bio: 'Edukator finansial tersertifikasi yang membahas budgeting gaji UMR, reksadana, dan perencanaan keuangan keluarga muda secara ringan.',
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
    avatarGradient: 'from-emerald-500 via-teal-600 to-cyan-700',
    avatarInitials: 'NF',
    startingPrice: 2200000,
    completedDealsCount: 34,
    brandsWorkedWith: ['Bibit', 'Bank Jago', 'BCA', 'Ajaib', 'GoPay', 'Jenius'],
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
    username: 'rizkykuliner',
    fullName: 'Rizky Ramadhan',
    tagline: 'Hidden Gem Kuliner, Coffee Shop & Food Vlogger',
    bio: 'Berburu kuliner viral, kafe estetik, dan produk F&B siap saji di Jabodetabek & Jogja dengan gaya review jujur dan menggugah selera.',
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
    avatarGradient: 'from-amber-500 via-orange-500 to-rose-600',
    avatarInitials: 'RR',
    startingPrice: 850000,
    completedDealsCount: 42,
    brandsWorkedWith: ['Kopi Kenangan', 'Janji Jiwa', 'GrabFood', 'ShopeeFood', 'Chitato', 'Mie Sedaap'],
    packages: [
      {
        id: 'rr-1',
        title: '1x TikTok Food Review + Pin Lokasi',
        platform: 'TikTok',
        description: 'Video review makanan/minuman dengan angle close-up menggugah selera & tag lokasi.',
        price: 1200000,
        deliveryDays: 2,
      },
      {
        id: 'rr-2',
        title: 'Paket UGC Produk F&B Kemasan (Kirim ke Rumah)',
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
  {
    id: 'creator-5',
    username: 'claramakeup',
    fullName: 'Clara Wijaya',
    tagline: 'MUA, Skincare Routine & Acne-Prone Specialist',
    bio: 'Berbagi tutorial makeup natural sehari-hari dan review jujur skincare untuk kulit berjerawat dengan foto close-up tanpa filter.',
    location: 'Surabaya',
    niches: ['Beauty'],
    platforms: ['Instagram', 'TikTok', 'UGC'],
    igHandle: '@clarawijaya.mua',
    igFollowers: 54000,
    tiktokHandle: '@claraskincare',
    tiktokFollowers: 138000,
    youtubeHandle: '',
    youtubeSubs: 0,
    publicWhatsapp: '6281255667788',
    avatarGradient: 'from-fuchsia-500 via-rose-500 to-amber-400',
    avatarInitials: 'CW',
    startingPrice: 750000,
    completedDealsCount: 19,
    brandsWorkedWith: ['Somethinc', 'Skintific', 'Make Over', 'Wardah', 'NPURE'],
    packages: [
      {
        id: 'cw-1',
        title: '1x IG Reels Before-After Texture & Swatch',
        platform: 'Instagram',
        description: 'Video close-up tekstur produk di pencahayaan natural.',
        price: 1100000,
        deliveryDays: 3,
      },
      {
        id: 'cw-2',
        title: 'UGC Skincare Routine Video (30s)',
        platform: 'UGC',
        description: 'Konten testimoni pemakaian produk untuk kebutuhan ads brand.',
        price: 750000,
        deliveryDays: 2,
      },
    ],
    portfolio: [
      { id: 'p-cw-1', brandName: 'Make Over', campaignDate: '2026-11-05', deliverables: ['1x IG Reels'], isVerified: true },
      { id: 'p-cw-2', brandName: 'NPURE', campaignDate: '2026-10-12', deliverables: ['1x TikTok Video'], isVerified: true },
      { id: 'p-cw-3', brandName: 'Somethinc', campaignDate: '2026-09-01', deliverables: ['1x IG Reels', '1x TikTok'], isVerified: true },
    ],
  },
];

// ============================================================================
// 2. HELPER FUNCTIONS
// ============================================================================

const formatRupiah = (number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(number || 0);
};

const formatCompactNumber = (num) => {
  if (!num) return '0';
  if (num >= 1000000) return `${(num / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}K`;
  return num.toString();
};

const formatMonthYear = (dateStr) => {
  if (!dateStr) return 'Baru saja';
  const date = new Date(dateStr);
  return date.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' });
};

const getDaysRemaining = (dateStr) => {
  if (!dateStr) return null;
  const today = new Date('2026-11-25');
  const target = new Date(dateStr);
  const diffTime = target - today;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

const STATUS_META = {
  PITCHING: { label: 'Nego / Pitching', badge: 'bg-slate-100 text-slate-700 border-slate-200', next: 'IN_PROGRESS', nextLabel: 'Mulai Produksi' },
  IN_PROGRESS: { label: 'On Going', badge: 'bg-indigo-50 text-indigo-700 border-indigo-200', next: 'WAITING_PAYMENT', nextLabel: 'Sudah Tayang → Tagih' },
  WAITING_PAYMENT: { label: 'Tunggu Cair', badge: 'bg-amber-50 text-amber-700 border-amber-200', next: 'COMPLETED', nextLabel: 'Tandai Lunas ✓' },
  COMPLETED: { label: 'Lunas & Selesai', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200', next: 'IN_PROGRESS', nextLabel: 'Buka Kembali' },
};

const DELIVERABLE_OPTIONS = [
  '1x TikTok Video',
  '1x IG Reels',
  '2x IG Story',
  'YouTube Dedicated',
  '1x UGC Video Only',
  'Spark Ads Code',
];

// ============================================================================
// 3. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation & Active View State
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'catalog' | 'dashboard' | 'cv'
  const [selectedCreatorId, setSelectedCreatorId] = useState('creator-me');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Toast Notification State
  const [toast, setToast] = useState<{ message: string; type: string } | null>(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  // Persistent State in localStorage
  const [deals, setDeals] = useState(INITIAL_USER_DEALS);
  const [packages, setPackages] = useState(INITIAL_USER_PACKAGES);
  const [shortlist, setShortlist] = useState(['creator-2']);
  const [userTier, setUserTier] = useState('PRO');

  // Load dari localStorage hanya setelah berjalan di browser
  useEffect(() => {
    try {
      const savedDeals = localStorage.getItem('Nodus_deals_v1');
      if (savedDeals) setDeals(JSON.parse(savedDeals));

      const savedPackages = localStorage.getItem('Nodus_packages_v1');
      if (savedPackages) setPackages(JSON.parse(savedPackages));

      const savedShortlist = localStorage.getItem('Nodus_shortlist_v1');
      if (savedShortlist) setShortlist(JSON.parse(savedShortlist));

      const savedTier = localStorage.getItem('Nodus_tier_v1');
      if (savedTier) setUserTier(savedTier);
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('Nodus_deals_v1', JSON.stringify(deals));
    } catch (e) {
      console.error(e);
    }
  }, [deals]);

  useEffect(() => {
    try {
      localStorage.setItem('Nodus_packages_v1', JSON.stringify(packages));
    } catch (e) {
      console.error(e);
    }
  }, [packages]);

  useEffect(() => {
    try {
      localStorage.setItem('Nodus_shortlist_v1', JSON.stringify(shortlist));
    } catch (e) {
      console.error(e);
    }
  }, [shortlist]);

  // Catalog Filter States (Shared between Hero Search & Catalog Page)
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState('Semua');
  const [nicheFilter, setNicheFilter] = useState('Semua');
  const [sortBy, setSortBy] = useState('deals'); // 'deals' | 'price_asc' | 'followers'

  // ==========================================================================
  // REAL-TIME COMPUTED DATA: CURRENT CREATOR PROFILE & CATALOG MERGE
  // ==========================================================================

  const currentCreatorMerged = useMemo(() => {
    const publicDeals = deals.filter((d) => d.isPublicCv);
    const verifiedPortfolio = publicDeals.map((d) => ({
      id: `deal-cv-${d.id}`,
      dealId: d.id,
      brandName: d.brandName,
      campaignDate: d.deadlineDate,
      deliverables: d.deliverables?.length ? d.deliverables : ['Brand Collaboration'],
      isVerified: true,
    }));

    const combinedPortfolio = [
      ...verifiedPortfolio,
      ...INITIAL_CURRENT_CREATOR.manualPortfolio,
    ].sort((a, b) => new Date(b.campaignDate) - new Date(a.campaignDate));

    const completedCount =
      deals.filter((d) => d.status === 'COMPLETED' || d.isPublicCv).length +
      INITIAL_CURRENT_CREATOR.manualPortfolio.length;

    const minPrice =
      packages.length > 0
        ? Math.min(...packages.map((p) => Number(p.price) || 0))
        : 1000000;

    const brandNames = Array.from(
      new Set(combinedPortfolio.map((item) => item.brandName))
    );

    return {
      ...INITIAL_CURRENT_CREATOR,
      startingPrice: minPrice,
      completedDealsCount: completedCount,
      brandsWorkedWith: brandNames,
      packages,
      portfolio: combinedPortfolio,
    };
  }, [deals, packages]);

  const allCreators = useMemo(() => {
    return [currentCreatorMerged, ...OTHER_CREATORS];
  }, [currentCreatorMerged]);

  const activeCreatorProfile = useMemo(() => {
    return (
      allCreators.find((c) => c.id === selectedCreatorId) || currentCreatorMerged
    );
  }, [allCreators, selectedCreatorId, currentCreatorMerged]);

  // ==========================================================================
  // NAVIGATION HELPERS
  // ==========================================================================

  const navigateTo = (tab, creatorId = null) => {
    if (creatorId) setSelectedCreatorId(creatorId);
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleShortlist = (creatorId, e) => {
    if (e) e.stopPropagation();
    setShortlist((prev) => {
      const exists = prev.includes(creatorId);
      const updated = exists
        ? prev.filter((id) => id !== creatorId)
        : [...prev, creatorId];
      showToast(
        exists
          ? 'Dihapus dari daftar shortlist'
          : 'Tersimpan ke Shortlist Agency!',
        'info'
      );
      return updated;
    });
  };

  const copyShortlistForWhatsapp = () => {
    const selected = allCreators.filter((c) => shortlist.includes(c.id));
    if (selected.length === 0) return;

    const lines = [
      `Halo! Berikut rekomendasi *${selected.length} Talent Terverifikasi* dari Nodus:\n`,
      ...selected.map((c, idx) => {
        const totalFol =
          (c.tiktokFollowers || 0) +
          (c.igFollowers || 0) +
          (c.youtubeSubs || 0);
        return `${idx + 1}. *${c.fullName}* (${c.location})\n   • Niche: ${c.niches.join(', ')}\n   • Reach: ${formatCompactNumber(totalFol)} total followers (${c.completedDealsCount} Verified Deals)\n   • Rate mulai: ${formatRupiah(c.startingPrice)}\n   • CV & Rate Card: Nodus.id/${c.username}`;
      }),
      `\nKabari jika ada talent yang cocok untuk langsung kita lock jadwalnya ya!`,
    ];

    navigator.clipboard?.writeText(lines.join('\n'));
    showToast('Daftar Shortlist berhasil disalin! Siap paste ke WhatsApp.');
  };

  // ==========================================================================
  // RENDER
  // ==========================================================================

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-rose-500 selection:text-white">
      {/* Google Fonts Import for Plus Jakarta Sans & Inter */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3, h4, .font-display { font-family: 'Plus Jakarta Sans', sans-serif; }
      `}</style>

      {/* Toast Feedback */}
      {toast && (
        <div className="fixed top-20 right-4 z-50 animate-bounce">
          <div className="flex items-center gap-2.5 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl border border-slate-700 text-sm font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* ====================================================================
          STICKY TOP NAVBAR (COLLABSTR CLEAN STYLE)
         ==================================================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-white font-display font-extrabold text-lg group-hover:bg-rose-500 transition-colors">
              N
            </div>
            <div>
              <span className="font-display font-extrabold text-xl tracking-tight text-slate-900">
                nodus<span className="text-rose-500">.id</span>
              </span>
              <span className="hidden sm:inline-block ml-2 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                BETA
              </span>
            </div>
          </button>

          {/* Desktop Center Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-full border border-slate-200/60">
            <button
              onClick={() => navigateTo('home')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${activeTab === 'home'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              Beranda
            </button>
            <button
              onClick={() => navigateTo('catalog')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${activeTab === 'catalog'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <span>Katalog Talent</span>
              <span className="text-[11px] bg-rose-50 text-rose-600 font-semibold px-1.5 py-0.2 rounded-full">
                {allCreators.length}
              </span>
            </button>
            <button
              onClick={() => navigateTo('dashboard')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all flex items-center gap-1.5 ${activeTab === 'dashboard'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              <span>Deal Tracker</span>
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            </button>
            <button
              onClick={() => navigateTo('cv', 'creator-me')}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${activeTab === 'cv' && selectedCreatorId === 'creator-me'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
                }`}
            >
              CV Publik Saya
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => navigateTo('cv', 'creator-me')}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 px-3 py-2"
            >
              @alyaputri
            </button>
            <button
              onClick={() => navigateTo('dashboard')}
              className="bg-slate-900 hover:bg-rose-500 text-white text-sm font-semibold px-4 py-2.5 rounded-full transition-colors shadow-sm flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Catat Deal</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2">
            {[
              { id: 'home', label: 'Beranda' },
              { id: 'catalog', label: `Katalog Talent (${allCreators.length})` },
              { id: 'dashboard', label: 'Creator Deal Tracker & Analytics' },
              { id: 'cv', label: 'CV Publik Saya (@alyaputri)', creatorId: 'creator-me' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo(item.id, item.creatorId)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${activeTab === item.id
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-700 hover:bg-slate-100'
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ====================================================================
          MODULE VIEWPORT SWITCHER
         ==================================================================== */}
      <main>
        {activeTab === 'home' && (
          <LandingPageView
            creators={allCreators}
            platformFilter={platformFilter}
            setPlatformFilter={setPlatformFilter}
            nicheFilter={nicheFilter}
            setNicheFilter={setNicheFilter}
            onSearchSubmit={() => navigateTo('catalog')}
            onSelectCreator={(id) => navigateTo('cv', id)}
            onNavigate={navigateTo}
            userTier={userTier}
            setUserTier={setUserTier}
            showToast={showToast}
          />
        )}

        {activeTab === 'catalog' && (
          <TalentCatalogView
            creators={allCreators}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            platformFilter={platformFilter}
            setPlatformFilter={setPlatformFilter}
            nicheFilter={nicheFilter}
            setNicheFilter={setNicheFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
            shortlist={shortlist}
            toggleShortlist={toggleShortlist}
            copyShortlistForWhatsapp={copyShortlistForWhatsapp}
            onSelectCreator={(id) => navigateTo('cv', id)}
          />
        )}

        {activeTab === 'dashboard' && (
          <CreatorDashboardView
            deals={deals}
            setDeals={setDeals}
            userTier={userTier}
            setUserTier={setUserTier}
            onPreviewCv={() => navigateTo('cv', 'creator-me')}
            showToast={showToast}
          />
        )}

        {activeTab === 'cv' && (
          <PublicPortfolioView
            creator={activeCreatorProfile}
            isOwnProfile={activeCreatorProfile.id === 'creator-me'}
            packages={packages}
            setPackages={setPackages}
            onBackToCatalog={() => navigateTo('catalog')}
            onGoToDashboard={() => navigateTo('dashboard')}
            showToast={showToast}
          />
        )}
      </main>

      {/* ====================================================================
          MOBILE BOTTOM TAB BAR (THUMB-FRIENDLY NAVIGATION)
         ==================================================================== */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-1.5 flex items-center justify-around">
        <button
          onClick={() => navigateTo('home')}
          className={`flex flex-col items-center py-1.5 px-3 rounded-xl text-[11px] font-medium ${activeTab === 'home' ? 'text-rose-600 font-semibold' : 'text-slate-500'
            }`}
        >
          <Sparkles className="w-5 h-5 mb-0.5" />
          <span>Beranda</span>
        </button>
        <button
          onClick={() => navigateTo('catalog')}
          className={`flex flex-col items-center py-1.5 px-3 rounded-xl text-[11px] font-medium ${activeTab === 'catalog' ? 'text-rose-600 font-semibold' : 'text-slate-500'
            }`}
        >
          <Search className="w-5 h-5 mb-0.5" />
          <span>Katalog</span>
        </button>
        <button
          onClick={() => navigateTo('dashboard')}
          className={`flex flex-col items-center py-1.5 px-3 rounded-xl text-[11px] font-medium ${activeTab === 'dashboard' ? 'text-indigo-600 font-semibold' : 'text-slate-500'
            }`}
        >
          <Briefcase className="w-5 h-5 mb-0.5" />
          <span>Tracker</span>
        </button>
        <button
          onClick={() => navigateTo('cv', 'creator-me')}
          className={`flex flex-col items-center py-1.5 px-3 rounded-xl text-[11px] font-medium ${activeTab === 'cv' && selectedCreatorId === 'creator-me'
            ? 'text-rose-600 font-semibold'
            : 'text-slate-500'
            }`}
        >
          <Award className="w-5 h-5 mb-0.5" />
          <span>CV Saya</span>
        </button>
      </div>
    </div>
  );


  // ============================================================================
  // MODULE 1: LANDING PAGE VIEW (COLLABSTR-INSPIRED)
  // ============================================================================

  function LandingPageView({
    creators,
    platformFilter,
    setPlatformFilter,
    nicheFilter,
    setNicheFilter,
    onSearchSubmit,
    onSelectCreator,
    onNavigate,
    userTier,
    setUserTier,
    showToast,
  }) {
    return (
      <div className="pb-24 md:pb-16">
        {/* HERO SECTION */}
        <section className="pt-12 pb-16 sm:pt-20 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-xs sm:text-sm font-semibold mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Digunakan 1.200+ Kreator & Agency di Indonesia</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[56px] text-slate-900 tracking-tight leading-[1.12] mb-6">
            Kelola Deal Endorse Lebih Rapi.{' '}
            <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-indigo-600 bg-clip-text text-transparent">
              Ubah Riwayat Kerja Jadi CV & Katalog Talent.
            </span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            Satu tempat untuk kreator mencatat deadline &amp; agency paling loyal, sekaligus memudahkan Brand menemukan talent terverifikasi tanpa drama tanya rate card.
          </p>

          {/* INTERACTIVE COLLABSTR-STYLE CAPSULE SEARCH BAR */}
          <div className="max-w-3xl mx-auto bg-white p-2 sm:p-2.5 rounded-3xl sm:rounded-full shadow-[0_12px_40px_rgb(0,0,0,0.08)] border border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="flex-1 px-4 py-2 text-left sm:border-r border-slate-200">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Platform
              </label>
              <select
                value={platformFilter}
                onChange={(e) => setPlatformFilter(e.target.value)}
                className="w-full text-sm font-semibold text-slate-900 bg-transparent focus:outline-none mt-0.5 cursor-pointer"
              >
                <option value="Semua">Semua Platform</option>
                <option value="TikTok">TikTok</option>
                <option value="Instagram">Instagram Reels</option>
                <option value="YouTube">YouTube</option>
                <option value="UGC">UGC Creator</option>
              </select>
            </div>

            <div className="flex-1 px-4 py-2 text-left">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Kategori / Niche
              </label>
              <select
                value={nicheFilter}
                onChange={(e) => setNicheFilter(e.target.value)}
                className="w-full text-sm font-semibold text-slate-900 bg-transparent focus:outline-none mt-0.5 cursor-pointer"
              >
                <option value="Semua">Semua Kategori</option>
                <option value="Beauty">Beauty &amp; Skincare</option>
                <option value="Tech">Tech &amp; Gadget</option>
                <option value="F&B">Food &amp; Beverage</option>
                <option value="Lifestyle">Lifestyle &amp; Daily</option>
                <option value="Finance">Finance &amp; Bisnis</option>
              </select>
            </div>

            <button
              onClick={onSearchSubmit}
              className="bg-rose-500 hover:bg-rose-600 text-white font-semibold px-7 py-3.5 rounded-2xl sm:rounded-full transition-all flex items-center justify-center gap-2 shadow-md shadow-rose-500/20"
            >
              <Search className="w-4 h-4" />
              <span>Cari Talent</span>
            </button>
          </div>

          {/* MICRO-CTA FOR CREATORS */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-slate-600">
            <span>Kamu konten kreator?</span>
            <button
              onClick={() => onNavigate('dashboard')}
              className="font-semibold text-slate-900 underline decoration-rose-500 decoration-2 underline-offset-4 hover:text-rose-600 inline-flex items-center gap-1"
            >
              <span>Mulai catat deal &amp; buat link CV gratis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* FEATURED TALENT STRIP */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-end justify-between mb-6">
            <div>
              <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
                Talent Terverifikasi Minggu Ini
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Riwayat kerja sama brand tervalidasi langsung dari sistem
              </p>
            </div>
            <button
              onClick={() => onNavigate('catalog')}
              className="text-sm font-semibold text-slate-900 hover:text-rose-500 flex items-center gap-1"
            >
              <span>Lihat Semua Katalog</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {creators.slice(0, 4).map((creator) => {
              const totalFollowers =
                (creator.tiktokFollowers || 0) +
                (creator.igFollowers || 0) +
                (creator.youtubeSubs || 0);

              return (
                <div
                  key={creator.id}
                  onClick={() => onSelectCreator(creator.id)}
                  className="group cursor-pointer bg-white rounded-3xl border border-slate-200/90 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  {/* 4:5 Ratio Visual Header */}
                  <div
                    className={`relative aspect-[4/4.3] bg-gradient-to-br ${creator.avatarGradient} p-5 flex flex-col justify-between text-white`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 bg-black/45 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/15">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        {creator.completedDealsCount} Brand Deals
                      </span>
                      {creator.isCurrentUser && (
                        <span className="bg-white text-slate-900 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full">
                          Profil Anda
                        </span>
                      )}
                    </div>

                    {/* Center Monogram Portrait */}
                    <div className="my-auto mx-auto w-24 h-24 rounded-full bg-white/20 backdrop-blur-md border-2 border-white/40 flex items-center justify-center font-display font-extrabold text-3xl tracking-tight shadow-inner">
                      {creator.avatarInitials}
                    </div>

                    <div>
                      <div className="flex flex-wrap gap-1.5">
                        {creator.niches.slice(0, 2).map((n) => (
                          <span
                            key={n}
                            className="text-[11px] font-medium bg-white/20 backdrop-blur-sm px-2.5 py-0.5 rounded-full"
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1 text-xs text-slate-500 mb-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{creator.location}</span>
                      </div>
                      <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-rose-600 transition-colors">
                        {creator.fullName}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 font-medium">
                        {formatCompactNumber(totalFollowers)} Total Followers •{' '}
                        {creator.platforms.slice(0, 2).join(', ')}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                          Mulai dari
                        </span>
                        <span className="font-display font-bold text-sm text-slate-900">
                          {formatRupiah(creator.startingPrice)}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-rose-500 group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                        Lihat CV <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* DUAL VALUE SECTION (CREATOR SAAS VS BRAND/AGENCY) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display font-extrabold text-2xl sm:text-4xl text-slate-900">
              Dua Masalah, Satu Ekosistem
            </h2>
            <p className="text-slate-600 mt-3 text-sm sm:text-base">
              Dirancang khusus untuk alur kerja industri kreator &amp; KOL management di Indonesia.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Creator SaaS Side */}
            <div className="bg-slate-50 rounded-3xl p-7 sm:p-9 border border-slate-200/80 flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 mb-4">
                  Untuk Konten Kreator
                </span>
                <h3 className="font-display font-bold text-2xl text-slate-900 mb-3">
                  Berhenti Catat Deal di Notes &amp; Excel Berantakan.
                </h3>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  Pantau jadwal tayang, tagihan TOP 30–60 hari, dan lihat agency mana yang paling sering memberikan job berulang.
                </p>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-sm">
                      <strong className="text-slate-900">Deal &amp; Payment Tracker:</strong>{' '}
                      <span className="text-slate-600">
                        Pisahkan tanggal tayang konten &amp; jatuh tempo pencairan invoice.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-sm">
                      <strong className="text-slate-900">Analitik Agency Loyal:</strong>{' '}
                      <span className="text-slate-600">
                        Rekap otomatis agency paling recurring lengkap dengan kontak PIC WhatsApp.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-sm">
                      <strong className="text-slate-900">Auto-Generated CV &amp; Rate Card:</strong>{' '}
                      <span className="text-slate-600">
                        Deal selesai otomatis menjadi portofolio publik (nominal tetap privat).
                      </span>
                    </div>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => onNavigate('dashboard')}
                className="w-full sm:w-auto self-start bg-slate-900 hover:bg-indigo-600 text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Buka Creator Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Brand & Agency Side */}
            <div className="bg-rose-50/50 rounded-3xl p-7 sm:p-9 border border-rose-200/70 flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-rose-100 text-rose-700 mb-4">
                  Untuk Brand &amp; Agency
                </span>
                <h3 className="font-display font-bold text-2xl text-slate-900 mb-3">
                  Rekrut Kreator Berdasarkan Track Record, Bukan Tebak-Tebakan.
                </h3>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  Temukan talent dengan riwayat kerja sama brand yang jelas, harga paket transparan, dan fitur shortlist siap kirim ke klien.
                </p>

                <ul className="space-y-4 mb-8">
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-sm">
                      <strong className="text-slate-900">Riwayat Brand Terverifikasi:</strong>{' '}
                      <span className="text-slate-600">
                        Cek brand apa saja yang pernah memakai jasa kreator sebelum booking.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-sm">
                      <strong className="text-slate-900">Paket Jasa &amp; Harga Transparan:</strong>{' '}
                      <span className="text-slate-600">
                        Pilih paket TikTok, Reels, atau UGC langsung tanpa bolak-balik tanya PDF.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-sm">
                      <strong className="text-slate-900">1-Click Shortlist untuk WhatsApp:</strong>{' '}
                      <span className="text-slate-600">
                        Simpan beberapa opsi talent lalu salin ringkasan rapi untuk dikirim ke grup klien.
                      </span>
                    </div>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => onNavigate('catalog')}
                className="w-full sm:w-auto self-start bg-rose-500 hover:bg-rose-600 text-white font-semibold px-6 py-3 rounded-full text-sm transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Jelajahi Katalog Talent</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* SUBSCRIPTION PRICING SECTION */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-10">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
              Mulai Gratis, Upgrade Saat Bisnis Berkembang
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Mendukung pembayaran lokal QRIS, Virtual Account, GoPay, OVO &amp; DANA.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Starter Free */}
            <div className="rounded-3xl border border-slate-200 p-7 bg-white flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display font-bold text-xl text-slate-900">Starter</h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                    Gratis Selamanya
                  </span>
                </div>
                <div className="my-4">
                  <span className="font-display font-extrabold text-4xl text-slate-900">Rp 0</span>
                  <span className="text-slate-500 text-sm"> / bulan</span>
                </div>
                <ul className="space-y-3 text-sm text-slate-600 my-6">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Catat hingga 10 Deal aktif</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Halaman Public CV &amp; Rate Card</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>Tampil di Katalog Talent</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setUserTier('FREE');
                  localStorage.setItem('Nodus_tier_v1', 'FREE');
                  showToast('Beralih ke paket Starter (Gratis)');
                  onNavigate('dashboard');
                }}
                className="w-full py-3 rounded-full border border-slate-300 font-semibold text-sm text-slate-900 hover:bg-slate-50 transition-colors"
              >
                {userTier === 'FREE' ? 'Paket Aktif Saat Ini' : 'Gunakan Paket Gratis'}
              </button>
            </div>

            {/* Creator Pro */}
            <div className="rounded-3xl border-2 border-slate-900 p-7 bg-slate-900 text-white flex flex-col justify-between relative shadow-xl">
              <div className="absolute -top-3.5 right-6 bg-rose-500 text-white text-xs font-bold px-3.5 py-1 rounded-full">
                Paling Populer
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display font-bold text-xl">Creator Pro</h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-rose-300">
                    Full Analytics
                  </span>
                </div>
                <div className="my-4">
                  <span className="font-display font-extrabold text-4xl">Rp 59.000</span>
                  <span className="text-slate-400 text-sm"> / bulan</span>
                </div>
                <ul className="space-y-3 text-sm text-slate-300 my-6">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                    <span><strong className="text-white">Unlimited</strong> Deal Tracker &amp; Riwayat CV</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                    <span><strong className="text-white">Agency Analytics</strong> (Top Recurring &amp; Radar Invoice)</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>Custom slug bersih tanpa watermark platform</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>Prioritas tampil di atas Katalog Talent</span>
                  </li>
                </ul>
              </div>
              <button
                onClick={() => {
                  setUserTier('PRO');
                  localStorage.setItem('Nodus_tier_v1', 'PRO');
                  showToast('Creator Pro Aktif! Semua fitur analitik terbuka.');
                  onNavigate('dashboard');
                }}
                className="w-full py-3 rounded-full bg-rose-500 hover:bg-rose-600 font-semibold text-sm text-white transition-colors"
              >
                {userTier === 'PRO' ? '✓ Creator Pro Aktif' : 'Aktifkan Creator Pro'}
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  // ============================================================================
  // MODULE 2: KATALOG TALENT VIEW (/talent)
  // ============================================================================

  function TalentCatalogView({
    creators,
    searchQuery,
    setSearchQuery,
    platformFilter,
    setPlatformFilter,
    nicheFilter,
    setNicheFilter,
    sortBy,
    setSortBy,
    shortlist,
    toggleShortlist,
    copyShortlistForWhatsapp,
    onSelectCreator,
  }) {
    const filteredCreators = useMemo(() => {
      return creators
        .filter((creator) => {
          const q = searchQuery.toLowerCase().trim();
          const matchesQuery =
            !q ||
            creator.fullName.toLowerCase().includes(q) ||
            creator.location.toLowerCase().includes(q) ||
            creator.tagline.toLowerCase().includes(q) ||
            creator.brandsWorkedWith.some((b) => b.toLowerCase().includes(q));

          const matchesPlatform =
            platformFilter === 'Semua' ||
            creator.platforms.includes(platformFilter);

          const matchesNiche =
            nicheFilter === 'Semua' || creator.niches.includes(nicheFilter);

          return matchesQuery && matchesPlatform && matchesNiche;
        })
        .sort((a, b) => {
          if (sortBy === 'deals') {
            return b.completedDealsCount - a.completedDealsCount;
          }
          if (sortBy === 'price_asc') {
            return a.startingPrice - b.startingPrice;
          }
          if (sortBy === 'followers') {
            const folA =
              (a.tiktokFollowers || 0) + (a.igFollowers || 0) + (a.youtubeSubs || 0);
            const folB =
              (b.tiktokFollowers || 0) + (b.igFollowers || 0) + (b.youtubeSubs || 0);
            return folB - folA;
          }
          return 0;
        });
    }, [creators, searchQuery, platformFilter, nicheFilter, sortBy]);

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28">
        {/* Header */}
        <div className="mb-6">
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
            Katalog Talent Terverifikasi
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Cari kreator berdasarkan rekam jejak kerja sama brand, niche, dan paket harga transparan.
          </p>
        </div>

        {/* Sticky Filter & Search Bar */}
        <div className="bg-slate-50 p-4 rounded-3xl border border-slate-200/80 mb-8 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            {/* Keyword Search */}
            <div className="md:col-span-5 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama, kota, atau brand (misal: Somethinc, Logitech)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-slate-900"
              />
            </div>

            {/* Platform Filter */}
            <div className="md:col-span-2">
              <select
                value={platformFilter}
                onChange={(e) => setPlatformFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-slate-200 text-sm font-medium text-slate-800 focus:outline-none focus:border-slate-900"
              >
                <option value="Semua">Semua Platform</option>
                <option value="TikTok">TikTok</option>
                <option value="Instagram">Instagram</option>
                <option value="YouTube">YouTube</option>
                <option value="UGC">UGC Creator</option>
              </select>
            </div>

            {/* Niche Filter */}
            <div className="md:col-span-2">
              <select
                value={nicheFilter}
                onChange={(e) => setNicheFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-slate-200 text-sm font-medium text-slate-800 focus:outline-none focus:border-slate-900"
              >
                <option value="Semua">Semua Niche</option>
                <option value="Beauty">Beauty</option>
                <option value="Tech">Tech</option>
                <option value="F&B">F&amp;B</option>
                <option value="Lifestyle">Lifestyle</option>
                <option value="Finance">Finance</option>
              </select>
            </div>

            {/* Sort By */}
            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-white border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:border-slate-900"
              >
                <option value="deals">Urutkan: Deal Terbanyak</option>
                <option value="price_asc">Urutkan: Harga Terendah</option>
                <option value="followers">Urutkan: Followers Terbanyak</option>
              </select>
            </div>
          </div>

          {/* Active Filter Pills & Result Counter */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-500">
            <span>
              Menampilkan <strong className="text-slate-900">{filteredCreators.length}</strong> talent sesuai kriteria
            </span>
            {(searchQuery || platformFilter !== 'Semua' || nicheFilter !== 'Semua') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setPlatformFilter('Semua');
                  setNicheFilter('Semua');
                }}
                className="text-rose-600 font-semibold hover:underline"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>

        {/* Talent Grid */}
        {filteredCreators.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-300">
            <p className="font-display font-bold text-lg text-slate-800">
              Tidak ada talent yang cocok dengan filter ini
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Coba ubah kata kunci pencarian atau reset filter kategori.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCreators.map((creator) => {
              const isSaved = shortlist.includes(creator.id);
              const totalFol =
                (creator.tiktokFollowers || 0) +
                (creator.igFollowers || 0) +
                (creator.youtubeSubs || 0);

              return (
                <div
                  key={creator.id}
                  onClick={() => onSelectCreator(creator.id)}
                  className="group cursor-pointer bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  {/* Visual Top Card */}
                  <div
                    className={`relative aspect-[4/4.2] bg-gradient-to-br ${creator.avatarGradient} p-4 flex flex-col justify-between text-white`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 bg-black/50 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        {creator.completedDealsCount} Brand Deals
                      </span>

                      <button
                        onClick={(e) => toggleShortlist(creator.id, e)}
                        title="Simpan ke Shortlist Agency"
                        className={`p-2 rounded-full backdrop-blur-md transition-all ${isSaved
                          ? 'bg-rose-500 text-white shadow-md'
                          : 'bg-black/35 text-white hover:bg-black/60'
                          }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    <div className="my-auto mx-auto w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border-2 border-white/40 flex items-center justify-center font-display font-extrabold text-2xl">
                      {creator.avatarInitials}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {creator.niches.map((n) => (
                        <span
                          key={n}
                          className="text-[11px] font-medium bg-white/20 backdrop-blur-sm px-2.5 py-0.5 rounded-full"
                        >
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Info Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {creator.location}
                        </span>
                        <span className="font-semibold text-slate-700">
                          {formatCompactNumber(totalFol)} Reach
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-rose-600 transition-colors">
                        {creator.fullName}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                        {creator.tagline}
                      </p>

                      {/* Social Proof: Brands Worked With */}
                      <div className="mt-3 pt-2.5 border-t border-slate-100">
                        <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                          Pernah handle:
                        </span>
                        <p className="text-xs font-medium text-slate-700 line-clamp-1">
                          {creator.brandsWorkedWith.slice(0, 3).join(', ')}
                          {creator.brandsWorkedWith.length > 3 &&
                            ` +${creator.brandsWorkedWith.length - 3} brand`}
                        </p>
                      </div>
                    </div>

                    {/* Footer Price & CTA */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                          Mulai dari
                        </span>
                        <span className="font-display font-bold text-sm text-slate-900">
                          {formatRupiah(creator.startingPrice)}
                        </span>
                      </div>
                      <span className="px-3 py-1.5 rounded-full bg-slate-900 group-hover:bg-rose-500 text-white text-xs font-semibold transition-colors">
                        Lihat CV →
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* FLOATING AGENCY SHORTLIST BAR */}
        {shortlist.length > 0 && (
          <div className="fixed bottom-16 md:bottom-6 inset-x-4 z-30 max-w-2xl mx-auto">
            <div className="bg-slate-900 text-white p-3.5 sm:px-5 rounded-2xl sm:rounded-full shadow-2xl border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-sm">
                <span className="w-7 h-7 rounded-full bg-rose-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                  {shortlist.length}
                </span>
                <span className="font-medium">
                  Talent disimpan di Shortlist Agency
                </span>
              </div>
              <button
                onClick={copyShortlistForWhatsapp}
                className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-full transition-colors flex items-center justify-center gap-2"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Daftar Shortlist ({shortlist.length} Talent) untuk WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // MODULE 3: CREATOR DASHBOARD (DEAL TRACKER + AGENCY ANALYTICS)
  // ============================================================================

  function CreatorDashboardView({
    deals,
    setDeals,
    userTier,
    setUserTier,
    onPreviewCv,
    showToast,
  }) {
    const [subTab, setSubTab] = useState('tracker'); // 'tracker' | 'analytics'
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // Quick Add Form State
    const [brandName, setBrandName] = useState('');
    const [sourceType, setSourceType] = useState('AGENCY');
    const [agencyName, setAgencyName] = useState('');
    const [amount, setAmount] = useState('');
    const [deadlineDate, setDeadlineDate] = useState('2026-12-03');
    const [paymentDueDate, setPaymentDueDate] = useState('2026-12-25');
    const [selectedDeliverables, setSelectedDeliverables] = useState(['1x TikTok Video']);
    const [picName, setPicName] = useState('');
    const [picWhatsapp, setPicWhatsapp] = useState('');
    const [isPublicCv, setIsPublicCv] = useState(false);

    // Existing Agency Names for Autocomplete
    const existingAgencies = useMemo(() => {
      const names = deals
        .filter((d) => d.sourceType === 'AGENCY' && d.agencyName)
        .map((d) => d.agencyName.trim());
      return Array.from(new Set(names));
    }, [deals]);

    // Financial Summary Metrics
    const metrics = useMemo(() => {
      const potential = deals
        .filter((d) => ['PITCHING', 'IN_PROGRESS', 'WAITING_PAYMENT'].includes(d.status))
        .reduce((acc, d) => acc + (Number(d.amount) || 0), 0);

      const completedRevenue = deals
        .filter((d) => d.status === 'COMPLETED')
        .reduce((acc, d) => acc + (Number(d.amount) || 0), 0);

      const waitingPaymentDeals = deals.filter((d) => d.status === 'WAITING_PAYMENT');
      const waitingPaymentTotal = waitingPaymentDeals.reduce(
        (acc, d) => acc + (Number(d.amount) || 0),
        0
      );

      return {
        potential,
        completedRevenue,
        waitingPaymentTotal,
        waitingPaymentCount: waitingPaymentDeals.length,
      };
    }, [deals]);

    // Agency Analytics Aggregation
    const agencyAnalytics = useMemo(() => {
      const validDeals = deals.filter((d) => d.status !== 'CANCELLED');
      const totalRevenue = validDeals.reduce((sum, d) => sum + (Number(d.amount) || 0), 0);
      const agencyDeals = validDeals.filter((d) => d.sourceType === 'AGENCY');
      const directDeals = validDeals.filter((d) => d.sourceType === 'DIRECT');

      const agencyRev = agencyDeals.reduce((sum, d) => sum + (Number(d.amount) || 0), 0);
      const directRev = directDeals.reduce((sum, d) => sum + (Number(d.amount) || 0), 0);

      const agencyPct = totalRevenue > 0 ? Math.round((agencyRev / totalRevenue) * 100) : 0;
      const directPct = totalRevenue > 0 ? 100 - agencyPct : 0;

      // Group by normalized agency name
      const grouped = {};
      agencyDeals.forEach((d) => {
        const rawName = (d.agencyName || 'Agency Tanpa Nama').trim();
        const key = rawName.toLowerCase();
        if (!grouped[key]) {
          grouped[key] = {
            name: rawName,
            count: 0,
            totalAmount: 0,
            brands: new Set(),
            picName: d.picName || '',
            picWhatsapp: d.picWhatsapp || '',
          };
        }
        grouped[key].count += 1;
        grouped[key].totalAmount += Number(d.amount) || 0;
        grouped[key].brands.add(d.brandName);
        if (d.picWhatsapp && !grouped[key].picWhatsapp) {
          grouped[key].picWhatsapp = d.picWhatsapp;
          grouped[key].picName = d.picName;
        }
      });

      const leaderboard = Object.values(grouped)
        .map((item) => ({
          ...item,
          brands: Array.from(item.brands),
        }))
        .sort((a, b) => b.count - a.count || b.totalAmount - a.totalAmount);

      const overdueDeals = deals.filter((d) => d.status === 'WAITING_PAYMENT');

      return {
        totalRevenue,
        agencyRev,
        directRev,
        agencyPct,
        directPct,
        leaderboard,
        overdueDeals,
      };
    }, [deals]);

    // Filtered Deals for List
    const filteredDeals = useMemo(() => {
      return deals
        .filter((d) => statusFilter === 'ALL' || d.status === statusFilter)
        .sort((a, b) => new Date(a.deadlineDate) - new Date(b.deadlineDate));
    }, [deals, statusFilter]);

    // Handlers
    const handleToggleDeliverable = (item) => {
      setSelectedDeliverables((prev) =>
        prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
      );
    };

    const handleQuickAddDeal = (e) => {
      e.preventDefault();
      if (!brandName.trim() || !amount) return;

      const newDeal = {
        id: `deal-${Date.now()}`,
        brandName: brandName.trim(),
        sourceType,
        agencyName: sourceType === 'AGENCY' ? (agencyName.trim() || 'Independent Agency') : '',
        amount: Number(amount),
        deadlineDate,
        paymentDueDate,
        status: 'IN_PROGRESS',
        deliverables: selectedDeliverables.length ? selectedDeliverables : ['1x Content'],
        picName: picName.trim(),
        picWhatsapp: picWhatsapp.replace(/[^0-9]/g, ''),
        isPublicCv,
      };

      setDeals((prev) => [newDeal, ...prev]);
      setIsAddModalOpen(false);
      setBrandName('');
      setAmount('');
      setAgencyName('');
      setPicName('');
      setPicWhatsapp('');
      setIsPublicCv(false);

      showToast(
        isPublicCv
          ? 'Deal disimpan & langsung muncul di CV Publik!'
          : 'Deal baru berhasil ditambahkan ke Tracker!'
      );
    };

    const handleAdvanceStatus = (dealId) => {
      setDeals((prev) =>
        prev.map((d) => {
          if (d.id !== dealId) return d;
          const nextStatus = STATUS_META[d.status]?.next || 'COMPLETED';
          const autoPublish = nextStatus === 'COMPLETED' ? true : d.isPublicCv;
          if (nextStatus === 'COMPLETED' && !d.isPublicCv) {
            showToast(`Deal ${d.brandName} Lunas & otomatis ditambahkan ke CV Publik!`);
          } else {
            showToast(`Status ${d.brandName} diubah ke ${STATUS_META[nextStatus].label}`);
          }
          return { ...d, status: nextStatus, isPublicCv: autoPublish };
        })
      );
    };

    const handleTogglePublicCv = (dealId) => {
      setDeals((prev) =>
        prev.map((d) => {
          if (d.id !== dealId) return d;
          const nextVal = !d.isPublicCv;
          showToast(
            nextVal
              ? `${d.brandName} ditampilkan di CV Publik`
              : `${d.brandName} disembunyikan dari CV Publik`
          );
          return { ...d, isPublicCv: nextVal };
        })
      );
    };

    const handleDeleteDeal = (dealId) => {
      setDeals((prev) => prev.filter((d) => d.id !== dealId));
      showToast('Deal dihapus dari tracker');
    };

    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-28">
        {/* Top Creator Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                Creator Workspace
              </h1>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                {userTier}
              </span>
            </div>
            <p className="text-sm text-slate-500 mt-0.5">
              Kelola jadwal endorse, pantau agency langganan, dan sinkronkan ke CV publik.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={onPreviewCv}
              className="px-4 py-2.5 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-800 inline-flex items-center gap-1.5"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Lihat CV Publik</span>
            </button>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-rose-500 text-white text-sm font-semibold shadow-md inline-flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Deal Baru</span>
            </button>
          </div>
        </div>

        {/* SUMMARY METRIC CARDS (HORIZONTAL SCROLL ON MOBILE, 3-COL ON DESKTOP) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-slate-900 text-white p-5 rounded-3xl shadow-sm">
            <div className="flex items-center justify-between text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <span>Potensi Cair (Pipeline)</span>
              <TrendingUp className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="font-display font-extrabold text-2xl sm:text-3xl">
              {formatRupiah(metrics.potential)}
            </div>
            <p className="text-xs text-slate-400 mt-1.5">
              Total dari deal nego, produksi &amp; tunggu cair
            </p>
          </div>

          <div className="bg-emerald-50/70 border border-emerald-200/80 p-5 rounded-3xl">
            <div className="flex items-center justify-between text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-2">
              <span>Pendapatan Lunas</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
              {formatRupiah(metrics.completedRevenue)}
            </div>
            <p className="text-xs text-emerald-700 mt-1.5">
              Nominal aman &amp; privat (tidak tampil di CV)
            </p>
          </div>

          <div className="bg-amber-50/80 border border-amber-200/80 p-5 rounded-3xl">
            <div className="flex items-center justify-between text-amber-800 text-xs font-semibold uppercase tracking-wider mb-2">
              <span>Menunggu Pembayaran (TOP)</span>
              <AlertCircle className="w-4 h-4 text-amber-600" />
            </div>
            <div className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
              {formatRupiah(metrics.waitingPaymentTotal)}
            </div>
            <p className="text-xs text-amber-800 mt-1.5">
              {metrics.waitingPaymentCount} invoice belum cair
            </p>
          </div>
        </div>

        {/* MODE SWITCHER: DEAL TRACKER VS AGENCY ANALYTICS */}
        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl w-full sm:w-fit mb-6">
          <button
            onClick={() => setSubTab('tracker')}
            className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${subTab === 'tracker'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
              }`}
          >
            <Layers className="w-4 h-4" />
            <span>Deal Tracker ({deals.length})</span>
          </button>
          <button
            onClick={() => setSubTab('analytics')}
            className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${subTab === 'analytics'
              ? 'bg-white text-slate-900 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
              }`}
          >
            <BarChart3 className="w-4 h-4 text-indigo-600" />
            <span>Agency Analytics</span>
          </button>
        </div>

        {/* ====================================================================
          SUB-TAB A: DEAL TRACKER LIST
         ==================================================================== */}
        {subTab === 'tracker' && (
          <div>
            {/* Status Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-4 no-scrollbar">
              {[
                { key: 'ALL', label: `Semua (${deals.length})` },
                { key: 'PITCHING', label: 'Nego' },
                { key: 'IN_PROGRESS', label: 'On Going' },
                { key: 'WAITING_PAYMENT', label: 'Tagih / TOP' },
                { key: 'COMPLETED', label: 'Selesai' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setStatusFilter(tab.key)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${statusFilter === tab.key
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Deal Cards List */}
            <div className="space-y-3.5">
              {filteredDeals.map((deal) => {
                const meta = STATUS_META[deal.status] || STATUS_META.IN_PROGRESS;
                const daysLeft = getDaysRemaining(deal.deadlineDate);

                return (
                  <div
                    key={deal.id}
                    className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 hover:border-slate-300 transition-all shadow-xs"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      {/* Left Info */}
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display font-bold text-lg text-slate-900">
                            {deal.brandName}
                          </h3>

                          {/* Source Badge: Agency vs Direct */}
                          {deal.sourceType === 'AGENCY' ? (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                              <Building2 className="w-3 h-3" />
                              Via {deal.agencyName}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                              Direct Brand
                            </span>
                          )}

                          {/* Status Pill */}
                          <span
                            className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${meta.badge}`}
                          >
                            {meta.label}
                          </span>
                        </div>

                        {/* Deliverables & Deadline */}
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                          <span className="font-medium text-slate-800">
                            {deal.deliverables?.join(' • ')}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            Tayang: <strong>{deal.deadlineDate}</strong>
                            {deal.status !== 'COMPLETED' && daysLeft !== null && (
                              <span
                                className={`ml-1 font-semibold ${daysLeft <= 3 ? 'text-rose-600' : 'text-slate-500'
                                  }`}
                              >
                                ({daysLeft >= 0 ? `${daysLeft} hari lagi` : 'Lewat jadwal'})
                              </span>
                            )}
                          </span>
                        </div>
                      </div>

                      {/* Right Actions & Nominal */}
                      <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                        <div className="mr-2">
                          <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                            Nominal (Privat)
                          </span>
                          <span className="font-display font-extrabold text-base sm:text-lg text-slate-900">
                            {formatRupiah(deal.amount)}
                          </span>
                        </div>

                        {/* 1-Tap Public CV Sync Toggle */}
                        <button
                          onClick={() => handleTogglePublicCv(deal.id)}
                          title="Tampilkan atau sembunyikan di halaman CV Publik"
                          className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all inline-flex items-center gap-1.5 ${deal.isPublicCv
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'
                            }`}
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>{deal.isPublicCv ? 'Tampil di CV' : 'Sembunyi CV'}</span>
                        </button>

                        {/* 1-Tap WhatsApp PIC */}
                        {deal.picWhatsapp && (
                          <a
                            href={`https://wa.me/${deal.picWhatsapp}?text=${encodeURIComponent(
                              `Halo ${deal.picName || 'Kak'}, izin update terkait campaign *${deal.brandName}* ya.`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white transition-colors"
                            title={`Chat WhatsApp ${deal.picName || 'PIC'}`}
                          >
                            <MessageCircle className="w-4 h-4" />
                          </a>
                        )}

                        {/* 1-Tap Next Status */}
                        <button
                          onClick={() => handleAdvanceStatus(deal.id)}
                          className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white text-xs font-semibold transition-colors"
                        >
                          {meta.nextLabel}
                        </button>

                        <button
                          onClick={() => handleDeleteDeal(deal.id)}
                          className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Hapus deal"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ====================================================================
          SUB-TAB B: AGENCY ANALYTICS (RECURRING LEADERBOARD & RATIO)
         ==================================================================== */}
        {subTab === 'analytics' && (
          <div className="space-y-6">
            {/* 1. Source Ratio Progress Bar */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6">
              <h3 className="font-display font-bold text-lg text-slate-900 mb-1">
                Rasio Sumber Penghasilan (Agency vs Direct Brand)
              </h3>
              <p className="text-xs text-slate-500 mb-5">
                Membantu mengukur ketergantungan Anda terhadap perantara agency vs klien langsung.
              </p>

              <div className="h-4 w-full rounded-full bg-slate-100 overflow-hidden flex mb-4">
                <div
                  style={{ width: `${agencyAnalytics.agencyPct}%` }}
                  className="bg-indigo-600 h-full transition-all duration-500"
                />
                <div
                  style={{ width: `${agencyAnalytics.directPct}%` }}
                  className="bg-rose-500 h-full transition-all duration-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-100">
                  <div className="flex items-center gap-2 font-semibold text-indigo-900">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span>
                    <span>Via Agency ({agencyAnalytics.agencyPct}%)</span>
                  </div>
                  <div className="font-display font-extrabold text-lg text-slate-900 mt-1">
                    {formatRupiah(agencyAnalytics.agencyRev)}
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-rose-50/70 border border-rose-100">
                  <div className="flex items-center gap-2 font-semibold text-rose-900">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
                    <span>Direct Brand ({agencyAnalytics.directPct}%)</span>
                  </div>
                  <div className="font-display font-extrabold text-lg text-slate-900 mt-1">
                    {formatRupiah(agencyAnalytics.directRev)}
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Top Recurring Agency Leaderboard */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900">
                    Leaderboard: Top Recurring Agency
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Diurutkan berdasarkan frekuensi kerja sama berulang terbanyak
                  </p>
                </div>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-50 text-indigo-700">
                  {agencyAnalytics.leaderboard.length} Agency Terdaftar
                </span>
              </div>

              {agencyAnalytics.leaderboard.length === 0 ? (
                <p className="text-sm text-slate-500 py-6 text-center">
                  Belum ada data deal dari agency. Tambahkan deal dengan sumber "Via Agency".
                </p>
              ) : (
                <div className="space-y-3">
                  {agencyAnalytics.leaderboard.map((ag, index) => (
                    <div
                      key={ag.name}
                      className="p-4 rounded-2xl border border-slate-200/90 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`w-9 h-9 rounded-2xl font-display font-extrabold text-sm flex items-center justify-center shrink-0 ${index === 0
                            ? 'bg-amber-400 text-slate-950'
                            : 'bg-slate-900 text-white'
                            }`}
                        >
                          #{index + 1}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-display font-bold text-base text-slate-900">
                              {ag.name}
                            </h4>
                            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                              {ag.count}x Kerja Sama
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 mt-1">
                            Brand yang dibawa: <strong>{ag.brands.join(', ')}</strong>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200/70">
                        <div className="text-left sm:text-right">
                          <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                            Total Nilai Deal
                          </span>
                          <span className="font-display font-extrabold text-base text-slate-900">
                            {formatRupiah(ag.totalAmount)}
                          </span>
                        </div>

                        {ag.picWhatsapp && (
                          <a
                            href={`https://wa.me/${ag.picWhatsapp}?text=${encodeURIComponent(
                              `Halo ${ag.picName || 'Kak'}, apa kabar? Izin info kalau slot konten aku minggu ini sedang open ya, kabari kalau ada campaign baru dari ${ag.name}!`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>Follow-up PIC</span>
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Radar Overdue Payment */}
            <div className="bg-amber-50/70 border border-amber-200 rounded-3xl p-6">
              <h3 className="font-display font-bold text-base text-amber-950 flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>Radar Invoice Tertahan (Waiting Payment)</span>
              </h3>
              {agencyAnalytics.overdueDeals.length === 0 ? (
                <p className="text-xs text-amber-800">
                  Semua tagihan sudah lunas! Tidak ada pembayaran tertahan.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {agencyAnalytics.overdueDeals.map((d) => (
                    <div
                      key={d.id}
                      className="bg-white p-3.5 rounded-2xl border border-amber-200/80 flex items-center justify-between gap-3"
                    >
                      <div>
                        <span className="font-bold text-sm text-slate-900">{d.brandName}</span>
                        <span className="text-xs text-slate-500 block">
                          {d.sourceType === 'AGENCY' ? `Via ${d.agencyName}` : 'Direct Brand'} • Jatuh tempo:{' '}
                          {d.paymentDueDate || 'Belum diatur'}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="font-display font-bold text-sm text-amber-700 block">
                          {formatRupiah(d.amount)}
                        </span>
                        <button
                          onClick={() => handleAdvanceStatus(d.id)}
                          className="text-[11px] font-bold text-emerald-700 hover:underline"
                        >
                          Tandai Cair ✓
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ====================================================================
          QUICK ADD DEAL MODAL (MOBILE-OPTIMIZED 30-SECOND FLOW)
         ==================================================================== */}
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-6 max-h-[92vh] overflow-y-auto shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h3 className="font-display font-extrabold text-xl text-slate-900">
                    Catat Deal Baru
                  </h3>
                  <p className="text-xs text-slate-500">
                    Input cepat di bawah 30 detik • Nominal selalu privat
                  </p>
                </div>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleQuickAddDeal} className="space-y-4 mt-4">
                {/* Brand Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nama Brand *
                  </label>
                  <input
                    type="text"
                    required
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="Contoh: Garnier, Gojek, Erigo..."
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
                  />
                </div>

                {/* Source Toggle: Direct vs Agency */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Sumber Deal *
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSourceType('AGENCY')}
                      className={`py-2.5 px-3 rounded-2xl text-xs font-bold border transition-all ${sourceType === 'AGENCY'
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-700 border-slate-200'
                        }`}
                    >
                      Via Agency / KOL Mgmt
                    </button>
                    <button
                      type="button"
                      onClick={() => setSourceType('DIRECT')}
                      className={`py-2.5 px-3 rounded-2xl text-xs font-bold border transition-all ${sourceType === 'DIRECT'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200'
                        }`}
                    >
                      Direct Brand
                    </button>
                  </div>
                </div>

                {/* Agency Name Input with Quick Chips */}
                {sourceType === 'AGENCY' && (
                  <div className="bg-indigo-50/60 p-3.5 rounded-2xl border border-indigo-100">
                    <label className="block text-xs font-bold text-indigo-950 mb-1">
                      Nama Agency *
                    </label>
                    <input
                      type="text"
                      required
                      value={agencyName}
                      onChange={(e) => setAgencyName(e.target.value)}
                      placeholder="Ketik nama agency (misal: Nusantaratalent Agency)"
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-indigo-200 text-sm focus:outline-none focus:border-indigo-600"
                    />
                    {existingAgencies.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {existingAgencies.map((ag) => (
                          <button
                            key={ag}
                            type="button"
                            onClick={() => setAgencyName(ag)}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-600 hover:text-white transition-colors"
                          >
                            + {ag}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Nominal & Deadline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nominal Deal (Rp) *
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="50000"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="1500000"
                      className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Tenggat Tayang *
                    </label>
                    <input
                      type="date"
                      required
                      value={deadlineDate}
                      onChange={(e) => setDeadlineDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm focus:outline-none focus:border-slate-900"
                    />
                  </div>
                </div>

                {/* Deliverables Quick Chips */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Deliverables (Pilih cepat)
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {DELIVERABLE_OPTIONS.map((item) => {
                      const active = selectedDeliverables.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => handleToggleDeliverable(item)}
                          className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-all ${active
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-400'
                            }`}
                        >
                          {active ? '✓ ' : '+ '}
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Optional PIC Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Nama PIC (Opsional)
                    </label>
                    <input
                      type="text"
                      value={picName}
                      onChange={(e) => setPicName(e.target.value)}
                      placeholder="Contoh: Kak Sarah"
                      className="w-full px-3.5 py-2 rounded-2xl border border-slate-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      No. WhatsApp PIC (Opsional)
                    </label>
                    <input
                      type="tel"
                      value={picWhatsapp}
                      onChange={(e) => setPicWhatsapp(e.target.value)}
                      placeholder="628123456789"
                      className="w-full px-3.5 py-2 rounded-2xl border border-slate-200 text-sm"
                    />
                  </div>
                </div>

                {/* Auto-Sync to Public CV Toggle */}
                <label className="flex items-center justify-between p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 cursor-pointer">
                  <div>
                    <span className="block text-xs font-bold text-emerald-950">
                      Langsung Tampilkan Brand di CV Publik?
                    </span>
                    <span className="block text-[11px] text-emerald-700">
                      Hanya nama brand &amp; jenis konten yang tampil (nominal dirahasiakan).
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isPublicCv}
                    onChange={(e) => setIsPublicCv(e.target.checked)}
                    className="w-5 h-5 accent-emerald-600 rounded"
                  />
                </label>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm shadow-lg transition-colors"
                >
                  Simpan Deal ke Tracker
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // MODULE 4: PUBLIC PORTFOLIO / CV KREATOR & RATE CARD
  // ============================================================================

  function PublicPortfolioView({
    creator,
    isOwnProfile,
    packages,
    setPackages,
    onBackToCatalog,
    onGoToDashboard,
    showToast,
  }) {
    const [cvPlatformFilter, setCvPlatformFilter] = useState('Semua');
    const [bookingPackage, setBookingPackage] = useState(null);
    const [brandSenderName, setBrandSenderName] = useState('');
    const [brandCampaignNote, setBrandCampaignNote] = useState('');

    // Add Package Form (Only for Own Profile)
    const [showAddPkgModal, setShowAddPkgModal] = useState(false);
    const [newPkgTitle, setNewPkgTitle] = useState('');
    const [newPkgPlatform, setNewPkgPlatform] = useState('TikTok');
    const [newPkgPrice, setNewPkgPrice] = useState('');
    const [newPkgDays, setNewPkgDays] = useState('3');
    const [newPkgDesc, setNewPkgDesc] = useState('');

    const filteredPortfolio = useMemo(() => {
      const list = creator.portfolio || [];
      if (cvPlatformFilter === 'Semua') return list;
      return list.filter((item) =>
        item.deliverables.some((del) =>
          del.toLowerCase().includes(cvPlatformFilter.toLowerCase())
        )
      );
    }, [creator.portfolio, cvPlatformFilter]);

    const handleCopyProfileLink = () => {
      navigator.clipboard?.writeText(`https://Nodus.id/${creator.username}`);
      showToast(`Link Nodus.id/${creator.username} disalin! Siap taruh di Bio.`);
    };

    const handleAddPackage = (e) => {
      e.preventDefault();
      if (!newPkgTitle.trim() || !newPkgPrice) return;
      const pkg = {
        id: `pkg-${Date.now()}`,
        title: newPkgTitle.trim(),
        platform: newPkgPlatform,
        price: Number(newPkgPrice),
        deliveryDays: Number(newPkgDays) || 3,
        description: newPkgDesc.trim() || 'Termasuk konsep kreatif & 1x revisi minor.',
      };
      setPackages((prev) => [...prev, pkg]);
      setShowAddPkgModal(false);
      setNewPkgTitle('');
      setNewPkgPrice('');
      setNewPkgDesc('');
      showToast('Paket jasa baru ditambahkan ke Rate Card!');
    };

    const handleSendBookingWhatsapp = (e) => {
      e.preventDefault();
      const text = `Halo *${creator.fullName}*! Saya *${brandSenderName || 'Brand/Agency'
        }* menemukan profil Anda di Nodus.\n\nSaya tertarik memesan paket:\n• *${bookingPackage.title
        }* (${formatRupiah(bookingPackage.price)})\n\nDetail singkat: ${brandCampaignNote || 'Mohon info ketersediaan jadwal bulan ini ya.'
        }`;

      window.open(
        `https://wa.me/${creator.publicWhatsapp || '6281234567890'}?text=${encodeURIComponent(
          text
        )}`,
        '_blank'
      );
      setBookingPackage(null);
      setBrandSenderName('');
      setBrandCampaignNote('');
    };

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-28">
        {/* Top Breadcrumb / Action Bar */}
        <div className="flex items-center justify-between gap-2 mb-6">
          <button
            onClick={onBackToCatalog}
            className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1"
          >
            ← Kembali ke Katalog
          </button>

          <div className="flex items-center gap-2">
            {isOwnProfile && (
              <button
                onClick={onGoToDashboard}
                className="text-xs font-semibold px-3.5 py-2 rounded-full bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
              >
                Kelola Deal Tracker
              </button>
            )}
            <button
              onClick={handleCopyProfileLink}
              className="text-xs font-semibold px-3.5 py-2 rounded-full border border-slate-200 hover:bg-slate-50 inline-flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share CV</span>
            </button>
          </div>
        </div>

        {/* ====================================================================
          BLOCK 1: HERO & CREDIBILITY HEADER
         ==================================================================== */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Avatar */}
            <div
              className={`w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br ${creator.avatarGradient} text-white font-display font-extrabold text-3xl sm:text-4xl flex items-center justify-center shrink-0 shadow-lg`}
            >
              {creator.avatarInitials}
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {/* Primary Verified Trust Badge */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {creator.completedDealsCount} Completed Brand Deals
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
                  <MapPin className="w-3.5 h-3.5" />
                  {creator.location}
                </span>
              </div>

              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                {creator.fullName}
              </h1>
              <p className="text-sm font-medium text-rose-600 mt-0.5">{creator.tagline}</p>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">{creator.bio}</p>

              {/* Niche Tags */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {creator.niches.map((niche) => (
                  <span
                    key={niche}
                    className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700"
                  >
                    #{niche}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Social Platform Stats Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6 pt-6 border-t border-slate-100">
            {creator.tiktokFollowers > 0 && (
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  TikTok
                </span>
                <span className="font-display font-extrabold text-xl text-slate-900">
                  {formatCompactNumber(creator.tiktokFollowers)}
                </span>
                <span className="text-xs text-slate-500 block truncate">
                  {creator.tiktokHandle}
                </span>
              </div>
            )}

            {creator.igFollowers > 0 && (
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  Instagram
                </span>
                <span className="font-display font-extrabold text-xl text-slate-900">
                  {formatCompactNumber(creator.igFollowers)}
                </span>
                <span className="text-xs text-slate-500 block truncate">
                  {creator.igHandle}
                </span>
              </div>
            )}

            {creator.youtubeSubs > 0 && (
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/70">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                  YouTube
                </span>
                <span className="font-display font-extrabold text-xl text-slate-900">
                  {formatCompactNumber(creator.youtubeSubs)}
                </span>
                <span className="text-xs text-slate-500 block truncate">
                  {creator.youtubeHandle}
                </span>
              </div>
            )}
          </div>
        </section>

        {/* ====================================================================
          BLOCK 2: ETALASE PAKET JASA (RATE CARD / PACKAGES - COLLABSTR STYLE)
         ==================================================================== */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display font-extrabold text-xl text-slate-900">
                Paket Jasa &amp; Rate Card
              </h2>
              <p className="text-xs text-slate-500">
                Pilih paket konten siap pesan dengan estimasi pengerjaan jelas
              </p>
            </div>

            {isOwnProfile && (
              <button
                onClick={() => setShowAddPkgModal(true)}
                className="px-3.5 py-2 rounded-full bg-slate-900 hover:bg-rose-500 text-white text-xs font-semibold inline-flex items-center gap-1 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Paket</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(creator.packages || []).map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white border border-slate-200 rounded-3xl p-5 flex flex-col justify-between hover:border-slate-400 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-rose-50 text-rose-600">
                      {pkg.platform}
                    </span>
                    <span className="text-xs text-slate-500 font-medium inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      Estimasi {pkg.deliveryDays} Hari
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base text-slate-900 leading-snug">
                    {pkg.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                      Harga Paket
                    </span>
                    <span className="font-display font-extrabold text-lg text-slate-900">
                      {formatRupiah(pkg.price)}
                    </span>
                  </div>

                  <button
                    onClick={() => setBookingPackage(pkg)}
                    className="px-4 py-2.5 rounded-full bg-slate-900 hover:bg-rose-500 text-white text-xs font-semibold transition-colors"
                  >
                    Pesan Paket Ini
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ====================================================================
          BLOCK 3: AUTO-CV / BRAND EXPERIENCE (TERHUBUNG DARI DEAL TRACKER)
         ==================================================================== */}
        <section className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="font-display font-extrabold text-xl text-slate-900">
                Riwayat Kerja Sama Brand (Auto-CV)
              </h2>
              <p className="text-xs text-slate-500">
                Portofolio otomatis dari Deal Tracker • Nominal transaksi dirahasiakan (NDA Safe)
              </p>
            </div>

            {/* Filter Mini */}
            <div className="flex items-center gap-1.5">
              {['Semua', 'TikTok', 'IG', 'UGC'].map((f) => (
                <button
                  key={f}
                  onClick={() => setCvPlatformFilter(f)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${cvPlatformFilter === f
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl divide-y divide-slate-100 overflow-hidden">
            {filteredPortfolio.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                Belum ada riwayat kerja sama pada filter ini.
              </div>
            ) : (
              filteredPortfolio.map((item) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-slate-900 text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                      {item.brandName.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="font-display font-bold text-base text-slate-900">
                          {item.brandName}
                        </h4>
                        {item.isVerified && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3" />
                            Verified Deal
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {item.deliverables.join(' • ')}
                      </p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right pl-14 sm:pl-0">
                    <span className="text-xs font-semibold text-slate-500">
                      {formatMonthYear(item.campaignDate)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* ====================================================================
          BLOCK 4: VIRAL GROWTH LOOP FOOTER
         ==================================================================== */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 text-center">
          <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1">
            Powered by Nodus Indonesia
          </p>
          <p className="font-display font-bold text-base sm:text-lg mb-4">
            Ingin mencari kreator terverifikasi lainnya untuk campaign brand Anda?
          </p>
          <button
            onClick={onBackToCatalog}
            className="px-5 py-2.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            Jelajahi Katalog Talent →
          </button>
        </div>

        {/* ====================================================================
          MODAL: PESAN PAKET JASA (DIRECT WHATSAPP BRIEF)
         ==================================================================== */}
        {bookingPackage && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-display font-extrabold text-lg text-slate-900">
                  Pesan Paket Konten
                </h3>
                <button
                  onClick={() => setBookingPackage(null)}
                  className="p-1.5 rounded-full bg-slate-100 text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="my-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-xs font-bold text-rose-600 block">
                  {bookingPackage.platform} • {bookingPackage.deliveryDays} Hari Kerja
                </span>
                <span className="font-display font-bold text-sm text-slate-900 block mt-0.5">
                  {bookingPackage.title}
                </span>
                <span className="font-display font-extrabold text-base text-slate-900 block mt-1">
                  {formatRupiah(bookingPackage.price)}
                </span>
              </div>

              <form onSubmit={handleSendBookingWhatsapp} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nama Brand / Agency Anda *
                  </label>
                  <input
                    type="text"
                    required
                    value={brandSenderName}
                    onChange={(e) => setBrandSenderName(e.target.value)}
                    placeholder="Contoh: Dinda dari Nusantaratalent"
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Brief Singkat / Target Tanggal Tayang
                  </label>
                  <textarea
                    rows={3}
                    value={brandCampaignNote}
                    onChange={(e) => setBrandCampaignNote(e.target.value)}
                    placeholder="Halo, kami ingin kerja sama untuk peluncuran produk baru minggu depan..."
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-sm flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Lanjut Kirim Brief via WhatsApp</span>
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ====================================================================
          MODAL: TAMBAH PAKET JASA (CREATOR MODE)
         ==================================================================== */}
        {showAddPkgModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
            <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-display font-extrabold text-lg text-slate-900">
                  Tambah Paket Rate Card
                </h3>
                <button
                  onClick={() => setShowAddPkgModal(false)}
                  className="p-1.5 rounded-full bg-slate-100 text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddPackage} className="space-y-3.5 mt-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Judul Paket *
                  </label>
                  <input
                    type="text"
                    required
                    value={newPkgTitle}
                    onChange={(e) => setNewPkgTitle(e.target.value)}
                    placeholder="Misal: 1x IG Reels + 2x Story + Link"
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Platform
                    </label>
                    <select
                      value={newPkgPlatform}
                      onChange={(e) => setNewPkgPlatform(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-300 text-sm"
                    >
                      <option value="TikTok">TikTok</option>
                      <option value="Instagram">Instagram</option>
                      <option value="YouTube">YouTube</option>
                      <option value="UGC">UGC</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Estimasi Hari
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={newPkgDays}
                      onChange={(e) => setNewPkgDays(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-2xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Harga Paket (Rp) *
                  </label>
                  <input
                    type="number"
                    required
                    min="50000"
                    step="50000"
                    value={newPkgPrice}
                    onChange={(e) => setNewPkgPrice(e.target.value)}
                    placeholder="1200000"
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Deskripsi Output
                  </label>
                  <textarea
                    rows={2}
                    value={newPkgDesc}
                    onChange={(e) => setNewPkgDesc(e.target.value)}
                    placeholder="Jelaskan hak pakai, revisi, dan format video..."
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-slate-900 hover:bg-rose-500 text-white font-bold text-sm transition-colors"
                >
                  Simpan ke Rate Card Publik
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }
}