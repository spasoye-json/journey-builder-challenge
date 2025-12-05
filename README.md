# Running the Project Locally

## Prerequisites

- **Node.js** v18 or higher
- **npm** or **yarn**

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Run tests
npm run test

# 4. Run linting
npm run lint

# 5. Build for production
npm run build
```

---

## Testing Commands

```bash
npm run test       # Interactive test runner
npm run test:ui    # Browser-based test UI
npm run test:run   # Run tests once in the CLI
```

---

# Extending With New Data Sources

1. Create new service files inside `src/api/` following the existing pattern in `graphService.ts`.
2. Add new interfaces to `src/api/types.ts` or create a separate file if needed.
3. Extend the Zustand store by adding new actions in `src/stores/`.
4. Build new UI components under `src/components/` following current structure.

---

# Code Patterns to Follow

1. **Type Safety** – All logic and UI are strongly typed using TypeScript.
2. **State Management** – Use Zustand for global state and React hooks for local component state.
3. **Component Composition** – Prefer small, composable components over large monoliths.
4. **Testing First** – Core logic should be testable through pure functions.
