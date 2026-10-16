import { seeded } from "@/lib/random";
import { cn } from "@/lib/utils";
import styles from "./frost-flakes.module.css";

function makeFlakes(seed: number, count: number) {
  const r = seeded(seed);
  return Array.from({ length: count }, () => {
    const size = (2 + r() * 4).toFixed(1);
    return {
      left: `${(4 + r() * 92).toFixed(1)}%`,
      width: `${size}px`,
      height: `${size}px`,
      animationDuration: `${(3 + r() * 3).toFixed(2)}s`,
      animationDelay: `${(-r() * 5).toFixed(2)}s`,
    };
  });
}

/** Falling frost specks. Seeded so server and client markup match. */
export function FrostFlakes({
  seed,
  count = 16,
  className,
}: {
  seed: number;
  count?: number;
  className?: string;
}) {
  return (
    <div aria-hidden className={cn(styles.flakes, className)}>
      {makeFlakes(seed, count).map((style, index) => (
        <span key={index} className={styles.flake} style={style} />
      ))}
    </div>
  );
}
