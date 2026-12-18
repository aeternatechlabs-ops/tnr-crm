"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, Check, FileText, MessageCircle, Plus } from "lucide-react";
import { Avatar, Empty, PageHead, Panel, Tag, Td, Th, btn, btnAlt, input, lbl, remTone, statusTag } from "@/components/ui";
import { ADV, fmt, iso, rem, useCRM, type Matter } from "@/lib/store";

const tabs = ["Overview", "Hearings", "Documents", "Notes", "Reminders", "Timeline"] as const;
type Tab = (typeof tabs)[number];

export default function CaseProfile() {
  const { id } = useParams<{ id: string }>();
  const { d, role, update } = useCRM();
  const [tab, setTab] = useState<Tab>("Overview");
  const [msg, setMsg] = useState("");
  const [wa, setWa] = useState("");
  if (!d) return null;
  const c = d.cases.find((x) => x.id === +id);
  if (!c) return <PageHead title="Case not found" sub="It may have been removed. Go back to the case list." action={<Link href="/cases" className={btnAlt}>Back to cases</Link>} />;

  const edit = (f: (m: Matter) => Matter, note: string) => { update((p) => ({ ...p, cases: p.cases.map((x) => (x.id === c.id ? f(x) : x)) }), `${c.title}: ${note}`); setMsg(note); };
  const r = rem(c, d.cfg), lit = c.type === "Litigation";
  const dflt = `Hello ${c.client}, this is TNR Law Associates. ${c.os ? `Your case ${c.os}` : "Your matter"} is listed on ${fmt(c.next)}. Please call us if you have any questions.`;
  const text = wa || dflt, digits = (c.phone || "").replace(/\D/g, "");
  const link = `https://wa.me/${digits.length === 10 ? "91" + digits : digits}?text=${encodeURIComponent(text)}`;
  const form = (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); return { v: new FormData(e.currentTarget), f: e.currentTarget }; };
  const timeline = [
    ...c.hist.map((h) => ({ at: h.at, t: h.o, n: h.n })),
    ...c.notes.map((n) => ({ at: n.at, t: `Note by ${n.by}`, n: n.t })),
    ...c.docs.map((x) => ({ at: x.at, t: "Document recorded", n: `${x.n} (${x.k})` })),
  ].sort((a, b) => (a.at < b.at ? 1 : -1));

  return (
    <>
      <Link href="/cases" className="mb-4 inline-flex items-center gap-2 text-ink2 underline-offset-4 hover:text-ink hover:underline"><ArrowLeft className="size-4" aria-hidden /> All cases</Link>
      <PageHead title={c.title} sub={<span className="flex flex-wrap items-center gap-2">{c.client} {statusTag(c)} <Tag tone="info">{c.stage}</Tag></span>} />
      <div className="mb-6 grid gap-4 rounded-2xl border border-line bg-white p-5 sm:grid-cols-2 lg:grid-cols-4">
        {[["Case number", c.os || "None"], ["Court", c.court || "Not applicable"], [lit ? "Next hearing" : "Delivery date", fmt(c.next)], ["Client phone", c.phone || "None"]].map(([k, v]) => (
          <div key={k}><p className="text-sm text-ink2">{k}</p><p className="font-semibold">{v}</p></div>
        ))}
      </div>
      <p role="status" className="mb-3 min-h-6 font-semibold text-[#14583f]">{msg}</p>

      <div role="tablist" aria-label="Case sections" className="mb-5 flex gap-1 overflow-x-auto border-b border-line">
        {tabs.map((t) => (
          <button key={t} role="tab" id={`tab-${t}`} aria-selected={tab === t} aria-controls="tabpanel" tabIndex={tab === t ? 0 : -1}
            onClick={() => setTab(t)}
            onKeyDown={(e) => { const i = tabs.indexOf(tab); if (e.key === "ArrowRight") setTab(tabs[(i + 1) % tabs.length]); if (e.key === "ArrowLeft") setTab(tabs[(i + tabs.length - 1) % tabs.length]); }}
            className="-mb-px whitespace-nowrap border-b-2 border-transparent px-4 py-3 font-semibold text-ink2 hover:text-ink aria-selected:border-brass aria-selected:text-ink">
            {t}
          </button>
        ))}
      </div>

      <div role="tabpanel" id="tabpanel" aria-labelledby={`tab-${tab}`} tabIndex={0}>
        {tab === "Overview" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <Panel title="Case profile">
              <dl className="grid grid-cols-[130px_1fr] gap-x-3 gap-y-2.5">
                {[["Matter type", c.type], ["Case number", c.os || "None"], ["CNR", c.cnr || "None"], ["Court", c.court || "Not applicable"], ["Stage", c.stage], ["Date recorded", fmt(c.set)]].map(([k, v]) => (
                  <div key={k} className="contents"><dt className="text-ink2">{k}</dt><dd className="font-medium">{v}</dd></div>
                ))}
              </dl>
            </Panel>
            <Panel title="Assigned advocate">
              <div className="mb-4 flex items-center gap-3"><Avatar name={ADV[c.adv]} /><b>{ADV[c.adv]}</b></div>
              <label className={lbl}>Change advocate
                <select className={input} value={c.adv} disabled={role === "Clerk"} onChange={(e) => edit((m) => ({ ...m, adv: +e.target.value, hist: [{ at: iso(0), o: "Advocate changed", n: `${ADV[m.adv]} to ${ADV[+e.target.value]}` }, ...m.hist] }), `Advocate changed to ${ADV[+e.target.value]}`)}>
                  {ADV.map((a, i) => <option key={a} value={i}>{a}</option>)}
                </select>
              </label>
              {role === "Clerk" && <p className="mt-2 text-sm text-ink2">Only a partner or advocate can change the assigned advocate.</p>}
            </Panel>
            <Panel title="Message the client" className="lg:col-span-2">
              <label className={lbl}>Message (edit before sending)<textarea className={input} rows={3} value={text} onChange={(e) => setWa(e.target.value)} /></label>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {digits.length >= 10 && c.next ? <a className={btn} href={link} target="_blank" rel="noopener noreferrer"><MessageCircle className="size-5" aria-hidden /> Open in WhatsApp</a> : <button className={btn} disabled><MessageCircle className="size-5" aria-hidden /> Open in WhatsApp</button>}
                <span className="text-ink2">{digits.length >= 10 && c.next ? "Opens WhatsApp with this message. You press send." : "Add a client phone number and a next date to enable this."}</span>
              </div>
            </Panel>
          </div>
        )}

        {tab === "Hearings" && (
          <div className="grid gap-5">
            <Panel title={lit ? "Record a hearing update" : "Update delivery date"}>
              <form className="grid gap-4 sm:grid-cols-2" onSubmit={(e) => {
                const { v } = form(e); const o = String(v.get("o")), gone = o.includes("disposed");
                edit((m) => ({ ...m, hist: [{ at: iso(0), o, n: String(v.get("n") || "") }, ...m.hist], next: gone ? "" : String(v.get("d") || ""), set: gone ? m.set : iso(0), stage: gone ? "Disposed" : o.includes("Appeal") ? "Appeal" : m.stage }), "Update saved, reminders rescheduled");
              }}>
                <label className={lbl}>Next date<input className={input} type="date" name="d" defaultValue={c.next} /></label>
                <label className={lbl}>Outcome<select className={input} name="o"><option>Adjourned to next date</option><option>Appeal or revision to higher court</option><option>Judgment delivered, matter disposed</option></select></label>
                <label className={`${lbl} sm:col-span-2`}>Note<input className={input} name="n" placeholder="What happened at the hearing" /></label>
                <div className="sm:col-span-2"><button className={btn} type="submit"><Check className="size-5" aria-hidden /> Save update</button></div>
              </form>
            </Panel>
            <Panel title="Hearing history">
              {c.hist.length ? <ol className="grid gap-4 border-l-2 border-line pl-5">{c.hist.map((h, i) => <li key={i}><b>{fmt(h.at)}</b> · {h.o}<span className="block text-ink2">{h.n || "No note"}</span></li>)}</ol> : <Empty>No updates recorded yet.</Empty>}
            </Panel>
          </div>
        )}

        {tab === "Documents" && (
          <Panel title="Documents">
            <form className="mb-5 flex flex-wrap items-end gap-3" onSubmit={(e) => { const { v, f } = form(e); edit((m) => ({ ...m, docs: [{ at: iso(0), n: String(v.get("n")), k: String(v.get("k")) }, ...m.docs] }), "Document recorded"); f.reset(); }}>
              <label className={`${lbl} min-w-[200px] flex-1`}>Document name<input className={input} name="n" required /></label>
              <label className={lbl}>Type<select className={input} name="k"><option>Plaint or petition</option><option>Order</option><option>Deed</option><option>Opinion</option><option>Other</option></select></label>
              <button className={btn} type="submit"><Plus className="size-5" aria-hidden /> Add record</button>
            </form>
            {c.docs.length ? <div className="overflow-x-auto"><table className="w-full"><thead><tr><Th>Document</Th><Th>Type</Th><Th>Date</Th></tr></thead><tbody>{c.docs.map((x, i) => <tr key={i}><Td><FileText className="mr-2 inline size-5 text-brass" aria-hidden />{x.n}</Td><Td>{x.k}</Td><Td>{fmt(x.at)}</Td></tr>)}</tbody></table></div> : <Empty>No documents recorded. File upload arrives with the backend.</Empty>}
          </Panel>
        )}

        {tab === "Notes" && (
          <Panel title="Notes">
            <form className="mb-5 flex items-end gap-3" onSubmit={(e) => { const { v, f } = form(e); edit((m) => ({ ...m, notes: [{ at: iso(0), by: role ?? "", t: String(v.get("t")) }, ...m.notes] }), "Note added"); f.reset(); }}>
              <label className={`${lbl} flex-1`}>Add a note<input className={input} name="t" required /></label>
              <button className={btn} type="submit"><Plus className="size-5" aria-hidden /> Add note</button>
            </form>
            {c.notes.length ? <ol className="grid gap-4 border-l-2 border-line pl-5">{c.notes.map((n, i) => <li key={i}><b>{fmt(n.at)}</b> · {n.by}<span className="block text-ink2">{n.t}</span></li>)}</ol> : <Empty>No notes yet. Add the first note about this matter.</Empty>}
          </Panel>
        )}

        {tab === "Reminders" && (
          <Panel title="Reminders for the next date">
            {r.length ? (
              <ol className="grid gap-4 border-l-2 border-line pl-5">
                {r.map((x) => <li key={x.l}><b>{x.l}</b><span className="mt-0.5 flex flex-wrap items-center gap-2 text-ink2">{fmt(x.d)} <Tag tone={remTone(x.state)}>{x.state}</Tag></span></li>)}
              </ol>
            ) : <Empty>No reminders yet. Record the next date to schedule three reminders.</Empty>}
            <p className="mt-5 text-sm text-ink2">Demo: reminders are scheduled and shown here. Nothing is sent to the client yet.</p>
          </Panel>
        )}

        {tab === "Timeline" && (
          <Panel title="Timeline">
            {timeline.length ? <ol className="grid gap-4 border-l-2 border-line pl-5">{timeline.map((x, i) => <li key={i}><b>{fmt(x.at)}</b> · {x.t}<span className="block text-ink2">{x.n || "No note"}</span></li>)}</ol> : <Empty>Nothing has happened on this matter yet.</Empty>}
          </Panel>
        )}
      </div>
    </>
  );
}
