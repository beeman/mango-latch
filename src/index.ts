export function greet(name: string = 'World'): string {
  return `Hello, ${name} from mango-latch!`
}

export function shout(name: string = 'World'): string {
  return greet(name).toUpperCase()
}

export function whisper(name: string = 'World'): string {
  return greet(name).toLowerCase()
}
