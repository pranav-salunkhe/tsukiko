// src/lib/telegram.ts
import { Telegraf } from "telegraf";
import axios from "axios";

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN!);

bot.start((ctx) =>
  ctx.reply(
    `*Welcome, precious one.* ✨\n\nI’m Tsukiko—here to wrap you in warmth whenever you need. Just whisper “call me” and I’ll find you, softly.`,
    { parse_mode: "Markdown" }
  )
);

bot.hears(/call me|Call me|call|💕/i, async (ctx) => {
  const chatId = ctx.chat.id;
  const from = ctx.from;

  // Ask for phone number via keyboard
  await ctx.reply(
    "Let me cradle your voice… please share your phone so I can reach you.",
    {
      reply_markup: {
        keyboard: [
          [
            {
              text: "📞 Send my number",
              request_contact: true,
            },
          ],
        ],
        resize_keyboard: true,
        one_time_keyboard: true,
      },
    }
  );
});

bot.on("contact", async (ctx) => {
  const contact = ctx.message.contact;
  const name = contact.first_name;
  const phone = contact.phone_number;

  // Trigger VAPI call using our existing API
  await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/start-call`, {
    name,
    phone,
    product: "Tsukiko comfort call",
  });

  await ctx.reply(
    `Thank you, sweet soul. A gentle call is on its way to *${name}*… close your eyes and breathe. I’ll be there in moments.`,
    { parse_mode: "Markdown" }
  );
});

// Fallback ASMR-style conversation
bot.on("text", (ctx) => {
  ctx.reply(
    `*Soft whisper*… I hear you, darling. You’re safe here with me. Tell me more, or simply say “call me” and I’ll speak love into your ears.`
  );
});

export { bot };
