"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { db } from "@/lib/db";

export default function AuthForm({ register }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const email = f.get("email");
    const password = f.get("password");
    if (register && password !== f.get("confirm")) return setMessage("Passwords do not match.");
    setBusy(true);
    setMessage("");
    const { data, error } = register
      ? await db.auth.signUp({ email, password, options: { emailRedirectTo: `${location.origin}/login` } })
      : await db.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return setMessage(error.message);
    if (data.session) return router.push("/");
    setMessage("Check your email to confirm your account, then log in.");
  }

  return (
    <form className="auth" onSubmit={submit}>
      <h1>{register ? "Create your account" : "Log in"}</h1>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label>Password<input name="password" type="password" minLength={6} autoComplete={register ? "new-password" : "current-password"} required /></label>
      {register && <label>Confirm password<input name="confirm" type="password" minLength={6} autoComplete="new-password" required /></label>}
      {message && <p role="status">{message}</p>}
      <button disabled={busy}>{busy ? "Please wait…" : register ? "Register" : "Log in"}</button>
      <p>
        {register ? "Already have an account? " : "New here? "}
        <Link href={register ? "/login" : "/register"}>{register ? "Log in" : "Register"}</Link>
      </p>
    </form>
  );
}
