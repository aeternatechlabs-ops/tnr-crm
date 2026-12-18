"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Download } from "lucide-react";
import { MatterTable, PageHead, Panel, btnAlt, input, lbl } from "@/components/ui";
import { ADV, COURTS, useCRM } from "@/lib/store";

export default function Cases() {
  const { d } = useCRM();
  const sp = useSearchParams();
  const router = useRouter();
  const q = sp.get("q") ?? "";
  const [court, setCourt] = useState(""), [adv, setAdv] = useState(""), [st, setSt] = useState("");
  if (!d) return null;
  const list = d.cases.filter((c) =>
    (!q || (c.title + c.client + c.os + c.cnr).toLowerCase().includes(q.toLowerCase())) &&
    (!court || c.court === court) && (adv === "" || c.adv === +adv) &&
    (!st || (st === "Advisory" ? c.type === "Advisory" : st === "Missing" ? c.type === "Litigation" && !c.next : c.type === "Litigation" && !!c.next)));
  const exp = () => {
    const h = ["Title", "Client", "Phone", "Type", "Case no", "CNR", "Court", "Advocate", "Next date"];
    const rows = list.map((c) => [c.title, c.client, c.phone, c.type, c.os, c.cnr, c.court, ADV[c.adv], c.next]);
    const cell = (x: unknown) => { const s = String(x ?? ""); return `"${(/^[=+\-@]/.test(s) ? "'" + s : s).replace(/"/g, '""')}"`; };
    const u = URL.createObjectURL(new Blob([[h, ...rows].map((r) => r.map(cell).join(",")).join("\n")], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = u; a.download = "tnr-cases.csv"; a.click(); URL.revokeObjectURL(u);
  };
  return (
    <>
      <PageHead title="Cases" sub={`${list.length} of ${d.cases.length} matters shown.`} action={<div className="flex gap-2"><button className={btnAlt} onClick={exp}><Download className="size-5" aria-hidden /> Export CSV</button></div>} />
      <Panel>
        <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className={lbl}>Search<input className={input} type="search" value={q} onChange={(e) => router.replace(e.target.value ? `/cases?q=${encodeURIComponent(e.target.value)}` : "/cases")} placeholder="Title, client or case number" /></label>
          <label className={lbl}>Court<select className={input} value={court} onChange={(e) => setCourt(e.target.value)}><option value="">All courts</option>{COURTS.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label className={lbl}>Status<select className={input} value={st} onChange={(e) => setSt(e.target.value)}><option value="">All statuses</option><option value="Set">Date set</option><option value="Missing">No next date</option><option value="Advisory">Advisory</option></select></label>
          <label className={lbl}>Advocate<select className={input} value={adv} onChange={(e) => setAdv(e.target.value)}><option value="">All advocates</option>{ADV.map((a, i) => <option key={a} value={i}>{a}</option>)}</select></label>
        </div>
        <MatterTable list={list} />
      </Panel>
    </>
  );
}
