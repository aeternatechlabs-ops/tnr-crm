"use client";
import { useRouter } from "next/navigation";
import { PhoneCall } from "lucide-react";
import { Empty, PageHead, Panel, Tag, Td, Th, btn, btnAlt } from "@/components/ui";
import { fmtShort, useCRM } from "@/lib/store";

export default function Enquiries() {
  const { d, update, setPre } = useCRM();
  const router = useRouter();
  if (!d) return null;
  return (
    <>
      <PageHead title="Enquiries" sub="Requests from the website appointment form. In this demo the website cannot send enquiries here yet, so these are samples." />
      <Panel>
        {d.enq.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px]">
              <thead><tr><Th>Received</Th><Th>Name</Th><Th>Phone</Th><Th>Area</Th><Th>Message</Th><Th>Status</Th><Th>Action</Th></tr></thead>
              <tbody>
                {d.enq.map((e) => (
                  <tr key={e.id} className="hover:bg-paper">
                    <Td>{fmtShort(e.at)}</Td><Td><b>{e.name}</b></Td><Td>{e.phone}</Td><Td>{e.area}</Td><Td className="max-w-xs">{e.msg}</Td>
                    <Td><Tag tone={e.st === "New" ? "warn" : e.st === "Contacted" ? "br" : "ok"}>{e.st}</Tag></Td>
                    <Td>
                      <div className="flex flex-wrap gap-2">
                        {e.st === "New" && <button className={btnAlt} onClick={() => update((p) => ({ ...p, enq: p.enq.map((x) => (x.id === e.id ? { ...x, st: "Contacted" } : x)) }), "Enquiry marked contacted: " + e.name)}><PhoneCall className="size-4" aria-hidden /> Mark contacted</button>}
                        {e.st !== "Converted" && <button className={btn} onClick={() => { update((p) => ({ ...p, enq: p.enq.map((x) => (x.id === e.id ? { ...x, st: "Converted" } : x)) }), "Enquiry converted: " + e.name); setPre(e.name); router.push("/new"); }}>Convert to matter</button>}
                      </div>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <Empty>No enquiries yet. They appear here when someone submits the website form.</Empty>}
      </Panel>
    </>
  );
}
