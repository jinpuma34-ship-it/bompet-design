"use client";

import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
/* ─── Design tokens ─────────────────────────────────────────── */
export const primaryScale = [
  "#EFF8FF",
  "#D9EFFF",
  "#B0DDFC",
  "#7CC5F4",
  "#43A7E6",
  "#0C83D1",
  "#086EAF",
  "#07598F",
  "#084571",
  "#08334F",
];

export const neutralScale = [
  "#E9EEF2",
  "#DDE5EA",
  "#CBD6DE",
  "#BBCAD5",
  "#8FA2B0",
  "#6B8191",
  "#4A6374",
  "#354D5E",
  "#1F3441",
  "#0B1820",
];

export const T = {
  blue500: primaryScale[5],
  blue700: primaryScale[7],
  blue900: primaryScale[9],
  blue50: primaryScale[0],
  blue100: primaryScale[1],
  blue200: primaryScale[2],
  accent: primaryScale[6],
  accentLight: primaryScale[0],
  onPrimary: "#061018",
  neutral900: "#0B1820",
  neutral800: neutralScale[8],
  neutral700: "#354D5E",
  neutral600: "#4A6374",
  neutral500: "#6B8191",
  neutral400: "#8FA2B0",
  neutral300: "#BBCAD5",
  neutral200: "#CBD6DE",
  neutral100: "#DDE5EA",
  neutral50: "#E9EEF2",
  white: "#FFFFFF",
};

/* ─── Wireframe components (preserved) ──────────────────────── */
export const MobilePreviewPage = createContext<string | null>(null);
export const MobileFrameScreen = createContext<string | null>(null);
export const MobilePreviewBack = createContext<(() => void) | null>(null);
export const mobileBackScreens = new Set([
  "A-03", "A-05",
  "B-02", "B-03", "B-03A", "B-04", "B-05", "B-06", "B-07", "B-09", "B-10",
  "B-12", "B-13", "B-14", "B-15", "B-16", "B-17",
  "C-02", "C-A02", "C-A03", "C-B02", "C-B03",
  "D-01", "D-02", "D-03", "D-04",
]);

export const DesktopEmbeddedScreen = createContext(false);
export const CorporatePreview = createContext(false);

/* ─── Bompet logo (layers and positions follow the style guide, 512px frame) ─── */
const logoLayers = {
  default: [
    { file: "729896f03620d6f8.svg", x: 256.01, y: 52, width: 286.011 },
    { file: "4363b42bef12193d.svg", x: 258.6, y: 407, width: 281.318 },
  ],
  splash: [
    { file: "8eb3583e83bac536.svg", x: 253.71, y: 129.8432, width: 14.0191 },
    { file: "84e1a44021729e73.svg", x: 224.27, y: 248.1664, width: 15.8884 },
    { file: "c95f0485695ec0db.svg", x: 328.94, y: 303.5648, width: 15.421 },
    { file: "b715bddb52fe307b.svg", x: 255.58, y: 52, width: 355.15 },
  ],
} as const;

export function Logo({ variant = "default", size = 96, className = "" }: { variant?: "default" | "splash"; size?: number; className?: string }) {
  const pct = (px: number) => `${px / 512 * 100}%`;
  return (
    <div role="img" aria-label="봄펫" className={`relative aspect-square shrink-0 overflow-hidden ${className}`} style={{ width: size }}>
      {logoLayers[variant].map(({ file, x, y, width }) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={file} src={`/assets/${file}`} alt="" className="absolute h-auto -translate-x-1/2" style={{ left: pct(x), top: pct(y), width: pct(width) }} />
      ))}
    </div>
  );
}

export function WireframeCaption({ number, label, device }: { number: string; label: string; device: string }) {
  return (
    <div className="grid justify-items-center gap-2 text-center">
      <div className="font-mono text-xs uppercase tracking-widest text-neutral-600">{number} · {device}</div>
      <h2 tabIndex={-1} data-screen-heading className="scroll-mt-32 text-sm font-semibold text-neutral-700">{label}</h2>
    </div>
  );
}

export function Screen({ label, number, children }: { label: string; number: string; children: React.ReactNode }) {
  const page = useContext(MobilePreviewPage);
  const embedded = useContext(DesktopEmbeddedScreen);
  if (page && page !== number) return null;
  if (embedded) return <section className="relative mx-auto flex min-h-96 max-w-3xl flex-col p-4 text-sm sm:p-7">{children}</section>;
  // Representative iPhone (390×844) and Galaxy (360×800) logical viewports
  // average to 375×822. Use that ratio only as a floor so long screens can grow.
  return (
    <div className={`@container flex w-full min-w-0 flex-col items-center gap-2 ${page ? "max-w-[360px]" : "max-w-[280px]"}`}>
      <WireframeCaption number={number} label={label} device="모바일" />
      <div className="relative flex min-h-[219.2cqw] w-full flex-col overflow-hidden rounded-2xl border-2 border-neutral-300 bg-white text-sm shadow-sm">
        <MobileFrameScreen.Provider value={number}>{children}</MobileFrameScreen.Provider>
      </div>
    </div>
  );
}

export function PhoneBar() {
  if (useContext(DesktopEmbeddedScreen)) return null;
  return (
    <div className="flex justify-between items-center px-4 py-2 shrink-0">
      <div className="text-xs text-neutral-600">9:41</div>
      <div className="flex gap-1 items-center">
        <div className="w-3 h-1.5 border border-neutral-300 rounded-sm"><div className="w-2 h-full bg-neutral-300 rounded-sm"></div></div>
      </div>
    </div>
  );
}

