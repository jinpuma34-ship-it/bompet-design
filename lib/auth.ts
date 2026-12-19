"use client";

import { readJSON, removeKey, useHydrated, useStoredJSON, writeJSON } from "./storage";
import type { User } from "./types";

// ⚠️ 임시 로그인: 브라우저 안에만 저장하는 연습용이다. 실제 서비스에서는 backend/ 의 API 로 바꾼다.
// (비밀번호를 브라우저에 그대로 저장하는 방식은 진짜 서비스에서 쓰면 안 된다.)

type StoredUser = User & { password: string };

const USERS_KEY = "bompet.users";
const SESSION_KEY = "bompet.session";
const EMPTY_USERS: StoredUser[] = [];

export type FieldErrors = Partial<Record<"name" | "email" | "phone" | "password" | "passwordConfirm", string>>;

// 백엔드(backend/src/routes/auth.js)와 같은 규칙
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
export const loginFailMessage = "아이디 또는 비밀번호가 올바르지 않습니다. 입력한 정보를 다시 확인해주세요.";

export type SignupInput = { name: string; email: string; phone: string; password: string; passwordConfirm: string };

export function signup(input: SignupInput): { ok: true } | { ok: false; errors: FieldErrors } {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const phone = input.phone.replace(/\D/g, "");

  const errors: FieldErrors = {};
  if (!name) errors.name = "이름을 입력해 주세요.";
  if (!emailPattern.test(email)) errors.email = "올바른 이메일 형식으로 입력해 주세요.";
  if (phone.length < 10 || phone.length > 11) errors.phone = "전화번호를 숫자 10~11자리로 입력해 주세요.";
  if (!passwordPattern.test(input.password)) errors.password = "영문과 숫자를 포함해 8자 이상 입력해 주세요.";
  else if (input.password !== input.passwordConfirm) errors.passwordConfirm = "비밀번호가 일치하지 않습니다.";

  const users = readJSON<StoredUser[]>(USERS_KEY, EMPTY_USERS);
  if (!errors.email && users.some((u) => u.email === email)) errors.email = "이미 가입된 이메일입니다.";
  if (!errors.phone && users.some((u) => u.phone === phone)) errors.phone = "이미 가입된 전화번호입니다.";
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const user: StoredUser = { id: crypto.randomUUID(), name, email, phone, password: input.password };
  writeJSON(USERS_KEY, [...users, user]);
  writeJSON(SESSION_KEY, user.id);
  return { ok: true };
}

export function login(email: string, password: string): { ok: true } | { ok: false; message: string } {
  const users = readJSON<StoredUser[]>(USERS_KEY, EMPTY_USERS);
  const found = users.find((u) => u.email === email.trim().toLowerCase());
  if (!found || found.password !== password) return { ok: false, message: loginFailMessage };
  writeJSON(SESSION_KEY, found.id);
  return { ok: true };
}

export function logout() {
  removeKey(SESSION_KEY);
}

/** 로그인한 사용자. ready 가 false 인 동안은 아직 확인 전이다. */
export function useSession(): { ready: boolean; user: User | null } {
  const ready = useHydrated();
  const users = useStoredJSON<StoredUser[]>(USERS_KEY, EMPTY_USERS);
  const sessionId = useStoredJSON<string | null>(SESSION_KEY, null);
  const found = sessionId ? users.find((u) => u.id === sessionId) : undefined;
  const user = found ? { id: found.id, name: found.name, email: found.email, phone: found.phone } : null;
  return { ready, user };
}
