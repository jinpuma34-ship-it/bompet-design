"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, ButtonLink, Card, Field, Input, SectionLabel, Textarea } from "@/components/ui";
import { useSession } from "@/lib/auth";
import { addSchedule, formatPeriod, usePets } from "@/lib/data";

const stepLabels = ["기간", "할 일", "주의사항", "확인"];

export default function NewSchedulePage() {
  const router = useRouter();
  const { user } = useSession();
  const pets = usePets(user?.id);

  // 0: 반려동물 선택 → 1: 기간 → 2: 할 일 → 3: 주의사항 → 4: 최종 확인
  const [step, setStep] = useState(0);
  const [petId, setPetId] = useState("");
  const [period, setPeriod] = useState({ start: "", end: "" });
  const [tasks, setTasks] = useState<string[]>(["", ""]);
  const [notes, setNotes] = useState("");
  const [guardianPhone, setGuardianPhone] = useState("");
  const [hospital, setHospital] = useState("");
  const [error, setError] = useState("");

  const selectedPetId = petId || pets[0]?.id || "";
  const selectedPet = pets.find((p) => p.id === selectedPetId);
  const cleanTasks = tasks.map((t) => t.trim()).filter(Boolean);
  const phone = guardianPhone || user?.phone || "";

  function next(from: number) {
    setError("");
    if (from === 1 && (!period.start || !period.end || period.start > period.end)) {
      return setError("시작일과 종료일을 확인해 주세요. 종료일은 시작일 이후여야 해요.");
    }
    if (from === 2 && cleanTasks.length === 0) {
      return setError("할 일을 한 개 이상 입력해 주세요.");
    }
    setStep(from + 1);
  }

  function save() {
    if (!user || !selectedPet) return;
    const schedule = addSchedule(user.id, {
      petId: selectedPet.id,
      start: period.start,
      end: period.end,
      tasks: cleanTasks,
      notes: notes.trim(),
      guardianPhone: phone,
      hospital: hospital.trim(),
    });
    router.replace(`/guardian/schedules/${schedule.id}?created=1`);
  }

  // 반려동물이 없으면 먼저 등록하도록 안내
  if (pets.length === 0) {
    return (
      <div className="grid flex-1 content-center justify-items-center gap-3 text-center">
        <p className="text-sm text-neutral-700">아직 등록한 반려동물이 없어요. 먼저 반려동물을 추가해 주세요.</p>
        <div className="w-full max-w-xs">
          <ButtonLink href="/guardian/pets/new">반려동물 추가</ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col gap-4">
      <h1 className="text-lg font-bold text-neutral-900">{step === 0 ? "반려동물 선택" : step === 4 ? "최종 확인" : "돌봄 일정 작성"}</h1>

      {step > 0 && (
        <ol className="grid grid-cols-4 gap-1 text-center text-xs font-semibold" aria-label="작성 단계">
          {stepLabels.map((label, index) => (
            <li
              key={label}
              aria-current={index === step - 1 ? "step" : undefined}
              className={`rounded py-1.5 ${index === step - 1 ? "bg-primary-6 text-on-primary" : "bg-neutral-100 text-neutral-700"}`}
            >
              {label}
            </li>
          ))}
        </ol>
      )}

      {step === 0 && (
        <>
          <SectionLabel>등록된 동물 선택</SectionLabel>
          <div className="grid gap-2">
            {pets.map((pet) => (
              <label key={pet.id} className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-sm ${pet.id === selectedPetId ? "border-2 border-primary-6 bg-primary-1" : "border border-neutral-200 bg-white"}`}>
                <input type="radio" name="pet" checked={pet.id === selectedPetId} onChange={() => setPetId(pet.id)} />
                <span>
                  <span className="block font-bold text-neutral-900">{pet.name}</span>
                  <span className="text-neutral-600">{pet.kind} · {pet.breed} · {pet.age}</span>
                </span>
              </label>
            ))}
          </div>
          <Link href="/guardian/pets/new" className="text-center text-sm font-bold text-primary-8 underline underline-offset-4">
            + 새 반려동물 등록
          </Link>
        </>
      )}

      {step === 1 && (
        <>
          <SectionLabel>돌봄 기간</SectionLabel>
          <div className="grid grid-cols-2 gap-3">
            <Field label="시작일">
              <Input type="date" value={period.start} onChange={(e) => setPeriod({ ...period, start: e.target.value })} />
            </Field>
            <Field label="종료일">
              <Input type="date" value={period.end} onChange={(e) => setPeriod({ ...period, end: e.target.value })} />
            </Field>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <SectionLabel>날짜별 할 일</SectionLabel>
          <p className="text-sm text-neutral-700">같은 할 일 목록을 일정의 각 날짜에 적용합니다.</p>
          <div className="grid gap-2">
            {tasks.map((task, index) => (
              <Field key={index} label={`할 일 ${index + 1}`}>
                <Input
                  placeholder={index === 0 ? "예: 아침 사료 급여 (200g)" : "예: 산책 30분"}
                  value={task}
                  onChange={(e) => setTasks((current) => current.map((item, i) => (i === index ? e.target.value : item)))}
                />
              </Field>
            ))}
            <Button variant="secondary" onClick={() => setTasks((current) => [...current, ""])}>
              + 할 일 추가
            </Button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <Field label="주의사항">
            <Textarea rows={4} placeholder="예: 산책 시 목줄 필수. 간식은 하루 2개 이하." value={notes} onChange={(e) => setNotes(e.target.value)} />
          </Field>
          <SectionLabel>비상 연락처</SectionLabel>
          <Field label="보호자 연락처">
            <Input type="tel" value={phone} onChange={(e) => setGuardianPhone(e.target.value)} />
          </Field>
          <Field label="동물병원 (선택)">
            <Input placeholder="예: 강남 24시 동물병원" value={hospital} onChange={(e) => setHospital(e.target.value)} />
          </Field>
        </>
      )}

      {step === 4 && selectedPet && (
        <>
          <Card className="grid gap-2 text-sm">
            <Row label="반려동물" value={selectedPet.name} />
            <Row label="기간" value={formatPeriod(period.start, period.end)} />
            <Row label="할 일" value={`하루 ${cleanTasks.length}개: ${cleanTasks.join(", ")}`} />
            <Row label="주의사항" value={notes.trim() || "없음"} />
            <Row label="비상 연락처" value={[phone, hospital.trim()].filter(Boolean).join(" · ") || "없음"} />
          </Card>
          <div className="grid grid-cols-3 gap-2">
            <Button variant="secondary" onClick={() => setStep(1)}>기간 수정</Button>
            <Button variant="secondary" onClick={() => setStep(2)}>할 일 수정</Button>
            <Button variant="secondary" onClick={() => setStep(3)}>주의사항</Button>
          </div>
          <p className="rounded-lg bg-neutral-50 px-3 py-2 text-sm text-neutral-700">저장 후 공유 링크가 생성됩니다.</p>
        </>
      )}

      {error && (
        <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      )}

      <div className="mt-auto grid grid-cols-[1fr_2fr] gap-2 pt-4">
        {step > 0 ? (
          <Button variant="secondary" onClick={() => { setError(""); setStep(step - 1); }}>
            이전
          </Button>
        ) : (
          <ButtonLink href="/guardian" variant="secondary">
            취소
          </ButtonLink>
        )}
        {step < 4 ? (
          <Button onClick={() => next(step)}>{step === 0 ? "다음" : step === 3 ? "다음 — 최종 확인" : step === 1 ? "다음 — 할 일 입력" : "다음 — 주의사항 입력"}</Button>
        ) : (
          <Button onClick={save}>저장하고 링크 생성</Button>
        )}
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[5rem_1fr] gap-2 border-b border-neutral-100 pb-2 last:border-0 last:pb-0">
      <span className="text-neutral-600">{label}</span>
      <span className="break-words text-neutral-900">{value}</span>
    </div>
  );
}
