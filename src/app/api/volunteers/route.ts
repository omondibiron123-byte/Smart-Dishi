import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { volunteers } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const all = await db.select().from(volunteers).orderBy(volunteers.createdAt);
    return NextResponse.json({ success: true, data: all });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(volunteers).values({
      fullName: body.fullName,
      email: body.email || null,
      phoneNumber: body.phoneNumber,
      role: body.role,
      location: body.location || null,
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
    const result = await db.update(volunteers).set({
      fullName: body.fullName,
      email: body.email || null,
      phoneNumber: body.phoneNumber,
      role: body.role,
      location: body.location || null,
      notes: body.notes || null,
      updatedAt: new Date(),
    }).where(eq(volunteers.id, parseInt(id))).returning();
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
    await db.update(volunteers).set({ isActive: false, updatedAt: new Date() }).where(eq(volunteers.id, parseInt(id)));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
