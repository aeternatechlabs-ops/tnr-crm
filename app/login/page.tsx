"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Briefcase, ShieldCheck, UserRound } from "lucide-react";
import { LogoFull } from "@/components/Logo";
import { useCRM, type Role } from "@/lib/store";

const roles: { r: Role; icon: typeof ShieldCheck; d: string }[] = [
  { r: "Partner", icon: ShieldCheck, d: "Sees everything, changes reminder timing and reads the activity log." },
  { r: "Advocate", icon: Briefcase, d: "Works on matters, records hearings and changes the assigned advocate." },
  { r: "Clerk", icon: UserRound, d: "Records hearing dates and notes. Cannot change the assigned advocate." },
];

export default function Login() {
  const { signIn } = useCRM();
  const router = useRouter();
  const [role, setRole] = useState<Role>("Partner");

  return (
    <main id="content" className="login-layout min-h-screen lg:grid lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)]">
      <section className="login-visual relative isolate overflow-hidden bg-ink-deep" aria-label="TNR Law Associates team">
        <Image
          src="/indian-legal-team-collaborative-office.png"
          alt="Indian legal professionals reviewing a case together in their office"
          fill
          priority
          sizes="(min-width: 1024px) 52vw, 100vw"
          className="login-photo object-cover"
        />
        <div className="login-photo-shade absolute inset-0" aria-hidden="true" />
        <div className="absolute inset-0 flex flex-col justify-end px-7 pb-8 pt-8 text-white sm:px-10 lg:px-14 lg:pb-14">
          <div className="max-w-lg">
            <h1 className="text-balance text-[clamp(1.75rem,3.1vw,3.35rem)] leading-[1.08] text-white">
              A clearer view of every matter.
            </h1>
            <p className="mt-4 hidden max-w-[33rem] text-base leading-relaxed text-[#f7eae8] sm:block lg:text-lg">
              Every matter, hearing date and reminder for TNR Law Associates in one place.
            </p>
          </div>
        </div>
      </section>

      <section className="login-form-panel flex min-w-0 items-center justify-center bg-paper px-6 py-10 sm:px-10 lg:min-h-screen lg:px-12 lg:py-14 xl:px-20">
        <div className="w-full max-w-[31rem]">
          <div className="login-brand"><LogoFull className="h-auto w-[9.5rem] sm:w-[11rem]" /></div>
          <div className="login-intro mt-7 border-t border-line pt-7 sm:mt-9 sm:pt-9">
            <h2 className="text-[2rem] leading-tight sm:text-[2.35rem]">Sign in to your workspace</h2>
            <p className="mt-3 max-w-[29rem] text-[0.98rem] leading-relaxed text-ink2">
              Choose a role to preview the case manager. This demo does not require a password.
            </p>
          </div>

          <form className="login-form mt-7" onSubmit={(e) => { e.preventDefault(); signIn(role); router.replace("/dashboard"); }}>
            <fieldset>
              <legend className="mb-3 text-sm font-semibold text-ink">Continue as</legend>
              <div className="grid gap-2.5">
                {roles.map((o) => (
                  <label key={o.r} className={`login-role group flex cursor-pointer items-center gap-4 rounded-xl border px-4 py-3.5 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brass ${role === o.r ? "border-ink bg-white" : "border-line bg-white/65 hover:border-[#bca9ae] hover:bg-white"}`}>
                    <input type="radio" name="role" value={o.r} checked={role === o.r} onChange={() => setRole(o.r)} className="sr-only" />
                    <span className={`grid size-10 shrink-0 place-items-center rounded-lg ${role === o.r ? "bg-ink text-white" : "bg-mist text-ink"}`}><o.icon className="size-[1.15rem]" aria-hidden="true" /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-snug">{o.r}</span>
                      <span className="mt-0.5 block text-[0.82rem] leading-[1.35] text-ink2">{o.d}</span>
                    </span>
                    <span className={`grid size-[1.1rem] shrink-0 place-items-center rounded-full border ${role === o.r ? "border-ink" : "border-[#a7949a]"}`} aria-hidden="true">
                      {role === o.r && <span className="size-[0.55rem] rounded-full bg-ink" />}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <button className="mt-5 inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-ink px-5 py-3 font-semibold text-white transition-colors hover:bg-ink-deep" type="submit">
              Open case manager <ArrowRight className="size-[1.1rem]" aria-hidden="true" />
            </button>
          </form>
          <p className="login-footnote mt-6 text-center text-xs text-ink2">TNR Law Associates · Case Manager</p>
        </div>
      </section>
    </main>
  );
}
