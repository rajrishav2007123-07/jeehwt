"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { db } from "@/lib/db";

export default function AuthNav() {
  const [session, setSession] = useState(undefined);
  useEffect(() => {
    const { data } = db.auth.onAuthStateChange((_, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  if (session === undefined) return <nav />;
  return (
    <nav>
      {session ? (
        <>
          <span className="email">{session.user.email}</span>
          <button className="ghost" onClick={() => db.auth.signOut()}>Log out</button>
        </>
      ) : (
        <>
          <Link href="/login">Log in</Link>
          <Link href="/register" className="pill">Register</Link>
        </>
      )}
    </nav>
  );
}
