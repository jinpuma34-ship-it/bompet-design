"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, ButtonLink, Field, Input, Select, Textarea } from "@/components/ui";
import { useSession } from "@/lib/auth";
import { addPet } from "@/lib/data";

type Errors = Partial<Record<"name" | "kind" | "breed" | "age", string>>;

export default function NewPetPage() {
  const router = useRouter();
  const { user } = useSession();
  const [form, setForm] = useState({ name: "", kind: "", breed: "", age: "", notes: "" });
  const [errors, setErrors] = useState<Errors>({});

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [key]: e.target.value }));

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!user) return;
    // 이름, 종류, 품종, 나이는 필수 (와이어프레임 B-03 안내 문구와 같은 규칙)
    const next: Errors = {};
    if (!form.name.trim()) next.name = "이름을 입력해 주세요.";
    if (!form.kind) next.kind = "종류를 선택해 주세요.";
    if (!form.breed.trim()) next.breed = "품종을 입력해 주세요.";
    if (!form.age.trim()) next.age = "나이를 입력해 주세요.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    addPet(user.id, { name: form.name.trim(), kind: form.kind, breed: form.breed.trim(), age: form.age.trim(), notes: form.notes.trim() });
    router.replace("/guardian/pets");
  }

  return (
    <div className="flex flex-1 flex-col">
      <h1 className="text-lg font-bold text-neutral-900">반려동물 등록</h1>
      <p className="mt-1 text-sm text-neutral-700">이름, 반려동물 종류, 품종, 나이는 필수입니다.</p>

      <form onSubmit={onSubmit} className="mt-5 grid gap-4" noValidate>
        <Field label="이름" error={errors.name}>
          <Input placeholder="반려동물 이름" value={form.name} onChange={set("name")} invalid={Boolean(errors.name)} />
        </Field>
        <Field label="반려동물 종류" error={errors.kind}>
          <Select value={form.kind} onChange={set("kind")} invalid={Boolean(errors.kind)}>
            <option value="">종류 선택</option>
            <option value="강아지">강아지</option>
            <option value="고양이">고양이</option>
            <option value="기타">기타</option>
          </Select>
        </Field>
        <Field label="품종" error={errors.breed}>
          <Input placeholder="예: 말티즈, 믹스, 모름" value={form.breed} onChange={set("breed")} invalid={Boolean(errors.breed)} />
        </Field>
        <Field label="나이" error={errors.age}>
          <Input placeholder="예: 8개월, 5살, 추정 5살" value={form.age} onChange={set("age")} invalid={Boolean(errors.age)} />
        </Field>
        <Field label="돌봄 특이사항 (선택)">
          <Textarea rows={3} placeholder="급여 방법이나 주의사항" value={form.notes} onChange={set("notes")} />
        </Field>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <ButtonLink href="/guardian/pets" variant="secondary">
            취소
          </ButtonLink>
          <Button type="submit">등록하기</Button>
        </div>
      </form>
    </div>
  );
}
