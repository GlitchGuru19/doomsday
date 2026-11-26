export const DEFAULT_TARGET = '2026-12-18T00:00:00-05:00'

const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

/**
 * Returns true if the string parses to a real date.
 */
export function isValidDate(value) {
  if (typeof value !== 'string' || value.trim() === '') return false
  return !Number.isNaN(new Date(value.trim()).getTime())
}

/**
 * Calculates the time remaining until targetDate.
 * Returns { days, hours, minutes, seconds, total, done }.
 */
export function calculateTimeLeft(targetDate, now = Date.now()) {
  const target = new Date(targetDate).getTime()
  if (Number.isNaN(target)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0, done: true }
  }

  const total = target - now
  if (total <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, total: 0, done: true }
  }

  return {
    days: Math.floor(total / DAY),
    hours: Math.floor((total % DAY) / HOUR),
    minutes: Math.floor((total % HOUR) / MINUTE),
    seconds: Math.floor((total % MINUTE) / SECOND),
    total,
    done: false,
  }
}

/**
 * Pads a number to at least 2 digits (5 -> "05").
 */
export function pad(n) {
  return String(n).padStart(2, '0')
}
