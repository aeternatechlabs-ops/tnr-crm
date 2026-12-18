"use client";
import { Empty, PageHead, Panel, Td, Th } from "@/components/ui";
import { fmt, useCRM } from "@/lib/store";

export default function Activity() {
  const { d, role } = useCRM();
  if (!d) return null;
  if (role !== "Partner") return <PageHead title="Activity" sub="Only a partner can see the activity log." />;
  return (
    <>
      <PageHead title="Activity" sub="Who changed what, newest first. Keeps the last 200 changes." />
      <Panel>
        {d.log.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px]">
              <thead><tr><Th>Date</Th><Th>Role</Th><Th>Change</Th></tr></thead>
              <tbody>{d.log.map((l, i) => <tr key={i}><Td>{fmt(l.at)}</Td><Td>{l.by}</Td><Td>{l.t}</Td></tr>)}</tbody>
            </table>
          </div>
        ) : <Empty>No changes yet. Edits to matters, notes and settings appear here.</Empty>}
      </Panel>
    </>
  );
}
