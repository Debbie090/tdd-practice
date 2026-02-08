import { describe, test, expect } from 'vitest'
import { findMax } from './findMax'

describe('findMax function', () => {
  test('returns the largest number in array', () => {
    expect(findMax([1, 5, 3])).toBe(5)
  })

  test('works with negative numbers', () => {
    expect(findMax([-1, -5, -3])).toBe(-1)
  })
})
