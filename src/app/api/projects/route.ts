import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const all = await db.select().from(projects).orderBy(projects.createdAt);
    return NextResponse.json({ success: true, data: all });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await db.insert(projects).values({
      projectName: body.projectName,
      projectType: body.projectType,
      location: body.location,
      county: body.county || null,
      description: body.description,
      budget: body.budget || null,
      raisedAmount: body.raisedAmount || "0",
      targetBeneficiaries: body.targetBeneficiaries ? parseInt(body.targetBeneficiaries) : null,
      status: body.status || "planning",
      startDate: body.startDate || null,
      expectedCompletion: body.expectedCompletion || null,
      imageUrl: body.imageUrl || null,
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
    const result = await db.update(projects).set({
      projectName: body.projectName,
      projectType: body.projectType,
      location: body.location,
      county: body.county || null,
      description: body.description,
      budget: body.budget || null,
      raisedAmount: body.raisedAmount || "0",
      targetBeneficiaries: body.targetBeneficiaries ? parseInt(body.targetBeneficiaries) : null,
      status: body.status || "planning",
      startDate: body.startDate || null,
      expectedCompletion: body.expectedCompletion || null,
      imageUrl: body.imageUrl || null,
      updatedAt: new Date(),
    }).where(eq(projects.id, parseInt(id))).returning();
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
    await db.delete(projects).where(eq(projects.id, parseInt(id)));
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
