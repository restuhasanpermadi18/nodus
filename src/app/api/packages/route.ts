import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const pkg = await prisma.package.create({
      data: {
        creatorId: body.creatorId,
        title: body.title,
        platform: body.platform,
        description: body.description,
        price: Number(body.price),
        deliveryDays: Number(body.deliveryDays ?? 3),
      },
    });
    return NextResponse.json(pkg, { status: 201 });
  } catch (error) {
    console.error("POST /api/packages error:", error);
    return NextResponse.json({ error: "Failed to create package" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });

    await prisma.package.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("DELETE /api/packages error:", error);
    return NextResponse.json({ error: "Failed to delete package" }, { status: 500 });
  }
}