import { seeded } from "@/lib/random";

const W = 1600;
const H = 320;

type Layer = {
  opacity: number;
  facets: { points: string; fill: string }[];
  rim: string;
};

const pt = (q: [number, number]) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

function buildLayer(seed: number, lift: number, base: number, opacity: number): Layer {
  const r = seeded(seed);
  const n = 24;
  const top: [number, number][] = [];
  const mid: [number, number][] = [];

  // Peaks stay low in the middle, where the cooler sits, and climb toward the edges.
  for (let i = 0; i <= n; i++) {
    const x = i === 0 ? 0 : i === n ? W : (i / n) * W + (r() - 0.5) * 34;
    const edge = Math.abs(x - W / 2) / (W / 2);
    const h = (54 + edge * edge * 200 + r() * 64) * lift;
    top.push([x, H - h]);
    mid.push([x + (r() - 0.5) * 44, H - h * (0.34 + r() * 0.2)]);
  }

  const facets: Layer["facets"] = [];
  const tri = (points: [number, number][], light: number, hue: number, sat: number) => {
    facets.push({
      points: points.map(pt).join(" "),
      fill: `hsl(${hue} ${sat}% ${clamp(light, 3, 42).toFixed(1)}%)`,
    });
  };

  for (let i = 0; i < n; i++) {
    const t0 = top[i];
    const t1 = top[i + 1];
    const m0 = mid[i];
    const m1 = mid[i + 1];
    const b0: [number, number] = [t0[0], H + 4];
    const b1: [number, number] = [t1[0], H + 4];
    // Facets tilted toward the glow behind the cooler catch more light.
    const slope = (t1[1] - t0[1]) / (t1[0] - t0[0] || 1);
    const toward = (t0[0] + t1[0]) / 2 < W / 2 ? slope : -slope;
    const icy = r() < 0.24;
    tri([t0, t1, m0], base + 12 + toward * 16 + r() * 7, icy ? 199 : 216, icy ? 58 : 30);
    tri([t1, m1, m0], base + 6 + toward * 8 + r() * 6, 216, 28);
    tri([m0, m1, b1], base + 1 + r() * 4, 218, 26);
    tri([m0, b1, b0], base + r() * 3, 218, 26);
  }

  return { opacity, facets, rim: top.map(pt).join(" ") };
}

const LAYERS = [buildLayer(11, 1.32, 10, 0.4), buildLayer(5, 1, 6, 1)];

/** Low-poly ice ridge under the hero cooler. Seeded, so it renders the same everywhere. */
export function IceRidge({ className }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      aria-hidden
      className={className}
    >
      <defs>
        <linearGradient id="ridge-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.5" stopColor="#0a0d13" stopOpacity="0" />
          <stop offset="1" stopColor="#0a0d13" />
        </linearGradient>
      </defs>
      {LAYERS.map((layer, i) => (
        <g key={i} opacity={layer.opacity}>
          {layer.facets.map((facet, j) => (
            <polygon key={j} points={facet.points} fill={facet.fill} stroke={facet.fill} strokeWidth={0.8} />
          ))}
          <polyline
            points={layer.rim}
            fill="none"
            stroke="rgba(186,230,253,.5)"
            strokeWidth={1.2}
            strokeLinejoin="round"
          />
        </g>
      ))}
      <rect width={W} height={H + 4} fill="url(#ridge-fade)" />
    </svg>
  );
}
