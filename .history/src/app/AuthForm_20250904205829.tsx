"use client";

import { useState } from "react";
import { supabase } from "./supabaseClient";
import { useRouter } from "next/navigation";

export default function AuthForm() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const sendOtp = async () => {
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithOtp({
      phone,
    });
    if (error) setError(error.message);
    else setSent(true);
    setLoading(false);
  };

  const verify = async () => {
    setLoading(true);
    setError("");
    const { data, error } = await supabase.auth.verifyOtp({
      phone,
      token: otp,
      type: "sms",
    });
    if (data.session) {
      console.log("Logged in!", data.session);
      router.push("/client");
    }
    if (error) setError(error.message);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6 w-full max-w-sm mx-auto">
      <h2 className="text-xl mb-4 text-center text-pink-700">
        Sign in with your number
      </h2>

      {!sent ? (
        <>
          <label className="text-sm text-gray-600">Phone number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 555 123 4567"
            className="w-full mt-1 mb-3 rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <button
            onClick={sendOtp}
            disabled={loading || !phone}
            className="w-full rounded-lg bg-pink-600 text-white py-2 disabled:opacity-50"
          >
            {loading ? "Sending…" : "Send code"}
          </button>
        </>
      ) : (
        <>
          <label className="text-sm text-gray-600">
            Enter the code you received
          </label>
          <input
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="123456"
            className="w-full mt-1 mb-3 rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <button
            onClick={verify}
            disabled={loading}
            className="w-full rounded-lg bg-pink-600 text-white py-2 disabled:opacity-50"
          >
            {loading ? "Verifying…" : "Verify"}
          </button>
        </>
      )}

      {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
    </div>
  );
}
