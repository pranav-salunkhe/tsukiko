// app/page.tsx
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import ClientChat from "./ClientChat";
import AuthForm from "./AuthForm";
import "./globals.css";

export default async function HomePage() {
  const supabase = createServerComponentClient({ cookies });
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center">
      <div className="w-full max-w-2xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 mb-4 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 shadow-lg animate-float">
            <span className="text-3xl">✨</span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Tsukiko
          </h1>
          <p className="text-gray-500 text-sm">Your magical companion</p>
        </div>

        <div className="backdrop-blur-lg bg-white/70 rounded-3xl shadow-xl border border-white/20 overflow-hidden">
          {!session ? <AuthForm /> : <ClientChat user={session.user} />}
        </div>
      </div>
    </main>
  );
}
