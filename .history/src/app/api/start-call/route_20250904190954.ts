import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { PrismaClient } from "@prisma/client";
import { VapiClient } from "@vapi-ai/server-sdk";
const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  console.log("env check:", {
    key: !!process.env.VAPI_API_KEY,
    db: !!process.env.DATABASE_URL,
    twilio: !!process.env.TWILIO_PHONE_NUMBER,
    assistantId: process.env.VAPI_ASSISTANT_ID,
  });
  const { name, phone, product } = await req.json();
  const vapi = new VapiClient({ token: process.env.VAPI_API_KEY! });
  const phoneNumber = `+${phone.replace(/\D/g, "")}`; // Ensure E.164 format
  // 1. Save lead
  const lead = await prisma.lead.create({
    data: { name, phoneNumber, product },
  });
  console.log("Created lead", lead);
  console.log(process.env.VAPI_ASSISTANT_ID);
  console.log(process.env.TWILIO_PHONE_NUMBER);
  // 2. Ask VAPI to phone the lead
  await vapi.calls.create({
    assistantId: process.env.VAPI_ASSISTANT_ID,
    customer: { number: phone },
    phoneNumberId: "43624b88-0717-4065-88cc-dc5a6b430fb7", // Verified Twilio number
  });
  console.log("Initiated call to lead via VAPI");
  return NextResponse.json({ ok: true, leadId: lead.id });
}
