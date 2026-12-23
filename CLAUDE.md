# Talk

French oral-communication training PWA (repartee, structured speaking, vocabulary, figures of speech). This repo holds the **specs**; code lives in the separate `talk` repo, which gets its own copy of this file adapted to the codebase.

## Language

- Product docs, corpus and UI text: French.
- This file, skills and prompt instructions: English.
- Talk to the user in French.

## Sources of truth

Reach for the doc that owns the decision before writing or changing anything:

- Learning methods and exercise design rules: [docs/pedagogy.md](docs/pedagogy.md). It overrides other specs unless an ADR says otherwise.
- What the MVP does and how it is accepted: [docs/PRD.md](docs/PRD.md) (requirement ids `F-xx`, `NF-xx`).
- A module's levels, formats and content: [docs/modules/](docs/modules/).
- The « Parcours » tab, its steps and their states: [docs/parcours.md](docs/parcours.md).
- Screens, design tokens, components and UI behaviour: [docs/design.md](docs/design.md).
- Grading: [docs/rubrics/](docs/rubrics/). Rubric ids are versioned (`repartie-v1`).
- Architecture, data model, API: [docs/architecture.md](docs/architecture.md).
- Why a choice was made: [docs/adr/](docs/adr/). A new structural decision gets a new ADR.
- Prompt rules and prompt tests: [docs/prompts.md](docs/prompts.md).
- Corpus and evaluation schemas: [content/schemas.md](content/schemas.md).
- Content criteria and validation circuit (charter, reviewer, anchor grading, audits): [docs/content-validation.md](docs/content-validation.md).
- Domain vocabulary: [CONTEXT.md](CONTEXT.md). Use its terms verbatim in docs, code and prompts.
- Milestones and tickets: [docs/backlog.md](docs/backlog.md).
- Project state, session roles and delegation rules when resuming work: [docs/handoff.md](docs/handoff.md).

## Rules

- Every exercise type satisfies all eight design rules in `docs/pedagogy.md`.
- Theory (definitions, techniques, frameworks) comes from the validated corpus. Claude generates exercises and grades; it does not author theory at runtime.
- Corpus items are written as `status: draft` and validated only through the circuit in [docs/content-validation.md](docs/content-validation.md): the drafting agent never validates its own work.
- Facts about third-party services (pricing, quotas, browser support) go in `docs/research/` with a date and sources.
- Privacy guardrail: corpus, examples and prompts use fictional people and companies only. The app never stores user content server-side.
- Grilling before building: run the `grilling` skill on any new feature or module before writing its spec.
