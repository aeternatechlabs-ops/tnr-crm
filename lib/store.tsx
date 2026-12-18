"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export const ADV = ["Adv. R. Kumar", "Adv. S. Meena", "Adv. V. Prakash", "Adv. L. Devi"];
export const COURTS = ["Lower court", "District court", "Sessions court", "High Court"];
export const STAGES = ["Filing", "Notice", "Pleadings", "Evidence", "Arguments", "Judgment", "Appeal", "Disposed"];
export const ADVISORY_STAGES = ["Draft", "Partner review", "Delivered"];
export type Role = "Partner" | "Advocate" | "Clerk";
export type Matter = {
  id: number; title: string; client: string; phone: string; type: "Litigation" | "Advisory";
  os: string; cnr: string; court: string; stage: string; adv: number; set: string; next: string;
  hist: { at: string; o: string; n: string }[]; notes: { at: string; by: string; t: string }[]; docs: { at: string; n: string; k: string }[];
};
export type Enquiry = { id: number; name: string; phone: string; area: string; msg: string; at: string; st: "New" | "Contacted" | "Converted" };
export type Cfg = { r1: number; r2: number; r3: number };
type Data = { cases: Matter[]; enq: Enquiry[]; cfg: Cfg; log: { at: string; by: string; t: string }[] };

