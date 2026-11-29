import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const creators = await prisma.creator.findMany({
      include: {
        packages: { orderBy: { createdAt: "asc" } },
        deals: { orderBy: { deadlineDate: "desc" } },
        manualPortfolios: { orderBy: { campaignDate: "desc" } },
      },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json(creators);
  } catch (error) {
    console.error("GET /api/creators error:", error);
    return NextResponse.json(
      { error: "Gagal mengambil data kreator" },
      { status: 500 }
    );
  }
}