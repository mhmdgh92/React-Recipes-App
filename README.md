# 📝 Recipes App (Next.js + React Query + Redux Toolkit)

A full-featured demo Rrecipes application showcasing a **modern React stack**:

## 🎥 App Demo

<p align="center">
  <img src="./demo/demo.gif" alt="App Demo"/>
</p>
<br/>

- ⚡ [Next.js 14 (App Router)](https://nextjs.org/) for frontend + backend (API routes)
- 🔄 [React Query](https://tanstack.com/query/latest) for server state management (fetching, caching, mutations)
- 🗂 [Redux Toolkit](https://redux-toolkit.js.org/) for client-only UI state (filter, settings)
- 🗄 [Supabase](https://supabase.com/) for backend as a service, authentication & database (optional integration)
- 🎨 [Tailwind CSS](https://tailwindcss.com/) + [DaisyUI](https://daisyui.com/) for styling and UI components
- ⚡ [Vite](https://vitejs.dev/) for fast local development (when used outside Next.js context)

This project demonstrates **clean separation of concerns**:

- **React Query** → handles server state (Recipes API, mutations, cache invalidation).
- **Redux Toolkit** → handles local UI state (filter).
- **Next.js API routes** → mock backend for Recipes and testing.
- **Supabase** → can replace mock API with a real backend.
- **Tailwind + DaisyUI** → for scalable, consistent UI design.
- **Vite** → optional setup for building micro frontends or standalone tools.

---

## 🚀 Features

- Filter by **All / Active / Completed**
- Local mock API via Next.js routes
- ⚙️ **Settings**
  - Light / Dark theme
  - Hide completed recipes
  - Page size (limit recipes displayed)
  - Persisted in localStorage
- 📖 **About Page**
  - Explains app architecture and stack
- 🧪 **Mock API**
  - `/api/mock` POST endpoint for testing JSON payloads
- 🛠 **Developer Tools**
  - React Query Devtools included

---

## ⚡ Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ⚙️ Settings

- Theme: Light / Dark (applied globally via `data-theme` on `<html>`).
- Hide completed recipes.
- Page size (limit number of recipes shown).
- Stored in Redux + persisted to localStorage.

---

## 🛠 Development Notes

- Error boundaries and toast notifications can be added for better UX.
- Replace inline styles with TailwindCSS or DaisyUI components.
- Replace in-memory recipes API with a real DB (e.g., Supabase, Prisma + SQLite/Postgres).
- Consider using Vite if extracting features into standalone micro frontends.

---

## 📜 License

MIT © 2025 [[Mohammed Ghabyen](https://github.com/mhmdgh92)]
