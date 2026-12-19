"use client";

import { useState } from "react";

/* ─── Design tokens ─────────────────────────────────────────── */
const primaryScale = [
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

const neutralScale = [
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

const T = {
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

const brandButton = "min-h-11 rounded-xl px-5 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-8";
const primaryButton = `${brandButton} bg-primary-6 text-on-primary hover:bg-primary-8 hover:text-white active:bg-primary-9 active:text-white`;

const assetPathPrefix = "/assets";
const logoVariants = [
  {
    title: "봄펫기본 로고",
    name: "Logo_Default",
    splash: false,
    layers: [
      { file: "729896f03620d6f8.svg", x: 256.01, y: 52, width: 286.011 },
      { file: "4363b42bef12193d.svg", x: 258.6, y: 407, width: 281.318 },
    ],
  },
  {
    title: "스플래쉬용 로고",
    name: "Logo_Splash",
    splash: true,
    layers: [
      { file: "8eb3583e83bac536.svg", x: 253.71, y: 129.8432, width: 14.0191 },
      { file: "84e1a44021729e73.svg", x: 224.27, y: 248.1664, width: 15.8884 },
      { file: "c95f0485695ec0db.svg", x: 328.94, y: 303.5648, width: 15.421 },
      { file: "b715bddb52fe307b.svg", x: 255.58, y: 52, width: 355.15 },
    ],
  },
];

/* ─── Style Guide Section ────────────────────────────────────── */
export default function StyleGuide() {
  return (
    <div className="px-8 py-10 max-w-[1000px] mx-auto flex flex-col gap-16">

      <section>
        <GuideHeading number="00" title="로고" />
        <p className="mb-6 text-sm leading-relaxed text-neutral-700">
          기본 로고와 스플래쉬용 로고의 원본 규격은 보호 여백을 포함해 <strong>512 × 512 px</strong>입니다.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          {logoVariants.map(variant => <LogoPreview key={variant.name} variant={variant} />)}
        </div>
        <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-5">
          <h3 className="mb-3 text-sm font-bold text-neutral-900">로고 적용 기준</h3>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed font-light text-black" style={{ fontFamily: "'Inter:Light', 'Noto Sans KR:Light', sans-serif" }}>
            <li>빨간색 부분은 보호여백을 포함한 전체 프레임 영역임. 실제로 쓸때는 선은 안보이게 써야함.</li>
            <li>스플래쉬 로고 뒤에 배경은 스플래쉬 화면에서 그라데이션 배경이며 위쪽은 <span className="whitespace-nowrap">#43A7E6 (Primary 5)</span>로 쓰고, 아래쪽은 <span className="whitespace-nowrap">#086EAF (Primary 7)</span>로 쓴다.</li>
            <li>로고가 들어가는 디자인 화면을 여기 로고를 복사해서 크기 조절해서 각각의 화면에 적용시킴</li>
          </ul>
        </div>
      </section>

      {/* Colors */}
      <section>
        <GuideHeading number="01" title="컬러" />
        <div className="mb-8 max-w-2xl text-sm leading-relaxed text-neutral-500">
          원시 컬러는 1(가장 밝음)부터 10(가장 진함)까지 배치합니다. 컴포넌트에는 아래 시맨틱 역할에 맞는 단계를 적용합니다.
        </div>

        <div className="flex flex-col gap-10">
          <ColorScale
            title="Primary Scale"
            description={`봄펫의 기준색은 Primary 6 ${T.blue500}입니다.`}
            colors={primaryScale}
            coreStep={6}
          />
          <ColorScale
            title="Neutral Scale"
            description="텍스트, 아이콘, 배경, Surface와 Border가 함께 사용하는 공통 블루 그레이 스케일입니다."
            colors={neutralScale}
          />
        </div>

        {/* Semantic usage matrix */}
        <div className="mt-10">
          <div className="mb-4 text-xs font-semibold uppercase tracking-widest text-neutral-500">Semantic Color Mapping</div>
          <div className="rounded-2xl border border-neutral-200 overflow-x-auto">
          <div className="min-w-[520px]">
          <div className="grid grid-cols-4 bg-neutral-50 border-b border-neutral-200">
            {["시맨틱 토큰", "연결 스케일", "컬러", "적용 용도"].map(h => (
              <div key={h} className="px-4 py-2.5 text-xs font-semibold text-neutral-500 uppercase tracking-wide">{h}</div>
            ))}
          </div>
          {[
            { role: "Action / Default", scale: "Primary 6", color: primaryScale[5], usage: "주요 버튼, CTA, 체크박스" },
            { role: "Action / Hover", scale: "Primary 8", color: primaryScale[7], usage: "버튼과 링크의 Hover 상태" },
            { role: "Action / Pressed", scale: "Primary 9", color: primaryScale[8], usage: "버튼 Pressed 상태" },
            { role: "Action / Accent", scale: "Primary 7", color: T.accent, usage: "강조 버튼, 아이콘" },
            { role: "Surface / Brand", scale: "Primary 1", color: T.blue50, usage: "브랜드 강조 배경, Ghost 버튼" },
            { role: "Border / Brand", scale: "Primary 3", color: T.blue200, usage: "안내 카드, 상태 배지 테두리" },
            { role: "Text / Primary", scale: "Neutral 10", color: neutralScale[9], usage: "제목, 주요 본문" },
            { role: "Text / Secondary", scale: "Neutral 8", color: neutralScale[7], usage: "설명, 보조 본문" },
            { role: "Text / Tertiary", scale: "Neutral 6", color: neutralScale[5], usage: "캡션, 메타 정보" },
            { role: "Surface / Subtle", scale: "Neutral 2", color: neutralScale[1], usage: "카드, 입력 필드 배경" },
            { role: "Border / Default", scale: "Neutral 3", color: neutralScale[2], usage: "카드, 입력 필드 구분선" },
          ].map(r => (
            <div key={r.role} className="grid grid-cols-4 border-b border-neutral-100 last:border-0 hover:bg-neutral-50">
              <div className="px-4 py-3 text-sm font-semibold" style={{ color: T.neutral900 }}>{r.role}</div>
              <div className="px-4 py-3 text-xs font-semibold text-neutral-600">{r.scale}</div>
              <div className="px-4 py-3 flex items-center gap-2">
                <div className="w-5 h-5 rounded-md border border-black/10 shrink-0" style={{ background: r.color }} />
                <span className="text-xs font-mono text-neutral-500">{r.color}</span>
              </div>
              <div className="px-4 py-3 text-xs text-neutral-600">{r.usage}</div>
            </div>
          ))}
          </div>
          </div>
        </div>
      </section>

      {/* Typography */}
      <section>
        <GuideHeading number="02" title="타이포그래피" />
        <div className="flex flex-col gap-3 mb-8">
          <div className="text-xs font-semibold text-neutral-400 uppercase tracking-widest">사용 폰트</div>
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-neutral-200 rounded-2xl p-5">
              <div className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-1">Display / UI</div>
              <div className="text-2xl font-bold mb-1" style={{ fontFamily: "'TmoneyRoundWind', sans-serif", color: T.neutral900 }}>티머니 라운드바람</div>
              <div className="text-xs text-neutral-400" style={{ fontFamily: "'TmoneyRoundWind', sans-serif" }}>ABCDEFGHIJKLMNOPQRSTUVWXYZ 0–9 봄펫</div>
              <div className="text-[10px] text-neutral-400 mt-2">영문 제목, 숫자, 레이블, 브랜드명에 사용</div>
            </div>
            <div className="border border-neutral-200 rounded-2xl p-5">
              <div className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest mb-1">Body / KR</div>
              <div className="text-2xl font-bold mb-1" style={{ fontFamily: "'NanumSquareRound', sans-serif", color: T.neutral900 }}>나눔스퀘어라운드</div>
              <div className="text-xs text-neutral-400" style={{ fontFamily: "'NanumSquareRound', sans-serif" }}>가나다라마바사아자차카타파하</div>
              <div className="text-[10px] text-neutral-400 mt-2">한국어 본문, UI 텍스트 전반</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-0 border border-neutral-200 rounded-2xl overflow-hidden">
          <TypeRow role="Display" size="28px / 700" sample="반려동물 말김 정보를 한 링크로" note="앱 주요 타이틀, 온보딩 헤드라인" weight="font-bold" px={28} />
          <TypeRow role="Heading 1" size="22px / 700" sample="돌봄 일정 작성" note="페이지 제목, 섹션 헤더" weight="font-bold" px={22} />
          <TypeRow role="Heading 2" size="17px / 600" sample="날짜별 할 일" note="카드 제목, 그룹 헤더" weight="font-semibold" px={17} />
          <TypeRow role="Body" size="15px / 400" sample="보호자가 여행·출장·외박 시 반려동물 돌봄 정보를 전달합니다" note="주요 본문 텍스트" weight="font-normal" px={15} />
          <TypeRow role="Body Small" size="13px / 400" sample="돌봄자에게 링크를 공유하면 회원가입 없이 확인할 수 있어요" note="보조 설명, 입력 도움말" weight="font-normal" px={13} />
          <TypeRow role="Caption" size="11px / 500" sample="9월 24일 · 완료 4/4 · 진행 중" note="태그, 메타 정보, 타임스탬프" weight="font-medium" px={11} />
          <TypeRow role="Label" size="11px / 700" sample="PRIMARY 6 — BRAND BLUE — CTA" note="버튼 텍스트, 섹션 넘버" weight="font-bold" px={11} upper />
        </div>
      </section>

      {/* Components */}
      <section>
        <GuideHeading number="03" title="핵심 컴포넌트" />

        {/* Buttons */}
        <ComponentBlock title="버튼">
          <div className="flex flex-wrap gap-4 items-end">
            <Comp label="Primary">
              <button className={primaryButton}>
                저장하고 링크 생성
              </button>
            </Comp>
            <Comp label="Primary Hover">
              <button className={`${brandButton} bg-primary-8 text-white`}>
                저장하고 링크 생성
              </button>
            </Comp>
            <Comp label="Primary Pressed">
              <button className={`${brandButton} bg-primary-9 text-white`}>
                저장하고 링크 생성
              </button>
            </Comp>
            <Comp label="Secondary">
              <button className="px-5 py-3 rounded-xl text-sm font-semibold border-2" style={{ borderColor: T.blue500, color: T.blue700, background: "transparent" }}>
                링크 복사
              </button>
            </Comp>
            <Comp label="Ghost">
              <button className="px-5 py-3 rounded-xl text-sm font-semibold" style={{ color: T.blue700, background: T.blue50 }}>
                다음에 하기
              </button>
            </Comp>
            <Comp label="Disabled">
              <button className="px-5 py-3 rounded-xl text-sm font-bold cursor-not-allowed" style={{ background: T.neutral100, color: T.neutral400 }} disabled>
                저장하고 링크 생성
              </button>
            </Comp>
            <Comp label="Accent">
              <button className="px-5 py-3 rounded-xl text-sm font-bold text-white" style={{ background: T.accent }}>
                오늘의 소식 전하기
              </button>
            </Comp>
          </div>
          <div className="mt-4 border border-neutral-100 rounded-xl overflow-hidden">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-100">
                  {["종류", "배경", "텍스트", "사용 상황"].map(h => <th key={h} className="px-4 py-2 text-left font-semibold text-neutral-400">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Primary", T.blue500, T.onPrimary, "저장, 링크 생성 등 주요 CTA"],
                  ["Primary Hover", T.blue700, T.white, "포인터를 올린 상태"],
                  ["Primary Pressed", primaryScale[8], T.white, "버튼을 누른 상태"],
                  ["Secondary", "transparent / border", T.blue700, "부가 액션 (복사, 공유)"],
                  ["Ghost", T.blue50, T.blue700, "낮은 우선순위 액션"],
                  ["Disabled", T.neutral100, T.neutral500, "조건 미충족 시"],
                  ["Accent", T.accent, "#FFFFFF", "오늘의 소식 전달, 긴급 알림"],
                ].map(([kind, bg, fg, use]) => (
                  <tr key={kind as string} className="border-b border-neutral-50 last:border-0">
                    <td className="px-4 py-2 font-semibold text-neutral-700">{kind}</td>
                    <td className="px-4 py-2 font-mono text-neutral-400">{bg}</td>
                    <td className="px-4 py-2 font-mono text-neutral-400">{fg}</td>
                    <td className="px-4 py-2 text-neutral-500">{use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ComponentBlock>

        {/* Input Fields */}
        <ComponentBlock title="입력 필드">
          <div className="grid grid-cols-3 gap-6">
            <Comp label="기본 (Default)">
              <div className="flex flex-col gap-1 w-full">
                <label className="text-xs font-semibold" style={{ color: T.neutral700 }}>돌봄 시작일</label>
                <input readOnly value="9월 24일" className="w-full px-4 py-3 rounded-xl text-sm outline-none border-2" style={{ borderColor: T.neutral200, background: T.white, color: T.neutral900, fontFamily: "'NanumSquareRound', sans-serif" }} />
              </div>
            </Comp>
            <Comp label="포커스 (Focus)">
              <div className="flex flex-col gap-1 w-full">
                <label className="text-xs font-semibold" style={{ color: T.blue700 }}>돌봄 시작일</label>
                <input readOnly value="9월 24일" className="w-full px-4 py-3 rounded-xl text-sm outline-none border-2" style={{ borderColor: T.blue500, background: T.white, color: T.neutral900, boxShadow: `0 0 0 3px ${T.blue100}`, fontFamily: "'NanumSquareRound', sans-serif" }} />
              </div>
            </Comp>
            <Comp label="오류 (Error)">
              <div className="flex flex-col gap-1 w-full">
                <label className="text-xs font-semibold text-red-500">돌봄 시작일</label>
                <input readOnly value="" placeholder="날짜를 선택하세요" className="w-full px-4 py-3 rounded-xl text-sm outline-none border-2" style={{ borderColor: "#F87171", background: "#FEF2F2", fontFamily: "'NanumSquareRound', sans-serif" }} />
                <span className="text-xs text-red-400">필수 항목입니다</span>
              </div>
            </Comp>
            <Comp label="비활성화 (Disabled)">
              <div className="flex flex-col gap-1 w-full">
                <label className="text-xs font-semibold" style={{ color: T.neutral400 }}>종류</label>
                <input readOnly value="강아지" className="w-full px-4 py-3 rounded-xl text-sm cursor-not-allowed border-2" style={{ borderColor: T.neutral100, background: T.neutral50, color: T.neutral400, fontFamily: "'NanumSquareRound', sans-serif" }} />
              </div>
            </Comp>
            <Comp label="텍스트에어리어">
              <div className="flex flex-col gap-1 w-full">
                <label className="text-xs font-semibold" style={{ color: T.neutral700 }}>주의사항</label>
                <textarea readOnly value="산책 시 목줄 필수. 낯선 사람 경계심 있음." rows={3} className="w-full px-4 py-3 rounded-xl text-sm outline-none border-2 resize-none" style={{ borderColor: T.neutral200, color: T.neutral700, fontFamily: "'NanumSquareRound', sans-serif" }} />
              </div>
            </Comp>
          </div>
        </ComponentBlock>

        {/* Status Messages */}
        <ComponentBlock title="상태 메시지">
          <div className="mb-5">
            <div className="text-sm font-semibold text-neutral-700">피드백 메시지</div>
            <div className="mt-1 text-xs text-neutral-400">입력 필드 하단 또는 작업 결과 영역에 표시하며, 색상만으로 상태를 전달하지 않고 상태명과 문장을 함께 사용합니다.</div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <StatusMessage tone="error" title="오류 메시지" message="이미 사용 중인 이메일입니다." />
            <StatusMessage tone="success" title="성공 메시지" message="사용 가능한 이메일입니다." />
            <StatusMessage tone="warning" title="경고 메시지" message="비밀번호는 8자 이상 입력해 주세요." />
            <StatusMessage tone="info" title="정보 메시지" message="가입 완료 후 확인 메일이 발송됩니다." />
          </div>
          <div className="mt-5 overflow-hidden rounded-xl border border-neutral-200">
            <div className="grid grid-cols-[120px_1fr_1fr] border-b border-neutral-200 bg-neutral-50 px-4 py-2.5 text-xs font-semibold text-neutral-500">
              <div>상태</div><div>사용 상황</div><div>작성 원칙</div>
            </div>
            {[
              ["Error", "입력 오류, 중복, 실패", "문제와 해결 방법을 명확히 안내"],
              ["Success", "사용 가능, 저장 완료", "완료된 결과를 짧게 확인"],
              ["Warning", "주의 필요, 조건 미충족", "진행 전 확인할 조건을 안내"],
              ["Info", "도움말, 다음 단계 안내", "중립적인 추가 정보를 제공"],
            ].map(([status, usage, principle]) => (
              <div key={status} className="grid grid-cols-[120px_1fr_1fr] border-b border-neutral-100 px-4 py-3 text-xs last:border-0">
                <div className="font-semibold text-neutral-700">{status}</div>
                <div className="text-neutral-500">{usage}</div>
                <div className="text-neutral-500">{principle}</div>
              </div>
            ))}
          </div>
        </ComponentBlock>

        {/* Success Modal */}
        <ComponentBlock title="성공 모달">
          <div className="grid grid-cols-[1fr_280px] items-center gap-8">
            <div>
              <div className="text-sm font-semibold text-neutral-700">작업 완료 확인</div>
              <div className="mt-2 text-xs leading-relaxed text-neutral-500">회원가입, 저장, 링크 생성처럼 사용자가 다음 단계로 이동하기 전에 완료 결과를 명확히 확인해야 할 때 사용합니다.</div>
              <div className="mt-5 flex flex-col gap-2 text-xs text-neutral-500">
                <div><span className="font-semibold text-neutral-700">Title</span> · 완료된 작업을 한 문장으로 안내</div>
                <div><span className="font-semibold text-neutral-700">Description</span> · 결과와 다음 단계를 설명</div>
                <div><span className="font-semibold text-neutral-700">Action</span> · 다음 화면으로 이동하는 단일 CTA 권장</div>
              </div>
            </div>
            <div className="rounded-2xl bg-neutral-900/30 p-5">
              <div className="rounded-2xl bg-white p-6 text-center shadow-xl">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-700">
                  <svg width="20" height="16" viewBox="0 0 20 16" fill="none" aria-hidden="true"><path d="M2 8L7.2 13.2L18 2" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <div className="mt-4 text-sm font-bold text-neutral-900">회원가입이 완료됐어요</div>
                <div className="mt-2 text-xs leading-relaxed text-neutral-500">로그인하고 봄펫의 돌봄 기능을 시작해 보세요.</div>
                <button className={`mt-5 w-full ${primaryButton}`}>로그인 화면으로</button>
              </div>
            </div>
          </div>
        </ComponentBlock>

        {/* Cards */}
        <ComponentBlock title="카드">
          <div className="flex flex-wrap gap-5 items-start">
            <Comp label="일정 카드">
              <div className="w-56 border border-neutral-200 rounded-2xl p-4 bg-white shadow-sm flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full" style={{ background: T.blue100 }}>
                    <div className="w-full h-full flex items-center justify-center text-sm">🐶</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold" style={{ color: T.neutral900 }}>코코</div>
                    <div className="text-xs" style={{ color: T.neutral500 }}>말티즈 · 5살</div>
                  </div>
                </div>
                <div className="text-xs" style={{ color: T.neutral600 }}>9월 24일 – 9월 26일</div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: T.blue500 }} />
                    <span className="text-xs font-semibold" style={{ color: T.blue700 }}>진행 중</span>
                  </div>
                  <div className="text-[10px] px-2 py-0.5 rounded-full font-semibold" style={{ background: T.blue50, color: T.blue700 }}>4/12 완료</div>
                </div>
                <div className="w-full rounded-full h-1.5" style={{ background: T.neutral100 }}>
                  <div className="h-1.5 rounded-full w-1/3" style={{ background: T.blue500 }} />
                </div>
              </div>
            </Comp>

            <Comp label="완료 카드">
              <div className="w-56 border-2 rounded-2xl p-4 flex flex-col gap-3" style={{ borderColor: T.blue500, background: T.blue50 }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full" style={{ background: T.blue100 }}>
                    <div className="w-full h-full flex items-center justify-center text-sm">🐱</div>
                  </div>
                  <div>
                    <div className="text-sm font-bold" style={{ color: T.neutral900 }}>나비</div>
                    <div className="text-xs" style={{ color: T.neutral500 }}>코리안숏헤어 · 3살</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: T.blue500 }} />
                  <span className="text-xs font-semibold" style={{ color: T.blue700 }}>모든 돌봄 완료</span>
                </div>
                <div className="w-full rounded-full h-1.5" style={{ background: T.blue100 }}>
                  <div className="h-1.5 rounded-full w-full" style={{ background: T.blue500 }} />
                </div>
              </div>
            </Comp>

            <Comp label="경고 카드">
              <div className="w-56 border border-blue-200 rounded-2xl p-4 flex flex-col gap-2" style={{ background: T.accentLight }}>
                <div className="flex items-center gap-2">
                  <span className="text-sm">⚠️</span>
                  <span className="text-xs font-bold" style={{ color: T.accent }}>미완료 항목 있음</span>
                </div>
                <div className="text-xs" style={{ color: T.blue700 }}>9/25 저녁 사료 급여가<br />아직 체크되지 않았어요</div>
                <button className="mt-1 px-3 py-1.5 rounded-lg text-xs font-bold text-white" style={{ background: T.accent }}>
                  돌봄자에게 연락
                </button>
              </div>
            </Comp>

            <Comp label="정보 인풋 카드">
              <div className="w-56 border border-neutral-200 rounded-2xl p-4 bg-white flex flex-col gap-2">
                <div className="text-xs font-bold mb-1" style={{ color: T.blue700 }}>봄펫은</div>
                <div className="text-xs leading-relaxed" style={{ color: T.neutral700 }}>보호자가 말김 시 돌봄 일정과 주의사항을 하나의 링크로 전달하는 서비스입니다.</div>
              </div>
            </Comp>
          </div>
        </ComponentBlock>

        {/* Tags / Badges */}
        <ComponentBlock title="태그 & 배지">
          <div className="flex flex-wrap gap-3 items-center">
            <TagSpec label="진행 중" bg={T.blue50} color={T.blue700} border={T.blue200} dot={T.blue500} />
            <TagSpec label="완료" bg="#F0FBF0" color="#2D7A3A" border="#A8E6B0" dot="#3CB44B" />
            <TagSpec label="미완료" bg={T.accentLight} color="#C4572E" border={T.blue200} dot={T.accent} />
            <TagSpec label="MVP" bg={T.accentLight} color={T.accent} />
            <TagSpec label="D-2" bg={T.blue50} color={T.blue700} />
            <TagSpec label="강아지" bg={T.neutral100} color={T.neutral700} />
            <TagSpec label="필수" bg="#FEF2F2" color="#DC2626" />
          </div>
          <div className="mt-3 text-xs text-neutral-400">태그: 11px / 500 · 수평 패딩 8px · 세로 4px · 모서리 100px (pill)</div>
        </ComponentBlock>

        {/* Check Items */}
        <ComponentBlock title="체크 항목">
          <div className="grid grid-cols-2 gap-4">
            <div className="border border-neutral-200 rounded-2xl p-4 bg-white flex flex-col gap-2">
              <div className="text-xs font-bold mb-1" style={{ color: T.neutral500 }}>미완료</div>
              <GuideCheckItem label="아침 사료 급여 (200g)" done={false} />
              <GuideCheckItem label="저녁 사료 급여" done={false} />
              <GuideCheckItem label="산책 30분" done={false} />
            </div>
            <div className="border border-neutral-200 rounded-2xl p-4 bg-white flex flex-col gap-2">
              <div className="text-xs font-bold mb-1" style={{ color: T.neutral500 }}>완료</div>
              <GuideCheckItem label="아침 사료 급여 (200g)" done />
              <GuideCheckItem label="저녁 사료 급여" done />
              <GuideCheckItem label="산책 30분" done />
            </div>
          </div>
        </ComponentBlock>

      </section>

      {/* Spacing */}
      <section>
        <GuideHeading number="04" title="간격 & 모서리" />
        <div className="grid grid-cols-2 gap-8">
          <div>
            <div className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-4">Spacing Scale</div>
            <div className="flex flex-col gap-3">
              {[
                { label: "4px", desc: "아이콘·텍스트 간 최소 간격" },
                { label: "8px", desc: "카드 내부 항목 간격" },
                { label: "12px", desc: "컴포넌트 내부 패딩" },
                { label: "16px", desc: "기본 요소 간격, 카드 패딩" },
                { label: "24px", desc: "섹션 내 그룹 간격" },
                { label: "32px", desc: "주요 섹션 간격" },
                { label: "48px", desc: "페이지 단위 여백" },
              ].map(({ label, desc }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="text-xs font-mono text-neutral-500 w-10 shrink-0">{label}</div>
                  <div className="h-4 rounded" style={{ width: label, background: T.blue200, minWidth: 4 }} />
                  <div className="text-xs text-neutral-400">{desc}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold text-neutral-400 uppercase tracking-widest mb-4">Border Radius</div>
            <div className="flex flex-col gap-4">
              {[
                { r: "4px", label: "태그, 인라인 배지" },
                { r: "8px", label: "입력 필드 내부 요소" },
                { r: "12px", label: "버튼" },
                { r: "16px", label: "카드, 모달" },
                { r: "24px", label: "바텀시트, 큰 컨테이너" },
                { r: "9999px", label: "Pill 태그, 아바타" },
              ].map(({ r, label }) => (
                <div key={r} className="flex items-center gap-4">
                  <div className="text-xs font-mono text-neutral-500 w-14 shrink-0">{r}</div>
                  <div className="w-10 h-6 border-2 border-neutral-300 bg-neutral-50" style={{ borderRadius: r }} />
                  <div className="text-xs text-neutral-400">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

/* ─── Style Guide sub-components ────────────────────────────── */
function LogoPreview({ variant }: { variant: typeof logoVariants[number] }) {
  const [failed, setFailed] = useState(false);
  const toFramePercent = (px: number) => `${px / 512 * 100}%`;

  return (
    <figure className="min-w-0 rounded-2xl border border-neutral-200 bg-white p-4">
      <figcaption className="mb-4">
        <h3 className="text-center text-[52.941px] leading-[normal] font-bold break-keep text-black max-lg:text-2xl" style={{ fontFamily: "'NanumSquareRound', 'Noto Sans KR:Light', sans-serif" }}>
          {variant.title}
        </h3>
        <p className="mt-2 text-center font-mono text-sm text-neutral-700">{variant.name}</p>
      </figcaption>
      <div className={`pt-[2.88%] pr-[9.6%] pb-[3.52%] pl-[8.48%] ${variant.splash ? "bg-linear-to-b from-primary-5 to-primary-7" : "bg-white"}`}>
        <div className="relative mx-auto aspect-square w-full max-w-[512px]">
          <div className="absolute inset-0 z-10 border border-red-600" aria-hidden="true" />
          {failed ? (
            <div className="absolute inset-0 grid place-items-center p-2 text-center text-sm text-neutral-900">
              <span className="rounded-lg bg-white p-2">로고 이미지를 불러오지 못했습니다.</span>
            </div>
          ) : (
            <div role="img" aria-label={variant.title} className="absolute inset-0 overflow-hidden">
              {variant.layers.map(({ file, x, y, width }) => (
                <img key={file} src={`${assetPathPrefix}/${file}`} alt="" onError={() => setFailed(true)}
                  className="absolute h-auto -translate-x-1/2"
                  style={{ left: toFramePercent(x), top: toFramePercent(y), width: toFramePercent(width) }} />
              ))}
            </div>
          )}
        </div>
      </div>
    </figure>
  );
}

function GuideHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-baseline gap-3 mb-6 pb-3 border-b-2" style={{ borderColor: T.blue100 }}>
      <span className="text-sm font-bold" style={{ fontFamily: "'TmoneyRoundWind'", color: T.blue700 }}>{number}</span>
      <span className="text-xl font-bold" style={{ color: T.neutral900 }}>{title}</span>
    </div>
  );
}

function ColorScale({ title, description, colors, coreStep }: { title: string; description: string; colors: string[]; coreStep?: number }) {
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="text-sm font-semibold uppercase tracking-widest text-neutral-700">{title}</div>
          <div className="mt-1 text-sm text-neutral-600">{description}</div>
        </div>
        <div className="shrink-0 text-sm text-neutral-600">Light 1 → Dark 10</div>
      </div>
      <div role="region" aria-label={`${title} 1–10 색상표`} tabIndex={0} className="overflow-x-auto rounded-2xl border border-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-8">
        <div className="grid grid-cols-[repeat(10,minmax(5.5rem,1fr))] gap-px bg-neutral-200">
          {colors.map((color, index) => {
            const step = index + 1;
            const isCore = step === coreStep;
            return (
              <div key={color} className="min-w-0 bg-white">
                <div className="flex h-20 items-start justify-end p-2" style={{ background: color }}>
                  {isCore && <span className="rounded-full bg-white px-1.5 py-0.5 text-xs font-bold text-primary-8">CORE</span>}
                </div>
                <div className="grid gap-0.5 px-1 py-2 text-center text-sm text-neutral-700">
                  <span className="font-semibold">{title.split(" ")[0]} {step}</span>
                  <code className="font-mono">{color}</code>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ColorSwatch({ color, label, hex, usage, border }: { color: string; label: string; hex: string; usage: string; border?: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 rounded-xl shrink-0 shadow-sm" style={{ background: color, border: border ? "1px solid #D0E0E0" : undefined }} />
      <div>
        <div className="text-sm font-semibold" style={{ color: T.neutral800 }}>{label}</div>
        <div className="text-xs font-mono" style={{ color: T.neutral400 }}>{hex}</div>
        <div className="text-xs mt-0.5" style={{ color: T.neutral500 }}>{usage}</div>
      </div>
    </div>
  );
}

function StatusMessage({ tone, title, message }: { tone: "error" | "success" | "warning" | "info"; title: string; message: string }) {
  const styles = {
    error: { background: "#FEF2F2", border: "#FECACA", accent: "#DC2626" },
    success: { background: "#F0FDF4", border: "#BBF7D0", accent: "#15803D" },
    warning: { background: "#FFFBEB", border: "#FDE68A", accent: "#B45309" },
    info: { background: primaryScale[0], border: primaryScale[2], accent: primaryScale[7] },
  }[tone];

  return (
    <div className="flex gap-3 rounded-xl border p-4" style={{ background: styles.background, borderColor: styles.border }}>
      <div className="mt-1 h-2 w-2 shrink-0 rounded-full" style={{ background: styles.accent }} />
      <div>
        <div className="text-xs font-bold" style={{ color: styles.accent }}>{title}</div>
        <div className="mt-1 text-xs" style={{ color: T.neutral700 }}>{message}</div>
      </div>
    </div>
  );
}

function TypeRow({ role, size, sample, note, weight, px, upper }: { role: string; size: string; sample: string; note: string; weight: string; px: number; upper?: boolean }) {
  return (
    <div className="grid grid-cols-[120px_1fr_120px] border-b border-neutral-100 last:border-0 hover:bg-neutral-50">
      <div className="px-4 py-4 flex flex-col justify-center">
        <div className="text-xs font-bold" style={{ color: T.neutral700 }}>{role}</div>
        <div className="text-[10px] font-mono" style={{ color: T.neutral400 }}>{size}</div>
      </div>
      <div className="px-4 py-4 flex items-center overflow-hidden">
        <span className={`${weight} truncate`} style={{ fontSize: px, color: T.neutral900, fontFamily: "'NanumSquareRound', sans-serif", textTransform: upper ? "uppercase" : "none", letterSpacing: upper ? "0.08em" : "normal" }}>{sample}</span>
      </div>
      <div className="px-4 py-4 flex items-center">
        <span className="text-[10px]" style={{ color: T.neutral400 }}>{note}</span>
      </div>
    </div>
  );
}

function ComponentBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <div className="text-sm font-bold mb-4" style={{ color: T.neutral700 }}>{title}</div>
      {children}
    </div>
  );
}

function Comp({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: T.neutral400 }}>{label}</div>
      {children}
    </div>
  );
}

function TagSpec({ label, bg, color, border, dot }: { label: string; bg: string; color: string; border?: string; dot?: string }) {
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold" style={{ background: bg, color, border: border ? `1px solid ${border}` : undefined }}>
      {dot && <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: dot }} />}
      {label}
    </div>
  );
}

function GuideCheckItem({ label, done }: { label: string; done: boolean }) {
  return (
    <div className="flex items-center gap-3 py-1">
      <div className="w-5 h-5 rounded-md border-2 shrink-0 flex items-center justify-center" style={{ borderColor: done ? T.blue500 : T.neutral300, background: done ? T.blue500 : "transparent" }}>
        {done && (
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <span className="text-sm" style={{ color: done ? T.neutral400 : T.neutral800, textDecoration: done ? "line-through" : "none", fontFamily: "'NanumSquareRound'" }}>{label}</span>
    </div>
  );
}
