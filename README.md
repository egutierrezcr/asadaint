# ASADA Inteligente

**From paper bureaucracy to a digital, auditable process that stays current with
the law.**

> 🟢 **In production** with the Playas de Nosara water utility — an *ASADA*, a
> community-run water utility in Costa Rica (~1,300 connections).
> 🔗 **Live demo:** https://asadainteligente.vercel.app *(access on request)*
>
> This is a **reference / demo** repository: it shows the product, its
> capabilities and the concept. The production version is private.

---

## The problem
ASADAs (community-run water utilities in Costa Rica) handle legal procedures —such
as the **water-availability letter**— under strict deadlines and complex
regulation, using email and loose PDFs. The result: errors, missed legal
deadlines, and decisions without traceability. The same pattern repeats in
municipalities and other institutions.

## The solution
Digitizes the procedure end to end —intake → AI-assisted document review → board
deliberation with quorum → reasoned resolution → issuance— over a **single source
of truth**, honoring legal deadlines.

![Case flow](docs/architecture.svg)

## The core idea
Each procedure is **configured as data** (its stages, quorum, rules and
deadlines), not hard-coded. That makes the system **adaptable without
reprogramming**: adjusting a process means changing its configuration. See a
worked example in [`example/protocol.example.ts`](example/protocol.example.ts)
and the design in [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## What it does
- ✅ Full digital procedure with **AI document review** and red flags.
- ✅ **Board deliberation** with quorum, identity-based voting, tie-break and recusal.
- ✅ **Legal-deadline watchdog** and reasoned written resolution.
- ✅ **Traceability and versioning** with restore (change log).
- ✅ **Assistant** trained on regulations and sector training material (semantic search).
- ✅ Procedures **configurable as data** and safe self-service for the institution.
- 🛠️ **Multi-institution** (data isolated per institution), quick onboarding, custom
  domain and operations panel — *in progress*.

Full list: [`CAPABILITIES.md`](CAPABILITIES.md).

## Status & traction
- **In production** with a real ASADA since 2026.
- Water-availability letter operating end to end.
- Multi-institution layer and conversational procedure configuration in progress.

## Credits
- **Software design & development:** Emmanuel Gutiérrez.
- **Protocol concept & vision:** Federico — [i-i.earth](https://i-i.earth).

## Contact
Available for a full live walkthrough of the production version on request —
reach out at **emmanuel@i-i.earth**.

---

© 2026 Emmanuel Gutiérrez. All rights reserved. Reference repository — no use or
commercial redistribution without written permission. See [`LICENSE`](LICENSE).
