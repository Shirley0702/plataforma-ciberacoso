import '@testing-library/jest-dom/vitest'
import { cleanup, configure } from '@testing-library/react'
import { afterEach } from 'vitest'

// Margen para equipos lentos: las esperas terminan en cuanto se cumple la condición.
configure({ asyncUtilTimeout: 10_000 })

afterEach(cleanup)
