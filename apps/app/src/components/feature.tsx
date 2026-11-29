import type { ReactNode } from "react";
import { useFeature } from "@/src/features";

export function Feature({ id, children }: { id: string; children: ReactNode }) {
  return useFeature(id) ? <>{children}</> : null;
}