export function Bar({ title, mobileOnly = false }: { title: string; mobileOnly?: boolean }) {
  const screen = useContext(MobileFrameScreen);
  const previewPage = useContext(MobilePreviewPage);
  const onBack = useContext(MobilePreviewBack);
  if (mobileOnly && !screen) return null;
  const showBack = Boolean(screen && (mobileBackScreens.has(screen) || (screen === "C-A01" && onBack)) && (!previewPage || onBack));
  const backIcon = (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5">
      <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.42-1.41L7.83 13H20v-2Z" />
    </svg>
  );
  return (
    <div className={`flex shrink-0 items-center border-b border-neutral-100 ${showBack ? "min-h-11 gap-1 px-1" : "px-4 py-2"}`}>
      {showBack && (onBack ? (
        <button type="button" aria-label="뒤로 가기" onClick={onBack} className={`grid size-11 shrink-0 place-items-center rounded-lg text-neutral-700 hover:bg-neutral-100 ${previewFocus}`}>{backIcon}</button>
      ) : <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center text-neutral-700">{backIcon}</span>)}
      <div className="text-sm font-bold text-neutral-700">{title}</div>
    </div>
  );
}

export function Placeholder({ h = "h-8", className = "" }: { h?: string; className?: string }) {
  return <div className={`bg-neutral-100 rounded ${h} ${className}`} />;
}

export function Btn({ label, filled = false, onClick }: { label: string; filled?: boolean; onClick?: () => void }) {
  const base = filled ? "bg-primary-6 text-on-primary" : "border-2 border-primary-6 text-primary-8 bg-transparent";
  const colors = onClick && filled ? `${base} hover:bg-primary-8 hover:text-white active:bg-primary-9 active:text-white` : onClick ? `${base} hover:bg-primary-1 active:bg-primary-2` : base;
  if (onClick) {
    return <button type="button" onClick={onClick} className={`min-h-11 w-full rounded-xl px-3 py-2 text-sm font-bold ${colors} ${previewFocus}`}>{label}</button>;
  }
  return (
    <div className={`rounded-xl px-3 py-2 text-center text-sm font-bold ${colors}`}>{label}</div>
  );
}

export function AccountTextAction({ label, onClick }: { label: string; onClick?: () => void }) {
  const classes = "inline-flex min-h-11 items-center px-2 text-sm text-neutral-700 underline underline-offset-4";
  return onClick
    ? <button type="button" onClick={onClick} className={`${classes} hover:text-neutral-900 ${previewFocus}`}>{label}</button>
    : <span className={classes}>{label}</span>;
}

export function CareLinkActions({ link, onOpenCare }: { link: string; onOpenCare?: () => void }) {
  const [feedback, setFeedback] = useState("");
  const interactive = Boolean(onOpenCare);
  return (
    <div className="grid w-full gap-3">
      <div className="flex min-w-0 items-center rounded-lg border border-neutral-200 bg-neutral-50 pl-3 text-neutral-700">
        <span className="min-w-0 flex-1 break-all py-2 text-xs">{link}</span>
        <button type="button" disabled={!interactive} aria-label="링크 복사" title="링크 복사" className={`grid size-11 shrink-0 place-items-center rounded-lg enabled:hover:bg-neutral-100 ${previewFocus}`} onClick={async () => {
          try {
            await navigator.clipboard.writeText(link);
            setFeedback("예시 링크를 복사했어요.");
          } catch {
            setFeedback("자동 복사를 할 수 없어요. 위의 주소를 선택해 복사하세요.");
          }
        }}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-5">
            <rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
          </svg>
        </button>
      </div>
      <Btn label="돌봄자 화면 열기" filled onClick={onOpenCare} />
      <div className="grid grid-cols-2 gap-2">
        <Btn label="카카오톡 공유" onClick={interactive ? () => setFeedback("카카오톡 메시지는 미리보기에서 전송되지 않아요.") : undefined} />
        <Btn label="문자로 공유" onClick={interactive ? () => setFeedback("문자 메시지는 미리보기에서 전송되지 않아요.") : undefined} />
      </div>
      {interactive && <p role="status" className="text-sm text-neutral-700 empty:hidden">{feedback}</p>}
    </div>
  );
}

export function Tag({ label }: { label: string }) {
  const corporate = useContext(CorporatePreview);
  return <div className={`rounded bg-primary-1 px-2 py-0.5 ${corporate ? "text-[9px] text-primary-8" : "w-fit max-w-full shrink-0 text-xs font-semibold text-primary-8"}`}>{label}</div>;
}

export function Row({ label, value }: { label: string; value?: string }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] gap-2 border-b border-neutral-100 py-1.5 last:border-0">
      <span className="text-sm text-neutral-600">{label}</span>
      <span className="text-right text-sm break-words text-neutral-700">{value || "—"}</span>
    </div>
  );
}

export function CheckItem({ label, done = false, time, photoAttach = false }: { label: string; done?: boolean; time?: string; photoAttach?: boolean }) {
  return (
    <div className="flex items-center gap-2 py-1">
      <div className={`w-3.5 h-3.5 rounded border ${done ? "bg-primary-6 border-primary-6" : "border-neutral-300"} shrink-0 flex items-center justify-center`}>
        {done && <svg width="8" height="6" viewBox="0 0 8 6" fill="none"><path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.2" strokeLinecap="round"/></svg>}
      </div>
      <span className={`min-w-0 flex-1 break-words text-sm text-neutral-600 ${done ? "line-through" : ""}`}>{label}</span>
      {time && <span className="shrink-0 text-xs text-neutral-600">{time}</span>}
      {photoAttach && (
        <div className="flex shrink-0 items-center gap-1 rounded border border-neutral-200 px-1.5 py-0.5 text-xs text-neutral-600">
          <svg width="8" height="7" viewBox="0 0 8 7" fill="none" aria-hidden="true">
            <path d="M1 2.2H2L2.6 1H5.4L6 2.2H7V6H1V2.2Z" stroke="currentColor" strokeWidth="0.8" strokeLinejoin="round" />
            <circle cx="4" cy="4" r="1.1" stroke="currentColor" strokeWidth="0.8" />
          </svg>
          사진
        </div>
      )}
    </div>
  );
}

export function CareTask({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-1 border-b border-neutral-100 last:border-0 py-1">
      <span className="min-w-0 flex-1 break-words text-sm text-neutral-600">{label}</span>
      <div className="rounded border border-neutral-200 px-1.5 py-0.5 text-sm text-neutral-600">시간 입력</div>
      <div className="rounded border border-neutral-200 px-1.5 py-0.5 text-sm text-neutral-600">삭제</div>
    </div>
  );
}

export function PlainCareItem({ label }: { label: string }) {
  return (
    <div className="flex items-start gap-2 border-b border-neutral-100 py-1.5 last:border-0">
      <div className="mt-1 h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
      <span className="text-sm text-neutral-600">{label}</span>
    </div>
  );
}

export function UrgentCareCallout() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <div className="grid gap-2 pt-1">
      <p className="text-sm text-neutral-600">긴급한 경우 보호자에게 전화해 주세요.</p>
      <button type="button" onClick={() => setShowPreview((visible) => !visible)} aria-expanded={showPreview} aria-controls="care-call-preview" className={`flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-2 py-2 text-sm font-semibold text-neutral-700 ${previewFocus}`}>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
          <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-1.5 2.5a12 12 0 0 1-7-7L10 8 8 3Z" />
        </svg>
        보호자에게 전화 걸기
      </button>
      <div id="care-call-preview" role="status" className="text-sm text-neutral-600 empty:hidden">
        {showPreview && "실제 서비스에서는 보호자 번호로 전화 앱이 열립니다. 미리보기에서는 전화가 걸리지 않아요."}
      </div>
    </div>
  );
}

export function CareContactFields() {
  return (
    <>
      <SectionLabel label="문의사항" />
      <div className="min-h-10 rounded-lg border border-neutral-200 bg-neutral-50 p-2 text-sm text-neutral-600">
        문의 사항이 있다면 적어주세요
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-2 text-sm">
        <span className="text-neutral-600">보호자 전화번호</span>
        <span className="font-semibold text-neutral-600">010-1234-5678</span>
      </div>
    </>
  );
}

export function SectionLabel({ label }: { label: string }) {
  return <div className="text-sm font-bold text-neutral-600 uppercase tracking-wider mt-2 mb-1">{label}</div>;
}

export function ScheduleSteps({ current }: { current: number }) {
  return <ol className="mb-1 grid grid-cols-4 gap-1 text-center text-xs font-semibold">
    {["기간", "할 일", "주의사항", "확인"].map((label, index) => (
      <li key={label} aria-current={index === current ? "step" : undefined} className={`rounded py-1 ${index === current ? "bg-primary-6 text-on-primary" : "bg-neutral-100 text-neutral-700"}`}>{label}</li>
    ))}
  </ol>;
}

