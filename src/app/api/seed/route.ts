import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // 1. Buat akun kreator utama (bisa digunakan untuk Studio Ledger & My Monograph)
    const nadya = await prisma.creator.upsert({
      where: { email: "nadya@nodus.id" },
      update: {},
      create: {
        email: "nadya@nodus.id",
        username: "nadyakusuma",
        fullName: "Nadya Kusuma",
        tagline: "Tech, Productivity & Architectural Lifestyle Creator",
        bio: "Membantu brand teknologi dan gaya hidup bercerita lewat visual sinematik dan ulasan produk yang jujur.",
        location: "Jakarta, Indonesia",
        niches: ["Tech", "Lifestyle", "Design"],
        platforms: ["Instagram", "TikTok", "YouTube"],
        igHandle: "@nadyakusuma",
        igFollowers: 84500,
        tiktokHandle: "@nadyakusuma.id",
        tiktokFollowers: 142000,
        youtubeHandle: "Nadya Kusuma",
        youtubeSubs: 38200,
        publicWhatsapp: "6281234567890",
        tier: "PRO",
        packages: {
          create: [
            {
              title: "Dedicated TikTok Review (60-90s)",
              platform: "TikTok",
              description: "Konsep kreatif, shooting 4K, editing, dan hak repost Spark Ads 30 hari.",
              price: 4500000,
              deliveryDays: 5,
            },
            {
              title: "Instagram Reels + 3x Story Mirroring",
              platform: "Instagram",
              description: "Reels integrasi produk dengan link CTA langsung di Instagram Story.",
              price: 5200000,
              deliveryDays: 4,
            },
          ],
        },
        deals: {
          create: [
            {
              brandName: "Somethinc",
              sourceType: "AGENCY",
              agencyName: "Verve Digital ID",
              amount: 6500000,
              deadlineDate: "2026-12-05",
              paymentDueDate: "2026-12-20",
              status: "IN_PROGRESS",
              deliverables: ["1x TikTok Video", "1x IG Story"],
              picName: "Raka Pratama",
              picWhatsapp: "6281299887766",
              isPublicCv: true,
            },
            {
              brandName: "Logitech Indonesia",
              sourceType: "DIRECT",
              amount: 8500000,
              deadlineDate: "2026-11-15",
              paymentDueDate: "2026-11-30",
              status: "COMPLETED",
              deliverables: ["1x YouTube Dedicated", "1x IG Reels"],
              picName: "Dina Marlina",
              isPublicCv: true,
            },
          ],
        },
        manualPortfolios: {
          create: [
            {
              brandName: "Samsung Galaxy Z Series",
              campaignDate: "2026-08",
              deliverables: ["Launch Event Coverage", "2x Instagram Reels"],
            },
          ],
        },
      },
    });

    // 2. Tambahkan kreator kedua untuk meramaikan Talent Index
    const dimas = await prisma.creator.upsert({
      where: { email: "dimas@nodus.id" },
      update: {},
      create: {
        email: "dimas@nodus.id",
        username: "dimasprakoso",
        fullName: "Dimas Prakoso",
        tagline: "Specialty Coffee, Culinary & Slow Living",
        bio: "Eksplorasi kedai kopi independen, resep rumahan, dan narasi visual hangat.",
        location: "Yogyakarta, Indonesia",
        niches: ["Food & Beverage", "Coffee", "Lifestyle"],
        platforms: ["Instagram", "TikTok"],
        igHandle: "@dimas.seduh",
        igFollowers: 52000,
        tiktokHandle: "@dimas.seduh",
        tiktokFollowers: 96000,
        publicWhatsapp: "6281345678901",
        tier: "FREE",
        packages: {
          create: [
            {
              title: "Cafe Visit & Storytelling Reels",
              platform: "Instagram",
              description: "Kunjungan lokasi, pengambilan sinematik suasana & menu utama.",
              price: 3000000,
              deliveryDays: 3,
            },
          ],
        },
      },
    });

    return NextResponse.json({
      message: "Seed data Nodus berhasil dimasukkan!",
      creators: [nadya.username, dimas.username],
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json({ error: "Gagal melakukan seeding" }, { status: 500 });
  }
}