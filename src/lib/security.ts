import { timingSafeEqual } from 'crypto';

export function secureEquals(input = '', expected = '') {
  if (!input || !expected) return false;
  const left = Buffer.from(input);
  const right = Buffer.from(expected);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}
