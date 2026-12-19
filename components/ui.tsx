import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

// 스타일 가이드의 버튼 규격: 높이 44px 이상, 모서리 12px, 굵은 글씨
const buttonBase =
  "inline-flex min-h-11 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-8 disabled:cursor-not-allowed";

const buttonVariants = {
  primary:
    "bg-primary-6 text-white hover:bg-primary-8 active:bg-primary-9 disabled:bg-neutral-100 disabled:text-neutral-500",
  secondary:
    "border-2 border-primary-6 bg-transparent text-primary-8 hover:bg-primary-1 active:bg-primary-2 disabled:border-neutral-200 disabled:text-neutral-400",
  ghost: "bg-primary-1 text-primary-8 hover:bg-primary-2 active:bg-primary-3",
} as const;

type Variant = keyof typeof buttonVariants;

export function Button({
  variant = "primary",
  className = "",
  type = "button",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button type={type} className={`${buttonBase} ${buttonVariants[variant]} ${className}`} {...props} />;
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`${buttonBase} ${buttonVariants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

// 입력창 규격: 모서리 12px, 2px 테두리, 선택하면 파란 테두리
const inputBase =
  "min-h-11 w-full rounded-xl border-2 bg-white px-4 py-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-500 focus:border-primary-6 focus:ring-4 focus:ring-primary-2";

export function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold text-neutral-700">
      {label}
      {children}
      {hint && !error && <span className="text-xs font-normal text-neutral-600">{hint}</span>}
      {error && (
        <span role="alert" className="text-xs font-normal text-red-700">
          {error}
        </span>
      )}
    </label>
  );
}

export function Input({ invalid, className = "", ...props }: ComponentProps<"input"> & { invalid?: boolean }) {
  const tone = invalid ? "border-red-400 bg-red-50" : "border-neutral-200";
  return <input aria-invalid={invalid || undefined} className={`${inputBase} ${tone} ${className}`} {...props} />;
}

export function Select({ invalid, className = "", ...props }: ComponentProps<"select"> & { invalid?: boolean }) {
  const tone = invalid ? "border-red-400 bg-red-50" : "border-neutral-200";
  return <select aria-invalid={invalid || undefined} className={`${inputBase} ${tone} ${className}`} {...props} />;
}

export function Textarea({ className = "", ...props }: ComponentProps<"textarea">) {
  return <textarea className={`${inputBase} border-neutral-200 ${className}`} {...props} />;
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex w-fit shrink-0 items-center rounded bg-primary-1 px-2 py-0.5 text-xs font-semibold text-primary-8">
      {children}
    </span>
  );
}

export function Card({
  selected = false,
  className = "",
  children,
}: {
  selected?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const tone = selected ? "border-2 border-primary-6 bg-primary-1" : "border border-neutral-200 bg-white";
  return <div className={`rounded-2xl p-4 ${tone} ${className}`}>{children}</div>;
}

export function ProgressBar({ done, total }: { done: number; total: number }) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={done}
      className="h-1.5 w-full rounded-full bg-neutral-100"
    >
      <div className="h-1.5 rounded-full bg-primary-6" style={{ width: `${percent}%` }} />
    </div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <h2 className="text-sm font-bold text-neutral-900">{children}</h2>;
}
