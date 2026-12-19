import { Suspense } from "react";
import ScheduleDetail from "./ScheduleDetail";

export default function SchedulePage() {
  return (
    <Suspense fallback={null}>
      <ScheduleDetail />
    </Suspense>
  );
}
