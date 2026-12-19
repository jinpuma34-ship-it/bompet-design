"use client";

import { useEffect, useState } from "react";
import { T, previewFocus, exceptionScreens, type ExceptionScreen, type PreviewPet, type WebScreen } from "./shared";
import { Wireframes } from "./mobile";
import { WebDashboardWireframe, webPageMeta } from "./web";

export default function WireframeApp() {
  const [tab, setTab] = useState<"wireframe" | "web-wireframe">("wireframe");
  const [previewPets, setPreviewPets] = useState<PreviewPet[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;
    const minimumDisplay = new Promise((resolve) => window.setTimeout(resolve, 700));
    const fontsReady = document.fonts?.ready ?? Promise.resolve();

    Promise.all([minimumDisplay, fontsReady]).then(() => {
      if (isActive) setIsLoading(false);
    });

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <div className="min-h-screen" style={{ background: T.neutral50, fontFamily: "'NanumSquareRound', sans-serif" }}>
      {isLoading && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-white"
          role="status"
          aria-live="polite"
          aria-label="봄펫 디자인 문서를 불러오는 중"
        >
          <div className="flex flex-col items-center">
            <div className="relative h-16 w-16">
              <div className="absolute inset-0 rounded-full border-4" style={{ borderColor: T.blue100 }} />
              <div
                className="absolute inset-0 animate-spin rounded-full border-4 border-transparent motion-reduce:animate-none"
                style={{ borderTopColor: T.blue500, borderRightColor: T.blue500 }}
              />
              <div
                className="absolute inset-[10px] flex items-center justify-center rounded-full text-sm font-black text-on-primary"
                style={{ background: T.blue500, fontFamily: "'TmoneyRoundWind', sans-serif" }}
              >
                B
              </div>
            </div>
            <div className="mt-5 text-sm font-bold" style={{ color: T.neutral900 }}>봄펫 디자인 문서</div>
            <div className="mt-1.5 text-xs" style={{ color: T.neutral500 }}>디자인 문서를 불러오고 있어요</div>
          </div>
        </div>
      )}

      {/* Top nav */}
      <div className="z-20 border-b border-neutral-200 bg-white lg:sticky lg:top-0">
        <div className="flex min-h-14 flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-on-primary text-xs font-black" style={{ background: T.blue500 }}>B</div>
            <span className="text-sm font-bold" style={{ color: T.neutral900 }}>봄펫 디자인 문서</span>
          </div>
          <div role="group" aria-label="디자인 문서 보기" className="flex max-w-full flex-wrap gap-1 rounded-xl p-1" style={{ background: T.neutral100 }}>
            {([
              ["wireframe", "로우파이 와이어프레임 (기본)"],
              ["web-wireframe", "웹용 로우파이 와이어 프레임(개인용)"],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                onClick={() => {
                  if (tab === id) return;
                  setTab(id);
                  window.scrollTo(0, 0);
                }}
                aria-pressed={tab === id}
                className={`min-h-11 rounded-lg px-3 py-1.5 text-sm font-semibold ${previewFocus}`}
                style={{
                  background: tab === id ? T.white : "transparent",
                  color: tab === id ? T.neutral900 : T.neutral700,
                  boxShadow: tab === id ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {tab === "wireframe" && <Wireframes careVariant="checkbox" pets={previewPets} />}
      {tab === "web-wireframe" && (
        <section aria-label="개인용 웹 와이어프레임 전체 화면" className="grid gap-5 py-4">
          {(Object.keys(webPageMeta) as WebScreen[]).filter((page) => !Object.prototype.hasOwnProperty.call(exceptionScreens, page)).map((page) => (
            <WebDashboardWireframe key={page} documentPage={page} pets={previewPets} />
          ))}
          <section aria-labelledby="web-exceptions-heading" className="grid gap-5">
            <h2 id="web-exceptions-heading" className="mx-auto w-full max-w-[1400px] px-3 text-lg font-bold text-gray-800 sm:px-8">예외 및 오류 처리 화면</h2>
            {(Object.keys(exceptionScreens) as ExceptionScreen[]).sort().map((page) => (
              <WebDashboardWireframe key={page} documentPage={page} pets={previewPets} />
            ))}
          </section>
        </section>
      )}
    </div>
  );
}
