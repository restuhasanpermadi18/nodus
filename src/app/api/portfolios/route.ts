import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const portfolio = await prisma.manualPortfolio.create({
      data: {
        creatorId: body.creatorId,
        brandName: body.brandName,
        campaignDate: body.campaignDate,
        deliverables: body.deliverables ?? [],
      },
    });
    return NextResponse.json(portfolio, { status: 201 });
  } catch (error) {
    console.error("POST /api/portfolios error:", error);
    return NextResponse.json({ error: "Failed to add portfolio" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

    await prisma.manualPortfolio.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("DELETE /api/portfolios error:", error);
    return NextResponse.json({ error: "Failed to delete portfolio" }, { status: 500 });
  }
}