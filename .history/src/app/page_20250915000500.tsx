// app/client/page.tsx
"use client";

import { User } from "@supabase/supabase-js";
import { useState, useRef, useEffect } from "react";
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
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [msgs]);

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
        name: "Guest",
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
    <div className="flex flex-col h-[70vh] bg-gradient-to-b from-purple-50/50 to-transparent">
      {/* messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {msgs.map((msg, idx) =>
          msg.from === "bot" ? (
            <div key={idx} className="flex items-start gap-3 animate-fade-in">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm">✨</span>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl rounded-tl-none px-4 py-3 shadow-sm border border-purple-100">
                <p className="text-sm text-purple-900 whitespace-pre-wrap leading-relaxed">
                  {msg.text}
                </p>
              </div>
            </div>
          ) : (
            <div key={idx} className="flex justify-end animate-fade-in">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl rounded-tr-none px-4 py-3 shadow-sm max-w-[70%]">
                <p className="text-sm text-white">{msg.text}</p>
              </div>
            </div>
          )
        )}

        {askingPhone && (
          <div className="animate-slide-up mt-4">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-purple-100">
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
                className="mt-3 w-full px-4 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Calling…
                  </span>
                ) : (
                  "Send my number ✨"
                )}
              </button>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* input bar */}
      {!askingPhone && (
        <div className="border-t border-purple-100/50 p-4">
          <div className="flex gap-3 bg-white/80 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-sm border border-purple-100">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              className="flex-1 bg-transparent text-sm text-purple-900 placeholder-purple-400 focus:outline-none"
              placeholder="Type a message…"
            />
            <button
              onClick={send}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium shadow-lg hover:shadow-xl transition-all hover:scale-[1.05] active:scale-[0.95]"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
