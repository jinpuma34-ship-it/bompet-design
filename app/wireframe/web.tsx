"use client";

import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { MobilePreviewPage, DesktopEmbeddedScreen, WireframeCaption, Btn, Tag, type PreviewPet, examplePets, SchedulePreview, emptyHomeNumber, FirstCareSchedule, SavedCareSchedules, petScheduleExamples, previewFocus, commonScreens, LoginForm, exceptionScreens, addedScreens, ExceptionPreviewPicker, type WebPage, type SharedStep, type WebScreen, WebPetRegistration, WebSecondaryPage } from "./shared";
import { Wireframes } from "./mobile";
export const webNavItems: Array<[WebPage, string]> = [
    ["dashboard", "대시보드"],
    ["schedule", "돌봄 일정"],
    ["journal", "돌봄 일지"],
    ["pets", "반려동물 정보"],
    ["links", "공유 링크"],
];
export const webPageMeta: Record<WebScreen, [string, string, string]> = {
  login: ["A-02", commonScreens["A-02"], "보호자 계정으로 접속합니다."],
  "A-03": ["A-03", commonScreens["A-03"], "보호자 계정을 등록합니다."],
  "A-04": ["A-04", commonScreens["A-04"], "가입 완료를 확인하고 로그인으로 돌아갑니다."],
  "dashboard-empty": [emptyHomeNumber, "보호자 홈 — 첫 돌봄 일정 만들기", "등록된 돌봄 일정이 없는 상태입니다."],
  dashboard: ["B-01", "보호자 홈 — 돌봄 일정 있음", "등록한 돌봄 일정과 공유 현황을 확인합니다."],
  "B-02": ["B-02", commonScreens["B-02"], "돌봄 일정을 만들 반려동물을 선택합니다."],
  "pet-registration": ["B-03", "반려동물 등록 — 사진 추가 전", "아직 사진을 선택하지 않은 등록 화면입니다."],
  "pet-registration-photo": ["B-03A", "반려동물 등록 — 사진 추가 후", "추가한 사진을 원형으로 미리 보고, 사진을 바꿀 수 있습니다."],
  "B-04": ["B-04", commonScreens["B-04"], "돌봄 시작일과 종료일을 선택합니다."],
  "B-05": ["B-05", commonScreens["B-05"], "날짜별 할 일을 확인합니다."],
  "B-06": ["B-06", commonScreens["B-06"], "주의사항과 비상 연락처를 확인합니다."],
  "B-07": ["B-07", commonScreens["B-07"], "입력 내용을 최종 확인합니다."],
  "B-08": ["B-08", commonScreens["B-08"], "생성된 공유 링크를 확인합니다."],
  "B-09": ["B-09", commonScreens["B-09"], "돌봄 일정의 진행 현황을 확인합니다."],
  "B-10": ["B-10", commonScreens["B-10"], "일별 할 일과 돌봄자 메모를 확인합니다."],
  "B-11": ["B-11", commonScreens["B-11"], "모든 돌봄이 끝난 일정을 확인합니다."],
  schedule: ["B-12", commonScreens["B-12"], "반려동물별로 예정·진행·완료 일정을 확인합니다."],
  journal: ["B-13", commonScreens["B-13"], "반려동물별 돌봄 기록을 확인합니다."],
  pets: ["B-14", commonScreens["B-14"], "등록된 반려동물 정보를 확인합니다."],
  links: ["B-15", commonScreens["B-15"], "공유 링크의 상태와 접근 정보를 확인합니다."],
  "C-02": ["C-02", ...exceptionScreens["C-02"]],
  "D-01": ["D-01", ...exceptionScreens["D-01"]],
  "D-02": ["D-02", ...exceptionScreens["D-02"]],
  "D-03": ["D-03", ...exceptionScreens["D-03"]],
  "D-04": ["D-04", ...exceptionScreens["D-04"]],
  "A-05": ["A-05", ...addedScreens["A-05"]],
  "B-16": ["B-16", ...addedScreens["B-16"]],
  "B-17": ["B-17", ...addedScreens["B-17"]],
  "C-01": ["C-01", ...addedScreens["C-01"]],
  "C-A01": ["C-A01", ...addedScreens["C-A01"]],
  "C-A02": ["C-A02", ...addedScreens["C-A02"]],
  "C-A03": ["C-A03", ...addedScreens["C-A03"]],
};

