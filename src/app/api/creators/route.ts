import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Ambil semua kreator untuk Talent Index
export async function GET() {
  try {
    const creators = await prisma.creator.findMany({
      include: {
        packages: true,
        deals: {
          where: { isPublicCv: true },
        },
        manualPortfolios: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(creators);
  } catch (error) {
    console.error("GET /api/creators error:", error);
    return NextResponse.json({ error: "Failed to fetch creators" }, { status: 500 });
  }
}

// Buat atau perbarui profil kreator
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const creator = await prisma.creator.upsert({
      where: { email: body.email },
      update: {
        fullName: body.fullName,
        username: body.username,
        tagline: body.tagline,
        bio: body.bio,
        location: body.location,
        niches: body.niches ?? [],
        platforms: body.platforms ?? [],
        igHandle: body.igHandle,
        igFollowers: Number(body.igFollowers ?? 0),
        tiktokHandle: body.tiktokHandle,
        tiktokFollowers: Number(body.tiktokFollowers ?? 0),
        youtubeHandle: body.youtubeHandle,
        youtubeSubs: Number(body.youtubeSubs ?? 0),
        publicWhatsapp: body.publicWhatsapp,
      },
      create: {
        email: body.email,
        username: body.username,
        fullName: body.fullName,
        tagline: body.tagline,
        bio: body.bio,
        location: body.location,
        niches: body.niches ?? [],
        platforms: body.platforms ?? [],
        igHandle: body.igHandle,
        igFollowers: Number(body.igFollowers ?? 0),
        tiktokHandle: body.tiktokHandle,
        tiktokFollowers: Number(body.tiktokFollowers ?? 0),
        youtubeHandle: body.youtubeHandle,
        youtubeSubs: Number(body.youtubeSubs ?? 0),
        publicWhatsapp: body.publicWhatsapp,
      },
    });
    return NextResponse.json(creator, { status: 201 });
  } catch (error) {
    console.error("POST /api/creators error:", error);
    return NextResponse.json({ error: "Failed to save creator" }, { status: 500 });
  }
}