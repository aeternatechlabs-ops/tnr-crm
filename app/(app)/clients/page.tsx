"use client";
import Link from "next/link";
import { Avatar, Empty, PageHead, Panel, Td, Th } from "@/components/ui";
import { ADV, fmt, useCRM } from "@/lib/store";

export default function Clients() {
  const { d } = useCRM();
  if (!d) return null;
  const by = Object.groupBy(d.cases, (c) => c.client);
  const names = Object.keys(by);
  return (
    <>
      <PageHead title="Clients" sub={`${names.length} clients and their matters.`} />
      <Panel>
        {names.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]">
              <thead><tr><Th>Client</Th><Th>Matters</Th><Th>Advocates</Th><Th>Next date</Th></tr></thead>
              <tbody>
                {names.map((n) => {
                  const l = by[n] ?? [];
                  const nx = l.map((x) => x.next).filter(Boolean).sort()[0] ?? "";
                  return (
                    <tr key={n} className="hover:bg-paper">
                      <Td><span className="flex items-center gap-3"><Avatar name={n} /><b>{n}</b></span></Td>
                      <Td>{l.map((x) => <Link key={x.id} href={`/cases/${x.id}`} className="block font-semibold underline-offset-4 hover:underline">{x.title}</Link>)}</Td>
                      <Td>{[...new Set(l.map((x) => ADV[x.adv]))].join(", ")}</Td>
                      <Td>{fmt(nx)}</Td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : <Empty>No clients yet. Convert an enquiry or create a matter.</Empty>}
      </Panel>
    </>
  );
}
