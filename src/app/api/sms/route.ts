import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { smsMessages } from "@/db/schema";

export async function GET() {
  try {
    const allSms = await db.select().from(smsMessages).orderBy(smsMessages.createdAt);
    return NextResponse.json({ success: true, data: allSms });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { recipients, message } = body as { recipients: string[]; message: string };

    if (!recipients || !message || recipients.length === 0) {
      return NextResponse.json({ success: false, error: "Recipients and message required" }, { status: 400 });
    }

    // Save each message to the database with "pending" status
    // In production, you'd integrate with Africa's Talking API here
    const values = recipients.map((phone: string) => ({
      phoneNumber: phone,
      message: message,
      status: "pending" as const,
    }));

    const result = await db.insert(smsMessages).values(values).returning();

    // NOTE: In production, integrate with Africa's Talking:
    // const africastalking = require("africastalking")({
    //   apiKey: process.env.AT_API_KEY,
    //   username: process.env.AT_USERNAME
    // });
    // const sms = africastalking.SMS;
    // await sms.send({ to: recipients.join(","), message: message });
    // Then update status to "sent"

    return NextResponse.json({ success: true, data: result, sent: result.length });
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
