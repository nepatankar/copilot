# UI Component Standards for linkshortenerpro

## Scope
This document defines the standards for UI component usage in the `linkshortenerpro` project. It is intended for all agents and contributors working on the user interface.

---

## 1. UI Library
- **shadcn/ui** is the **only** UI component library permitted in this application.
- **Do not create custom UI components**. Always use shadcn/ui components for all UI elements.

## 2. Implementation Rules
- When a new UI element is needed, use the closest matching shadcn/ui component.
- Do not fork, modify, or wrap shadcn/ui components unless explicitly required by project maintainers.
- If a required UI pattern is not available in shadcn/ui, consult the maintainers before proceeding.

## 3. File Organization
- Place all UI components in `components/ui/` as per project structure.
- Do not add third-party or custom UI libraries.

---

For questions or deviations, update this file and reference in [AGENTS.md](../AGENTS.md).