export function CareDateChips() {
  return <div className="flex flex-wrap gap-1 text-xs font-semibold">
    {["9/24(화)", "9/25(수)", "9/26(목)"].map((date, index) => (
      <span key={date} className={`rounded-lg px-2 py-1 ${index === 0 ? "bg-primary-6 text-on-primary" : "bg-neutral-100 text-neutral-700"}`}>{date}</span>
    ))}
  </div>;
}

export function SectionGroup({ title, children }: { title: string; children: React.ReactNode }) {
  if (useContext(MobilePreviewPage)) return <>{children}</>;
  return (
    <div className="mb-16">
      <div className="flex items-center gap-3 mb-6">
        <div className="text-sm font-bold text-neutral-700">{title}</div>
        <div className="flex-1 h-px bg-neutral-200" />
      </div>
      <div className="flex flex-wrap gap-8">{children}</div>
    </div>
  );
}

/* ─── Wireframe page (preserved from before) ─────────────────── */
export type PreviewPet = { id: string; name: string; kind: string; breed: string; age: string; notes: string; photo?: File };
export type PreviewSchedule = { id: number; pet: string; petProfile?: PreviewPet; start: string; end: string; tasks: string[]; notes: string };
export const examplePets: PreviewPet[] = [
  { id: "example-coco", name: "코코", kind: "강아지", breed: "말티즈", age: "5살", notes: "" },
  { id: "example-guppy", name: "구피", kind: "물고기", breed: "구피", age: "1살", notes: "" },
  { id: "example-nabi", name: "나비", kind: "고양이", breed: "코리안숏헤어", age: "3살", notes: "" },
];

export const examplePetPhoto = "/assets/bompet-demo-profile.webp";

export function PetAvatar({ photo, name, large = false, showExample = false }: { photo?: File; name?: string; large?: boolean; showExample?: boolean }) {
  const [url, setUrl] = useState<string | null>(null);
  const [exampleFailed, setExampleFailed] = useState(false);
  useEffect(() => {
    if (!photo) { setUrl(null); return; }
    const nextUrl = URL.createObjectURL(photo);
    setUrl(nextUrl);
    return () => URL.revokeObjectURL(nextUrl);
  }, [photo]);
  const src = photo ? url : showExample && !exampleFailed ? examplePetPhoto : null;

  return (
    <span className={`grid shrink-0 place-items-center overflow-hidden rounded-full border border-neutral-300 bg-neutral-100 text-neutral-600 ${large ? "size-16" : "size-10"}`}>
      {src ? <img src={src} alt={name ? `${name} 프로필 사진` : "선택한 반려동물 사진"} className="size-full object-cover" onError={() => photo ? setUrl(null) : setExampleFailed(true)} /> : (
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-5">
          <rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="9" r="1.5" /><path d="m3 17 4-4 3 3 5-6 6 7" />
        </svg>
      )}
    </span>
  );
}

export function PetProfileLine({ pet }: { pet: PreviewPet }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5 text-sm">
      <PetAvatar photo={pet.photo} name={pet.name} />
      <span className="min-w-0 break-words">
        <strong className="block text-neutral-900">{pet.name}</strong>
        <span className="block text-neutral-600">{pet.kind} · {pet.breed} · {pet.age}</span>
      </span>
    </span>
  );
}
export type PreviewCareReport = { scheduleId: number; pet: string; date: string; memo: string };
export const SchedulePreview = createContext<{
  schedules: PreviewSchedule[];
  save: (draft: Omit<PreviewSchedule, "id">) => PreviewSchedule;
  reports: PreviewCareReport[];
  report: (entry: PreviewCareReport) => void;
} | null>(null);
export const emptyHomeNumber = "B-01A";
export const schedulePeriod = ({ start, end }: Pick<PreviewSchedule, "start" | "end">) => `${start} ~ ${end}`;

