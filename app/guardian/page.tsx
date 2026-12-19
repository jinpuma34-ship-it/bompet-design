"use client";

import Link from "next/link";
import { ButtonLink, Card, ProgressBar, SectionLabel, Tag } from "@/components/ui";
import { useSession } from "@/lib/auth";
import { formatPeriod, scheduleStatus, usePets, useSchedules } from "@/lib/data";

export default function GuardianHome() {
  const { user } = useSession();
  const pets = usePets(user?.id);
  const schedules = useSchedules(user?.id);

  // 돌봄 일정이 아직 없는 경우 (와이어프레임 B-01A)
  if (schedules.length === 0) {
    return (
      <div className="flex flex-1 flex-col gap-4">
        <p className="text-sm text-neutral-700">{user?.name}님, 안녕하세요.</p>
        <Card className="grid flex-1 content-center justify-items-center gap-3 border-dashed border-primary-3 bg-primary-1 py-10 text-center">
          <div className="text-base font-bold text-neutral-900">봄펫이 처음이신가요?</div>
          <p className="text-sm text-neutral-700">
            {pets.length === 0 ? "반려동물을 먼저 등록해보세요!" : "첫 돌봄 일정을 만들고 링크로 공유해 보세요."}
          </p>
          <div className="mt-2 w-full max-w-xs">
            {pets.length === 0 ? (
              <ButtonLink href="/guardian/pets/new">반려동물 추가</ButtonLink>
            ) : (
              <ButtonLink href="/guardian/schedules/new">첫 돌봄 일정 만들기</ButtonLink>
            )}
          </div>
        </Card>
      </div>
    );
  }

  // 최근에 만든 일정이 위로 오게 정렬
  const sorted = [...schedules].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="flex flex-1 flex-col gap-3">
      <div className="flex items-center justify-between">
        <SectionLabel>돌봄 일정</SectionLabel>
        <span className="text-xs text-neutral-600">{user?.name}님</span>
      </div>

      {sorted.map((schedule) => {
        const pet = pets.find((p) => p.id === schedule.petId);
        const status = scheduleStatus(schedule);
        const total = schedule.tasks.length;
        return (
          <Link key={schedule.id} href={`/guardian/schedules/${schedule.id}`} className="block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-8">
            <Card selected={status === "진행 중"}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-neutral-900">{pet?.name ?? "삭제된 반려동물"}</div>
                  <div className="mt-0.5 text-sm text-neutral-600">{formatPeriod(schedule.start, schedule.end)} · 하루 {total}개 할 일</div>
                </div>
                <Tag>{status}</Tag>
              </div>
              <div className="mt-3">
                <ProgressBar done={0} total={Math.max(total, 1)} />
              </div>
            </Card>
          </Link>
        );
      })}

      <div className="mt-auto pt-4">
        <ButtonLink href="/guardian/schedules/new">+ 새 돌봄 일정</ButtonLink>
      </div>
    </div>
  );
}
