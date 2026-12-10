function lastDigit(a, b) {
  if (b === 0n) return 1n;

  const base = a % 10n;
  const exp = b % 4n === 0n ? 4n : b % 4n;

  return (base ** exp) % 10n;
}

console.log(lastDigit(12n,3n));