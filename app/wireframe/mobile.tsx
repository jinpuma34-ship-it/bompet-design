"use client";

import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { MobilePreviewPage, DesktopEmbeddedScreen, Screen, PhoneBar, Bar, Placeholder, Btn, CareLinkActions, Tag, Row, CheckItem, CareTask, PlainCareItem, UrgentCareCallout, CareContactFields, SectionLabel, ScheduleSteps, CareDateChips, SectionGroup, type PreviewPet, type PreviewSchedule, examplePets, PetProfileLine, SchedulePreview, emptyHomeNumber, schedulePeriod, previewDateAfter, FirstCareSchedule, SavedCareSchedules, petScheduleExamples, previewFocus, commonScreens, guardianSections, LoginForm, MobilePetSchedules, exceptionScreens, addedScreens, previewInput, exampleCareTasks, PasswordResetPreview, WebPetRegistration, WebSecondaryPage } from "./shared";
export function Wireframes({ careVariant, pets, onNavigate, onRegister, draftPet, onDraftPet }: { careVariant: "checkbox" | "no-checkbox"; pets: PreviewPet[]; onNavigate?: (page: string) => void; onRegister?: (pet: PreviewPet) => void; draftPet?: string; onDraftPet?: (name: string) => void }) {
  const session = useContext(SchedulePreview);
  const [openConfirm, setOpenConfirm] = useState<"daily-detail" | "care-detail" | null>(null);
  const [registrationFrom, setRegistrationFrom] = useState("B-14");
  const [registeredName, setRegisteredName] = useState("");
  const [localPet, setLocalPet] = useState(examplePets[0].id);
  const [period, setPeriod] = useState(() => session ? { start: previewDateAfter(0), end: previewDateAfter(2) } : { start: "2025-09-24", end: "2025-09-26" });
  const [tasks, setTasks] = useState(exampleCareTasks);
  const [notes, setNotes] = useState("산책 시 목줄 필수. 낯선 사람 경계심 있음. 간식은 하루 2개 이하.");
  const [editing, setEditing] = useState(false);
  const [invalidStep, setInvalidStep] = useState<"B-04" | "B-05">("B-04");
  const [shareChoice, setShareChoice] = useState("0");
  const [sharedSchedule, setSharedSchedule] = useState<PreviewSchedule | null>(null);
  const [careDay, setCareDay] = useState(0);
  const [careChecks, setCareChecks] = useState<Record<number, number[]>>({ 0: [0] });
  const [careMemos, setCareMemos] = useState<Record<number, string>>({});
  const [careSubmitted, setCareSubmitted] = useState<number[]>([]);
  const petChoiceGroup = useId();
  const currentScreen = useContext(MobilePreviewPage);
  const selectedPetId = draftPet ?? localPet;
  const setSelectedPetId = onDraftPet ?? setLocalPet;
  const selectablePets = session ? pets : [...examplePets, ...pets];
  const selectedProfile = selectablePets.find((pet) => pet.id === selectedPetId) ?? selectablePets[0] ?? examplePets[0];
  const selectedPet = selectedProfile.name;
  const embedded = useContext(DesktopEmbeddedScreen);
  const go = (page: string) => onNavigate ? () => onNavigate(page) : undefined;
  const finishStep = (next: string) => {
    setEditing(false);
    onNavigate?.(editing ? "B-07" : next);
  };
  const periodLabel = schedulePeriod(period);
  const { start: careStart, end: careEnd } = sharedSchedule ?? period;
  const careDate = (index: number) => {
    const day = Date.parse(careStart);
    return Number.isFinite(day) ? new Date(day + index * 86400000).toISOString().slice(0, 10) : "—";
  };
  const checkedTasks = careChecks[careDay] ?? [];
  const careTasks = sharedSchedule?.tasks ?? tasks;
  const lastCareDay = careDate(careDay) >= careEnd;
  const previewLink = sharedSchedule ? `bompet.app/care/preview-${sharedSchedule.id}` : "bompet.app/care/abc123";
  useEffect(() => {
    if (currentScreen !== "C-01" || !onNavigate) return;
    const timer = window.setTimeout(() => onNavigate("C-A01"), 550);
    return () => window.clearTimeout(timer);
  }, [currentScreen, onNavigate]);
  useEffect(() => {
    if (currentScreen === "B-07") setEditing(false);
  }, [currentScreen]);
  const openRegistration = (from: string) => onNavigate ? () => {
    setRegistrationFrom(from);
    onNavigate("B-03");
  } : undefined;

  return (
    <div className={embedded ? "w-full" : onNavigate ? "mx-auto py-6" : "mx-auto max-w-[1400px] px-4 py-10 sm:px-8"}>
      <SectionGroup title="공통 — 온보딩 & 인증">
        <Screen label="스플래시" number="A-01">
          <PhoneBar />
          <div className="flex flex-col items-center justify-center flex-1 gap-4 px-6">
            <div className="w-16 h-16 bg-neutral-200 rounded-2xl flex items-center justify-center"><div className="text-2xl font-black text-neutral-400">B</div></div>
            <div className="text-sm font-bold text-neutral-700">봄펫</div>
            <div className="text-center text-sm text-neutral-600">돌봄 정보는 링크 하나로,<br />내 반려동물을 안심하고 맡기세요</div>
          </div>
        </Screen>
        <Screen label={commonScreens["A-02"]} number="A-02">
          <PhoneBar /><Bar title="로그인" />
          <div className="flex flex-col gap-3 px-5 py-4 flex-1">
            <SectionLabel label="계정 정보" />
            <LoginForm onLogin={go("B-01")} onSignUp={go("A-03")} onReset={go("A-05")} />
          </div>
        </Screen>
        <Screen label={addedScreens["A-05"][0]} number="A-05">
          <PhoneBar /><Bar title="비밀번호 찾기" /><PasswordResetPreview onBack={go("A-02")} />
        </Screen>
        <Screen label="회원가입" number="A-03">
          <PhoneBar /><Bar title="회원가입" />
          <div className="flex flex-col gap-3 px-5 py-4 flex-1">
            <SectionLabel label="기본 정보" />
            <div className="flex flex-col gap-2.5">
              {[
                ["이름", "이미 사용 중인 이름입니다."],
                ["이메일", "이미 가입된 이메일입니다."],
                ["비밀번호", "영문과 숫자를 포함해 8자 이상 입력해 주세요."],
                ["비밀번호 재입력", "비밀번호가 일치하지 않습니다."],
                ["전화번호", "이미 가입된 전화번호입니다."],
              ].map(([label, message]) => (
                <div key={label}>
                  <div className="mb-1 text-sm font-semibold text-neutral-500">{label}</div>
                  <Placeholder h="h-8" className="border border-red-300 bg-red-50" />
                  <div className="mt-0.5 text-sm text-red-500">{message}</div>
                </div>
              ))}
            </div>
            <div className="flex-1" /><Btn label={onNavigate ? "가입 완료 예시 보기" : "가입 완료"} filled onClick={go("A-04")} />
          </div>
        </Screen>
        <Screen label="회원가입 성공 모달" number="A-04">
          <PhoneBar /><Bar title="회원가입" />
          <div className="flex flex-1 flex-col gap-3 px-5 py-4 opacity-40">
            <SectionLabel label="기본 정보" />
            <Placeholder h="h-9" /><Placeholder h="h-9" /><Placeholder h="h-9" /><Placeholder h="h-9" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 px-5">
            <div className="w-full rounded-2xl bg-white p-5 text-center shadow-lg">
              <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 text-neutral-700">
                <svg width="18" height="14" viewBox="0 0 20 16" fill="none" aria-hidden="true"><path d="M2 8L7.2 13.2L18 2" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <div className="mt-3 text-sm font-bold text-neutral-700">회원가입이 완료됐어요</div>
              <div className="mt-1.5 text-sm leading-relaxed text-neutral-600">로그인하고 봄펫의 돌봄 기능을<br />시작해 보세요.</div>
              <div className="mt-4"><Btn label="로그인 화면으로" filled onClick={go("A-02")} /></div>
            </div>
          </div>
        </Screen>
      </SectionGroup>

      <SectionGroup title="보호자 화면">
        <Screen label="보호자 홈 — 첫 돌봄 일정 만들기" number={emptyHomeNumber}>
          <PhoneBar /><Bar title="봄펫 홈" />
          <div className="flex flex-1 flex-col gap-4 px-4 py-3">
            <FirstCareSchedule pet={session ? pets[0] : undefined} onCreate={go("B-02")} onRegister={openRegistration("B-01")} />
          </div>
        </Screen>
        <Screen label="보호자 홈 — 돌봄 일정 있음" number="B-01">
          <PhoneBar /><Bar title="봄펫 홈" />
          <div className="flex flex-1 flex-col gap-2 px-4 py-3">
            <div className="grid grid-cols-2 gap-1">
              {guardianSections.map(([id, item]) => <Btn key={id} label={item} onClick={go(id)} />)}
            </div>
            <div className="flex items-center justify-between">
              <SectionLabel label="돌봄 일정" />
              {onNavigate ? <div><Btn label="전체 보기" onClick={go("B-12")} /></div> : <div className="mt-2 text-sm font-semibold text-neutral-500">전체 보기 →</div>}
            </div>
            {session ? <SavedCareSchedules schedules={session.schedules} /> : <>
            <div className="rounded-2xl border-2 border-primary-6 bg-primary-1 p-2.5">
              <div className="flex items-start justify-between">
                <div><div className="text-sm font-bold text-neutral-700">코코 · 구피</div><div className="mt-0.5 text-sm text-neutral-600">9/24–9/26 · 돌봄자 김민지</div></div>
                <Tag label="진행 중" />
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-neutral-100"><div className="h-1.5 w-1/3 rounded-full bg-neutral-500" /></div>
              <div className="mt-1 text-sm text-neutral-600">오늘 4개 중 1개 완료</div>
              {onNavigate ? <div className="mt-2"><Btn label="진행 현황 보기" onClick={go("B-09")} /></div> : <div className="text-right text-sm text-neutral-600">상세 보기</div>}
            </div>
            <div className="rounded-2xl border border-neutral-200 p-2.5">
              <div className="flex items-start justify-between">
                <div><div className="text-sm font-bold text-neutral-700">나비</div><div className="mt-0.5 text-sm text-neutral-600">10/02–10/04 · 돌봄자 미정</div></div>
                <Tag label="예정" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-neutral-50 p-2"><div className="text-sm text-neutral-600">오늘의 일지</div><div className="mt-0.5 text-sm font-bold text-neutral-600">5개 기록</div></div>
              <div className="rounded-lg bg-neutral-50 p-2"><div className="text-sm text-neutral-600">활성 공유 링크</div><div className="mt-0.5 text-sm font-bold text-neutral-600">1개</div></div>
            </div>
            </>}
          </div>
          <div className="px-4 pb-5"><Btn label="+ 새 돌봄 일정" filled onClick={go("B-02")} /></div>
        </Screen>
        <Screen label={commonScreens["B-02"]} number="B-02">
          <PhoneBar /><Bar title="반려동물 선택" />
          <div className="flex flex-col gap-3 px-4 py-3 flex-1">
            <SectionLabel label="등록된 동물 선택" />
            {!selectablePets.length && <p className="text-sm text-neutral-600">아직 등록한 반려동물이 없어요. 먼저 반려동물을 추가해 주세요.</p>}
            <div className="grid gap-2">
              {selectablePets.map((pet) => (
                <label key={pet.id} className="flex min-h-11 items-center gap-2 rounded-lg border border-neutral-300 px-3 py-2 text-sm text-neutral-900">
                  <input type="radio" name={petChoiceGroup} checked={selectedProfile.id === pet.id} disabled={!onNavigate} onChange={() => setSelectedPetId(pet.id)} className={`shrink-0 ${previewFocus}`} />
                  <PetProfileLine pet={pet} />
                </label>
              ))}
            </div>
            <Btn label="+ 새 반려동물 등록" onClick={openRegistration("B-02")} />
            <div className="flex-1" />{selectablePets.length > 0 && <Btn label="다음" filled onClick={go("B-04")} />}
          </div>
        </Screen>
        <Screen label="반려동물 등록 — 사진 추가 전" number="B-03">
          <PhoneBar /><Bar title="반려동물 등록" />
          <WebPetRegistration compact onCancel={go(registrationFrom)} onSave={onRegister && onNavigate ? (pet) => {
            onRegister(pet);
            setRegisteredName(pet.name);
            setSelectedPetId(pet.id);
            onNavigate(registrationFrom);
          } : undefined} />
        </Screen>
        <Screen label="반려동물 등록 — 사진 추가 후" number="B-03A">
          <PhoneBar /><Bar title="반려동물 등록" />
          <WebPetRegistration compact showExamplePhoto />
        </Screen>
        <Screen label="돌봄 일정 — 기간" number="B-04">
          <PhoneBar /><Bar title="돌봄 일정 작성" />
          <div className="flex flex-col gap-2 px-4 py-3 flex-1">
            <ScheduleSteps current={0} />
            <SectionLabel label="돌봄 기간" />
            {!onNavigate && <><div className="bg-neutral-100 rounded-lg p-2">
              <div className="mb-1 text-center">
                <span className="text-sm font-semibold text-neutral-500">2025년⌄</span>
              </div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-neutral-600">‹</span>
                <span className="text-sm font-bold text-neutral-600">9월</span>
                <span className="text-sm text-neutral-600">›</span>
              </div>
              <div className="grid grid-cols-7 gap-0.5">{["일","월","화","수","목","금","토"].map(d=><div key={d} className="text-xs text-neutral-600 text-center">{d}</div>)}{[...Array(30)].map((_,i)=><div key={i} className={`text-xs text-center py-0.5 rounded ${i===23||i===24||i===25?"bg-primary-6 text-on-primary":"text-neutral-500"}`}>{i+1}</div>)}</div>
            </div>
            <div className="flex gap-2"><div className="flex-1 border border-neutral-200 rounded-lg px-2 py-1.5 text-sm text-neutral-500">시작: 9월 24일</div><div className="flex-1 border border-neutral-200 rounded-lg px-2 py-1.5 text-sm text-neutral-500">종료: 9월 26일</div></div></>}
            {onNavigate && <div className="grid max-w-md grid-cols-[repeat(auto-fit,minmax(min(100%,9rem),1fr))] gap-2">
              {(["start", "end"] as const).map((key) => <label key={key} className="grid gap-1 text-sm font-semibold text-neutral-700">{key === "start" ? "시작일" : "종료일"}<input className={previewInput} type="date" value={period[key]} onChange={(event) => setPeriod({ ...period, [key]: event.target.value })} /></label>)}
            </div>}
            <div className="flex-1" /><Btn label={editing ? "수정 내용 확인" : "다음 — 할 일 입력"} filled onClick={onNavigate ? () => {
              if (!period.start || !period.end || period.start > period.end) { setInvalidStep("B-04"); onNavigate("D-01"); }
              else finishStep("B-05");
            } : undefined} />
          </div>
        </Screen>
        <Screen label="돌봄 일정 — 할 일" number="B-05">
          <PhoneBar /><Bar title="돌봄 일정 작성" />
          <div className="flex flex-col gap-2 px-4 py-3 flex-1">
            <ScheduleSteps current={1} />
            <SectionLabel label="날짜별 할 일" />
            <div className={onNavigate ? "text-sm text-neutral-700" : "text-sm font-bold text-neutral-600"}>{onNavigate ? "같은 할 일 목록을 일정의 각 날짜에 적용합니다." : "9월 24일 (화)"}</div>
            {onNavigate ? <div className="grid max-w-md gap-2">
              {tasks.map((task, index) => <label key={index} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 text-sm font-semibold text-neutral-700">할 일 {index + 1}<input className={previewInput} value={task} onChange={(event) => setTasks((current) => current.map((item, i) => i === index ? event.target.value : item))} /></label>)}
              <Btn label="+ 할 일 추가" onClick={() => setTasks((current) => [...current, ""])} />
            </div> : <div className="flex flex-col gap-1 border border-neutral-100 rounded-lg px-3 py-2">
              <CareTask label="아침 사료 급여 (200g)" />
              <CareTask label="저녁 사료 급여" />
              <CareTask label="산책 30분" />
              <CareTask label="심장사상충약 투약" />
              <div className="text-sm text-neutral-600 border border-dashed border-neutral-200 rounded px-2 py-1 text-center mt-1">+ 할 일 추가</div>
            </div>}
            <div className="flex-1" /><Btn label={editing ? "수정 내용 확인" : "다음 — 주의사항 입력"} filled onClick={onNavigate ? () => {
              const nextTasks = tasks.map((task) => task.trim()).filter(Boolean);
              if (!nextTasks.length) { setInvalidStep("B-05"); onNavigate("D-01"); return; }
              setTasks(nextTasks);
              finishStep("B-06");
            } : undefined} />
          </div>
        </Screen>
        <Screen label="돌봄 일정 — 주의사항" number="B-06">
          <PhoneBar /><Bar title="돌봄 일정 작성" />
          <div className="flex flex-col gap-2 px-4 py-3 flex-1">
            <ScheduleSteps current={2} />
            <SectionLabel label="주의사항" />
            {onNavigate ? <textarea aria-label="주의사항" className={`${previewInput} max-w-md`} rows={2} value={notes} onChange={(event) => setNotes(event.target.value)} /> : <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-2 min-h-20 text-sm text-neutral-600">{notes}</div>}
            <SectionLabel label="비상 연락처" />
            <Row label="보호자 연락처" value="010-1234-5678" /><Row label="동물병원" value="강남 24시 동물병원" />
            <SectionLabel label="알레르기 / 금지 음식" />
            <div className="flex flex-wrap gap-1"><Tag label="초콜릿 금지" /><Tag label="포도 금지" /><Tag label="양파 금지" /></div>
            <div className="flex-1" /><Btn label={editing ? "수정 내용 확인" : "다음 — 최종 확인"} filled onClick={onNavigate ? () => finishStep("B-07") : undefined} />
          </div>
        </Screen>
        <Screen label="돌봄 일정 — 확인" number="B-07">
          <PhoneBar /><Bar title="최종 확인" />
          <div className="flex flex-col gap-2 px-4 py-3 flex-1">
            <ScheduleSteps current={3} />
            <div className="border border-neutral-200 rounded-xl p-3 flex flex-col gap-1.5">
              <Row label="반려동물" value={selectedPet} /><Row label="기간" value={periodLabel} /><Row label="할 일" value={`하루 ${tasks.length}개 항목`} /><Row label="주의사항" value={notes || "없음"} /><Row label="비상연락처" value="입력 완료" />
            </div>
            {onNavigate && <div className="grid gap-2 sm:grid-cols-3">{([["B-04", "기간 수정"], ["B-05", "할 일 수정"], ["B-06", "주의사항 수정"]] as const).map(([step, label]) => <Btn key={step} label={label} onClick={() => { setEditing(true); onNavigate(step); }} />)}</div>}
            <div className="text-sm text-neutral-600 bg-neutral-50 rounded-lg px-3 py-2">저장 후 공유 링크가 생성됩니다.</div>
            <div className="flex-1" />{!selectablePets.length ? <Btn label="반려동물 추가" filled onClick={openRegistration("B-01")} /> : <Btn label="저장하고 링크 생성" filled onClick={onNavigate ? () => {
              setEditing(false);
              setSharedSchedule(session?.save({ pet: selectedPet, petProfile: selectedProfile, ...period, tasks, notes }) ?? null);
              onNavigate("B-08");
            } : undefined} />}
          </div>
        </Screen>
        <Screen label="공유 링크 생성 완료" number="B-08">
          <PhoneBar /><Bar title="링크 생성 완료" />
          <div className="flex flex-1 flex-col items-center justify-center px-4 pt-4 pb-10">
            <div className="flex w-full max-w-sm -translate-y-[12px] flex-col items-center gap-3">
              <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center text-xl">✓</div>
              <div className="text-sm font-bold text-neutral-700 text-center">돌봄 링크가 생성됐어요!</div>
              {sharedSchedule && <p className="text-center text-sm text-neutral-700">{sharedSchedule.pet} · {schedulePeriod(sharedSchedule)}</p>}
              <CareLinkActions link={previewLink} onOpenCare={onNavigate ? () => { setCareDay(0); setCareChecks({ 0: [0] }); setCareMemos({}); setCareSubmitted([]); onNavigate("C-01"); } : undefined} />
              <div className="text-sm text-neutral-600 text-center">회원가입 없이 확인 가능</div>
              {onNavigate && <Btn label="홈으로 돌아가기" onClick={go("B-01")} />}
            </div>
          </div>
        </Screen>
        <Screen label="진행 현황 확인" number="B-09">
          <PhoneBar /><Bar title="진행 현황" />
          <div className="flex flex-col gap-2 px-4 py-3 flex-1">
            <div className="flex items-center justify-between"><div><div className="text-sm font-bold text-neutral-700">코코 돌봄</div><div className="text-sm text-neutral-600">9/24 — 9/26 · 진행 중</div></div><Tag label="D-2" /></div>
            <div className="w-full bg-neutral-100 rounded-full h-2"><div className="bg-neutral-500 h-2 rounded-full w-1/3" /></div>
            <div className="text-sm text-neutral-600">전체 12개 항목 중 4개 완료</div>
            <SectionLabel label="날짜별 현황" />
            <div className="flex flex-col gap-1">
              <div className="border border-neutral-200 rounded-lg px-3 py-2"><div className="flex justify-between items-center"><span className="text-sm font-bold text-neutral-700">9/24 (화)</span><Tag label="완료 4/4" /></div></div>
              <div className="border border-neutral-200 rounded-lg px-3 py-2"><div className="flex justify-between items-center"><span className="text-sm font-bold text-neutral-700">9/25 (수)</span><Tag label="진행 중 0/4" /></div></div>
              <Placeholder h="h-9" />
            </div>
            <div className="flex-1" /><Btn label="돌봄자에게 메시지 보내기" />
            {onNavigate && <Btn label="일별 상세 보기" onClick={go("B-10")} />}
          </div>
        </Screen>
        <Screen label="일별 상세 현황" number="B-10">
          <PhoneBar /><Bar title="9월 24일 상세" />
          <div className="flex flex-col gap-2 px-4 py-3 flex-1">
            <div className="text-sm text-neutral-500">
              돌봄자: 김민지 · {careVariant === "checkbox" ? "완료 4/4" : "오늘의 돌봄"}
            </div>
            <SectionLabel label="할 일 목록" />
            {careVariant === "checkbox" ? (
              <div className="flex flex-col gap-0.5"><CheckItem label="아침 사료 급여" time="08:30" done /><CheckItem label="저녁 사료 급여" time="18:10" done /><CheckItem label="산책 30분" time="11:20" done /><CheckItem label="심장사상충약 투약" time="20:00" done /></div>
            ) : (
              <div className="flex flex-col"><PlainCareItem label="아침 사료 급여" /><PlainCareItem label="저녁 사료 급여" /><PlainCareItem label="산책 30분" /><PlainCareItem label="심장사상충약 투약" /></div>
            )}
            <SectionLabel label="돌봄자 메모" />
            <div className="bg-neutral-50 border border-neutral-100 rounded-lg px-3 py-2 text-sm text-neutral-500">코코가 오늘 밥을 잘 먹었어요!</div>
            <div className="flex-1" />
            <div className="flex gap-2">
              <Btn
                label={careVariant === "checkbox" ? "확인 완료" : "돌봄 완료"}
                filled
                onClick={careVariant === "no-checkbox" ? () => setOpenConfirm("daily-detail") : go("B-11")}
              />
              <Btn label="문의하기" />
            </div>
          </div>
          {openConfirm === "daily-detail" && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/30 px-5">
              <div className="w-full rounded-xl bg-white p-4 shadow-lg">
                <div className="text-sm font-bold text-neutral-700">정말 하루 일정을 다 했나요?</div>
                <div className="mt-1 text-sm leading-relaxed text-neutral-500">빠진 일정이 있는지 확인해 주세요.</div>
                <div className="mt-4 flex gap-2">
                  <div className="flex-1"><Btn label="취소" onClick={() => setOpenConfirm(null)} /></div>
                  <div className="flex-1"><Btn label="돌봄 완료" filled onClick={() => setOpenConfirm(null)} /></div>
                </div>
              </div>
            </div>
          )}
        </Screen>
        <Screen label="모두 완료 — 종료" number="B-11">
          <PhoneBar /><Bar title="돌봄 완료" />
          <div className="flex flex-col items-center justify-center gap-4 flex-1 px-5">
            <div className="w-14 h-14 bg-neutral-100 rounded-full flex items-center justify-center text-2xl">🐾</div>
            <div className="text-sm font-bold text-neutral-700 text-center">모든 돌봄이 완료됐어요!</div>
            <div className="text-sm text-neutral-600 text-center">코코의 9/24—9/26 돌봄 일정이 모두 확인됐습니다</div>
            <div className="w-full border border-neutral-200 rounded-xl p-3"><Row label="완료 항목" value="12/12" /><Row label="돌봄자" value="김민지" /><Row label="기간" value="3일" /></div>
          </div>
          <div className="px-5 pb-6"><Btn label="홈으로 돌아가기" filled onClick={go("B-01")} /></div>
        </Screen>
        <MobilePetSchedules pets={pets} onCreate={go("B-02")} onProgress={go("B-09")} />
        {([["B-13", "journal"], ["B-14", "pets"], ["B-15", "links"]] as const).map(([id, page]) => (
          <Screen key={id} number={id} label={commonScreens[id]}>
            <PhoneBar /><Bar title={commonScreens[id]} />
            <WebSecondaryPage page={page} pets={pets} registeredName={registeredName} compact onOpenRegistration={openRegistration("B-14")} onOpenSchedule={go("B-16")} />
          </Screen>
        ))}
        <Screen label={addedScreens["B-16"][0]} number="B-16">
          <PhoneBar /><Bar title="공유할 일정 선택" />
          <div className="grid gap-3 p-4 text-sm text-neutral-700">
            {session?.schedules.length === 0 ? <p>공유할 돌봄 일정이 없어요. 먼저 새 일정을 만들어 주세요.</p> : <>
              <label className="grid gap-1 font-semibold">기존 돌봄 일정<select className={previewInput} disabled={!onNavigate} value={shareChoice} onChange={(event) => setShareChoice(event.target.value)}>
                {session ? session.schedules.map((item, index) => <option key={item.id} value={index}>{item.pet} / {schedulePeriod(item)}</option>)
                  : petScheduleExamples.map((item, index) => <option key={item.period} value={index}>{item.pets.join(" · ")} / {item.period} / {item.status}</option>)}
              </select></label>
              <Btn label="선택한 일정의 링크 확인" filled onClick={onNavigate ? () => {
                const schedule = session?.schedules[Number(shareChoice)];
                if (!schedule) return;
                setSharedSchedule(schedule);
                onNavigate("B-08");
              } : undefined} />
            </>}
            <Btn label="+ 새 돌봄 일정 만들기" onClick={go("B-02")} />
            <Btn label="공유 링크 목록으로" onClick={go("B-15")} />
          </div>
        </Screen>
      </SectionGroup>

      <SectionGroup title="돌봄자 공통 화면 (비회원 링크 접속)">
        <Screen label="링크 접속 — 로딩" number="C-01">
          <PhoneBar />
          <div className="flex flex-col items-center justify-center flex-1 gap-4 px-5">
            <div className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center text-xl font-black text-neutral-400">B</div>
            <div className="text-sm text-neutral-500 text-center">돌봄 일정을<br />불러오는 중...</div>
            <div className="w-8 h-8 border-2 border-neutral-300 border-t-neutral-600 rounded-full" />
          </div>
        </Screen>
        <Screen label={exceptionScreens["C-02"][0]} number="C-02">
          <PhoneBar /><Bar title="돌봄 링크" mobileOnly />
          <div className="flex flex-col items-center justify-center flex-1 gap-4 px-5">
            <div className="text-3xl">⚠️</div>
            <div className="text-sm font-bold text-neutral-700 text-center">링크를 확인할 수 없어요</div>
            <div className="text-sm text-neutral-600 text-center">링크가 만료됐거나 잘못된 주소입니다</div>
            <div className="w-full bg-neutral-50 border border-neutral-100 rounded-lg px-3 py-2 text-sm text-neutral-500 text-center">보호자에게 새 링크를 요청해 주세요</div>
            <p className="text-center text-sm text-neutral-700">실제 연락은 미리보기에서 하지 않습니다.</p>
          </div>
        </Screen>
      </SectionGroup>

      {careVariant === "checkbox" && (
      <SectionGroup title="돌봄자 화면 — 체크박스 버전">
        <Screen label="일정 확인 화면" number="C-A01">
          <PhoneBar />{onNavigate && <Bar title="돌봄 일정" mobileOnly />}
          <div className="grid shrink-0 gap-2 border-b border-neutral-100 px-4 py-3">
            <PetProfileLine pet={onNavigate ? sharedSchedule?.petProfile ?? selectedProfile : examplePets[0]} />
            <p className="text-sm text-neutral-600">보호자: 박지은 · {onNavigate ? schedulePeriod(sharedSchedule ?? period) : "9/24–9/26"}</p>
          </div>
          {onNavigate ? <div className="grid gap-3 p-4 text-sm text-neutral-700">
            <p className="font-bold">{careDate(careDay)} 돌봄 일정</p>
            <div className="flex gap-2">
              {careDay > 0 && <Btn label="전날" onClick={() => setCareDay(careDay - 1)} />}
              {!lastCareDay && <Btn label="다음 날" onClick={() => setCareDay(careDay + 1)} />}
            </div>
            <p role="status">할 일 {checkedTasks.length}/{careTasks.length} 완료</p>
            {careTasks.map((task, index) => <label key={index} className="flex min-h-11 items-center gap-2 rounded-lg border border-neutral-300 px-3">
              <input type="checkbox" className={previewFocus} checked={checkedTasks.includes(index)} disabled={careSubmitted.includes(careDay)} onChange={(event) => setCareChecks({ ...careChecks, [careDay]: event.target.checked ? [...checkedTasks, index] : checkedTasks.filter((item) => item !== index) })} />{task}
            </label>)}
            <p>주의사항: {(sharedSchedule?.notes ?? notes) || "없음"}</p>
            {sharedSchedule?.petProfile?.notes && <p className="whitespace-pre-wrap break-words">반려동물 특이사항: {sharedSchedule.petProfile.notes}</p>}
            {careSubmitted.includes(careDay) ? <Btn label="완료 내역 보기" filled onClick={go("C-A03")} /> : checkedTasks.length === careTasks.length ? <Btn label="완료 내용 확인" filled onClick={go("C-A02")} /> : <p>할 일을 모두 체크하면 완료 내용을 확인할 수 있어요.</p>}
          </div> : <div className="flex flex-col gap-1.5 px-4 py-2 flex-1">
            <CareDateChips />
            <div className="w-full bg-neutral-100 rounded-full h-1.5"><div className="bg-neutral-500 h-1.5 rounded-full w-1/4" /></div>
            <div className="text-sm text-neutral-600">오늘의 돌봄 1/4 완료</div>
            <SectionLabel label="오늘 할 일" />
            <div className="flex flex-col gap-0.5"><CheckItem label="아침 사료 급여 (200g)" time="08:30" photoAttach done /><CheckItem label="저녁 사료 급여" time="18:00" photoAttach /><CheckItem label="산책 30분" time="11:00" photoAttach /><CheckItem label="심장사상충약 투약" time="20:00" photoAttach /></div>
            <SectionLabel label="주의사항" />
            <div className="text-sm text-neutral-500 bg-neutral-50 rounded-lg px-2 py-1.5">목줄 필수. 초콜릿·포도 금지.</div>
            <CareContactFields />
            <UrgentCareCallout />
          </div>}
        </Screen>
        <Screen label="완료 체크" number="C-A02">
          <PhoneBar /><Bar title={onNavigate ? `완료 체크 — ${careDate(careDay)}` : "완료 체크 — 9/24"} />
          {onNavigate ? <div className="grid gap-3 p-4 text-sm text-neutral-700">
            <p>{careDate(careDay)} · 할 일 {checkedTasks.length}/{careTasks.length} 완료</p>
            <label className="grid max-w-md gap-1 font-semibold">돌봄 메모 (선택)<textarea className={previewInput} rows={2} value={careMemos[careDay] ?? ""} onChange={(event) => setCareMemos({ ...careMemos, [careDay]: event.target.value })} /></label>
            <Btn label="오늘의 소식 전하기" filled onClick={() => {
              setCareSubmitted((current) => current.includes(careDay) ? current : [...current, careDay]);
              if (sharedSchedule) session?.report({ scheduleId: sharedSchedule.id, pet: sharedSchedule.pet, date: careDate(careDay), memo: careMemos[careDay] ?? "" });
              onNavigate("C-A03");
            }} />
            <Btn label="체크 목록으로 돌아가기" onClick={go("C-A01")} />
          </div> : <div className="flex flex-col gap-2 px-4 py-3 flex-1">
            <SectionLabel label="할 일 체크" />
            <div className="flex flex-col gap-0.5"><CheckItem label="아침 사료 급여" time="08:30" done /><CheckItem label="저녁 사료 급여" time="18:10" done /><CheckItem label="산책 30분" time="11:20" done /><CheckItem label="심장사상충약 투약" time="20:00" done /></div>
            <SectionLabel label="메모 (선택)" />
            <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-2 min-h-14 text-sm text-neutral-600">오늘 돌봄 내용을 간단히 남겨주세요...</div>
            <div className="flex-1" /><div className="text-sm text-neutral-600 text-center">완료 시 보호자에게 알림 전송</div>
            <Btn label="오늘의 소식 전하기" filled />
          </div>}
        </Screen>
        <Screen label="돌봄 완료 — 돌봄자" number="C-A03">
          <PhoneBar /><Bar title="돌봄 완료" mobileOnly />
          <div className="flex flex-col items-center justify-center gap-4 flex-1 px-5">
            <div className="w-14 h-14 bg-neutral-100 rounded-full flex items-center justify-center text-2xl">✓</div>
            <div className="text-sm font-bold text-neutral-700 text-center">오늘 돌봄 완료!</div>
            <div className="text-sm text-neutral-700 text-center">{onNavigate ? "이 미리보기에서만 완료로 표시되며, 실제 알림은 전송되지 않습니다." : "보호자에게 완료 알림을 보냈어요"}</div>
            {onNavigate && careMemos[careDay] && <p className="w-full break-words rounded-lg border border-neutral-200 p-3 text-sm text-neutral-700">{careMemos[careDay]}</p>}
          </div>
          <div className="grid gap-2 px-5 pb-6">
            {(!onNavigate || !lastCareDay) && <Btn label="내일 일정 보기" filled onClick={onNavigate ? () => { setCareDay(careDay + 1); onNavigate("C-A01"); } : undefined} />}
            <Btn label="공유 링크 화면으로 돌아가기" onClick={go("B-08")} />
          </div>
        </Screen>
      </SectionGroup>
      )}

      {careVariant === "no-checkbox" && (
      <SectionGroup title="돌봄자 화면 — 체크박스 없는 버전">
        <Screen label="일정 확인 화면" number="C-B01">
          <PhoneBar />
          <div className="px-4 py-3 border-b border-neutral-100 shrink-0"><div className="flex items-center gap-2"><div className="w-7 h-7 bg-neutral-200 rounded-full shrink-0" /><div><div className="text-sm font-bold text-neutral-700">코코 돌봄 일정</div><div className="text-sm text-neutral-600">보호자: 박지은 · 9/24–9/26</div></div></div></div>
          <div className="flex flex-col gap-1.5 px-4 py-2 flex-1">
            <CareDateChips />
            <div className="w-full bg-neutral-100 rounded-full h-1.5"><div className="bg-neutral-500 h-1.5 rounded-full w-1/3" /></div>
            <div className="text-sm text-neutral-600">전체 일정 1/3일 진행</div>
            <SectionLabel label="오늘 할 일" />
            <div className="flex flex-col"><PlainCareItem label="아침 사료 급여 (200g)" /><PlainCareItem label="저녁 사료 급여" /><PlainCareItem label="산책 30분" /><PlainCareItem label="심장사상충약 투약" /></div>
            <SectionLabel label="주의사항" />
            <div className="text-sm text-neutral-500 bg-neutral-50 rounded-lg px-2 py-1.5">목줄 필수. 초콜릿·포도 금지.</div>
            <CareContactFields />
          </div>
        </Screen>
        <Screen label="일별 상세 현황" number="C-B02">
          <PhoneBar /><Bar title="9월 24일 상세" />
          <div className="flex flex-col gap-2 px-4 py-3 flex-1">
            <div className="w-full bg-neutral-100 rounded-full h-1.5"><div className="bg-neutral-500 h-1.5 rounded-full w-1/3" /></div>
            <div className="text-sm text-neutral-600">전체 일정 1/3일 진행</div>
            <SectionLabel label="오늘 할 일" />
            <div className="flex flex-col"><PlainCareItem label="아침 사료 급여" /><PlainCareItem label="저녁 사료 급여" /><PlainCareItem label="산책 30분" /><PlainCareItem label="심장사상충약 투약" /></div>
            <SectionLabel label="메모 (선택)" />
            <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-2 min-h-14 text-sm text-neutral-600">오늘 돌봄 내용을 간단히 남겨주세요...</div>
            <div className="flex-1" />
            <Btn label="돌봄 완료" filled onClick={() => setOpenConfirm("care-detail")} />
          </div>
          {openConfirm === "care-detail" && (
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/30 px-5">
              <div className="w-full rounded-xl bg-white p-4 shadow-lg">
                <div className="text-sm font-bold text-neutral-700">정말 하루 일정을 다 했나요?</div>
                <div className="mt-1 text-sm leading-relaxed text-neutral-500">빠진 일정이 있는지 확인해 주세요.</div>
                <div className="mt-4 flex gap-2">
                  <div className="flex-1"><Btn label="취소" onClick={() => setOpenConfirm(null)} /></div>
                  <div className="flex-1"><Btn label="돌봄 완료" filled onClick={() => setOpenConfirm(null)} /></div>
                </div>
              </div>
            </div>
          )}
        </Screen>
        <Screen label="돌봄 완료 — 돌봄자" number="C-B03">
          <PhoneBar /><Bar title="돌봄 완료" mobileOnly />
          <div className="flex flex-col items-center justify-center gap-4 flex-1 px-5">
            <div className="w-14 h-14 bg-neutral-100 rounded-full flex items-center justify-center text-2xl">✓</div>
            <div className="text-sm font-bold text-neutral-700 text-center">오늘 돌봄 완료!</div>
            <div className="text-sm text-neutral-600 text-center">보호자에게 오늘의 소식을 보냈어요</div>
            <div className="w-full border border-neutral-200 rounded-xl px-3 py-2 text-center text-sm text-neutral-500">내일 9/25일 일정도 확인하세요</div>
          </div>
          <div className="px-5 pb-6"><Btn label="내일 일정 보기" /></div>
        </Screen>
      </SectionGroup>
      )}

      <SectionGroup title="예외 및 오류 처리 화면">
        <Screen label={exceptionScreens["D-01"][0]} number="D-01">
          <PhoneBar /><Bar title="돌봄 일정 작성" />
          <div className="flex flex-col gap-2 px-4 py-3 flex-1">
            <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-800">입력 내용을 확인해 주세요</p>
            {(onNavigate && invalidStep === "B-05" ? [["날짜별 할 일", "할 일을 1개 이상 추가해 주세요."]] : onNavigate && (!period.start || !period.end || period.start > period.end) ? [
              ["돌봄 기간", !period.start || !period.end ? "시작일과 종료일을 모두 선택해 주세요." : "종료일은 시작일보다 앞설 수 없어요."],
            ] : [
              ["돌봄 시작일", "시작일을 선택해 주세요."],
              ["돌봄 종료일", "종료일은 시작일 이후로 선택해 주세요."],
              ["날짜별 할 일", "할 일을 1개 이상 추가해 주세요."],
            ]).map(([label, message]) => (
              <div key={label}>
                <div className="mb-1 text-sm font-semibold text-neutral-700">{label}</div>
                <Placeholder h="h-7" className="border border-red-300 bg-red-50" />
                <p className="mt-1 text-sm text-red-800">{message}</p>
              </div>
            ))}
            <div className="flex-1" /><Btn label="일정 입력으로 돌아가기" filled onClick={go(invalidStep)} />
          </div>
        </Screen>
        <Screen label={exceptionScreens["D-02"][0]} number="D-02">
          <PhoneBar /><Bar title="진행 현황" />
          <div className="flex flex-col gap-2 px-4 py-3 flex-1">
            <div className="rounded-lg border border-yellow-200 bg-yellow-50 px-3 py-2 text-sm text-yellow-900"><p className="font-bold">9/25 일정 미완료</p><p className="mt-1">돌봄 예정 시간이 지났지만 아직 기록되지 않았어요.</p></div>
            <SectionLabel label="미완료 항목" />
            {careVariant === "checkbox" ? (
              <div className="flex flex-col gap-0.5"><CheckItem label="저녁 사료 급여" /><CheckItem label="산책 30분" /></div>
            ) : (
              <div className="flex flex-col"><PlainCareItem label="저녁 사료 급여" /><PlainCareItem label="산책 30분" /></div>
            )}
            <div className="flex-1" /><div className="flex flex-col gap-2"><Btn label="돌봄자에게 카카오 메시지" filled /><Btn label="전화 연결" /></div>
            {onNavigate && <Btn label="진행 현황으로 돌아가기" onClick={go("B-09")} />}
          </div>
        </Screen>
        <Screen label={exceptionScreens["D-03"][0]} number="D-03">
          <PhoneBar /><Bar title="저장 실패" mobileOnly />
          <div className="flex flex-col items-center justify-center gap-4 flex-1 px-5">
            <div className="text-3xl">⚠️</div>
            <div className="text-center text-base font-bold text-neutral-900">저장에 실패했어요</div>
            <p className="text-center text-sm text-neutral-700">네트워크 연결을 확인하거나 잠시 후 다시 시도해 주세요.</p>
            <div className="flex w-full flex-col gap-2"><Btn label={onNavigate ? "저장 확인 화면으로 돌아가기" : "다시 시도"} filled onClick={go("B-07")} /><Btn label="임시 저장 후 나가기" onClick={go("B-17")} /></div>
          </div>
        </Screen>
        <Screen label={addedScreens["B-17"][0]} number="B-17">
          <PhoneBar /><Bar title="임시 저장한 일정" />
          <div className="grid gap-3 p-4 text-sm text-neutral-700">
            <p role="status">이 미리보기에서만 초안을 이어서 볼 수 있어요. 새로고침하면 사라집니다.</p>
            <p className="rounded-lg border border-neutral-200 p-3">{selectedPet} · {periodLabel} · 할 일 {tasks.length}개</p>
            <Btn label="이어서 작성하기" filled onClick={go("B-07")} />
          </div>
        </Screen>
        <Screen label={exceptionScreens["D-04"][0]} number="D-04">
          <PhoneBar /><Bar title="오류 상태 패턴" />
          <div className="flex flex-1 flex-col gap-2 px-4 py-3">
            <p className="text-sm leading-relaxed text-neutral-700">오류의 이유와 사용자가 취할 수 있는 다음 행동을 함께 안내합니다.</p>
            {[
              ["필수값 / 형식", "입력값을 확인해 주세요", "필드 하단 안내"],
              ["중복 정보", "이미 가입된 이메일입니다", "로그인 또는 찾기"],
              ["인증 실패", "비밀번호가 일치하지 않습니다", "재입력 · 비밀번호 찾기"],
              ["권한 / 만료", "접근할 수 없는 링크입니다", "새 링크 요청"],
              ["네트워크 / 서버", "저장에 실패했습니다", "재시도 · 임시 저장"],
            ].map(([type, message, action]) => (
              <div key={type} className="rounded-lg border border-neutral-200 p-2.5">
                <div className="flex flex-wrap items-center justify-between gap-1 text-sm text-neutral-700"><strong>{type}</strong><span>{action}</span></div>
                <p className="mt-1 text-sm text-red-800">{message}</p>
              </div>
            ))}
          </div>
        </Screen>
      </SectionGroup>
    </div>
  );
}