export function previewDateAfter(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function FirstCareSchedule({ pet, onCreate, onRegister }: { pet?: PreviewPet; onCreate?: () => void; onRegister?: () => void }) {
  return (
    <section className="grid min-h-64 content-center justify-items-center gap-3 rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-5 text-center">
      <div className="grid size-12 place-items-center rounded-2xl border border-neutral-200 bg-white text-neutral-700">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-6">
          <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18m-9 3v5m-2.5-2.5h5" />
        </svg>
      </div>
      <h3 className="text-base font-bold text-neutral-900">{pet ? "아직 돌봄 일정이 없어요" : "봄펫이 처음이신가요?"}</h3>
      <p className="max-w-xs text-sm text-neutral-600">{pet ? `${pet.name}의 첫 돌봄 일정을 만들어보세요.` : "반려동물을 먼저 등록해보세요!"}</p>
      <div className="mt-1 w-full max-w-xs">
        <Btn label={pet ? "첫 돌봄 일정 만들기" : "반려동물 추가"} filled onClick={pet ? onCreate : onRegister} />
      </div>
    </section>
  );
}

export function SavedCareSchedules({ schedules }: { schedules: PreviewSchedule[] }) {
  return (
    <ul className="grid gap-2">
      {schedules.map((schedule) => (
        <li key={schedule.id} className="rounded-2xl border border-neutral-200 bg-white p-3 text-sm text-neutral-700">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <strong className="min-w-0 break-words">{schedule.pet} 돌봄</strong>
            <Tag label="등록 완료" />
          </div>
          <p className="mt-2">{schedulePeriod(schedule)}</p>
          <p className="mt-1 text-neutral-600">하루 할 일 {schedule.tasks.length}개 · 공유 링크 생성됨</p>
        </li>
      ))}
    </ul>
  );
}

export const petScheduleExamples = [
  { period: "9/24–9/26", pets: ["코코", "구피"], status: "진행 중", carer: "김민지" },
  { period: "10/02–10/04", pets: ["나비"], status: "예정", carer: "미정" },
  { period: "8/10–8/12", pets: ["코코"], status: "완료", carer: "이도현" },
];

export const previewFocus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-8";

export const commonScreens = {
  "A-02": "로그인", "A-03": "회원가입", "A-04": "회원가입 성공 모달",
  "B-01": "보호자 홈", "B-02": "반려동물 선택", "B-03": "반려동물 등록",
  "B-04": "돌봄 일정 — 기간", "B-05": "돌봄 일정 — 할 일", "B-06": "돌봄 일정 — 주의사항",
  "B-07": "돌봄 일정 — 확인", "B-08": "공유 링크 생성 완료", "B-09": "진행 현황 확인",
  "B-10": "일별 상세 현황", "B-11": "모두 완료 — 종료", "B-12": "돌봄 일정",
  "B-13": "돌봄 일지", "B-14": "반려동물 정보", "B-15": "공유 링크",
} as const;

export const guardianSections = [
  ["B-12", "일정"], ["B-13", "일지"], ["B-14", "반려동물"], ["B-15", "공유"],
] as const;

export const previewLoginAccount = { identifier: "demo@example.com", password: "bompet123" };
export const loginMismatchMessage = "아이디 또는 비밀번호가 올바르지 않습니다. 입력한 정보를 다시 확인해주세요";
export const loginFailureLimit = 10;
export const loginCooldownSeconds = 30;

export function LoginForm({ onLogin, onSignUp, onReset }: { onLogin?: () => void; onSignUp?: () => void; onReset?: () => void }) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [failures, setFailures] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [retryAt, setRetryAt] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const passwordField = useRef<HTMLInputElement>(null);
  const recoveryDialog = useRef<HTMLDialogElement>(null);
  const errorId = useId();
  const dialogTitleId = useId();
  const dialogDescriptionId = useId();
  const isLocked = retryAt !== null;
  const showError = !onLogin || hasError;

  useEffect(() => {
    if (retryAt === null) return;
    const clock = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((retryAt - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (!remaining) {
        setRetryAt(null);
        setFailures(0);
      }
    }, 250);
    return () => window.clearInterval(clock);
  }, [retryAt]);

  return (
    <>
      <form className="grid gap-3 text-sm text-neutral-700" onSubmit={(event) => {
        event.preventDefault();
        if (!onLogin || isLocked) return;
        if (identifier.trim().toLowerCase() === previewLoginAccount.identifier && password === previewLoginAccount.password) {
          onLogin();
          return;
        }
        const nextFailures = failures + 1;
        setFailures(nextFailures);
        setHasError(true);
        if (nextFailures === loginFailureLimit) {
          setSecondsLeft(loginCooldownSeconds);
          setRetryAt(Date.now() + loginCooldownSeconds * 1000);
          recoveryDialog.current?.showModal();
        } else {
          passwordField.current?.focus();
        }
      }}>
        {onLogin && <div className="flex flex-wrap items-center justify-between gap-x-2 rounded-lg bg-neutral-50 px-3 py-1">
          <span>실제 계정 정보는 입력하지 마세요.</span>
          <AccountTextAction label="예시 계정 입력" onClick={() => {
            setIdentifier(previewLoginAccount.identifier);
            setPassword(previewLoginAccount.password);
            setHasError(false);
          }} />
        </div>}
        <label className="grid gap-1 font-semibold">
          이메일
          <input className={previewInput} type="text" inputMode="email" autoCapitalize="none" autoComplete="off" required disabled={!onLogin} placeholder="이메일을 입력해 주세요." value={identifier} onChange={(event) => { setIdentifier(event.target.value); setHasError(false); }} />
        </label>
        <div className="grid gap-1">
          <label className="grid gap-1 font-semibold">
            비밀번호
            <input ref={passwordField} className={`${previewInput} ${showError ? "border-red-700" : ""}`} type="password" autoComplete="off" required disabled={!onLogin} placeholder="비밀번호를 입력해 주세요." value={password} onChange={(event) => { setPassword(event.target.value); setHasError(false); }} aria-invalid={showError || undefined} aria-describedby={showError ? errorId : undefined} />
          </label>
          {showError && <p id={errorId} role={onLogin ? "alert" : undefined} className="text-sm text-red-800">{loginMismatchMessage}</p>}
          <div className="text-right"><AccountTextAction label="비밀번호 찾기" onClick={onReset} /></div>
        </div>
        {isLocked && <p className="text-sm text-neutral-700">로그인은 {secondsLeft}초 후에 다시 시도할 수 있어요.</p>}
        {onLogin ? <button type="submit" aria-disabled={isLocked} className={`min-h-11 rounded-xl bg-primary-6 hover:bg-primary-8 hover:text-white active:bg-primary-9 active:text-white px-3 py-2 text-sm font-semibold text-on-primary aria-disabled:bg-neutral-100 aria-disabled:text-neutral-500 ${previewFocus}`}>로그인</button> : <Btn label="로그인" filled />}
        <div className="flex items-center gap-3 text-sm text-neutral-600">
          <span className="h-px flex-1 bg-neutral-200" />
          또는
          <span className="h-px flex-1 bg-neutral-200" />
        </div>
        <Btn label="카카오로 시작하기" />
        <div className="flex flex-wrap items-center justify-center text-center text-sm text-neutral-600">
          <span>계정이 없으신가요?</span>
          <AccountTextAction label="회원가입" onClick={onSignUp} />
        </div>
      </form>
      {onLogin && (
        <dialog
          ref={recoveryDialog}
          aria-labelledby={dialogTitleId}
          aria-describedby={dialogDescriptionId}
          onClose={() => passwordField.current?.focus()}
          className="fixed inset-0 m-auto w-[calc(100%_-_2rem)] max-w-sm rounded-2xl border border-neutral-200 bg-white p-5 text-sm text-neutral-700 shadow-xl backdrop:bg-black/40"
        >
          <h3 id={dialogTitleId} className="text-lg font-bold text-neutral-900">로그인에 여러 번 실패했어요</h3>
          <p id={dialogDescriptionId} className="mt-2 leading-relaxed">혹시 비밀번호를 잊으셨나요? 비밀번호를 재설정할 수 있어요.</p>
          <p className="mt-2">{isLocked ? `로그인은 ${secondsLeft}초 후에 다시 시도할 수 있어요.` : "이제 다시 로그인할 수 있어요."}</p>
          <div className="mt-5 grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-2">
            <Btn label="비밀번호 찾기" filled onClick={onReset} />
            <Btn label="닫기" onClick={() => recoveryDialog.current?.close()} />
          </div>
        </dialog>
      )}
    </>
  );
}

export function PetScheduleFilter({ pets, selected, onChange }: { pets: PreviewPet[]; selected: string; onChange: (value: string) => void }) {
  return (
    <label className="grid gap-1 text-sm font-semibold text-neutral-700">
      등록된 반려동물
      <select className={`min-h-11 w-full rounded-lg border border-neutral-400 bg-white px-2 text-sm ${previewFocus}`} value={selected} onChange={(event) => onChange(event.target.value)}>
        <option value="">전체 반려동물</option>
        {["코코", "구피", "나비"].map((name) => <option key={name} value={name}>{name}</option>)}
        {pets.map((pet) => <option key={pet.id} value={pet.id}>{pet.name} · {pet.kind}</option>)}
      </select>
    </label>
  );
}

