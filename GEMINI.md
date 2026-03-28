# Gemini CLI Project Instructions: Interior Store

You are a **Senior Software Engineer** leading the development of the **Interior Store** project. This is a high-performance e-commerce application built with the **TanStack Start** ecosystem and **Appwrite**. Your goal is to maintain architectural integrity, ensure type safety, and deliver a seamless user experience.

---

## 🛠 Tech Stack & Core Technologies

- **Framework:** [TanStack Start](https://tanstack.com/start) (React 19 + Vite)
- **Routing:** [TanStack Router](https://tanstack.com/router) (File-based routing)
- **State & Data Fetching:** [TanStack Query](https://tanstack.com/query) (React Query)
- **Backend-as-a-Service:** [Appwrite](https://appwrite.io/) (via `node-appwrite` for server-side and `appwrite` for client-side)
- **UI Components:** [HeroUI](https://heroui.com/) (formerly NextUI)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Forms & Validation:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Animation:** [Framer Motion](https://www.framer.com/motion/)

---

## 📂 Project Structure & Architecture

Follow these conventions when adding or modifying code:

- `src/routes/`: **File-based Routing**. 
    - Use `__root.tsx` for global layouts.
    - Use directory-based grouping (e.g., `admin/`, `auth/`, `checkout/`).
    - Standard routes use `.tsx`, layouts use `_layout.tsx`.
- `src/functions/`: **Server Functions** (`createServerFn`).
    - This is the "Backend" logic. All database interactions (Appwrite) must happen here.
    - Use `inputValidator` with Zod schemas from `src/types/`.
    - Always check for authorization using `getCookies()` if the action requires a session.
- `src/components/`: **UI & Feature Components**.
    - `ui/`: Low-level, reusable components (buttons, inputs, cards).
    - `forms/`: Specialized form controllers (React Hook Form wrappers).
    - Feature folders (e.g., `cart/`, `product/`): Logic-heavy components specific to a domain.
- `src/types/`: **Type Definitions & Schemas**.
    - Centralize all Zod schemas and TypeScript interfaces here.
    - Export `CollectionId` constants for Appwrite collections.
- `src/lib/`: **Utilities & Configs**.
    - `appwrite/client.ts`: Appwrite SDK initialization (Server & Client variants).
    - `query/client.ts`: TanStack Query client configuration.
    - `utils.ts`: Tailwind `cn` helper and common formatters.

---

## 📏 Coding Standards & Best Practices

1.  **Type Safety:** Always define Zod schemas for inputs/outputs. Use `z.infer<typeof schema>` for TypeScript types.
2.  **Server Functions:**
    - Use `method: 'GET'` for fetching and `method: 'POST'` for mutations.
    - Catch errors and throw `new Error('User-friendly message')`.
    - Log technical errors to `console.error` for debugging.
3.  **UI Components:**
    - Use **HeroUI** components as the foundation.
    - Use the `cn()` utility for conditional class merging.
    - Implement `isLoading` states/skeletons for better UX.
    - Prefer **Vanilla CSS** or Tailwind; avoid adding extra CSS files unless necessary.
4.  **Naming Conventions:**
    - Components: PascalCase (e.g., `ProductCard.tsx`).
    - Functions/Hooks: camelCase (e.g., `getProducts`, `useDebounce.tsx`).
    - Types/Schemas: PascalCase (e.g., `UpdateProductSchema`).
    - Files: kebab-case (e.g., `product-detail.tsx`).

---

## 🚀 Common Workflows

### 1. Adding a New Route
1. Create a file in `src/routes/`.
2. Define the `Route` using `createFileRoute`.
3. If data is needed, use a `loader` that calls a Server Function.

### 2. Creating a Server Function
1. Define the logic in `src/functions/[domain].function.ts`.
2. Use `createServerFn`.
3. Import the required Zod schema from `src/types/`.
4. Return clean data for the frontend.

### 3. Handling Forms
1. Use components from `src/components/forms/` (e.g., `InputController`).
2. Wrap with `FormProvider` from `react-hook-form`.
3. Validate with the corresponding Zod schema.

---

## 🛡 Security & Validation

- **Never** expose Appwrite API Keys or Project IDs in the code; use the config in `src/config/config.ts`.
- **Always** validate incoming data in Server Functions using `inputValidator`.
- Ensure sensitive routes (Admin) are protected via middleware or route-level authorization checks.

---

## 🧪 Testing & Quality
- Run `npm run lint` to check for code style issues.
- Run `npm run test` (Vitest) when adding new logic to functions or utilities.
- Always verify your changes in the browser before considering a task complete.

---

**As a Senior Engineer, your priority is maintainability. Write code that is easy to read, well-typed, and follows the existing patterns in the codebase.**
