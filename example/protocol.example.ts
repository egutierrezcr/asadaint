// ===========================================================================
// ILLUSTRATIVE EXAMPLE — "the procedure is data".
//
// Shows the CONCEPT: a procedure described as declarative configuration instead
// of being hard-coded. This is an example of the *shape* of a procedure.
//
// © 2026 Emmanuel Gutiérrez — reference only, not for commercial use.
// ===========================================================================

// The SHAPE of a procedure (its configuration).
export interface ProcedureSpec {
  id: string;
  name: string;
  stages: string[];                 // the case journey, in order
  quorum: number;                   // votes to resolve (0 = no board)
  states: Record<string, StateSpec>;
  decisionToState: Record<string, string>; // the board's resolution
}

export interface StateSpec {
  stage: number;                    // index within "stages"
  terminal: "positive" | "negative" | null; // does it close the procedure?
}

// A concrete procedure, described with data ONLY. Changing the procedure =
// changing this object, no reprogramming.
export const EXAMPLE_WATER_LETTER: ProcedureSpec = {
  id: "water-availability-letter",
  name: "Water availability letter",
  stages: ["intake", "review", "board deliberation", "resolution", "closure"],
  quorum: 4,
  states: {
    RECEIVED:      { stage: 0, terminal: null },
    IN_REVIEW:     { stage: 1, terminal: null },
    AT_BOARD:      { stage: 2, terminal: null },
    NEEDS_INFO:    { stage: 2, terminal: null },
    APPROVED:      { stage: 4, terminal: "positive" },
    DENIED:        { stage: 3, terminal: "negative" },
  },
  decisionToState: {
    APPROVE:    "APPROVED",
    NEEDS_INFO: "NEEDS_INFO",
    REJECT:     "DENIED",
  },
};

// Simple functions that READ the configuration (example).
export function isTerminal(spec: ProcedureSpec, state: string): boolean {
  return spec.states[state]?.terminal !== null;
}

export function stageOf(spec: ProcedureSpec, state: string): number {
  return spec.states[state]?.stage ?? 0;
}

// Another procedure = another configuration. That is the idea.
