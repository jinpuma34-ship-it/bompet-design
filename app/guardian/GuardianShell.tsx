"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { logout, useSession } from "@/lib/auth";

const tabs = [
  { href: "/guardian", label: "일정" },
  { href: "/guardian/pets", label: "반려동물" },
];

export default function GuardianShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { ready, user } = useSession();

  // 로그인하지 않았다면 로그인 화면으로 보낸다.
  useEffect(() => {
    if (ready && !user) router.replace("/login");
  }, [ready, user, router]);

  if (!ready || !user) {
    return (
      <div className="mx-auto grid min-h-screen w-full max-w-md place-items-center bg-white text-sm text-neutral-600" role="status">
        불러오는 중...
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-white">
      <header className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
        <div className="text-sm font-bold text-neutral-900" style={{ fontFamily: "'TmoneyRoundWind', sans-serif" }}>
          봄펫
        </div>
        <button
          type="button"
          onClick={() => {
            logout();
            router.replace("/login");
          }}
          className="min-h-11 rounded-lg px-3 text-sm font-semibold text-neutral-700 hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-primary-8"
        >
          로그아웃
        </button>
      </header>

      <main className="flex flex-1 flex-col px-4 py-4 pb-24">{children}</main>

      <nav aria-label="보호자 메뉴" className="fixed inset-x-0 bottom-0 mx-auto grid w-full max-w-md grid-cols-2 border-t border-neutral-200 bg-white">
        {tabs.map(({ href, label }) => {
          const active = href === "/guardian" ? pathname === "/guardian" || pathname.startsWith("/guardian/schedules") : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`grid min-h-14 place-items-center text-sm font-bold ${active ? "text-primary-8" : "text-neutral-600"}`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
