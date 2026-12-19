"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { Button, Field, Input } from "@/components/ui";
import { login, useSession } from "@/lib/auth";

export default function LoginPage() {
  const router = useRouter();
  const { ready, user } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // 이미 로그인했다면 홈으로 보낸다.
  useEffect(() => {
    if (ready && user) router.replace("/guardian");
  }, [ready, user, router]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const result = await login(email, password);
    setBusy(false);
    if (!result.ok) return setError(result.message);
    router.replace("/guardian");
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-white px-5 py-10">
      <div className="flex flex-col items-center gap-1">
        <Logo size={120} />
        <p className="text-center text-sm text-neutral-600">
          돌봄 정보는 링크 하나로,
          <br />
          내 반려동물을 안심하고 맡기세요
        </p>
      </div>

      <form onSubmit={onSubmit} className="mt-8 grid gap-4" noValidate>
        <Field label="이메일">
          <Input
            type="email"
            autoComplete="email"
            placeholder="이메일을 입력해 주세요."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            invalid={Boolean(error)}
          />
        </Field>
        <Field label="비밀번호" error={error}>
          <Input
            type="password"
            autoComplete="current-password"
            placeholder="비밀번호를 입력해 주세요."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            invalid={Boolean(error)}
          />
        </Field>
        <Button type="submit" disabled={!email || !password || busy}>
          {busy ? "로그인 중..." : "로그인"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-neutral-700">
        계정이 없으신가요?{" "}
        <Link href="/signup" className="font-bold text-primary-8 underline underline-offset-4">
          회원가입
        </Link>
      </p>
    </main>
  );
}
