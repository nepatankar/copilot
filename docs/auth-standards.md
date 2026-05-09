# Authentication Standards for linkshortenerpro

## Scope
This document defines the authentication standards for the `linkshortenerpro` project. It is intended for all agents and contributors working on authentication, route protection, and user session management.

---

## 1. Authentication Provider
- **Clerk** is the **only** authentication provider permitted in this application.
- **No other authentication methods** (custom, NextAuth, Firebase, etc.) are allowed.

## 2. Route Protection
- The `/dashboard` page is a **protected route**.
  - Users **must be logged in** to access `/dashboard`.
  - Unauthenticated users attempting to access `/dashboard` must be redirected to the sign-in modal.

## 3. Homepage Redirect
- If a user is **already logged in** and tries to access the homepage (`/`), they must be **redirected to `/dashboard`** automatically.

## 4. Clerk Modal Usage
- **Sign in** and **sign up** must always be handled via Clerk **modals** (not separate pages or inline forms).
- Do not implement custom sign-in or sign-up flows.

## 5. Implementation Notes
- Use Clerk's official Next.js SDK and modal components.
- Do not bypass Clerk session or user context for any reason.
- All authentication logic must be centralized and reusable.

---

For questions or deviations, update this file and reference in [AGENTS.md](../AGENTS.md).
