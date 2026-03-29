import { Suspense } from "react";
import { AnimalMain } from "@/modules/animal";

export default function AnimalPage() {
  return (
    <Suspense fallback={null}>
      <AnimalMain />
    </Suspense>
  );
}
