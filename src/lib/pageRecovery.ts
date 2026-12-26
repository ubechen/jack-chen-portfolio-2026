declare global {
  interface Window {
    showPageRecovery: (retryable: boolean) => void;
  }
}

// Safari, Chromium, Firefox and Vite report a failed import differently.
// Never reload automatically for a component exception or a WebGL failure.
export function isModuleLoadError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  return /importing a module script failed|failed to fetch dynamically imported module|error loading dynamically imported module|unable to preload CSS for/i.test(message);
}