export const iso = (n = 0) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
export const add = (s: string, n: number) => { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
export const fmt = (s: string) => (s ? new Date(s + "T12:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Not set");
export const fmtShort = (s: string) => (s ? new Date(s + "T12:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : "Not set");
export const initials = (n: string) => n.replace(/^(Adv\.|Mr\.|Mrs\.|Ms\.|Dr\.)\s*/i, "").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();

export type Rem = { l: string; d: string; state: "Passed" | "Due today" | "Scheduled" };
export function rem(c: Matter, g: Cfg): Rem[] {
  if (!c.next) return [];
  const s = c.set || iso(0), t = iso(0);
  const st = (d: string): Rem["state"] => (d < t ? "Passed" : d === t ? "Due today" : "Scheduled");
  const rows = [
    { l: g.r1 ? `${g.r1} day${g.r1 === 1 ? "" : "s"} after the date is set` : "The day the date is set", d: add(s, g.r1) },
    { l: g.r2 === 1 ? "The next day" : `${g.r2} days after the date is set`, d: add(s, g.r2) },
    { l: g.r3 === 2 ? "48 hours before the hearing" : `${g.r3} day${g.r3 === 1 ? "" : "s"} before the hearing`, d: add(c.next, -g.r3) },
  ];
  return rows.map((r) => ({ ...r, state: st(r.d) }));
}

const m = (id: number, title: string, client: string, phone: string, type: Matter["type"], os: string, cnr: string, court: string, stage: string, adv: number, set: string, next: string, hist: Matter["hist"] = [], notes: Matter["notes"] = [], docs: Matter["docs"] = []): Matter =>
  ({ id, title, client, phone, type, os, cnr, court, stage, adv, set, next, hist, notes, docs });

const seed = (): Data => ({
  cfg: { r1: 0, r2: 1, r3: 2 },
  log: [],
  cases: [
    m(1, "Title and possession, survey no. 214", "Ramesh Babu", "9000000011", "Litigation", "O.S. 142/2025", "TNCB010012342025", "District court", "Evidence", 0, iso(-3), iso(2),
      [{ at: iso(-3), o: "Adjourned to next date", n: "Plaintiff's witness examined in chief." }, { at: iso(-40), o: "Adjourned to next date", n: "Issues framed." }],
      [{ at: iso(-5), by: "Advocate", t: "Client to bring original sale deed to the next meeting." }],
      [{ at: iso(-60), n: "Plaint", k: "Plaint or petition" }, { at: iso(-40), n: "Order on issues", k: "Order" }]),
    m(2, "Partition suit, ancestral house", "Lakshmi Narayanan", "9000000012", "Litigation", "O.S. 77/2024", "TNCB010007742024", "Lower court", "Notice", 1, iso(0), iso(9),
      [{ at: iso(0), o: "Adjourned to next date", n: "Summons served on two of four defendants." }], [], [{ at: iso(-120), n: "Family tree and genealogy", k: "Other" }]),
    m(3, "Second appeal on possession", "Suresh Kannan", "9000000013", "Litigation", "S.A. 31/2026", "TNHC010003112026", "High Court", "Arguments", 2, iso(-10), iso(5),
      [{ at: iso(-10), o: "Adjourned to next date", n: "Admission order passed. Listed for final hearing." }], [{ at: iso(-9), by: "Partner", t: "Senior advocate briefed. Brief to be ready two days before." }], [{ at: iso(-90), n: "Appeal memorandum", k: "Plaint or petition" }]),
    m(4, "Boundary dispute, layout plot", "Meera Krishnan", "9000000014", "Litigation", "O.S. 203/2025", "TNCB010020342025", "Lower court", "Pleadings", 3, "", ""),
    m(5, "Injunction against encroachment", "Prakash Rao", "9000000015", "Litigation", "O.S. 18/2026", "TNCB010001842026", "Lower court", "Filing", 0, iso(-1), iso(14),
      [{ at: iso(-1), o: "Adjourned to next date", n: "Interim injunction application listed." }]),
    m(6, "Appeal against decree, sale agreement", "Anitha Selvam", "9000000016", "Litigation", "A.S. 9/2026", "TNCB010000992026", "Sessions court", "Appeal", 1, iso(-7), iso(21), [{ at: iso(-7), o: "Appeal or revision to higher court", n: "Appeal admitted." }]),
    m(7, "Title opinion, commercial plot", "Karthik Industries", "9000000017", "Advisory", "", "", "", "Partner review", 1, "", iso(4), [], [{ at: iso(-2), by: "Advocate", t: "Chain of title verified up to 1998. Encumbrance certificate awaited." }], [{ at: iso(-6), n: "Sale deed copies", k: "Deed" }]),
    m(8, "Shareholders agreement, new company", "Greenleaf Foods", "9000000018", "Advisory", "", "", "", "Draft", 3, "", iso(11)),
  ],
  enq: [
    { id: 1, name: "Divya Subramanian", phone: "9000000001", area: "Property litigation", msg: "A neighbour has built a wall over my boundary.", at: iso(0), st: "New" },
    { id: 2, name: "Mohan Das", phone: "9000000002", area: "Legal drafting", msg: "Need a sale agreement reviewed before signing.", at: iso(-1), st: "New" },
    { id: 3, name: "Fathima Begum", phone: "9000000003", area: "Legal opinion", msg: "Title opinion for a flat purchase.", at: iso(-2), st: "Contacted" },
  ],
});

type Ctx = { d: Data | null; role: Role | null; ready: boolean; pre: string; setPre: (s: string) => void; update: (f: (d: Data) => Data, text?: string) => void; signIn: (r: Role) => void; signOut: () => void; reset: () => void };
const C = createContext<Ctx>(null!);
export const useCRM = () => useContext(C);
const KEY = "tnr_crm_v3";

export function CRMProvider({ children }: { children: ReactNode }) {
  const [d, setD] = useState<Data | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [ready, setReady] = useState(false);
  const [pre, setPre] = useState("");
  useEffect(() => {
    /* Browser-only storage can be read only after mount, so these state updates are intentional. */
    /* eslint-disable react-hooks/set-state-in-effect */
    let s: Data | null = null;
    try { s = JSON.parse(localStorage.getItem(KEY) || "null"); } catch {}
    setD(s ?? seed());
    setRole((sessionStorage.getItem("tnr_role") as Role) || null);
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);
  const save = (n: Data) => { try { localStorage.setItem(KEY, JSON.stringify(n)); } catch {} };
  const update = useCallback((f: (d: Data) => Data, text?: string) => setD((p) => {
    if (!p) return p;
    let n = f(p);
    if (text) n = { ...n, log: [{ at: iso(0), by: sessionStorage.getItem("tnr_role") ?? "", t: text }, ...n.log].slice(0, 200) };
    save(n);
    return n;
  }), []);
  const reset = useCallback(() => { const s = seed(); save(s); setD(s); }, []);
  const signIn = (r: Role) => { sessionStorage.setItem("tnr_role", r); setRole(r); };
  const signOut = () => { sessionStorage.removeItem("tnr_role"); setRole(null); };
  return <C.Provider value={{ d, role, ready, pre, setPre, update, signIn, signOut, reset }}>{children}</C.Provider>;
}
