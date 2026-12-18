import Link from "next/link";
import type { ReactNode } from "react";
import { ADV, fmt, initials, type Matter } from "@/lib/store";

export const input = "min-h-11 font-normal w-full rounded-md border border-[#8f7d84] bg-white px-3 py-2 text-ink disabled:bg-mist disabled:text-ink2";
export const btn = "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-ink bg-ink px-4 py-2 font-semibold text-white transition-colors hover:bg-ink-deep disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer";
export const btnAlt = "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-ink bg-white px-4 py-2 font-semibold text-ink transition-colors hover:bg-mist disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer";
export const lbl = "grid gap-1.5 font-semibold";

export function PageHead({ title, sub, action }: { title: string; sub?: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div><h1>{title}</h1>{sub && <p className="mt-1 max-w-[70ch] text-ink2">{sub}</p>}</div>
      {action}
    </div>
  );
}

export const Panel = ({ title, action, children, className = "" }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) => (
  <section className={`rounded-2xl border border-line bg-white p-5 ${className}`}>
    {(title || action) && <div className="mb-4 flex items-center justify-between gap-3">{title && <h2>{title}</h2>}{action}</div>}
    {children}
  </section>
);

export const Empty = ({ children }: { children: ReactNode }) => <p className="rounded-lg bg-paper p-5 text-center text-ink2">{children}</p>;

const tones = { mist: "bg-mist text-ink", ok: "bg-[#e4f4ec] text-[#14583f]", warn: "bg-[#fbe7e7] text-[#9b1c1c]", br: "bg-brassl text-[#6b4310]", info: "bg-[#e2edee] text-[#22474d]" };
export const Tag = ({ tone = "mist", children }: { tone?: keyof typeof tones; children: ReactNode }) => (
  <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-sm font-semibold ${tones[tone]}`}>{children}</span>
);

export const statusTag = (c: Matter) => c.type === "Advisory" ? <Tag tone="br">Advisory</Tag> : c.stage === "Disposed" ? <Tag>Disposed</Tag> : c.next ? <Tag tone="ok">Date set</Tag> : <Tag tone="warn">No next date</Tag>;

export const Avatar = ({ name }: { name: string }) => (
  <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-mist text-xs font-semibold text-ink">{initials(name)}</span>
);

export const Th = ({ children }: { children: ReactNode }) => <th scope="col" className="whitespace-nowrap bg-mist p-3 text-left text-sm font-semibold text-ink2 first:rounded-l-lg last:rounded-r-lg">{children}</th>;
export const Td = ({ children, className = "" }: { children: ReactNode; className?: string }) => <td className={`border-b border-line p-3 align-top ${className}`}>{children}</td>;

export function MatterTable({ list }: { list: Matter[] }) {
  if (!list.length) return <Empty>No matters match. Clear the search or create a new matter.</Empty>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px]">
        <thead><tr><Th>Matter</Th><Th>Case no.</Th><Th>Court</Th><Th>Advocate</Th><Th>Next date</Th><Th>Status</Th></tr></thead>
        <tbody>
          {list.map((c) => (
            <tr key={c.id} className="hover:bg-paper">
              <Td><Link href={`/cases/${c.id}`} className="font-semibold underline-offset-4 hover:underline">{c.title}</Link><span className="block text-sm text-ink2">{c.client}</span></Td>
              <Td>{c.os || "None"}</Td>
              <Td>{c.court || "Not applicable"}</Td>
              <Td><span className="flex items-center gap-2"><Avatar name={ADV[c.adv]} />{ADV[c.adv]}</span></Td>
              <Td>{fmt(c.next)}</Td>
              <Td>{statusTag(c)}</Td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const remTone = (s: string): keyof typeof tones => (s === "Passed" ? "mist" : s === "Due today" ? "warn" : "br");
