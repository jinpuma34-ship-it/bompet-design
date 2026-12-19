"use client";

import { useEffect } from "react";
import { removeKey, useHydrated, useStoredJSON, writeJSON } from "./storage";
import type { User } from "./types";

// 로그인과 회원가입은 백엔드(backend/)의 API 를 부른다.
// 주소는 환경 변수 NEXT_PUBLIC_API_URL 로 정한다. (배포할 때는 Render 서버 주소)
export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000").replace(/\/$/, "");

const TOKEN_KEY = "bompet.token"; // 서버가 준 로그인 토큰
const USER_KEY = "bompet.user"; // 화면에 바로 보여주기 위한 내 정보(토큰으로 서버에 다시 확인한다)

export type FieldErrors = Partial<Record<"name" | "email" | "phone" | "password" | "passwordConfirm", string>>;
export type SignupInput = { name: string; email: string; phone: string; password: string; passwordConfirm: string };

const networkMessage = "서버에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.";

type AuthResponse = { user: { id: number | string; name: string; email: string; phone: string }; token: string };

function toUser(u: AuthResponse["user"]): User {
  return { id: String(u.id), name: u.name, email: u.email, phone: u.phone };
}

function saveSession(data: AuthResponse) {
  writeJSON(TOKEN_KEY, data.token);
  writeJSON(USER_KEY, toUser(data.user));
}

export function clearSession() {
  removeKey(TOKEN_KEY);
  removeKey(USER_KEY);
}

async function request(path: string, init: RequestInit) {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init.headers },
  });
  const body = await res.json().catch(() => ({}));
  return { res, body };
}

export async function signup(input: SignupInput): Promise<{ ok: true } | { ok: false; errors: FieldErrors; message?: string }> {
  try {
    const { res, body } = await request("/auth/signup", { method: "POST", body: JSON.stringify(input) });
    if (!res.ok) return { ok: false, errors: body.errors ?? {}, message: body.errors ? undefined : (body.message ?? networkMessage) };
    saveSession(body as AuthResponse);
    return { ok: true };
  } catch {
    return { ok: false, errors: {}, message: networkMessage };
  }
}

export async function login(email: string, password: string): Promise<{ ok: true } | { ok: false; message: string }> {
  try {
    const { res, body } = await request("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    if (!res.ok) return { ok: false, message: body.message ?? networkMessage };
    saveSession(body as AuthResponse);
    return { ok: true };
  } catch {
    return { ok: false, message: networkMessage };
  }
}

export function logout() {
  clearSession();
}

/** 로그인한 사용자. ready 가 false 인 동안은 아직 확인 전이다. */
export function useSession(): { ready: boolean; user: User | null } {
  const ready = useHydrated();
  const token = useStoredJSON<string | null>(TOKEN_KEY, null);
  const user = useStoredJSON<User | null>(USER_KEY, null);

  // 저장된 토큰이 아직 유효한지 서버에 한 번 확인한다. (만료되었거나 계정이 없으면 로그아웃 처리)
  useEffect(() => {
    if (!ready || !token) return;
    let cancelled = false;
    fetch(`${API_URL}/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (res) => {
        if (cancelled) return;
        if (res.status === 401) return clearSession();
        if (res.ok) writeJSON(USER_KEY, toUser((await res.json()).user));
      })
      .catch(() => {
        /* 서버에 연결할 수 없을 때는 저장된 정보를 그대로 쓴다 */
      });
    return () => {
      cancelled = true;
    };
  }, [ready, token]);

  return { ready, user: token ? user : null };
}
