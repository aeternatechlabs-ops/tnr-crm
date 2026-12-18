import { Suspense } from "react";
import Shell from "@/components/Shell";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <Suspense fallback={<p className="p-8 text-ink2" role="status">Loading</p>}>
      <Shell><div id="content" tabIndex={-1}>{children}</div></Shell>
    </Suspense>
  );
}
