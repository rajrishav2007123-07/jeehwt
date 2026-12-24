"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { db } from "@/lib/db";

export default function Home() {
  const [list, setList] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    db.from("batches").select("*").eq("is_active", true).order("created_at", { ascending: false })
      .then(({ data, error }) => (error ? setError(error.message) : setList(data)));
  }, []);
  if (error) return <p className="note">Could not load courses: {error}</p>;
  if (!list) return <p className="note">Loading courses…</p>;
  return (
    <>
      <h1>All courses</h1>
      {!list.length && <p className="note">New batches will appear here soon.</p>}
      <div className="grid">
        {list.map((b) => (
          <Link key={b.id} href={`/batch/${b.slug}`} className="card">
            {b.thumbnail_url ? <img className="thumb" src={b.thumbnail_url} alt="" /> : <div className="thumb" />}
            <div className="pad">
              {b.tag && <span className="tag">{b.tag}</span>}
              <h2 style={{ margin: "6px 0 0" }}>{b.name}</h2>
              <span className="btn">Explore batch</span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