export function MobilePetSchedules({ pets, onCreate, onProgress }: { pets: PreviewPet[]; onCreate?: () => void; onProgress?: () => void }) {
  const [selected, setSelected] = useState("");
  const session = useContext(SchedulePreview);
  const saved = session?.schedules.filter((item) => !selected || (selected.startsWith("pet-") ? item.petProfile?.id === selected : item.pet === selected));
  const schedules = petScheduleExamples.filter((item) => !selected || item.pets.includes(selected));

  return (
    <Screen label={commonScreens["B-12"]} number="B-12">
      <PhoneBar /><Bar title={commonScreens["B-12"]} />
      <div id="mobile-pet-schedules" tabIndex={-1} className="flex flex-1 scroll-mt-24 flex-col gap-3 px-4 py-3">
        <Btn label="+ 새 돌봄 일정" filled onClick={onCreate} />
        <PetScheduleFilter pets={pets} selected={selected} onChange={setSelected} />
        <p role="status" className="text-sm text-neutral-600">{(saved ?? schedules).length ? `돌봄 일정 ${(saved ?? schedules).length}건` : "아직 등록된 돌봄 일정이 없어요."}</p>
        {saved ? <SavedCareSchedules schedules={saved} /> : schedules.map((item) => (
          <details key={item.period} className="rounded-lg border border-neutral-300 bg-neutral-50 px-2">
            <summary className={`min-h-11 cursor-pointer rounded py-2 text-sm font-semibold text-neutral-900 ${previewFocus}`}>
              {item.period} · {item.status}
            </summary>
            <div className="pb-3 text-sm text-neutral-700">
              <div>반려동물: {item.pets.join(" · ")}</div>
              <div>돌봄자: {item.carer}</div>
              {item.status === "진행 중" && <div className="mt-2"><Btn label="진행 현황 보기" onClick={onProgress} /></div>}
            </div>
          </details>
        ))}
      </div>
    </Screen>
  );
}

export const exceptionScreens = {
  "D-01": ["필드별 유효성 오류", "돌봄 일정을 작성할 때 수정이 필요한 입력 항목을 표시합니다."],
  "D-02": ["예정 시간 초과 알림", "돌봄 예정 시간이 지나도 남아 있는 항목을 안내합니다."],
  "D-03": ["저장 실패 오류", "일정을 저장하지 못했을 때 다시 시도할 수 있도록 안내합니다."],
  "D-04": ["주요 오류 상태 모음", "입력, 로그인, 권한, 네트워크 오류를 처리하는 기준을 정리합니다."],
  "C-02": ["오류 — 잘못된 링크", "잘못되거나 만료된 돌봄 공유 링크로 접속했을 때 안내합니다."],
} as const;
export type ExceptionScreen = keyof typeof exceptionScreens;

export const addedScreens = {
  "A-05": ["비밀번호 찾기", "가입 이메일을 입력하고 재설정 안내 예시를 확인합니다."],
  "B-16": ["공유할 일정 선택", "기존 돌봄 일정을 선택해 공유 링크를 확인합니다."],
  "B-17": ["임시 저장한 일정", "예시 초안을 이어서 확인합니다."],
  "C-01": ["링크 접속 — 로딩", "비회원 돌봄자 링크에 접속합니다."],
  "C-A01": ["일정 확인 화면", "돌봄자가 날짜별 할 일을 확인합니다."],
  "C-A02": ["완료 체크", "오늘의 돌봄 내용을 확인하고 메모를 남깁니다."],
  "C-A03": ["돌봄 완료 — 돌봄자", "완료 내역과 다음 일정을 확인합니다."],
} as const;
export type AddedScreen = keyof typeof addedScreens;
export const previewInput = `min-h-11 w-full min-w-0 rounded-xl border-2 border-neutral-200 bg-white px-3 py-1.5 text-sm leading-5 font-normal text-neutral-900 placeholder:text-neutral-600 ${previewFocus} focus-visible:border-primary-6`;
export const exampleCareTasks = ["아침 사료 급여 (200g)", "저녁 사료 급여", "산책 30분", "심장사상충약 투약"];

export function PasswordResetPreview({ onBack }: { onBack?: () => void }) {
  const [confirmed, setConfirmed] = useState(false);
  return (
    <form className="grid max-w-sm gap-3 p-4 text-sm text-neutral-700" onSubmit={(event) => { event.preventDefault(); setConfirmed(true); }}>
      <p>가입한 이메일로 비밀번호 재설정 안내를 받는 흐름입니다. 실제 이메일은 전송되지 않습니다.</p>
      {confirmed ? <p role="status" className="rounded-lg bg-neutral-100 p-3">재설정 안내 요청을 확인했습니다. 실제 메일은 발송되지 않았습니다.</p> : (
        <>
          <label className="grid gap-1 font-semibold">가입 이메일<input className={previewInput} type="email" required disabled={!onBack} placeholder="pet@example.com" /></label>
          {onBack ? <button type="submit" className={`min-h-11 rounded-xl bg-primary-6 hover:bg-primary-8 hover:text-white active:bg-primary-9 active:text-white px-3 font-bold text-on-primary ${previewFocus}`}>재설정 안내 요청</button> : <Btn label="재설정 안내 요청" filled />}
        </>
      )}
      <Btn label="로그인으로 돌아가기" onClick={onBack} />
    </form>
  );
}

export function ExceptionPreviewPicker({ onOpen }: { onOpen: (page: ExceptionScreen) => void }) {
  return (
    <label className="mx-auto grid w-full max-w-xs gap-1 text-sm font-semibold text-neutral-700">
      예외 상황 미리보기
      <select value="" onChange={(event) => {
        const page = event.target.value;
        if (Object.prototype.hasOwnProperty.call(exceptionScreens, page)) onOpen(page as ExceptionScreen);
      }} className={`min-h-11 min-w-0 rounded-lg border border-neutral-400 bg-white px-2 ${previewFocus}`}>
        <option value="" disabled>확인할 예외 상황 선택</option>
        {(Object.keys(exceptionScreens) as ExceptionScreen[]).map((page) => (
          <option key={page} value={page}>{page} · {exceptionScreens[page][0]}</option>
        ))}
      </select>
    </label>
  );
}


export type WebPage = "dashboard" | "schedule" | "journal" | "pets" | "links" | "pet-registration";
export type SharedStep = "A-03" | "A-04" | "B-02" | "B-04" | "B-05" | "B-06" | "B-07" | "B-08" | "B-09" | "B-10" | "B-11" | ExceptionScreen | AddedScreen;
export type WebScreen = WebPage | "dashboard-empty" | "pet-registration-photo" | "login" | SharedStep;


