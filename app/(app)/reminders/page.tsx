"use client";
import Link from "next/link";
import { Empty, PageHead, Panel, Tag, Td, Th, remTone } from "@/components/ui";
import { fmt, rem, useCRM } from "@/lib/store";

export default function Reminders() {
  const { d } = useCRM();
  if (!d) return null;
  const l = d.cases.flatMap((c) => rem(c, d.cfg).map((x) => ({ c, x }))).sort((a, b) => (a.x.d < b.x.d ? -1 : 1));
  return (
    <>
      <PageHead title="Reminders" sub="Every reminder for every hearing date, by date. In this demo they are scheduled and shown, but not sent." />
      <Panel>
        {l.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead><tr><Th>Date</Th><Th>Reminder</Th><Th>Matter</Th><Th>Status</Th></tr></thead>
              <tbody>
                {l.map((o) => (
                  <tr key={o.c.id + o.x.l} className="hover:bg-paper">
                    <Td>{fmt(o.x.d)}</Td><Td>{o.x.l}</Td>
                    <Td><Link className="font-semibold underline-offset-4 hover:underline" href={`/cases/${o.c.id}`}>{o.c.title}</Link></Td>
                    <Td><Tag tone={remTone(o.x.state)}>{o.x.state}</Tag></Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <Empty>No reminders yet. Record a next date on a matter.</Empty>}
      </Panel>
    </>
  );
}
