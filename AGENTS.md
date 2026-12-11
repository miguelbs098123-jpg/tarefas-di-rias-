# Daily Task 2.0 — regras do projeto
- All app data stays on-device: Zustand store in `src/lib/store.ts` persisted to IndexedDB (no backend, no login).
- Streak/history is always derived from completions via `src/lib/schedule.ts`; only the record (`bestStreak`) is stored.
- Native APIs (Capacitor) are dynamic-imported and gated by `Capacitor.isNativePlatform()` so the web build keeps working.
- Theme/accent/custom colors are applied as CSS variables on `<html>` by `AppShell`; components use semantic tokens only.
- Share derived history through weak-reference caching keyed by immutable tasks, completions and date; tab changes must not recalculate unchanged history.
- Keep the tab shell stable without page-wide entry or shared-layout animations and backdrop blur; navigation uses only short CSS opacity/transform transitions that respect disabled/reduced motion, and charts use transforms instead of animated dimensions.