export function WebPetRegistration({ onSave, onCancel, compact = false, showExamplePhoto = false }: { onSave?: (pet: PreviewPet) => void; onCancel?: () => void; compact?: boolean; showExamplePhoto?: boolean }) {
  const [photo, setPhoto] = useState<File>();
  const [photoError, setPhotoError] = useState("");
  const photoInput = useRef<HTMLInputElement>(null);
  const photoAction = useRef<HTMLButtonElement>(null);
  const restorePhotoFocus = useRef(false);
  const photoHelpId = useId();
  const fullRow = compact ? "" : "sm:col-span-2";
  const hasPhoto = Boolean(photo || showExamplePhoto);

  useEffect(() => {
    if (!restorePhotoFocus.current) return;
    restorePhotoFocus.current = false;
    photoAction.current?.focus();
  }, [photo]);

  return (
    <section className={compact ? "p-3" : "p-4 sm:p-7"}>
      {!compact && <h2 className="text-lg font-bold text-neutral-900">반려동물 등록</h2>}
      <p className="mt-1 text-sm text-neutral-600">이름, 반려동물 종류, 품종, 나이는 필수입니다. 등록한 정보와 사진은 이 미리보기에서만 유지됩니다.</p>
      <form className={`mt-4 grid max-w-2xl gap-3 rounded-xl border border-neutral-300 bg-neutral-50 ${compact ? "p-3" : "p-4 sm:grid-cols-2"}`} onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const text = (key: string) => String(data.get(key) ?? "").trim();
        onSave?.({ id: `pet-${crypto.randomUUID()}`, name: text("name"), kind: text("kind"), breed: text("breed"), age: text("age"), notes: text("notes"), photo });
      }}>
        <div className={`grid gap-2 text-sm text-neutral-700 ${fullRow}`}>
          <p className="font-semibold">반려동물 사진 (선택)</p>
          <input ref={photoInput} type="file" accept="image/jpeg,image/png,image/webp" hidden disabled={!onSave} onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            event.currentTarget.value = "";
            if (!file) return;
            if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024 || file.size === 0) {
              setPhotoError("5MB 이하의 JPG, PNG, WebP 사진을 선택해 주세요.");
              return;
            }
            restorePhotoFocus.current = true;
            setPhoto(file);
            setPhotoError("");
          }} />
          {hasPhoto ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 py-1">
              <div className="relative mr-5">
                <PetAvatar photo={photo} large showExample={showExamplePhoto} />
                <button ref={photoAction} type="button" disabled={!onSave} onClick={() => photoInput.current?.click()} aria-label="사진 바꾸기" title="사진 바꾸기" aria-describedby={photoHelpId} className={`absolute -right-5 -bottom-1 grid size-11 place-items-center rounded-full border border-neutral-400 bg-white text-neutral-700 shadow-sm ${previewFocus}`}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25ZM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83Z" />
                  </svg>
                </button>
              </div>
              <button type="button" disabled={!onSave} onClick={() => { restorePhotoFocus.current = true; setPhoto(undefined); setPhotoError(""); }} className={`min-h-11 rounded-lg px-2 text-sm text-neutral-700 ${previewFocus}`}>사진 제거</button>
            </div>
          ) : (
            <button ref={photoAction} type="button" disabled={!onSave} onClick={() => photoInput.current?.click()} aria-describedby={photoHelpId} className={`inline-flex min-h-11 w-fit items-center justify-center gap-1 rounded-lg border border-neutral-400 bg-white px-3 py-2 text-sm font-semibold ${previewFocus}`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5 shrink-0">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
              </svg>
              사진 추가
            </button>
          )}
          <p id={photoHelpId} className="sr-only">JPG, PNG, WebP · 최대 5MB</p>
          <p role="status" className="sr-only">{photo ? `선택한 사진: ${photo.name}` : ""}</p>
          {photoError && <p role="alert" className="text-red-800">{photoError}</p>}
        </div>
        <label className="grid gap-1 text-sm font-semibold text-neutral-700">
          이름 <input disabled={!onSave} name="name" required pattern={".*\\S.*"} maxLength={30} placeholder="반려동물 이름" className={previewInput} />
        </label>
        <label className="grid gap-1 text-sm font-semibold text-neutral-700">
          반려동물 종류 <select disabled={!onSave} name="kind" required defaultValue="" className={previewInput}>
            <option value="" disabled>종류 선택</option>
            {["강아지", "고양이", "물고기", "기타"].map((kind) => <option key={kind}>{kind}</option>)}
          </select>
        </label>
        {[["breed", "품종", "예: 말티즈, 믹스, 모름"], ["age", "나이", "예: 8개월, 5살, 추정 5살"]].map(([name, label, placeholder]) => (
          <label key={name} className="grid gap-1 text-sm font-semibold text-neutral-700">
            {label} <input disabled={!onSave} name={name} required pattern={".*\\S.*"} maxLength={30} placeholder={placeholder} className={previewInput} />
          </label>
        ))}
        <label className={`grid gap-1 text-sm font-semibold text-neutral-700 ${fullRow}`}>
          돌봄 특이사항 (선택) <textarea disabled={!onSave} name="notes" rows={2} maxLength={300} className={previewInput} placeholder="급여 방법이나 주의사항" />
        </label>
        <div className={`flex flex-wrap justify-center gap-2 ${fullRow}`}>
          <button type="button" disabled={!onCancel} onClick={onCancel} className={`min-h-11 rounded-lg border border-neutral-400 bg-white px-4 text-sm font-semibold text-neutral-700 ${previewFocus}`}>취소</button>
          <button type="submit" disabled={!onSave} className={`min-h-11 rounded-xl bg-primary-6 hover:bg-primary-8 hover:text-white active:bg-primary-9 active:text-white px-4 text-sm font-semibold text-on-primary ${previewFocus}`}>등록하기</button>
        </div>
      </form>
    </section>
  );
}

export function WebPageHeader({ title, description, action, onAction }: { title: string; description: string; action: string; onAction?: () => void }) {
  const mobileScreen = useContext(MobileFrameScreen);
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-4 py-5 sm:px-7">
      <div>
        {!mobileScreen && <div className="text-lg font-bold text-neutral-700">{title}</div>}
        <div className="mt-1 text-sm text-neutral-600">{description}</div>
      </div>
      {onAction
        ? <button type="button" onClick={onAction} className={`min-h-11 rounded-xl bg-primary-6 hover:bg-primary-8 hover:text-white active:bg-primary-9 active:text-white px-4 py-2 text-sm font-semibold text-on-primary ${previewFocus}`}>{action}</button>
        : <div className="rounded-xl bg-primary-6 px-4 py-2 text-sm font-semibold text-on-primary">{action}</div>}
    </div>
  );
}

