import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // 1. Hapus data seed lama (nadyakusuma / dimasprakoso) agar bersih
    await prisma.creator.deleteMany({
      where: {
        email: { in: ["nadya@nodus.id", "dimas@nodus.id"] },
      },
    });

    // 2. Akun Kreator Utama: Alya Putri (@alyaputri)
    const alya = await prisma.creator.upsert({
      where: { email: "alya@nodus.id" },
      update: {},
      create: {
        email: "alya@nodus.id",
        username: "alyaputri",
        fullName: "Alya Putri",
        tagline: "Beauty, Lifestyle & Daily Vlog Creator",
        bio: "Membantu brand kecantikan & gaya hidup lokal bercerita secara autentik kepada audiens Gen-Z & Milenial Indonesia. Fokus pada konten edukatif dengan konversi tinggi.",
        location: "Jakarta Selatan",
        niches: ["Beauty", "Lifestyle", "F&B"],
        platforms: ["TikTok", "Instagram", "UGC"],
        igHandle: "@alyaputri.id",
        igFollowers: 48500,
        tiktokHandle: "@alyaputri.daily",
        tiktokFollowers: 165000,
        youtubeHandle: "Alya Putri Vlog",
        youtubeSubs: 12000,
        publicWhatsapp: "6281234567890",
        tier: "PRO",
        packages: {
          create: [
            {
              title: "1x TikTok Dedicated Review + Link Keranjang Kuning",
              platform: "TikTok",
              description:
                "Video review jujur durasi 45-60 detik, konsep storytelling natural, termasuk 1x revisi minor & hak pakai organik.",
              price: 1500000,
              deliveryDays: 3,
            },
            {
              title: "Bundling Hemat: 1x IG Reels + 1x TikTok Mirror + 2x IG Story",
              platform: "Instagram",
              description:
                "Eksposur maksimal di dua platform sekaligus dengan hook tinggi dan link swipe-up di IG Story.",
              price: 2500000,
              deliveryDays: 4,
            },
            {
              title: "UGC Video Asset (Tanpa Posting di Akun Kreator)",
              platform: "UGC",
              description:
                "Video mentah + edited siap pakai untuk kebutuhan iklan Meta Ads / TikTok Ads brand Anda.",
              price: 950000,
              deliveryDays: 2,
            },
          ],
        },
        deals: {
          create: [
            {
              brandName: "Somethinc",
              sourceType: "AGENCY",
              agencyName: "Nusantaratalent Agency",
              amount: 2500000,
              deadlineDate: "2026-11-28",
              paymentDueDate: "2026-12-28",
              status: "IN_PROGRESS",
              deliverables: ["1x TikTok Video", "1x IG Reels Mirror"],
              picName: "Kak Dinda (NT)",
              picWhatsapp: "6281234567890",
              isPublicCv: false,
            },
            {
              brandName: "Skintific Indonesia",
              sourceType: "AGENCY",
              agencyName: "Nusantaratalent Agency",
              amount: 3200000,
              deadlineDate: "2026-11-10",
              paymentDueDate: "2026-11-20",
              status: "WAITING_PAYMENT",
              deliverables: ["1x TikTok Dedicated", "Spark Ads Code 30 Hari"],
              picName: "Kak Dinda (NT)",
              picWhatsapp: "6281234567890",
              isPublicCv: true,
            },
            {
              brandName: "Tokopedia",
              sourceType: "AGENCY",
              agencyName: "SociaBuzz",
              amount: 4500000,
              deadlineDate: "2026-10-18",
              paymentDueDate: "2026-11-05",
              status: "COMPLETED",
              deliverables: ["1x IG Reels", "2x IG Story + Link"],
              picName: "Mas Reza",
              picWhatsapp: "6281298765432",
              isPublicCv: true,
            },
            {
              brandName: "Kopi Kenangan",
              sourceType: "DIRECT",
              amount: 1800000,
              deadlineDate: "2026-09-25",
              paymentDueDate: "2026-10-02",
              status: "COMPLETED",
              deliverables: ["1x TikTok Video", "1x IG Story"],
              picName: "Rina (Brand Team)",
              picWhatsapp: "6281311223344",
              isPublicCv: true,
            },
            {
              brandName: "Wardah Beauty",
              sourceType: "AGENCY",
              agencyName: "Nusantaratalent Agency",
              amount: 2800000,
              deadlineDate: "2026-08-14",
              paymentDueDate: "2026-09-14",
              status: "COMPLETED",
              deliverables: ["1x IG Reels", "1x TikTok Video"],
              picName: "Kak Dinda (NT)",
              picWhatsapp: "6281234567890",
              isPublicCv: true,
            },
            {
              brandName: "Fore Coffee",
              sourceType: "DIRECT",
              amount: 1500000,
              deadlineDate: "2026-12-05",
              paymentDueDate: "2026-12-20",
              status: "PITCHING",
              deliverables: ["1x UGC Video Only"],
              picName: "Bima Marketing",
              picWhatsapp: "6285712349876",
              isPublicCv: false,
            },
          ],
        },
        manualPortfolios: {
          create: [
            {
              brandName: "Avoskin",
              campaignDate: "2026-07-12",
              deliverables: ["1x TikTok Video"],
            },
            {
              brandName: "Emina Cosmetics",
              campaignDate: "2026-06-04",
              deliverables: ["1x IG Reels", "2x IG Story"],
            },
          ],
        },
      },
    });

    // 3. Kreator Katalog Lainnya
    const otherCreators = [
      {
        email: "dimas.pratama@nodus.id",
        username: "dimaspratama",
        fullName: "Dimas Pratama",
        tagline: "Tech Reviewer, Desk Setup & Productivity",
        bio: "Review gadget, periferal kerja, dan aplikasi produktivitas dengan sinematografi bersih dan penjelasan teknis yang mudah dipahami.",
        location: "Bandung",
        niches: ["Tech", "Lifestyle"],
        platforms: ["TikTok", "YouTube", "Instagram"],
        igHandle: "@dimastech.id",
        igFollowers: 62000,
        tiktokHandle: "@dimaspratama.tech",
        tiktokFollowers: 240000,
        youtubeHandle: "Dimas Tech Lab",
        youtubeSubs: 89000,
        publicWhatsapp: "6281222334455",
        tier: "PRO",
        packages: [
          {
            title: "1x TikTok & IG Reels Tech Showcase (60s)",
            platform: "TikTok",
            description: "B-roll estetik + penjelasan fitur utama produk teknologi Anda.",
            price: 1800000,
            deliveryDays: 4,
          },
          {
            title: "YouTube Dedicated Review (8-10 Menit)",
            platform: "YouTube",
            description:
              "Ulasan mendalam unboxing, pengujian performa, dan link pembelian di deskripsi.",
            price: 4500000,
            deliveryDays: 7,
          },
        ],
        deals: [
          {
            brandName: "Logitech Indonesia",
            sourceType: "DIRECT",
            amount: 4500000,
            deadlineDate: "2026-11-02",
            status: "COMPLETED",
            deliverables: ["1x YouTube Dedicated", "1x TikTok"],
            isPublicCv: true,
          },
          {
            brandName: "Asus ROG",
            sourceType: "AGENCY",
            agencyName: "Verve Digital",
            amount: 3500000,
            deadlineDate: "2026-10-15",
            status: "COMPLETED",
            deliverables: ["1x IG Reels", "1x TikTok"],
            isPublicCv: true,
          },
        ],
      },
      {
        email: "nadia.fauziah@nodus.id",
        username: "nadiafauziah",
        fullName: "Nadia Fauziah, CFP",
        tagline: "Personal Finance, Investasi & Karier Anak Muda",
        bio: "Edukator finansial tersertifikasi yang membahas budgeting gaji UMR, reksadana, dan perencanaan keuangan keluarga muda secara ringan.",
        location: "Jakarta Pusat",
        niches: ["Finance", "Lifestyle"],
        platforms: ["Instagram", "TikTok", "YouTube"],
        igHandle: "@nadia.finansial",
        igFollowers: 115000,
        tiktokHandle: "@nadiafauziah.cfp",
        tiktokFollowers: 190000,
        youtubeHandle: "Nadia Finansial",
        youtubeSubs: 45000,
        publicWhatsapp: "6281399887766",
        tier: "PRO",
        packages: [
          {
            title: "1x IG Reels Edukasi Finansial + Carousel Ringkasan",
            platform: "Instagram",
            description: "Konten edukasi terstruktur dengan tingkat save & share tinggi.",
            price: 2200000,
            deliveryDays: 5,
          },
        ],
        deals: [
          {
            brandName: "Bibit",
            sourceType: "DIRECT",
            amount: 3000000,
            deadlineDate: "2026-11-12",
            status: "COMPLETED",
            deliverables: ["1x IG Reels", "1x TikTok"],
            isPublicCv: true,
          },
        ],
      },
      {
        email: "rizky.ramadhan@nodus.id",
        username: "rizkykuliner",
        fullName: "Rizky Ramadhan",
        tagline: "Hidden Gem Kuliner, Coffee Shop & Food Vlogger",
        bio: "Berburu kuliner viral, kafe estetik, dan produk F&B siap saji di Jabodetabek & Jogja dengan gaya review jujur dan menggugah selera.",
        location: "Yogyakarta",
        niches: ["F&B", "Lifestyle"],
        platforms: ["TikTok", "Instagram", "UGC"],
        igHandle: "@rizky.makanterus",
        igFollowers: 78000,
        tiktokHandle: "@rizkykulineran",
        tiktokFollowers: 320000,
        publicWhatsapp: "6285677889900",
        tier: "FREE",
        packages: [
          {
            title: "1x TikTok Food Review + Pin Lokasi",
            platform: "TikTok",
            description:
              "Video review makanan/minuman dengan angle close-up menggugah selera & tag lokasi.",
            price: 1200000,
            deliveryDays: 2,
          },
        ],
        deals: [
          {
            brandName: "GrabFood",
            sourceType: "AGENCY",
            agencyName: "SociaBuzz",
            amount: 2000000,
            deadlineDate: "2026-11-18",
            status: "COMPLETED",
            deliverables: ["1x TikTok", "1x IG Reels"],
            isPublicCv: true,
          },
        ],
      },
      {
        email: "clara.wijaya@nodus.id",
        username: "claramakeup",
        fullName: "Clara Wijaya",
        tagline: "MUA, Skincare Routine & Acne-Prone Specialist",
        bio: "Berbagi tutorial makeup natural sehari-hari dan review jujur skincare untuk kulit berjerawat dengan foto close-up tanpa filter.",
        location: "Surabaya",
        niches: ["Beauty"],
        platforms: ["Instagram", "TikTok", "UGC"],
        igHandle: "@clarawijaya.mua",
        igFollowers: 54000,
        tiktokHandle: "@claraskincare",
        tiktokFollowers: 138000,
        publicWhatsapp: "6281255667788",
        tier: "FREE",
        packages: [
          {
            title: "1x IG Reels Before-After Texture & Swatch",
            platform: "Instagram",
            description: "Video close-up tekstur produk di pencahayaan natural.",
            price: 1100000,
            deliveryDays: 3,
          },
        ],
        deals: [
          {
            brandName: "Make Over",
            sourceType: "DIRECT",
            amount: 1500000,
            deadlineDate: "2026-11-05",
            status: "COMPLETED",
            deliverables: ["1x IG Reels"],
            isPublicCv: true,
          },
        ],
      },
    ];

    for (const c of otherCreators) {
      await prisma.creator.upsert({
        where: { email: c.email },
        update: {},
        create: {
          email: c.email,
          username: c.username,
          fullName: c.fullName,
          tagline: c.tagline,
          bio: c.bio,
          location: c.location,
          niches: c.niches,
          platforms: c.platforms,
          igHandle: c.igHandle,
          igFollowers: c.igFollowers,
          tiktokHandle: c.tiktokHandle,
          tiktokFollowers: c.tiktokFollowers,
          youtubeHandle: c.youtubeHandle ?? null,
          youtubeSubs: c.youtubeSubs ?? 0,
          publicWhatsapp: c.publicWhatsapp,
          tier: c.tier,
          packages: { create: c.packages },
          deals: { create: c.deals },
        },
      });
    }

    return NextResponse.json({
      message: "Data Alya Putri & Katalog Talent Nodus berhasil diisi ke Neon!",
      primaryCreator: alya.username,
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { error: "Gagal menjalankan seed database" },
      { status: 500 }
    );
  }
}