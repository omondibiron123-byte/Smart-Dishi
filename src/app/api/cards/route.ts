import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { pickupCards } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const allCards = await db.select().from(pickupCards).orderBy(pickupCards.createdAt);
    return NextResponse.json({ success: true, data: allCards });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(pickupCards).values({
      cardNumber: body.cardNumber,
      familyId: body.familyId,
      qrCode: body.qrCode || body.cardNumber,
      issueDate: new Date().toISOString().split("T")[0],
      expiryDate: body.expiryDate || null,
      isActive: true,
      timesUsed: 0,
    }).returning();
    return NextResponse.json({ success: true, data: result[0] });
  } catch (error: any) {
    if (error?.code === "23505") {
      return NextResponse.json({ success: false, error: "This card number already exists" }, { status: 400 });
    }
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "ID required" }, { status: 400 });
    const body = await req.json();
    const result = await db.update(pickupCards)
      .set({
        expiryDate: body.expiryDate,
        isActive: body.isActive,
        updatedAt: new Date(),
      })
      .where(eq(pickupCards.id, parseInt(id)))
      .returning();
    return NextResponse.json({ success: true, data: result[0] });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "ID required" }, { status: 400 });
    await db.update(pickupCards)
      .set({ isActive: false, updatedAt: new Date() })
      .where(eq(pickupCards.id, parseInt(id)));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
