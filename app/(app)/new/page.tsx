"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check } from "lucide-react";
import { PageHead, Panel, btn, input, lbl } from "@/components/ui";
import { ADV, COURTS, iso, useCRM } from "@/lib/store";

export default function NewMatter() {
  const { pre, setPre, update } = useCRM();
  const router = useRouter();
  const [type, setType] = useState("Litigation");
  const lit = type === "Litigation";
  return (
    <>
      <PageHead title="New matter" sub="Court matters and advisory work (opinions, drafting) are set up differently, so choose the type first." />
      <Panel>
        <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => {
          e.preventDefault();
          const v = new FormData(e.currentTarget), id = Date.now(), next = String(v.get("next") || "");
          update((p) => ({ ...p, cases: [...p.cases, { id, title: String(v.get("title")), client: String(v.get("client")), phone: String(v.get("phone") || ""), type: lit ? "Litigation" : "Advisory", os: lit ? String(v.get("os") || "") : "", cnr: lit ? String(v.get("cnr") || "") : "", court: lit ? String(v.get("court")) : "", stage: lit ? "Filing" : "Draft", adv: +String(v.get("adv")), set: next ? iso(0) : "", next, hist: [], notes: [], docs: [] }] }), "Matter created: " + String(v.get("title")));
          setPre(""); router.push(`/cases/${id}`);
        }}>
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 font-semibold">Matter type</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {[["Litigation", "A case in a court, with a case number and hearing dates."], ["Advisory", "An opinion or a document, with a delivery date and no court."]].map(([t, d]) => (
                <label key={t} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-brass ${type === t ? "border-ink bg-mist" : "border-line hover:bg-paper"}`}>
                  <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} className="mt-1.5 size-5 accent-[#4a2430]" />
                  <span><span className="block font-semibold">{t}</span><span className="text-ink2">{d}</span></span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className={lbl}>Client name<input className={input} name="client" required defaultValue={pre} /></label>
          <label className={lbl}>Client phone<input className={input} name="phone" type="tel" inputMode="tel" /></label>
          <label className={`${lbl} sm:col-span-2`}>Matter title<input className={input} name="title" required placeholder={lit ? "Example: Partition suit, family property" : "Example: Title opinion, commercial plot"} /></label>
          <label className={lbl}>Assigned advocate<select className={input} name="adv">{ADV.map((a, i) => <option key={a} value={i}>{a}</option>)}</select></label>
          <label className={lbl}>{lit ? "Next hearing date" : "Delivery date"}<input className={input} type="date" name="next" /></label>
          {lit && <>
            <label className={lbl}>Court level<select className={input} name="court">{COURTS.map((c) => <option key={c}>{c}</option>)}</select></label>
            <label className={lbl}>Case number (O.S. for suits)<input className={input} name="os" placeholder="O.S. 100/2026" /></label>
            <label className={`${lbl} sm:col-span-2`}>CNR (16 characters)<input className={input} name="cnr" maxLength={16} placeholder="Needed later for e-Courts lookups" /></label>
          </>}
          <div className="sm:col-span-2"><button className={btn} type="submit"><Check className="size-5" aria-hidden /> Create matter</button></div>
        </form>
      </Panel>
    </>
  );
}