export const webPageByNumber = new Map(Object.entries(webPageMeta).map(([page, [number]]) => [number, page as WebScreen]));
export function isSharedStep(page: WebScreen): page is SharedStep {
  return /^[A-D]-/.test(page);
}

export function WebDashboardWireframe({ pets, onRegister, documentPage }: { pets: PreviewPet[]; onRegister?: (pet: PreviewPet) => void; documentPage?: WebScreen }) {
  const session = useContext(SchedulePreview);
  const [webHistory, setWebHistory] = useState<WebScreen[]>(["login"]);
  const [registeredName, setRegisteredName] = useState("");
  const [registrationFrom, setRegistrationFrom] = useState<"dashboard" | "schedule" | "pets" | "B-02">("pets");
  const [draftPet, setDraftPet] = useState(examplePets[0].id);
  const panel = useRef<HTMLDivElement>(null);
  const activated = useRef(false);
  const webPage = documentPage ?? webHistory[webHistory.length - 1];
  const emptyDashboard = webPage === "dashboard-empty" || (webPage === "dashboard" && session?.schedules.length === 0);
  const caregiverView = webPage.startsWith("C-");
  const [pageNumber, pageTitle, pageDescription] = webPageMeta[emptyDashboard ? "dashboard-empty" : webPage];
  const go = (page: WebScreen) => documentPage ? undefined : () => {
    activated.current = true;
    setWebHistory((current) => {
      if (current[current.length - 1] === page) return current;
      if (page === "login" || page === "dashboard") return [page];
      if (current[current.length - 1] === "C-01" && (page === "C-A01" || page === "C-02")) return [...current.slice(0, -1), page];
      if (page === "C-A01" && current.includes(page)) return current.slice(0, current.lastIndexOf(page) + 1);
      if (current[current.length - 2] === page) return current.slice(0, -1);
      return [...current, page];
    });
  };
  const openWebRegistration = (from: typeof registrationFrom) => documentPage ? undefined : () => {
    setRegisteredName("");
    setRegistrationFrom(from);
    go("pet-registration")?.();
  };
  const navigateShared = documentPage ? undefined : (number: string) => {
    const next = webPageByNumber.get(number);
    if (!next) return;
    if (next === "pet-registration") setRegistrationFrom("B-02");
    go(next)?.();
  };
  const sharedFrame = isSharedStep(webPage) && (
    <DesktopEmbeddedScreen.Provider value={true}>
      <MobilePreviewPage.Provider value={pageNumber}>
        <Wireframes careVariant="checkbox" pets={pets} draftPet={draftPet} onDraftPet={setDraftPet} onNavigate={navigateShared} />
      </MobilePreviewPage.Provider>
    </DesktopEmbeddedScreen.Provider>
  );
  useEffect(() => {
    if (activated.current) panel.current?.querySelector<HTMLElement>("[data-screen-heading]")?.focus();
  }, [webPage]);

  const loginWireframe = (
        <div className="grid min-h-[600px] overflow-hidden rounded-2xl border-2 border-neutral-300 bg-white shadow-sm md:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-between gap-6 bg-neutral-700 p-5 text-white sm:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-base font-black text-neutral-700">B</div>
              <div><div className="text-base font-bold">봄펫</div><div className="text-sm text-neutral-300">보호자 웹</div></div>
            </div>
            <div>
              <div className="text-3xl font-bold leading-tight">소중한 반려동물의<br />돌봄을 한눈에 확인하세요</div>
              <div className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-300">모바일과 같은 계정으로 돌봄 일정, 일지, 반려동물 정보와 공유 링크를 관리할 수 있어요.</div>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {["돌봄 일정", "돌봄 일지", "반려동물 정보", "공유 링크"].map((item) => <div key={item} className="rounded-xl border border-white/20 bg-white/5 p-3 text-sm font-semibold">{item}</div>)}
              </div>
            </div>
            <div className="text-sm text-neutral-600">Bompet · 반려동물 돌봄 정보 서비스</div>
          </div>
          <div className="flex items-center justify-center p-5 sm:p-10">
            <div className="w-full max-w-sm">
              <div className="text-2xl font-bold text-neutral-700">로그인</div>
              <div className="mt-2 text-sm text-neutral-600">봄펫 계정으로 보호자 웹을 시작하세요.</div>
              <div className="mt-8"><LoginForm onLogin={go("dashboard")} onSignUp={go("A-03")} onReset={go("A-05")} /></div>
            </div>
          </div>
        </div>
  );

  return (
      <div ref={panel} className="mx-auto w-full max-w-[1400px] px-3 py-6 text-sm sm:px-8">
      {!documentPage && <div className="mb-6"><ExceptionPreviewPicker onOpen={(page) => go(page)?.()} /></div>}
      {!documentPage && webHistory.length > 1 && <button type="button" onClick={() => setWebHistory((current) => current.slice(0, -1))} className={`mb-3 min-h-11 rounded-lg border border-neutral-300 bg-white px-4 text-sm font-semibold text-neutral-700 ${previewFocus}`}>← 이전 화면</button>}
      <div className="mb-4 grid gap-2">
        <WireframeCaption number={pageNumber} label={pageTitle} device="데스크톱" />
        <p className="text-center text-sm text-neutral-600">{pageDescription}</p>
      </div>

      {webPage === "login" ? loginWireframe : webPage === "A-03" || webPage === "A-04" || webPage === "A-05" ? (
        <div className="overflow-hidden rounded-2xl border-2 border-neutral-300 bg-white shadow-sm">
          {sharedFrame}
        </div>
      ) : (
      <div className="flex min-h-[720px] flex-col overflow-hidden rounded-2xl border-2 border-neutral-300 bg-white shadow-sm md:flex-row">
        <aside className={caregiverView ? "hidden" : "flex shrink-0 flex-col border-b border-neutral-200 bg-neutral-50 p-4 md:w-52 md:border-r md:border-b-0"}>
          <div className="flex items-center gap-2 border-b border-neutral-200 pb-4">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary-6 text-xs font-black text-on-primary">B</div>
            <div>
              <div className="text-sm font-bold text-neutral-700">봄펫</div>
              <div className="text-sm text-neutral-600">보호자 웹</div>
            </div>
          </div>
          <nav aria-label="보호자 웹 메뉴" className="mt-5 flex flex-wrap gap-1 md:flex-col">
            {webNavItems.map(([id, label]) => {
              const current = webPage === id || (id === "dashboard" && emptyDashboard) || (id === "pets" && (webPage === "pet-registration" || webPage === "pet-registration-photo"));
              const style = `rounded-lg px-3 py-2.5 text-left text-sm font-semibold ${current ? "bg-primary-6 text-on-primary" : "text-neutral-700"}`;
              return documentPage
                ? <div key={id} className={style}>{label}</div>
                : <button key={id} type="button" aria-current={current ? "page" : undefined} className={`min-h-11 ${style} ${previewFocus}`} onClick={go(id)}>{label}</button>;
            })}
          </nav>
          <div className="flex-1" />
          <div className="rounded-2xl border border-neutral-200 bg-white p-3">
            <div className="text-sm font-bold text-neutral-600">박지은 보호자</div>
            <div className="mt-1 break-words text-sm text-neutral-600">{session || emptyDashboard ? (pets.length ? `반려동물 ${pets.length}마리 등록됨` : "등록한 반려동물 없음") : "코코와 구피의 보호자"}</div>
            <div className="mt-3"><Btn label="로그아웃" onClick={go("login")} /></div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 bg-white">
          {webPage === "dashboard-empty" || (webPage === "dashboard" && session) ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-4 py-5 sm:px-7">
                <div>
                  <h3 className="text-lg font-bold text-neutral-700">안녕하세요, 지은님</h3>
                  <p className="mt-1 text-sm text-neutral-600">{emptyDashboard ? "첫 돌봄을 준비해 볼까요?" : "등록한 돌봄 일정을 한눈에 확인하세요."}</p>
                </div>
                {!emptyDashboard && <div><Btn label="+ 새 돌봄 일정" filled onClick={go("B-02")} /></div>}
              </div>
              <div className="grid gap-4 p-4 sm:p-7">
                {emptyDashboard ? <FirstCareSchedule pet={session ? pets[0] : undefined} onCreate={go("B-02")} onRegister={openWebRegistration("dashboard")} /> : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-neutral-900">돌봄 일정 {session?.schedules.length ?? 0}건</h3>
                      <div><Btn label="전체 일정 보기" onClick={go("schedule")} /></div>
                    </div>
                    <SavedCareSchedules schedules={session?.schedules ?? []} />
                  </>
                )}
              </div>
            </>
          ) : webPage === "dashboard" ? (
          <>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-4 py-5 sm:px-7">
            <div>
              <div className="text-lg font-bold text-neutral-700">안녕하세요, 지은님</div>
              <div className="mt-1 text-sm text-neutral-600">코코와 구피의 일정과 오늘의 돌봄 현황을 확인해 보세요.</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-500">전체 기간</div>
              <Btn label="+ 새 돌봄 일정" filled onClick={go("B-02")} />
            </div>
          </div>

          <div className="flex flex-col gap-6 p-4 sm:p-7">
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
              {[
                ["진행 중 일정", "1건", "9/24–9/26"],
                ["오늘의 돌봄 기록", "5개", "코코 3 · 구피 2"],
                ["등록 반려동물", `${3 + pets.length}마리`, pets.length ? `최근 등록: ${pets[0].name}` : "코코 · 구피 · 나비"],
                ["활성 공유 링크", "1개", "김민지에게 공유 중"],
              ].map(([label, value, note]) => (
                <div key={label} className="rounded-2xl border border-neutral-200 p-4">
                  <div className="text-sm font-semibold text-neutral-600">{label}</div>
                  <div className="mt-2 text-xl font-bold text-neutral-700">{value}</div>
                  <div className="mt-1 break-words text-sm text-neutral-600">{note}</div>
                </div>
              ))}
            </div>

            <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
              <div className="rounded-2xl border border-neutral-200 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-neutral-700">최근 돌봄 일정</div>
                    <div className="mt-1 text-sm text-neutral-600">날짜와 돌봄자, 반려동물을 함께 확인해요.</div>
                  </div>
                  <div><Btn label="전체 일정 보기" onClick={go("schedule")} /></div>
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  <div className="rounded-2xl border-2 border-primary-6 bg-primary-1 p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-bold text-neutral-700">9월 24일–9월 26일</div>
                        <div className="mt-1 text-sm text-neutral-600">돌봄자 김민지 · 친구에게 맡김</div>
                      </div>
                      <Tag label="진행 중" />
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex gap-2">
                        <div className="rounded-full bg-neutral-100 px-2 py-1 text-xs text-neutral-500">강아지 코코</div>
                        <div className="rounded-full bg-neutral-100 px-2 py-1 text-xs text-neutral-500">물고기 구피</div>
                      </div>
                      <div className="text-sm text-neutral-500">일지 8개</div>
                    </div>
                    <div className="mt-3"><Btn label="진행 현황 보기" onClick={go("B-09")} /></div>
                  </div>
                  <div className="rounded-2xl border border-neutral-200 p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-bold text-neutral-700">8월 10일–8월 12일</div>
                        <div className="mt-1 text-sm text-neutral-600">돌봄자 이도현 · 모르는 사람에게 맡김</div>
                      </div>
                      <Tag label="완료" />
                    </div>
                    <div className="mt-3 flex gap-2">
                      <div className="rounded-full bg-neutral-100 px-2 py-1 text-xs text-neutral-500">강아지 코코</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200 p-5">
                <div className="text-sm font-bold text-neutral-700">일정 상태</div>
                <div className="mt-1 text-sm text-neutral-600">전체 돌봄 일정의 상태를 확인해요.</div>
                <div className="mt-5 flex justify-center">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-[18px] border-neutral-300">
                    <div className="text-center">
                      <div className="text-lg font-bold text-neutral-700">{petScheduleExamples.length}건</div>
                      <div className="text-sm text-neutral-600">전체 일정</div>
                    </div>
                  </div>
                </div>
                <div className="mt-5 flex flex-col gap-2">
                  {["진행 중", "예정", "완료"].map((status) => {
                    const count = petScheduleExamples.filter((item) => item.status === status).length;
                    return <div key={status} className="flex items-center justify-between gap-2 text-sm text-neutral-700"><span>{status}</span><strong>{count}건</strong></div>;
                  })}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-neutral-700">반려동물별 최근 돌봄 일지</div>
                  <div className="mt-1 text-sm text-neutral-600">같은 기간에 맡긴 동물의 기록을 나란히 확인할 수 있어요.</div>
                </div>
                <div><Btn label="전체 일지 보기" onClick={go("journal")} /></div>
              </div>
              <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <div className="rounded-xl bg-neutral-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-neutral-200" />
                    <div>
                      <div className="text-sm font-bold text-neutral-700">코코 · 강아지</div>
                      <div className="text-sm text-neutral-600">9월 25일 돌봄 일지</div>
                    </div>
                    <Tag label="3개 기록" />
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {["아침 사료", "산책 30분", "저녁 사료"].map((item) => (
                      <div key={item} className="rounded-lg border border-neutral-200 bg-white p-2 text-center text-sm text-neutral-500">{item}</div>
                    ))}
                  </div>
                  <div className="mt-3 text-sm text-neutral-500">“오늘 산책할 때 기분이 좋아 보였어요.”</div>
                </div>
                <div className="rounded-xl bg-neutral-50 p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-200 text-xs text-neutral-500">FISH</div>
                    <div>
                      <div className="text-sm font-bold text-neutral-700">구피 · 물고기</div>
                      <div className="text-sm text-neutral-600">9월 25일 돌봄 일지</div>
                    </div>
                    <Tag label="2개 기록" />
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {["오전 먹이", "수온 확인"].map((item) => (
                      <div key={item} className="rounded-lg border border-neutral-200 bg-white p-2 text-center text-sm text-neutral-500">{item}</div>
                    ))}
                  </div>
                  <div className="mt-3 text-sm text-neutral-500">“수온은 25도로 안정적이에요.”</div>
                </div>
              </div>
            </div>
          </div>
          </>
          ) : webPage === "pet-registration-photo" ? (
            <WebPetRegistration showExamplePhoto />
          ) : webPage === "pet-registration" ? (
            <WebPetRegistration onCancel={go(registrationFrom)} onSave={onRegister && !documentPage ? (pet) => {
              onRegister(pet);
              setRegisteredName(pet.name);
              setDraftPet(pet.id);
              go(registrationFrom)?.();
            } : undefined} />
          ) : isSharedStep(webPage) ? (
            sharedFrame
          ) : (
            <WebSecondaryPage page={webPage} key={webPage} pets={pets} registeredName={registeredName} onOpenSchedule={webPage === "schedule" && session && !pets.length ? openWebRegistration("schedule") : go(webPage === "links" ? "B-16" : "B-02")} onOpenProgress={go("B-09")} onOpenRegistration={openWebRegistration("pets")} />
          )}
        </main>
      </div>
      )}
      </div>
  );
}

