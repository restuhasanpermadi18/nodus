import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CheckCircle2,
  MapPin,
  Clock,
  MessageCircle,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { prisma } from "@/lib/prisma";

const formatRupiah = (num: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(num || 0);

const formatCompactNumber = (num: number) => {
  if (!num) return "0";
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace(/\.0$/, "")}K`;
  return num.toString();
};

const formatMonthYear = (dateStr: string) => {
  if (!dateStr) return "Baru saja";
  const date = new Date(dateStr);
  return date.toLocaleDateString("id-ID", { month: "short", year: "numeric" });
};

export default async function PublicCreatorPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  const creator = await prisma.creator.findUnique({
    where: { username },
    include: {
      packages: { orderBy: { createdAt: "asc" } },
      deals: {
        where: { isPublicCv: true },
        orderBy: { deadlineDate: "desc" },
      },
      manualPortfolios: { orderBy: { campaignDate: "desc" } },
    },
  });

  if (!creator) notFound();

  const initials = creator.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const combinedPortfolio = [
    ...creator.deals.map((d) => ({
      id: d.id,
      brandName: d.brandName,
      campaignDate: d.deadlineDate,
      deliverables: d.deliverables.length ? d.deliverables : ["Brand Collaboration"],
      isVerified: true,
    })),
    ...creator.manualPortfolios.map((m) => ({
      id: m.id,
      brandName: m.brandName,
      campaignDate: m.campaignDate,
      deliverables: m.deliverables.length ? m.deliverables : ["Brand Collaboration"],
      isVerified: false,
    })),
  ];

  const completedDealsCount = combinedPortfolio.length;
  const waPhone = (creator.publicWhatsapp || "6281234567890").replace(/[^0-9]/g, "");

  return (
    <div
      translate="no"
      className="notranslate min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-rose-500 selection:text-white"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');
        body { font-family: 'Inter', sans-serif; }
        h1, h2, h3, h4, .font-display { font-family: 'Plus Jakarta Sans', sans-serif; }
      `}</style>

      {/* Sticky Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-white font-display font-extrabold text-lg">
              N
            </div>
            <div>
              <span className="font-display font-extrabold text-xl tracking-tight text-slate-900">
                nodus<span className="text-rose-500">.id</span>
              </span>
              <span className="ml-2 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                CV PUBLIK
              </span>
            </div>
          </Link>

          <Link
            href="/"
            className="text-xs sm:text-sm font-semibold px-4 py-2 rounded-full bg-slate-900 hover:bg-rose-500 text-white transition-colors"
          >
            Buka Aplikasi Nodus →
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-6 pb-20">
        {/* Top Breadcrumb */}
        <div className="flex items-center justify-between gap-2 mb-6">
          <Link
            href="/"
            className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda &amp; Katalog</span>
          </Link>

          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-100 text-slate-600">
            nodus.id/c/{creator.username}
          </span>
        </div>

        {/* BLOCK 1: HERO & CREDIBILITY HEADER */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xs mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-rose-400 via-pink-500 to-indigo-500 text-white font-display font-extrabold text-3xl sm:text-4xl flex items-center justify-center shrink-0 shadow-lg">
              {initials}
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {completedDealsCount} Completed Brand Deals
                </span>
                {creator.location && (
                  <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-medium">
                    <MapPin className="w-3.5 h-3.5" />
                    {creator.location}
                  </span>
                )}
              </div>

              <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                {creator.fullName}
              </h1>
              {creator.tagline && (
                <p className="text-sm font-medium text-rose-600 mt-0.5">
                  {creator.tagline}
                </p>
              )}
              {creator.bio && (
                <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                  {creator.bio}
                </p>
              )}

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

        {/* BLOCK 2: PAKET JASA & RATE CARD */}
        <section className="mb-10">
          <div className="mb-4">
            <h2 className="font-display font-extrabold text-xl text-slate-900">
              Paket Jasa &amp; Rate Card
            </h2>
            <p className="text-xs text-slate-500">
              Pilih paket konten siap pesan dengan estimasi pengerjaan jelas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {creator.packages.map((pkg) => {
              const waMessage = `Halo *${creator.fullName}*! Saya menemukan profil Anda di Nodus dan tertarik memesan paket:\n• *${pkg.title}* (${formatRupiah(pkg.price)})\n\nMohon info ketersediaan jadwal bulan ini ya.`;
              const waLink = `https://wa.me/${waPhone}?text=${encodeURIComponent(waMessage)}`;

              return (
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
                    {pkg.description && (
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        {pkg.description}
                      </p>
                    )}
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

                    <a
                      href={waLink}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 rounded-full bg-slate-900 hover:bg-rose-500 text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Pesan via WA</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* BLOCK 3: RIWAYAT KERJA SAMA BRAND (AUTO-CV) */}
        <section className="mb-10">
          <div className="mb-4">
            <h2 className="font-display font-extrabold text-xl text-slate-900">
              Riwayat Kerja Sama Brand (Auto-CV)
            </h2>
            <p className="text-xs text-slate-500">
              Portofolio otomatis dari Deal Tracker • Nominal transaksi dirahasiakan (NDA Safe)
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl divide-y divide-slate-100 overflow-hidden">
            {combinedPortfolio.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                Belum ada riwayat kerja sama brand yang dipublikasikan.
              </div>
            ) : (
              combinedPortfolio.map((item) => (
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
                        {item.deliverables.join(" • ")}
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

        {/* BLOCK 4: VIRAL GROWTH LOOP FOOTER */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 text-center">
          <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-1 inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            <span>Powered by nodus.id</span>
          </p>
          <p className="font-display font-bold text-base sm:text-lg mb-4">
            Ingin mencari kreator terverifikasi lainnya untuk campaign brand Anda?
          </p>
          <Link
            href="/"
            className="inline-block px-5 py-2.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            Jelajahi Katalog Talent →
          </Link>
        </div>
      </main>
    </div>
  );
}