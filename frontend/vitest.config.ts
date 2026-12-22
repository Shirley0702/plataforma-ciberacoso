import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
    setupFiles: ['./src/test/setup.ts'],
    restoreMocks: true,
    // Docker corre las pruebas en el equipo de cada persona: el límite detecta bloqueos, no mide velocidad.
    testTimeout: 30_000,
  },
})

