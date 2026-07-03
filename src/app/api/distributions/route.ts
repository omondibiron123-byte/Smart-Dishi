import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { distributions, pickupCards } from "@/db/schema";
import { eq, sql } from "drizzle-orm";

export async function GET() {
  try {
    const allDist = await db.select().from(distributions).orderBy(distributions.distributionDate);
    return NextResponse.json({ success: true, data: allDist });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(distributions).values({
      cardNumber: body.cardNumber,
      familyId: body.familyId,
      itemsDistributed: body.itemsDistributed,
      quantity: body.quantity || 1,
      distributedBy: body.distributedBy,
      distributionPoint: body.distributionPoint,
      notes: body.notes || null,
    }).returning();

    // Update card usage count
    await db.update(pickupCards)
      .set({
        timesUsed: sql`times_used + 1`,
        lastUsed: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(pickupCards.cardNumber, body.cardNumber));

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
    await db.delete(distributions).where(eq(distributions.id, parseInt(id)));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
