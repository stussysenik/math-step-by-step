export type Mode = "clearest" | "fastest";

export type Step = {
  index: number;
  claim: string;
  check: string;
  tool: string;
  badge: "verified";
};

export type SolveResponse = {
  problem: string;
  mode: Mode;
  answer: string | null;
  steps: Step[];
  step_count: number;
  badge: "verified" | "refused";
  reason?: string;
};

export type Problem = {
  id: string;
  topic: string;
  statement: string;
  source: { kind: string; pointer: string; license: string };
  concepts: string[];
  requires: string[];
  next: string[];
};

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://127.0.0.1:8787";

export async function solve(problem: string, mode: Mode): Promise<SolveResponse> {
  const response = await fetch(`${API_URL}/solve`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ problem, mode }),
  });

  if (!response.ok) {
    throw new Error(`Engine returned ${response.status}`);
  }
  return (await response.json()) as SolveResponse;
}

export async function listProblems(): Promise<Problem[]> {
  const response = await fetch(`${API_URL}/problems`);
  if (!response.ok) {
    throw new Error(`Corpus returned ${response.status}`);
  }
  return ((await response.json()) as { items: Problem[] }).items;
}
