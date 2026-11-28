import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Update status, nominal, atau toggle publikasi CV pada Deal
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await req.json();

    const updatedDeal = await prisma.deal.update({
      where: { id },
      data: {
        ...(body.brandName !== undefined && { brandName: body.brandName }),
        ...(body.sourceType !== undefined && { sourceType: body.sourceType }),
        ...(body.agencyName !== undefined && { agencyName: body.agencyName }),
        ...(body.amount !== undefined && { amount: Number(body.amount) }),
        ...(body.deadlineDate !== undefined && { deadlineDate: body.deadlineDate }),
        ...(body.paymentDueDate !== undefined && { paymentDueDate: body.paymentDueDate }),
        ...(body.status !== undefined && { status: body.status }),
        ...(body.deliverables !== undefined && { deliverables: body.deliverables }),
        ...(body.picName !== undefined && { picName: body.picName }),
        ...(body.picWhatsapp !== undefined && { picWhatsapp: body.picWhatsapp }),
        ...(body.isPublicCv !== undefined && { isPublicCv: Boolean(body.isPublicCv) }),
      },
    });

    return NextResponse.json(updatedDeal);
  } catch (error) {
    console.error("PATCH /api/deals/[id] error:", error);
    return NextResponse.json({ error: "Failed to update deal" }, { status: 500 });
  }
}

// Hapus Deal dari Studio Ledger
export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.deal.delete({ where: { id } });
    return NextResponse.json({ deleted: true });
  } catch (error) {
    console.error("DELETE /api/deals/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete deal" }, { status: 500 });
  }
}