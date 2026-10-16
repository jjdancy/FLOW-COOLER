/**
 * Deterministic Park–Miller PRNG. Generated decoration (ice ridge, frost,
 * rain, EQ bars) uses it so the server and client render identical markup.
 */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
