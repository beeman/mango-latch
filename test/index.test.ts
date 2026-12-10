import { expect, test } from 'bun:test'
import { greet, shout } from '../src/index.ts'

test('greet function returns correct greeting', () => {
  expect(greet('Alice')).toBe('Hello, Alice from mango-latch!')
})

test('greet function defaults to World if no name is provided', () => {
  expect(greet()).toBe('Hello, World from mango-latch!')
})

test('shout function returns the greeting in upper case', () => {
  expect(shout('Alice')).toBe('HELLO, ALICE FROM MANGO-LATCH!')
})