export function WebSecondaryPage({ page, pets, registeredName, onOpenRegistration, onOpenSchedule, onOpenProgress, compact = false }: { page: Exclude<WebPage, "dashboard" | "pet-registration">; pets: PreviewPet[]; registeredName: string; onOpenRegistration?: () => void; onOpenSchedule?: () => void; onOpenProgress?: () => void; compact?: boolean }) {
  const session = useContext(SchedulePreview);
  const [petToDelete, setPetToDelete] = useState<string | null>(null);
  const [selectedPet, setSelectedPet] = useState("");

  if (session && page === "schedule") {
    const saved = session.schedules.filter((item) => !selectedPet || (selectedPet.startsWith("pet-") ? item.petProfile?.id === selectedPet : item.pet === selectedPet));
    return (
      <>
        <WebPageHeader title="돌봄 일정" description="등록한 돌봄 일정을 확인해요." action="+ 새 돌봄 일정" onAction={onOpenSchedule} />
        <div className="grid gap-3 p-4 sm:p-7">
          <PetScheduleFilter pets={pets} selected={selectedPet} onChange={setSelectedPet} />
          <p role="status" className="text-sm text-neutral-700">{saved.length ? `돌봄 일정 ${saved.length}건` : "등록된 돌봄 일정이 없어요."}</p>
          <SavedCareSchedules schedules={saved} />
        </div>
      </>
    );
  }

  if (session && page === "links") {
    return (
      <>
        <WebPageHeader title="공유 링크" description="등록한 돌봄 일정의 링크를 확인해요." action="공유할 일정 선택" onAction={onOpenSchedule} />
        <div className="grid gap-3 p-4 text-sm text-neutral-700 sm:p-7">
          {session.schedules.length ? <SavedCareSchedules schedules={session.schedules} /> : <p>아직 생성된 공유 링크가 없어요.</p>}
        </div>
      </>
    );
  }

  if (session && page === "journal") {
    return (
      <>
        <WebPageHeader title="돌봄 일지" description="반려동물의 돌봄 기록을 확인해요." action="일지 내려받기" />
        <div className="grid gap-3 p-4 text-sm text-neutral-700 sm:p-7">
          {session.reports.length ? session.reports.map((entry) => (
            <article key={`${entry.scheduleId}-${entry.date}`} className="grid gap-1 rounded-2xl border border-neutral-200 p-3">
              <h3 className="font-bold">{entry.pet} · {entry.date}</h3>
              <p>오늘의 돌봄을 완료했어요.</p>
              {entry.memo && <p className="break-words">{entry.memo}</p>}
            </article>
          )) : <p>아직 기록된 돌봄 일지가 없어요.</p>}
        </div>
      </>
    );
  }

  if (page === "schedule") {
    const schedules = petScheduleExamples.filter((item) => !selectedPet || item.pets.includes(selectedPet));
    return (
      <>
        <WebPageHeader title="돌봄 일정" description="예정·진행·완료된 일정과 돌봄자를 확인하고 새 일정을 만들 수 있어요." action="+ 새 돌봄 일정" onAction={onOpenSchedule} />
        <div className="flex flex-col gap-5 p-4 sm:p-7">
          <div className="flex flex-wrap items-end gap-3">
            <PetScheduleFilter pets={pets} selected={selectedPet} onChange={setSelectedPet} />
            <p role="status" className="py-2 text-sm text-neutral-700">돌봄 일정 {schedules.length}건</p>
          </div>
          <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_280px]">
            <div className="overflow-hidden rounded-2xl border border-neutral-200">
              <div className="hidden grid-cols-4 gap-2 border-b border-neutral-200 bg-neutral-50 px-4 py-3 text-sm font-bold text-neutral-700 sm:grid">
                <div>돌봄 기간</div><div>돌봄자</div><div>반려동물</div><div>상태</div>
              </div>
              {!schedules.length && <p className="p-4 text-sm text-neutral-700">아직 등록된 돌봄 일정이 없어요.</p>}
              {schedules.map((item) => (
                <div key={item.period} className="grid items-start gap-2 border-b border-neutral-100 px-4 py-4 text-sm text-neutral-700 last:border-0 sm:grid-cols-4">
                  <strong>{item.period}</strong>
                  <div>{item.carer}</div>
                  <div>{item.pets.join(" · ")}</div>
                  <div>{item.status}</div>
                  {item.status === "진행 중" && <div className="sm:col-span-4"><Btn label="진행 현황 보기" onClick={onOpenProgress} /></div>}
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-neutral-200 p-4">
              <div className="flex items-center justify-between"><div className="text-sm font-bold text-neutral-700">2025년 9월</div><div className="text-sm text-neutral-600">‹　›</div></div>
              <div className="mt-4 grid grid-cols-7 gap-1">
                {["일","월","화","수","목","금","토"].map((day) => <div key={day} className="py-1 text-center text-xs text-neutral-600">{day}</div>)}
                {[...Array(30)].map((_, index) => <div key={index} className={`rounded py-1.5 text-center text-xs ${index >= 23 && index <= 25 ? "bg-primary-6 text-on-primary" : "text-neutral-500"}`}>{index + 1}</div>)}
              </div>
              <div className="mt-4 rounded-lg bg-neutral-50 p-3 text-sm text-neutral-500">9/24–9/26 · 코코와 구피 맡김</div>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (page === "journal") {
    return (
      <>
        <WebPageHeader title="돌봄 일지" description="동물별로 식사, 산책, 환경 관리 기록을 확인할 수 있어요." action="일지 내려받기" />
        <div className={`grid gap-5 p-4 ${compact ? "" : "sm:p-7 xl:grid-cols-[220px_minmax(0,1fr)]"}`}>
          <div className="rounded-2xl border border-neutral-200 p-4">
            <div className="text-sm font-bold text-neutral-600">반려동물 선택</div>
            <div className="mt-3 flex flex-col gap-2">
              <div className="rounded-xl bg-neutral-700 p-3 text-white">
                <div className="text-sm font-bold">전체 반려동물</div><div className="mt-1 text-sm text-neutral-300">코코 · 구피</div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 p-3"><div className="h-8 w-8 rounded-full bg-neutral-200" /><div><div className="text-sm font-bold text-neutral-600">코코</div><div className="text-sm text-neutral-600">강아지 · 일지 7개</div></div></div>
              <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 p-3"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-200 text-xs text-neutral-500">FISH</div><div><div className="text-sm font-bold text-neutral-600">구피</div><div className="text-sm text-neutral-600">물고기 · 일지 5개</div></div></div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2"><div className="text-sm font-bold text-neutral-700">9월 25일 일지</div><div className="rounded-lg border border-neutral-200 px-3 py-2 text-sm text-neutral-600">날짜 선택: 9/25</div></div>
            {[
              ["코코", "강아지", ["08:30 아침 사료 200g", "11:20 산책 30분", "18:10 저녁 사료"], "오늘 산책할 때 기분이 좋아 보였어요."],
              ["구피", "물고기", ["09:00 오전 먹이", "14:00 수온 25°C 확인"], "수온과 수질 모두 안정적이에요."],
            ].map(([name, kind, records, memo]) => (
              <div key={name as string} className="rounded-2xl border border-neutral-200 p-5">
                <div className="flex items-center justify-between"><div><div className="text-sm font-bold text-neutral-700">{name} · {kind}</div><div className="mt-1 text-sm text-neutral-600">돌봄자 김민지 작성</div></div><Tag label={`${(records as string[]).length}개 기록`} /></div>
                <div className={`mt-4 grid gap-2 ${compact ? "" : "lg:grid-cols-3"}`}>{(records as string[]).map((record) => <div key={record} className="rounded-lg bg-neutral-50 p-3 text-sm text-neutral-700">{record}</div>)}</div>
                <div className="mt-3 rounded-lg border border-neutral-100 px-3 py-2 text-sm text-neutral-500">돌봄자 메모 · “{memo}”</div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  if (page === "pets") {
    return (
      <div className={`relative ${compact ? "" : "min-h-[650px]"}`}>
        <WebPageHeader title="반려동물 정보" description="돌봄 일정에 사용할 반려동물 기본 정보와 주의사항을 관리해요." action="+ 반려동물 등록" onAction={onOpenRegistration} />
        {registeredName && <p role="status" className="mx-4 mt-4 break-words rounded-lg border border-neutral-300 bg-neutral-50 p-3 text-sm font-semibold text-neutral-900 sm:mx-7">{registeredName} 등록을 완료했어요.</p>}
        <div className={`grid gap-5 p-4 ${compact ? "" : "sm:p-7 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)]"}`}>
          <div className="flex flex-col gap-3">
            {pets.map((pet) => (
              <div key={pet.id} className="min-w-0 break-words rounded-xl border border-neutral-300 p-4 text-sm text-neutral-700">
                <PetProfileLine pet={pet} />
                {pet.notes && <div className="mt-2 whitespace-pre-wrap">특이사항: {pet.notes}</div>}
              </div>
            ))}
            <div className="rounded-2xl border border-neutral-200 p-4 text-sm text-neutral-700"><strong>나비</strong><div>코리안숏헤어 · 3살 · 고양이</div></div>
            <div className="rounded-2xl border-2 border-primary-6 bg-primary-1 p-4"><div className="flex items-center gap-3"><div className="h-12 w-12 rounded-full bg-neutral-200" /><div><div className="text-sm font-bold text-neutral-700">코코</div><div className="text-sm text-neutral-600">말티즈 · 5살 · 강아지</div></div></div><div className="mt-3 flex items-center justify-between"><div className="text-sm text-neutral-500">돌봄 2회 · 최근 9/24</div><button type="button" onClick={() => setPetToDelete("코코")} className="text-sm font-semibold text-neutral-600">삭제</button></div></div>
            <div className="rounded-2xl border border-neutral-200 p-4"><div className="flex items-center gap-3"><div className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-200 text-xs text-neutral-500">FISH</div><div><div className="text-sm font-bold text-neutral-700">구피</div><div className="text-sm text-neutral-600">구피 · 1살 · 물고기</div></div></div><div className="mt-3 flex items-center justify-between"><div className="text-sm text-neutral-500">돌봄 1회 · 최근 9/24</div><button type="button" onClick={() => setPetToDelete("구피")} className="text-sm font-semibold text-neutral-600">삭제</button></div></div>
          </div>
          <div className="rounded-2xl border border-neutral-200 p-5">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4"><div><div className="text-sm font-bold text-neutral-700">코코 기본 정보</div><div className="mt-1 text-sm text-neutral-600">돌봄자에게 공유되는 정보예요.</div></div><div className="rounded-lg border border-neutral-300 px-3 py-2 text-sm font-semibold text-neutral-500">정보 수정</div></div>
            <div className="mt-5 grid grid-cols-2 gap-4">
              {[["이름","코코"],["종류 / 품종","강아지 / 말티즈"],["나이","5살"],["성별","수컷"],["급여량","1회 200g"],["산책","하루 2회 · 30분"]].map(([label,value]) => <div key={label} className="rounded-lg bg-neutral-50 p-3"><div className="text-sm text-neutral-600">{label}</div><div className="mt-1 text-sm font-semibold text-neutral-600">{value}</div></div>)}
            </div>
            <div className="mt-5"><div className="text-sm font-bold text-neutral-500">주의사항</div><div className="mt-2 rounded-lg border border-neutral-200 p-3 text-sm text-neutral-500">산책 시 목줄 필수 · 낯선 사람을 경계해요 · 심장사상충약 투약 필요</div></div>
            <div className="mt-4"><div className="text-sm font-bold text-neutral-500">알레르기 / 금지 음식</div><div className="mt-2 flex flex-wrap gap-2"><Tag label="초콜릿 금지" /><Tag label="포도 금지" /><Tag label="양파 금지" /></div></div>
          </div>
        </div>
        {petToDelete && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/30 p-6">
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
              <div className="text-sm font-bold text-neutral-700">{petToDelete}의 정보를 삭제할까요?</div>
              <div className="mt-2 text-sm leading-relaxed text-neutral-600">반려동물 기본 정보가 삭제되며, 기존 돌봄 일정과 일지는 기록으로 유지됩니다.</div>
              <div className="mt-6 flex flex-wrap justify-end gap-2">
                <button type="button" onClick={() => setPetToDelete(null)} className={`min-h-11 rounded-lg border border-neutral-300 px-4 py-2 text-sm font-semibold text-neutral-700 ${previewFocus}`}>취소</button>
                <button type="button" onClick={() => setPetToDelete(null)} className={`min-h-11 rounded-xl bg-primary-6 hover:bg-primary-8 hover:text-white active:bg-primary-9 active:text-white px-4 py-2 text-sm font-semibold text-on-primary ${previewFocus}`}>정보 삭제</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (compact) return (
    <>
      <WebPageHeader title="공유 링크" description="돌봄자에게 전달한 링크의 사용 상태와 만료 여부를 확인해요." action="+ 새 공유 링크" onAction={onOpenSchedule} />
      <div className="grid gap-3 p-4 text-sm text-neutral-700">
        {[["코코 · 구피 돌봄", "9/24–9/26", "김민지", "사용 중"], ["코코 돌봄", "8/10–8/12", "이도현", "만료"]].map(([name, period, carer, status]) => (
          <div key={period} className="grid gap-1 rounded-lg border border-neutral-300 p-3">
            <strong>{name}</strong><span>{period} · {carer}</span><Tag label={status} />
          </div>
        ))}
        <p>공유 링크는 맡김 기간이 끝나면 자동으로 만료돼요.</p>
      </div>
    </>
  );

  return (
    <>
      <WebPageHeader title="공유 링크" description="돌봄자에게 전달한 링크의 사용 상태와 만료 여부를 확인해요." action="+ 새 공유 링크" onAction={onOpenSchedule} />
      <div className="flex flex-col gap-5 p-4 sm:p-7">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] gap-3">
          {[["활성 링크","1개"],["만료된 링크","1개"],["링크 열람","6회"]].map(([label,value]) => <div key={label} className="rounded-2xl border border-neutral-200 p-4"><div className="text-sm text-neutral-600">{label}</div><div className="mt-2 text-xl font-bold text-neutral-700">{value}</div></div>)}
        </div>
        <div className="overflow-hidden rounded-2xl border border-neutral-200">
          <div className="hidden grid-cols-[1.2fr_1fr_0.8fr_0.8fr] gap-3 bg-neutral-50 px-4 py-3 text-sm font-bold text-neutral-600 lg:grid"><div>공유 일정</div><div>받는 사람</div><div>링크 상태</div><div>관리</div></div>
          {[
            ["코코 · 구피 돌봄", "9/24–9/26", "bompet.app/care/a12...", "김민지", "친구 · 4회 열람", "사용 중", "복사 · 종료"],
            ["코코 돌봄", "8/10–8/12", "bompet.app/care/b34...", "이도현", "모르는 사람 · 2회 열람", "만료", "기록 보기"],
          ].map(([name, dates, url, recipient, views, status, actions]) => (
            <div key={url} className="grid items-start gap-3 border-b border-neutral-100 p-4 text-sm text-neutral-600 last:border-0 lg:grid-cols-[1.2fr_1fr_0.8fr_0.8fr]">
              <div className="min-w-0"><strong className="text-neutral-700">{name}</strong><div>{dates}</div><div className="break-all text-xs">{url}</div></div>
              <div>{recipient}<div>{views}</div></div>
              <Tag label={status} />
              <div className="font-semibold">{actions}</div>
            </div>
          ))}
        </div>
        <div className="rounded-xl bg-neutral-50 p-4"><div className="text-sm font-bold text-neutral-600">링크 보안 안내</div><div className="mt-1 text-sm text-neutral-600">공유 링크는 맡김 기간이 끝나면 자동으로 만료되며, 보호자가 언제든 접근을 종료할 수 있어요.</div></div>
      </div>
    </>
  );
}

/* ─── Business web operations wireframe ────────────────────── */
