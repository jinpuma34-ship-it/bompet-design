"use client";

import { ButtonLink, Card, SectionLabel } from "@/components/ui";
import { useSession } from "@/lib/auth";
import { usePets } from "@/lib/data";

export default function PetsPage() {
  const { user } = useSession();
  const pets = usePets(user?.id);

  return (
    <div className="flex flex-1 flex-col gap-3">
      <SectionLabel>내 반려동물</SectionLabel>

      {pets.length === 0 && <p className="text-sm text-neutral-700">아직 등록한 반려동물이 없어요. 먼저 반려동물을 추가해 주세요.</p>}

      {pets.map((pet) => (
        <Card key={pet.id} className="flex items-center gap-3">
          <div className="grid size-12 shrink-0 place-items-center rounded-full bg-primary-2 text-base font-bold text-primary-9" aria-hidden="true">
            {pet.name.slice(0, 1)}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-neutral-900">{pet.name}</div>
            <div className="text-sm text-neutral-600">
              {pet.kind} · {pet.breed} · {pet.age}
            </div>
            {pet.notes && <div className="mt-1 text-xs text-neutral-600">{pet.notes}</div>}
          </div>
        </Card>
      ))}

      <div className="mt-auto pt-4">
        <ButtonLink href="/guardian/pets/new">+ 새 반려동물 등록</ButtonLink>
      </div>
    </div>
  );
}
