"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Empty, MatterTable, PageHead, Panel, btnAlt } from "@/components/ui";
import { fmt, iso, useCRM } from "@/lib/store";

const heads = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Calendar() {
  const { d } = useCRM();
  const [off, setOff] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  if (!d) return null;
  const today = iso(0);
  const base = new Date(); base.setDate(1); base.setMonth(base.getMonth() + off);
  const y = base.getFullYear(), m = base.getMonth();
  const lead = (new Date(y, m, 1).getDay() + 6) % 7, count = new Date(y, m + 1, 0).getDate();
  const key = (n: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(n).padStart(2, "0")}`;
  const by = (day: string) => d.cases.filter((c) => c.next === day);
  const active = sel ?? today;
  const upcoming = d.cases.filter((c) => c.next && c.next >= today).sort((a, b) => (a.next < b.next ? -1 : 1));

  return (
    <>
      <PageHead title="Calendar" sub="Hearing dates and deliverables. Choose a day to see its matters." />
      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <Panel title={base.toLocaleDateString("en-IN", { month: "long", year: "numeric" })} action={
          <div className="flex gap-2">
            <button className={btnAlt} onClick={() => setOff(off - 1)} aria-label="Previous month"><ChevronLeft className="size-5" aria-hidden /></button>
            <button className={btnAlt} onClick={() => { setOff(0); setSel(today); }}>Today</button>
            <button className={btnAlt} onClick={() => setOff(off + 1)} aria-label="Next month"><ChevronRight className="size-5" aria-hidden /></button>
          </div>}>
          <div className="grid grid-cols-7 gap-1.5 text-center text-sm font-semibold text-ink2">{heads.map((h) => <div key={h} className="py-1">{h}</div>)}</div>
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: lead }).map((_, i) => <div key={"b" + i} aria-hidden />)}
            {Array.from({ length: count }, (_, i) => {
              const day = key(i + 1), n = by(day).length, on = active === day;
              return (
                <button key={day} onClick={() => setSel(day)} aria-pressed={on} aria-label={`${fmt(day)}, ${n} ${n === 1 ? "matter" : "matters"}`}
                  className={`flex min-h-16 flex-col items-center justify-start gap-1 rounded-lg border pt-2 text-center ${on ? "border-ink bg-ink text-white" : day === today ? "border-brass bg-brassl" : "border-line bg-white hover:bg-mist"}`}>
                  <span className="font-semibold leading-none">{i + 1}</span>
                  {n > 0 && <span className={`rounded-full px-1.5 text-xs font-semibold leading-5 ${on ? "bg-white text-ink" : "bg-brass text-white"}`}>{n}</span>}
                </button>
              );
            })}
          </div>
        </Panel>
        <Panel title={`Matters on ${fmt(active)}`}>
          {by(active).length ? (
            <ul className="grid gap-3">{by(active).map((c) => <li key={c.id} className="rounded-xl border border-line p-4"><Link href={`/cases/${c.id}`} className="font-semibold underline-offset-4 hover:underline">{c.title}</Link><span className="block text-sm text-ink2">{c.client} · {c.court || "Advisory"}</span></li>)}</ul>
          ) : <Empty>Nothing is listed on this day.</Empty>}
        </Panel>
      </div>
      <Panel title="All upcoming dates" className="mt-5">
        {upcoming.length ? <MatterTable list={upcoming} /> : <Empty>No upcoming dates. Record a next date on a matter.</Empty>}
      </Panel>
    </>
  );
}
