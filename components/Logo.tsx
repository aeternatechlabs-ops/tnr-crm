import Image from "next/image";

export function LogoMark({ className = "h-12 w-auto" }: { className?: string }) {
  return <Image src="/tnr-mark.png" alt="" width={372} height={311} className={className} priority />;
}

export function LogoFull({ className = "h-40 w-auto" }: { className?: string }) {
  return <Image src="/tnr-logo.png" alt="TNR Law Associates, Trusted Legal Partners for Life and Business" width={912} height={704} className={className} priority />;
}
