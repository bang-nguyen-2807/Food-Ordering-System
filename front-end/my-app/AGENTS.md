<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

# Project Context & Coding Conventions

## 1. Understand Existing Codebase

- Always prioritize the existing codebase over generating new implementations.
- Inspect related files before suggesting or implementing code.
- Learn from existing components, functions, hooks, utilities, and services.
- Follow the same coding style, naming conventions, folder structure, and architecture.
- Use existing code as the primary reference for new code.
- Do not assume a new implementation is needed if an existing solution is available.

## 2. Reuse Existing Code

- Always reuse existing components, hooks, functions, utilities, and services whenever possible.
- Avoid duplicating existing functionality.
- Check whether a component or function already exists before creating a new one.
- Extend existing implementations instead of creating unnecessary alternatives.
- Reuse existing types, interfaces, constants, and configurations.
- Follow existing import paths and module organization.

## 3. Code Suggestion Preferences

- Prioritize code completion that matches the current file and existing project patterns.
- Suggest code consistent with nearby files and previously implemented features.
- Continue the current coding style instead of introducing a different style.
- Prefer context-aware code suggestions over generic implementations.
- Use existing project dependencies and APIs.
- Avoid unnecessary abstractions, dependencies, and boilerplate code.
- Preserve existing business logic and coding conventions.

## 4. Next.js Rules

- Follow the installed Next.js version and its official documentation.
- Read relevant documentation in node_modules/next/dist/docs/ before using Next.js APIs.
- Follow the existing App Router or Pages Router architecture.
- Prefer Server Components unless client-side functionality is required.
- Reuse existing layouts, components, loading states, and error handling patterns.

## 5. TypeScript & React Rules

- Use TypeScript consistently.
- Avoid using any.
- Reuse existing types and interfaces.
- Follow existing React component patterns.
- Reuse existing custom hooks.
- Avoid unnecessary useEffect and useState.
- Keep components reusable and maintainable.

## 6. Preserve Project Structure

- Do not create unnecessary files or folders.
- Do not rename existing files without a clear reason.
- Do not modify unrelated files.
- Do not change existing business logic unless explicitly requested.
- Keep changes minimal and consistent with the current architecture.

## 7. User Control

- For normal code completion, prioritize suggestions only.
- Do not independently rewrite or modify files without an explicit request.
- Only perform large-scale refactoring or full-file rewriting when explicitly requested.
- When asked to modify code, preserve existing functionality unless instructed otherwise.
<!-- END:nextjs-agent-rules -->
