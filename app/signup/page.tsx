"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, Field, Input } from "@/components/ui";
import { signup, type FieldErrors } from "@/lib/auth";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", passwordConfirm: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((current) => ({ ...current, [key]: e.target.value }));

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setErrors({});
    const result = await signup(form);
    setBusy(false);
    if (!result.ok) {
      setErrors(result.errors);
      return setMessage(result.message ?? "");
    }
    router.replace("/guardian");
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-md bg-white px-5 py-8">
      <h1 className="text-xl font-bold text-neutral-900">회원가입</h1>
      <p className="mt-1 text-sm text-neutral-600">보호자 계정을 만들고 돌봄 일정을 공유해 보세요.</p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4" noValidate>
        <Field label="이름" error={errors.name}>
          <Input autoComplete="name" value={form.name} onChange={set("name")} invalid={Boolean(errors.name)} />
        </Field>
        <Field label="이메일" error={errors.email}>
          <Input type="email" autoComplete="email" value={form.email} onChange={set("email")} invalid={Boolean(errors.email)} />
        </Field>
        <Field label="비밀번호" error={errors.password} hint="영문과 숫자를 포함해 8자 이상">
          <Input type="password" autoComplete="new-password" value={form.password} onChange={set("password")} invalid={Boolean(errors.password)} />
        </Field>
        <Field label="비밀번호 재입력" error={errors.passwordConfirm}>
          <Input type="password" autoComplete="new-password" value={form.passwordConfirm} onChange={set("passwordConfirm")} invalid={Boolean(errors.passwordConfirm)} />
        </Field>
        <Field label="전화번호" error={errors.phone}>
          <Input type="tel" autoComplete="tel" placeholder="010-0000-0000" value={form.phone} onChange={set("phone")} invalid={Boolean(errors.phone)} />
        </Field>
        {message && (
          <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-800">
            {message}
          </p>
        )}
        <Button type="submit" className="mt-2" disabled={busy}>
          {busy ? "가입 중..." : "가입 완료"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-neutral-700">
        이미 계정이 있으신가요?{" "}
        <Link href="/login" className="font-bold text-primary-8 underline underline-offset-4">
          로그인
        </Link>
      </p>
    </main>
  );
}
