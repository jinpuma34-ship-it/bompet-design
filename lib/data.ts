"use client";

import { readJSON, useStoredJSON, writeJSON } from "./storage";
import type { Pet, Schedule } from "./types";

// ⚠️ 임시 데이터 저장: 브라우저 안에만 저장한다. 백엔드가 붙으면 API 호출로 바꾼다.

const PETS_KEY = "bompet.pets";
const SCHEDULES_KEY = "bompet.schedules";
const EMPTY_PETS: Pet[] = [];
const EMPTY_SCHEDULES: Schedule[] = [];

export function usePets(ownerId: string | undefined): Pet[] {
  const all = useStoredJSON<Pet[]>(PETS_KEY, EMPTY_PETS);
  return ownerId ? all.filter((p) => p.ownerId === ownerId) : EMPTY_PETS;
}

export function addPet(ownerId: string, input: Omit<Pet, "id" | "ownerId">): Pet {
  const pet: Pet = { ...input, id: crypto.randomUUID(), ownerId };
  writeJSON(PETS_KEY, [...readJSON<Pet[]>(PETS_KEY, EMPTY_PETS), pet]);
  return pet;
}

export function useSchedules(ownerId: string | undefined): Schedule[] {
  const all = useStoredJSON<Schedule[]>(SCHEDULES_KEY, EMPTY_SCHEDULES);
  return ownerId ? all.filter((s) => s.ownerId === ownerId) : EMPTY_SCHEDULES;
}

export function addSchedule(ownerId: string, input: Omit<Schedule, "id" | "ownerId" | "token" | "createdAt">): Schedule {
  const schedule: Schedule = {
    ...input,
    id: crypto.randomUUID(),
    ownerId,
    token: crypto.randomUUID().replace(/-/g, ""),
    createdAt: new Date().toISOString(),
  };
  writeJSON(SCHEDULES_KEY, [...readJSON<Schedule[]>(SCHEDULES_KEY, EMPTY_SCHEDULES), schedule]);
  return schedule;
}

// ─── 날짜 도우미 ───
export function todayString() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function scheduleStatus(schedule: Pick<Schedule, "start" | "end">): "예정" | "진행 중" | "종료" {
  const today = todayString();
  if (today < schedule.start) return "예정";
  if (today > schedule.end) return "종료";
  return "진행 중";
}

/** 시작일~종료일 사이의 날짜 목록 (YYYY-MM-DD) */
export function daysBetween(start: string, end: string): string[] {
  const days: string[] = [];
  const cursor = new Date(`${start}T00:00:00`);
  const last = new Date(`${end}T00:00:00`);
  const pad = (n: number) => String(n).padStart(2, "0");
  while (cursor <= last && days.length < 60) {
    days.push(`${cursor.getFullYear()}-${pad(cursor.getMonth() + 1)}-${pad(cursor.getDate())}`);
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function formatPeriod(start: string, end: string) {
  const short = (v: string) => v.slice(5).replace("-", "/");
  return `${short(start)}–${short(end)}`;
}
