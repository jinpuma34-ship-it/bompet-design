"use client";

import { useParams, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button, ButtonLink, Card, ProgressBar, SectionLabel, Tag } from "@/components/ui";
import { useSession } from "@/lib/auth";
import { daysBetween, formatPeriod, scheduleStatus, usePets, useSchedules } from "@/lib/data";

const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

function dayLabel(date: string) {
  const d = new Date(`${date}T00:00:00`);
  return `${d.getMonth() + 1}/${d.getDate()} (${weekdays[d.getDay()]})`;
}

export default function ScheduleDetail() {
  const { id } = useParams<{ id: string }>();
  const created = useSearchParams().get("created") === "1";
  const { user } = useSession();
  const pets = usePets(user?.id);
  const schedules = useSchedules(user?.id);
  const [copied, setCopied] = useState(false);

  const schedule = schedules.find((s) => s.id === id);
  if (!schedule) {
    return (
      <div className="grid flex-1 content-center justify-items-center gap-3 text-center">
        <p className="text-sm text-neutral-700">일정을 찾을 수 없어요.</p>
        <div className="w-full max-w-xs">
          <ButtonLink href="/guardian">홈으로 돌아가기</ButtonLink>
        </div>
      </div>
    );
  }

  const pet = pets.find((p) => p.id === schedule.petId);
  const days = daysBetween(schedule.start, schedule.end);
  const total = days.length * schedule.tasks.length;
  const link = `${window.location.origin}/care/${schedule.token}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("링크를 복사해 주세요.", link);
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-4">
      {created && (
        <Card selected className="grid justify-items-center gap-2 text-center">
          <div className="grid size-12 place-items-center rounded-full bg-green-50 text-xl text-green-700" aria-hidden="true">✓</div>
          <div className="text-sm font-bold text-neutral-900">돌봄 링크가 생성됐어요!</div>
          <p className="text-sm text-neutral-700">회원가입 없이 확인할 수 있어요.</p>
        </Card>
      )}

      <Card className="grid gap-2">
        <SectionLabel>공유 링크</SectionLabel>
        <p className="break-all rounded-lg bg-neutral-50 px-3 py-2 text-xs text-neutral-700">{link}</p>
        <Button onClick={copyLink}>{copied ? "복사했어요!" : "링크 복사"}</Button>
      </Card>

      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-bold text-neutral-900">{pet?.name ?? "삭제된 반려동물"} 돌봄</div>
          <div className="text-sm text-neutral-600">{formatPeriod(schedule.start, schedule.end)}</div>
        </div>
        <Tag>{scheduleStatus(schedule)}</Tag>
      </div>
      <ProgressBar done={0} total={Math.max(total, 1)} />
      <div className="text-sm text-neutral-600">전체 {total}개 항목 중 0개 완료</div>

      <SectionLabel>날짜별 현황</SectionLabel>
      <div className="grid gap-2">
        {days.map((day) => (
          <div key={day} className="flex items-center justify-between rounded-xl border border-neutral-200 px-3 py-2.5">
            <span className="text-sm font-bold text-neutral-900">{dayLabel(day)}</span>
            <Tag>{`대기 0/${schedule.tasks.length}`}</Tag>
          </div>
        ))}
      </div>

      <SectionLabel>할 일</SectionLabel>
      <ul className="grid list-disc gap-1 pl-5 text-sm text-neutral-700">
        {schedule.tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>

      {schedule.notes && (
        <>
          <SectionLabel>주의사항</SectionLabel>
          <p className="rounded-xl bg-neutral-50 px-3 py-2 text-sm text-neutral-700">{schedule.notes}</p>
        </>
      )}

      <div className="mt-auto pt-4">
        <ButtonLink href="/guardian" variant="secondary">
          홈으로 돌아가기
        </ButtonLink>
      </div>
    </div>
  );
}
