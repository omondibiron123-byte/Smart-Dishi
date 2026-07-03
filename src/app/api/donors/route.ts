import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { donors } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const allDonors = await db.select().from(donors).orderBy(donors.createdAt);
    return NextResponse.json({ success: true, data: allDonors });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(donors).values({
      donorName: body.donorName,
      donorType: body.donorType,
      contactPerson: body.contactPerson || null,
      email: body.email || null,
      phoneNumber: body.phoneNumber || null,
      address: body.address || null,
      donationType: body.donationType || null,
      totalDonated: body.totalDonated || "0",
      notes: body.notes || null,
    }).returning();
    return NextResponse.json({ success: true, data: result[0] });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "ID required" }, { status: 400 });
    const body = await req.json();
    const result = await db.update(donors)
      .set({
        donorName: body.donorName,
        donorType: body.donorType,
        contactPerson: body.contactPerson || null,
        email: body.email || null,
        phoneNumber: body.phoneNumber || null,
        address: body.address || null,
        donationType: body.donationType || null,
        totalDonated: body.totalDonated || "0",
        notes: body.notes || null,
        updatedAt: new Date(),
      })
      .where(eq(donors.id, parseInt(id)))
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
    await db.update(donors).set({ isActive: false, updatedAt: new Date() }).where(eq(donors.id, parseInt(id)));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
