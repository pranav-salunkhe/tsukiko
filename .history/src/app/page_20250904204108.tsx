import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";
import ClientChat from "./ClientChat";
import AuthForm from "./AuthForm"; // ✅ client component

export default async function HomePage() {
  const supabase = createServerComponentClient({ cookies });
  const {
    data: { session },
  } = await supabase.auth.getSession();

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-semibold text-center text-pink-700 mb-2">
        Tsukiko ✨
      </h1>
      {!session ? <AuthForm /> : <ClientChat user={session.user} />}
    </div>
  );
}
