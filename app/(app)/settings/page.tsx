"use client";
import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { PageHead, Panel, btn, btnAlt, input, lbl } from "@/components/ui";
import { useCRM } from "@/lib/store";

export default function Settings() {
  const { d, role, update, reset } = useCRM();
  const [ok, setOk] = useState("");
  if (!d) return null;
  const ro = role !== "Partner", g = d.cfg;
  const f = (k: "r1" | "r2" | "r3", label: string, min: number) => (
    <label className={lbl}>{label}<input className={input} type="number" name={k} min={min} max={30} defaultValue={g[k]} disabled={ro} /></label>
  );
  return (
    <>
      <PageHead title="Settings" sub="Reminder timing for every matter." />
      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <Panel title="Hearing reminders">
          <form className="grid gap-5 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); const v = new FormData(e.currentTarget); update((p) => ({ ...p, cfg: { r1: +String(v.get("r1")), r2: +String(v.get("r2")), r3: +String(v.get("r3")) } }), "Reminder timing changed"); setOk("Settings saved. Reminders were rescheduled for every matter."); }}>
            {f("r1", "Reminder 1: days after the date is set", 0)}
            {f("r2", "Reminder 2: days after the date is set", 0)}
            {f("r3", "Reminder 3: days before the hearing", 1)}
            <p className="text-ink2 sm:col-span-2">{ro ? "Only a partner can change reminder timing." : "The default is 0, 1 and 2 days (48 hours). It follows our reading of the notes: the day the date is set, the next day and 48 hours before. Change it here once the firm confirms."}</p>
            <div className="sm:col-span-2"><button className={btn} type="submit" disabled={ro}><Check className="size-5" aria-hidden /> Save settings</button></div>
            {ok && <p role="status" className="font-semibold text-[#14583f] sm:col-span-2">{ok}</p>}
          </form>
        </Panel>
        <Panel title="Demo data">
          <p className="text-ink2">Everything here is sample data stored in this browser. Reset it to start the demo again from the original sample matters.</p>
          <button className={`${btnAlt} mt-4`} onClick={() => { reset(); setOk("Demo data was reset."); }}><RotateCcw className="size-5" aria-hidden /> Reset demo data</button>
        </Panel>
      </div>
    </>
  );
}
