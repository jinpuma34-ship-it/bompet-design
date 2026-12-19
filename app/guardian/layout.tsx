import { Suspense } from "react";
import GuardianShell from "./GuardianShell";

export default function GuardianLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto grid min-h-screen w-full max-w-md place-items-center bg-white text-sm text-neutral-600" role="status">
          불러오는 중...
        </div>
      }
    >
      <GuardianShell>{children}</GuardianShell>
    </Suspense>
  );
}
