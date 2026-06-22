# Design (conceptual view)

> A view of the *what* and the *why* of the product. The production
> implementation is private.

## Principle: the procedure is configured, not hard-coded
Each procedure is described as **data** —its states, stages, the quorum to
resolve, decision rules and deadlines. The system **interprets that
configuration**; adapting it therefore requires no reprogramming: adjusting a
process means changing its configuration.

## The procedure as a state journey
A procedure is a set of **states** and **transitions**, each with:
- the **stage** of the journey it occupies,
- whether the state **closes** the procedure (positive/negative),
- the **quorum** needed to resolve,
- the **decision → state** map of the Board.

See `example/protocol.example.ts`.

## Safeguards: the heart, not a detail
Institutional procedures have **legal, irreversible** effects (a denied letter, a
missed deadline). The design therefore clearly separates:
- what can be **adapted safely** (text, parameters), from
- what requires **expert judgment** (changing the logic of a process).

And every change is **traceable** (who, when, previous and new value), with the
ability to roll back to a prior version. The AI **proposes**, the system
**validates**, and a person with authority **approves** — never direct writes.

## Layers
```
  Interface (web)            → intake, review, deliberation, resolution
  Procedure configuration    → states, stages, rules, deadlines (data)
  Storage                    → single source of truth + documents
```

---

*Reference document. The production version —including its multi-institution
capability, integrations, AI assistant and data— is private.*
