"use client";
import Link from "next/link";
import { AlertTriangle, Briefcase, CalendarDays, Inbox } from "lucide-react";
import { Avatar, Empty, PageHead, Panel, Tag } from "@/components/ui";
import { ADV, COURTS, fmt, fmtShort, iso, useCRM } from "@/lib/store";

export default function Dashboard() {
  const { d, role } = useCRM();
  if (!d) return null;
  const t = iso(0), w = iso(7);
  const open = d.cases.filter((c) => c.stage !== "Disposed");
  const wk = open.filter((c) => c.next && c.next >= t && c.next <= w).sort((a, b) => (a.next < b.next ? -1 : 1));
  const miss = open.filter((c) => c.type === "Litigation" && !c.next);
  const fresh = d.enq.filter((e) => e.st === "New");
  const stats = [
    { i: Briefcase, n: open.length, l: "Active matters" },
    { i: CalendarDays, n: wk.length, l: "Dates in 7 days" },
    { i: AlertTriangle, n: miss.length, l: "Missing next date", warn: miss.length > 0 },
    { i: Inbox, n: fresh.length, l: "New enquiries" },
  ];
  const load = ADV.map((a, i) => ({ a, n: open.filter((c) => c.adv === i).length }));
  const maxLoad = Math.max(1, ...load.map((x) => x.n));
  const lit = open.filter((c) => c.court);
  const byCourt = COURTS.map((c) => ({ c, n: lit.filter((x) => x.court === c).length }));
  const maxCourt = Math.max(1, ...byCourt.map((x) => x.n));

  return (
    <>
      <PageHead title="Dashboard" sub={`${fmt(t)}. You are signed in as ${role}. Sample data is shown.`} />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
            <span className={`grid size-12 place-items-center rounded-full ${s.warn ? "bg-[#fbe7e7] text-[#9b1c1c]" : "bg-brassl text-brass"}`}><s.i className="size-6" aria-hidden /></span>
            <div><b className="block font-serif text-4xl font-medium leading-none">{s.n}</b><span className="text-ink2">{s.l}</span></div>
          </div>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <Panel title="Hearings and deadlines in the next 7 days">
          {wk.length ? (
            <ul className="divide-y divide-line">
              {wk.map((c) => (
                <li key={c.id} className="flex items-center gap-4 py-3">
                  <span className="grid w-14 shrink-0 place-items-center rounded-lg bg-mist py-1.5 text-center leading-tight"><b className="font-serif text-xl font-medium">{new Date(c.next + "T12:00:00").getDate()}</b><span className="text-xs text-ink2">{new Date(c.next + "T12:00:00").toLocaleDateString("en-IN", { month: "short" })}</span></span>
                  <div className="min-w-0 flex-1"><Link className="font-semibold underline-offset-4 hover:underline" href={`/cases/${c.id}`}>{c.title}</Link><span className="block truncate text-sm text-ink2">{c.client} · {c.court || "Advisory"}</span></div>
                  <span className="hidden items-center gap-2 text-sm sm:flex"><Avatar name={ADV[c.adv]} />{ADV[c.adv]}</span>
                </li>
              ))}
            </ul>
          ) : <Empty>Nothing is due this week.</Empty>}
        </Panel>
        <div className="grid content-start gap-5">
          <Panel title="Needs attention">
            {miss.length || fresh.length ? (
              <ul className="grid gap-3">
                {miss.map((c) => <li key={c.id} className="flex gap-3"><AlertTriangle className="mt-0.5 size-5 shrink-0 text-[#9b1c1c]" aria-hidden /><span><Link className="font-semibold underline-offset-4 hover:underline" href={`/cases/${c.id}`}>{c.title}</Link> has no next date, so no reminders will start.</span></li>)}
                {fresh.map((e) => <li key={e.id} className="flex gap-3"><Inbox className="mt-0.5 size-5 shrink-0 text-brass" aria-hidden /><span><Link className="font-semibold underline-offset-4 hover:underline" href="/enquiries">{e.name}</Link> sent a new enquiry on {fmtShort(e.at)}.</span></li>)}
              </ul>
            ) : <Empty>Everything is up to date.</Empty>}
          </Panel>
          <Panel title="Workload by advocate">
            <ul className="grid gap-3">
              {load.map((x) => (
                <li key={x.a}>
                  <div className="mb-1 flex justify-between text-sm"><span>{x.a}</span><span className="font-semibold">{x.n}</span></div>
                  <div className="h-2.5 rounded-full bg-mist" role="img" aria-label={`${x.a}: ${x.n} matters`}><div className="h-2.5 rounded-full bg-ink" style={{ width: `${(x.n / maxLoad) * 100}%` }} /></div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
      <Panel title="Court matters by level" className="mt-5">
        <ul className="grid gap-4 sm:grid-cols-4">
          {byCourt.map((x) => (
            <li key={x.c} className="rounded-xl bg-paper p-4">
              <p className="text-ink2">{x.c}</p>
              <b className="font-serif text-3xl font-medium">{x.n}</b>
              <div className="mt-2 h-2 rounded-full bg-mist" aria-hidden><div className="h-2 rounded-full bg-brass-soft" style={{ width: `${(x.n / maxCourt) * 100}%` }} /></div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink2"><Tag tone="info">Demo</Tag> Reminders are scheduled and shown here. Nothing is sent to clients yet.</p>
      </Panel>
    </>
  );
}
