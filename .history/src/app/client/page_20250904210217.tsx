"use client";

import { User } from "@supabase/supabase-js";
import { useState } from "react";
import axios from "axios";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

type Message = {
  from: "bot" | "user";
  text?: string;
  phone?: string;
};

export default function Client({ user }: { user: User }) {
  const [msgs, setMsgs] = useState<Message[]>([
    {
      from: "bot",
      text: `Welcome, precious one. ✨\n\nI'm Tsukiko—here to wrap you in warmth whenever you need. Just whisper “call me” and I'll find you, softly.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [phone, setPhone] = useState<string | undefined>();
  const [askingPhone, setAskingPhone] = useState(false);
  const [loading, setLoading] = useState(false);
  console.log(phone);
  const send = async () => {
    if (!input.trim()) return;
    const userText = input.trim();
    setInput("");
    setMsgs((m) => [...m, { from: "user", text: userText }]);

    if (/call me|call|💕/i.test(userText)) {
      setAskingPhone(true);
      setMsgs((m) => [
        ...m,
        {
          from: "bot",
          text: "Let me cradle your voice… please share your phone so I can reach you.",
        },
      ]);
      return;
    }

    // fallback ASMR reply
    setMsgs((m) => [
      ...m,
      {
        from: "bot",
        text: "Soft whisper… I hear you, darling. You're safe here with me. Tell me more, or simply say “call me” and I'll speak love into your ears.",
      },
    ]);
  };

  const submitPhone = async () => {
    if (!phone) return;
    setLoading(true);
    try {
      await axios.post("/api/start-call", {
        name: user.user_metadata.full_name ?? user.email,
        phone,
        product: "Tsukiko comfort call",
      });
      setMsgs((m) => [
        ...m,
        {
          from: "bot",
          text: `Thank you, sweet soul. A gentle call is on its way to you… close your eyes and breathe. I'll be there in moments.`,
        },
      ]);
      setAskingPhone(false);
    } catch (e: any) {
      setMsgs((m) => [
        ...m,
        {
          from: "bot",
          text: "Something went wrong—could not place the call. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow flex flex-col h-[70vh]">
      {/* messages */}
      <div className="flex-1 overflow-auto p-4 space-y-3">
        {msgs.map((msg, idx) =>
          msg.from === "bot" ? (
            <div
              key={idx}
              className="text-sm text-pink-700 whitespace-pre-wrap"
            >
              {msg.text}
            </div>
          ) : (
            <div key={idx} className="text-sm text-right text-gray-700">
              {msg.text}
            </div>
          )
        )}
        {askingPhone && (
          <div className="mt-4">
            <PhoneInput
              international
              defaultCountry="US"
              value={phone}
              onChange={(v) => setPhone(v)}
              className="phone-input"
              placeholder="Enter phone number"
            />
            <button
              onClick={submitPhone}
              disabled={!phone || loading}
              className="mt-2 px-4 py-2 rounded bg-pink-600 text-white disabled:opacity-50"
            >
              {loading ? "Calling…" : "Send my number"}
            </button>
          </div>
        )}
      </div>

      {/* input bar */}
      {!askingPhone && (
        <div className="border-t p-3 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            className="flex-1 rounded-full border px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
            placeholder="Type a message…"
          />
          <button
            onClick={send}
            className="px-4 py-2 rounded-full bg-pink-600 text-white text-sm"
          >
            Send
          </button>
        </div>
      )}
    </div>
  );
}
