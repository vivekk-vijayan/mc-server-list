"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleGoogleLogin() {
    setErrorMsg("");
    setLoading(true);

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      setErrorMsg(
        "Supabase keys are not set yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel Environment Variables."
      );
      setLoading(false);
      return;
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey);
    const redirectTo = `${window.location.origin}/auth/callback`;

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#050918] text-white px-4 py-8 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0b132b] p-6 space-y-5">
        <Link
          href="/"
          className="inline-block text-xs text-blue-400 hover:underline"
        >
          ← Back to Rankings
        </Link>

        <div className="space-y-1">
          <h1 className="text-2xl font-bold">Sign in with Google</h1>
          <p className="text-sm text-slate-400">
            Sign in to register and manage your Minecraft servers.
          </p>
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full rounded-xl bg-white text-[#050918] py-3 px-4 text-sm font-semibold hover:bg-slate-200 disabled:opacity-60"
        >
          {loading ? "Redirecting to Google..." : "Continue with Google"}
        </button>

        {errorMsg && (
          <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
            {errorMsg}
          </p>
        )}
      </div>
    </main>
  );
}
