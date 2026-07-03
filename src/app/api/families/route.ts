import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { families } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const allFamilies = await db.select().from(families).orderBy(families.createdAt);
    return NextResponse.json({ success: true, data: allFamilies });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(families).values({
      familyName: body.familyName,
      headOfFamily: body.headOfFamily,
      nationalId: body.nationalId,
      phoneNumber: body.phoneNumber,
      email: body.email || null,
      location: body.location,
      subCounty: body.subCounty || null,
      county: body.county,
      numberOfDependents: body.numberOfDependents || 1,
      numberOfChildren: body.numberOfChildren || 0,
      numberOfElderly: body.numberOfElderly || 0,
      specialNeeds: body.specialNeeds || null,
      registeredBy: body.registeredBy,
      notes: body.notes || null,
    }).returning();
    return NextResponse.json({ success: true, data: result[0] });
  } catch (error: any) {
    if (error?.code === "23505") {
      return NextResponse.json({ success: false, error: "A family with this National ID already exists" }, { status: 400 });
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
    const result = await db.update(families)
      .set({
        familyName: body.familyName,
        headOfFamily: body.headOfFamily,
        nationalId: body.nationalId,
        phoneNumber: body.phoneNumber,
        email: body.email || null,
        location: body.location,
        subCounty: body.subCounty || null,
        county: body.county,
        numberOfDependents: body.numberOfDependents,
        numberOfChildren: body.numberOfChildren,
        numberOfElderly: body.numberOfElderly,
        specialNeeds: body.specialNeeds || null,
        registeredBy: body.registeredBy,
        notes: body.notes || null,
        updatedAt: new Date(),
      })
      .where(eq(families.id, parseInt(id)))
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
    await db.delete(families).where(eq(families.id, parseInt(id)));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
