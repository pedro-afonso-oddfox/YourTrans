import { describe, expect, it } from 'vitest'
import { validNif } from './seller'

describe('validNif', () => {
  it('aceita NIF com algarismo de controlo certo', () => {
    expect(validNif('123456789')).toBe(true)
    expect(validNif('501442600')).toBe(true)
  })
  it('recusa NIF errado ou mal formado', () => {
    expect(validNif('123456780')).toBe(false)
    expect(validNif('12345678')).toBe(false)
    expect(validNif('')).toBe(false)
  })
})
