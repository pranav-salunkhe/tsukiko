// "use client";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ClientChat from "./ClientChat";
/* Simple e-mail + magic-link form (you can swap to Auth UI if you prefer) */
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { supabase } from "./supabaseClient";

export default async function HomePage() {
  const supabase = createServerComponentClient({ cookies });
  const {
    data: { session },
  } = await supabase.auth.getSession();

  // If user is not logged in, show Auth component inside the same page
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-semibold text-center text-pink-700 mb-2">
        Tsukiko ✨
      </h1>
      {!session ? <AuthForm /> : <ClientChat user={session.user} />}
    </div>
  );
}

function AuthForm() {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <Auth
        supabaseClient={supabase}
        appearance={{ theme: ThemeSupa }}
        providers={["google"]}
        redirectTo={`${process.env.NEXT_PUBLIC_BASE_URL}/auth/callback`}
      />
    </div>
  );
}
