import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { PrismaClient } from "@prisma/client";
import { VapiClient } from "@vapi-ai/server-sdk";
const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  const { name, phone, product } = await req.json();
  const vapi = new VapiClient({ token: process.env.VAPI_API_KEY! });

  // 1. Save lead
  const lead = await prisma.lead.create({
    data: { name, phone, product },
  });
  console.log("Created lead", lead);
  console.log(process.env.VAPI_ASSISTANT_ID);
  console.log(process.env.TWILIO_PHONE_NUMBER);
  // 2. Ask VAPI to phone the lead
  await vapi.calls.create({
    assistantId: process.env.VAPI_ASSISTANT_ID,
    customer: { number: phone },
    phoneNumberId: "f07948e2-09b8-4ed3-b5a6-87aec3f3b3ef", // Verified Twilio number
  });
  console.log("Initiated call to lead via VAPI");
  return NextResponse.json({ ok: true, leadId: lead.id });
}
