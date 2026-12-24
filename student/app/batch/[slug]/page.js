"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { db } from "@/lib/db";

const ICON = { pdf: "PDF", video: "▶", link: "↗" };

function Batch() {
  const { slug } = useParams();
  const folder = useSearchParams().get("folder");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      const b = await db.from("batches").select("*").eq("slug", slug).maybeSingle();
      if (!b.data) return setError(b.error?.message || "This batch is not available.");
      const items = [];
      for (let from = 0; ; from += 1000) {
        const c = await db.from("content").select("*").eq("batch_id", b.data.id)
          .order("order_index").order("id").range(from, from + 999);
        if (c.error) return setError(c.error.message);
        items.push(...c.data);
        if (c.data.length < 1000) break;
      }
      setData({ batch: b.data, items });
    })();
  }, [slug]);

  if (error) return <p className="note">{error}</p>;
  if (!data) return <p className="note">Loading batch…</p>;
  const { batch, items } = data;
  const path = [];
  for (let n = items.find((i) => i.id === folder); n; n = items.find((i) => i.id === n.parent_id)) path.unshift(n);
  const children = items.filter((i) => i.parent_id === (folder || null));
  const base = `/batch/${slug}`;

  return (
    <>
      {!folder && (
        <>
          {batch.thumbnail_url && <img className="thumb hero" src={batch.thumbnail_url} alt="" />}
          <h1 style={{ marginTop: 16 }}>{batch.name}</h1>
          <p className="desc">{batch.description}</p>
          <h2>Study material</h2>
        </>
      )}
      {folder && (
        <>
          <nav className="crumbs">
            <Link href={base}>{batch.name}</Link>
            {path.map((p) => <span key={p.id}>/ <Link href={`${base}?folder=${p.id}`}>{p.name}</Link></span>)}
          </nav>
          <h1>{path.at(-1)?.name}</h1>
        </>
      )}
      {!children.length && <p className="note">Nothing has been added here yet.</p>}
      {children.map((i) =>
        i.type === "folder" ? (
          <Link key={i.id} className="row" href={`${base}?folder=${i.id}`}>
            <span className="ico">📁</span><span className="name">{i.name}</span><span>›</span>
          </Link>
        ) : (
          <a key={i.id} className="row" href={i.url} target="_blank" rel="noopener noreferrer">
            <span className="ico">{ICON[i.file_type]}</span><span className="name">{i.name}</span>
          </a>
        )
      )}
    </>
  );
}

export default function Page() {
  return <Suspense><Batch /></Suspense>;
}
