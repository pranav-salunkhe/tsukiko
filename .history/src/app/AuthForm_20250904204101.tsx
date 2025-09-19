"use client";

import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { supabase } from "./supabaseClient";

export default function AuthForm() {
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
