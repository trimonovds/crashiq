# AGENTS.md

This file defines engineering guidance for the whole repository.

## Principles

- Prefer well-known third-party solutions for well-known problems instead of custom implementations.
- Keep code simple and pragmatic: **KISS**.
- Avoid duplication: **DRY**.
- Build only what is needed now: **YAGNI**.
- Apply **SOLID** where it improves maintainability without overengineering.

## Implementation Guidelines

- Reuse mature libraries for common concerns (templating, argument parsing, validation, file globbing, retries, etc.).
- Keep modules focused and small; avoid god-objects.
- Expose clear interfaces around replaceable components (e.g., engine adapters).
- Prefer composition over inheritance.
- Keep side effects at the edges (CLI/IO), keep domain logic testable.

## Testing

- Add or update tests for every behavioral change.
- Favor fast unit tests for core logic.
- Include at least one integration-like test when changing orchestration boundaries.

## Operational Artifacts

- Preserve artifact contract unless intentionally versioned:
  - `investigation.md`
  - `fix.patch`
  - `meta.json`
  - `agent.log.jsonl`

## Communication

- Be explicit in README about prerequisites (`gh`, auth, SDK provider setup).
- Document trade-offs and limitations instead of hiding them.
