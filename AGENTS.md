# Agent Coding Standards for linkshortenerpro


This document defines the coding standards and best practices for LLM agents contributing to the `linkshortenerpro` project. Each agent instruction must be separated into its own markdown file in the `/docs` directory, focused on a specific topic or area.

## Agent Instruction Reference
- [Authentication Standards](docs/auth-standards.md)
- [UI Component Standards](docs/ui-guidelines.md)

AlWAYS refer to relevant .md file Before generating any code: 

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
- **Branching:** Before working on any feature, always create a new branch named with the feature and a short description.
- **Pull Requests:** Before merging, create a Pull Request (PR) for the branch.
- **Code Review:** Ensure every PR is reviewed and approved before merging.
- All code must pass lint, type-check, and tests before merging.
- Document any deviations from these standards in the relevant `/docs` file.

---

For further details, see the main [README.md](../README.md) and consult the Next.js agent rules in [AGENTS.md](../AGENTS.md).
