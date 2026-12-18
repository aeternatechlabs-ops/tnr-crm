"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { Bell, Briefcase, CalendarDays, History, Inbox, LayoutDashboard, LogOut, Plus, Search, Settings, Users } from "lucide-react";
import { LogoMark } from "@/components/Logo";
import { Tag } from "@/components/ui";
import { fmt, iso, useCRM } from "@/lib/store";

const groups = [
  { label: "Work", items: [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/cases", label: "Cases", icon: Briefcase },
    { href: "/calendar", label: "Calendar", icon: CalendarDays },
    { href: "/reminders", label: "Reminders", icon: Bell },
  ] },
  { label: "People", items: [
    { href: "/enquiries", label: "Enquiries", icon: Inbox },
    { href: "/clients", label: "Clients", icon: Users },
  ] },
  { label: "Admin", items: [
    { href: "/activity", label: "Activity", icon: History, partner: true },
    { href: "/settings", label: "Settings", icon: Settings },
  ] },
];

export default function Shell({ children }: { children: ReactNode }) {
  const { ready, role, signOut, d } = useCRM();
  const path = usePathname();
  const router = useRouter();
  useEffect(() => { if (ready && !role) router.replace("/login"); }, [ready, role, router]);
  if (!ready || !role) return <p className="p-8 text-ink2" role="status">Loading</p>;
  const newEnq = d?.enq.filter((e) => e.st === "New").length ?? 0;

  return (
    <div className="min-h-screen md:grid md:grid-cols-[260px_1fr]">
      <aside className="border-b border-line bg-white md:sticky md:top-0 md:flex md:h-screen md:flex-col md:border-b-0 md:border-r">
        <div className="flex items-center gap-3 px-4 py-4 md:px-5 md:py-5">
          <LogoMark className="h-12 w-auto md:h-14" />
          <div className="font-serif text-lg font-medium leading-tight">Case Manager<span className="block font-sans text-xs font-normal text-ink2">TNR Law Associates</span></div>
        </div>
        <nav aria-label="Main" className="flex gap-1 overflow-x-auto px-3 pb-3 md:block md:flex-1 md:overflow-y-auto md:pb-0">
          {groups.map((g) => (
            <div key={g.label} className="flex gap-1 md:mb-4 md:grid">
              <p className="hidden px-3 pb-1 text-sm font-semibold text-ink2 md:block">{g.label}</p>
              {g.items.filter((n) => !("partner" in n && n.partner) || role === "Partner").map((n) => {
                const on = path === n.href || path.startsWith(n.href + "/");
                return (
                  <Link key={n.href} href={n.href} aria-current={on ? "page" : undefined} className="relative flex items-center gap-3 whitespace-nowrap rounded-md px-3 py-2.5 font-medium text-ink2 hover:bg-mist aria-[current=page]:bg-mist aria-[current=page]:text-ink aria-[current=page]:before:absolute aria-[current=page]:before:inset-y-1.5 aria-[current=page]:before:left-0 aria-[current=page]:before:w-1 aria-[current=page]:before:rounded-full aria-[current=page]:before:bg-brass">
                    <n.icon className="size-5" aria-hidden /> {n.label}
                    {n.href === "/enquiries" && newEnq > 0 && <span className="ml-auto rounded-full bg-brass px-2 text-xs font-semibold text-white" aria-label={`${newEnq} new`}>{newEnq}</span>}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="hidden border-t border-line p-4 md:block">
          <p className="text-sm text-ink2">Signed in as</p>
          <p className="font-semibold">{role}</p>
          <button onClick={() => { signOut(); router.replace("/login"); }} className="mt-2 flex items-center gap-2 text-ink2 underline-offset-4 hover:text-ink hover:underline"><LogOut className="size-4" aria-hidden /> Sign out</button>
        </div>
      </aside>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3 border-b border-line bg-white px-4 py-3 md:px-8">
          <form role="search" className="relative min-w-[200px] flex-1 md:max-w-md" onSubmit={(e) => { e.preventDefault(); const q = String(new FormData(e.currentTarget).get("q") ?? ""); router.push(q ? `/cases?q=${encodeURIComponent(q)}` : "/cases"); }}>
            <label htmlFor="global-search" className="sr-only">Search cases</label>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-ink2" aria-hidden />
            <input id="global-search" name="q" type="search" placeholder="Search cases, clients, case numbers" className="min-h-11 w-full rounded-md border border-line bg-paper pl-10 pr-3" />
          </form>
          <Tag tone="info">Demo data</Tag>
          <span className="hidden text-sm text-ink2 md:inline">{fmt(iso(0))}</span>
          <Link href="/new" className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-md bg-brass px-4 font-semibold text-white hover:bg-[#6f4710] focus-visible:outline-ink"><Plus className="size-5" aria-hidden /> New matter</Link>
        </div>
        <main className="px-4 py-6 md:px-8 md:py-8"><div className="mx-auto max-w-[1180px]">{children}</div></main>
      </div>
    </div>
  );
}
