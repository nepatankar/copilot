# Agent Coding Standards for linkshortenerpro



This document defines the coding standards and best practices for LLM agents contributing to the `linkshortenerpro` project. Each agent instruction must be separated into its own markdown file in the `/docs` directory, focused on a specific topic or area.

## Documentation-First Coding Workflow

**Before generating any code or making changes, all agents and contributors MUST:**

1. **Identify and read all relevant documentation files in the `/docs` directory** that apply to the task (e.g., [Authentication Standards](docs/auth-standards.md), [UI Component Standards](docs/ui-guidelines.md)).
2. **Follow all guidelines and standards specified in those files** when implementing features, fixing bugs, or refactoring code.
3. **If a guideline in `/docs` conflicts with general standards, the `/docs` file takes precedence.**
4. **Document any deviations** from these standards in the relevant `/docs` file and reference the change in this AGENTS.md.

**Checklist for Agents (MANDATORY before code generation):**
- [ ] Have you read all relevant `/docs/*.md` files for your task?
- [ ] Are you following the standards in `docs/auth-standards.md` and `docs/ui-guidelines.md` where applicable?
- [ ] If you need clarification or must deviate, have you updated the relevant `/docs` file and referenced it here?

Failure to follow this workflow will result in non-compliant contributions.

## Agent Instruction Reference
- [Authentication Standards](docs/auth-standards.md)
- [UI Component Standards](docs/ui-guidelines.md)

AlWAYS refer to relevant .md file Before generating any code: 

## 0. Middleware Usage Warning

**Never use `middleware.ts` in this project.**

- `middleware.ts` is deprecated in the version of Next.js used here (see `package.json`).
- Instead, always use `proxy.ts` for any middleware or edge logic.
- Any agent or contributor using or suggesting `middleware.ts` will be considered out of compliance with project standards.

---

## 1. General Guidelines
- **Language:** All code must be written in TypeScript.
- **Framework:** Use Next.js conventions for routing, file structure, and API endpoints. Follow custom rules in `AGENTS.md`.
- **Formatting:** Adhere to Prettier and ESLint configurations. Run lint and format checks before submitting code.
- **File Organization:**
  - UI components: `components/ui/`
  - Utilities: `lib/`
  - Database logic: `db/`
  - Global styles: `app/globals.css`
- **Documentation:** Each new feature/module must include a markdown file in `/docs` describing its purpose, usage, and agent-specific instructions.

## 2. TypeScript & Next.js
- Use strict typing everywhere. Avoid `any` unless absolutely necessary.
- Prefer functional components and React hooks.
- Use Next.js `app/` directory conventions for routing and layouts.
- Avoid deprecated Next.js APIs; check `node_modules/next/dist/docs/` for up-to-date guidance.

## 3. Database & Data Access
- Use Drizzle ORM for all database interactions.
- Define schema in `db/schema.ts` and access logic in `db/index.ts`.
- Do not hardcode SQL queries; always use the ORM.

## 4. UI Components
- Use reusable, composable components.
- Place shared UI elements in `components/ui/`.
- Follow accessibility best practices (ARIA, keyboard navigation).

## 5. Utilities
- Place all utility/helper functions in `lib/utils.ts` or a relevant file in `lib/`.
- Write pure functions where possible.

## 6. Error Handling
- Handle errors gracefully in both frontend and backend.
- Use try/catch for async operations and provide user-friendly error messages.

## 7. Security
- Never commit secrets or credentials.
- Sanitize all user input.
- Follow best practices for authentication and authorization.

## 8. Testing
- Write unit tests for all utilities and critical logic.
- Prefer integration tests for API endpoints.
- Place tests in a `__tests__/` directory at the root or next to the module.

## 9. Agent Instructions File Structure
- Each agent instruction must be a separate `.md` file in `/docs`.
- Name files descriptively, e.g., `database-standards.md`, `ui-guidelines.md`, `api-design.md`.
- Begin each file with a summary of its scope and intended audience.

## 10. Review & Contribution
- All code must pass lint, type-check, and tests before merging.
- Document any deviations from these standards in the relevant `/docs` file.

---

For further details, see the main [README.md](../README.md) and consult the Next.js agent rules in [AGENTS.md](../AGENTS.md).
