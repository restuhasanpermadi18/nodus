import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Ambil daftar deal berdasarkan creatorId
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const creatorId = searchParams.get("creatorId");

    const deals = await prisma.deal.findMany({
      where: creatorId ? { creatorId } : undefined,
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(deals);
  } catch (error) {
    console.error("GET /api/deals error:", error);
    return NextResponse.json({ error: "Failed to fetch deals" }, { status: 500 });
  }
}

// Tambah deal baru ke Studio Ledger
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const deal = await prisma.deal.create({
      data: {
        creatorId: body.creatorId,
        brandName: body.brandName,
        sourceType: body.sourceType ?? "AGENCY",
        agencyName: body.agencyName,
        amount: Number(body.amount),
        deadlineDate: body.deadlineDate,
        paymentDueDate: body.paymentDueDate,
        status: body.status ?? "IN_PROGRESS",
        deliverables: body.deliverables ?? [],
        picName: body.picName,
        picWhatsapp: body.picWhatsapp,
        isPublicCv: Boolean(body.isPublicCv),
      },
    });
    return NextResponse.json(deal, { status: 201 });
  } catch (error) {
    console.error("POST /api/deals error:", error);
    return NextResponse.json({ error: "Failed to create deal" }, { status: 500 });
  }
}