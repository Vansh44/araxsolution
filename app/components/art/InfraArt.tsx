// Original line-art illustrations of the infrastructure ARAX works with:
// water, power & renewables, and mining sites linked by telemetry.
// Drawn as SVG so they stay crisp, light and on-brand. Colours come from
// CSS (.art-lines uses currentColor; telemetry uses --brand-light).

const r = (n: number) => Math.round(n * 10) / 10;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function Pylon({
  x,
  top,
  ground,
  s = 1,
}: {
  x: number;
  top: number;
  ground: number;
  s?: number;
}) {
  const wb = 34 * s;
  const wt = 7 * s;
  const legX = (side: -1 | 1, y: number) =>
    r(x + side * lerp(wt, wb, (y - top) / (ground - top)));
  const a1 = top + 18 * s;
  const a2 = top + 58 * s;
  const d: string[] = [
    `M${r(x - wb)},${ground} L${r(x - wt)},${top} L${x},${r(top - 24 * s)} L${r(x + wt)},${top} L${r(x + wb)},${ground}`,
    `M${r(x - 58 * s)},${r(a1)} L${r(x + 58 * s)},${r(a1)}`,
    `M${r(x - 46 * s)},${r(a2)} L${r(x + 46 * s)},${r(a2)}`,
    `M${r(x - 58 * s)},${r(a1)} L${legX(-1, a1 + 16 * s)},${r(a1 + 16 * s)}`,
    `M${r(x + 58 * s)},${r(a1)} L${legX(1, a1 + 16 * s)},${r(a1 + 16 * s)}`,
    `M${r(x - 46 * s)},${r(a2)} L${legX(-1, a2 + 14 * s)},${r(a2 + 14 * s)}`,
    `M${r(x + 46 * s)},${r(a2)} L${legX(1, a2 + 14 * s)},${r(a2 + 14 * s)}`,
    `M${legX(-1, top)},${top} L${legX(1, a2)},${r(a2)} M${legX(1, top)},${top} L${legX(-1, a2)},${r(a2)}`,
  ];
  const levels = [0, 0.2, 0.42, 0.66, 1].map((t) =>
    lerp(a2 + 14 * s, ground, t),
  );
  for (let i = 0; i < levels.length - 1; i++) {
    const y1 = r(levels[i]);
    const y2 = r(levels[i + 1]);
    d.push(
      `M${legX(-1, y1)},${y1} L${legX(1, y2)},${y2} M${legX(1, y1)},${y1} L${legX(-1, y2)},${y2} M${legX(-1, y1)},${y1} L${legX(1, y1)},${y1}`,
    );
  }
  for (const o of [-58, 58]) {
    d.push(`M${r(x + o * s)},${r(a1)} l0,${r(12 * s)}`);
  }
  for (const o of [-46, 46]) {
    d.push(`M${r(x + o * s)},${r(a2)} l0,${r(12 * s)}`);
  }
  return <path pathLength={1} d={d.join(" ")} />;
}

function Wire({
  from,
  to,
  sag = 40,
}: {
  from: [number, number];
  to: [number, number];
  sag?: number;
}) {
  const mx = r((from[0] + to[0]) / 2);
  const my = r((from[1] + to[1]) / 2 + sag);
  return (
    <path
      pathLength={1}
      d={`M${from[0]},${from[1]} Q${mx},${my} ${to[0]},${to[1]}`}
    />
  );
}

function Turbine({
  x,
  hub,
  blade,
  ground,
}: {
  x: number;
  hub: number;
  blade: number;
  ground: number;
}) {
  const b = `M${x},${hub} C${r(x + 7)},${r(hub - blade * 0.25)} ${r(x + 4)},${r(hub - blade * 0.7)} ${x},${r(hub - blade)} C${r(x - 3)},${r(hub - blade * 0.7)} ${r(x - 5)},${r(hub - blade * 0.25)} ${x},${hub} Z`;
  return (
    <g>
      <path
        pathLength={1}
        d={`M${x - 4},${ground} L${r(x - 1.6)},${hub} L${r(x + 1.6)},${hub} L${x + 4},${ground}`}
      />
      <path pathLength={1} d={`M${x - 3},${hub - 4} h16 v8 h-16 z`} />
      <g className="art-rotor" style={{ transformOrigin: `${x}px ${hub}px` }}>
        {[0, 120, 240].map((a) => (
          <path
            pathLength={1}
            key={a}
            d={b}
            transform={`rotate(${a} ${x} ${hub})`}
          />
        ))}
        <circle cx={x} cy={hub} r={4} />
      </g>
    </g>
  );
}

function WaterTower({
  x,
  top,
  ground,
}: {
  x: number;
  top: number;
  ground: number;
}) {
  const base = top + 70;
  const legs: [number, number][] = [
    [-40, -55],
    [40, 55],
    [-14, -18],
    [14, 18],
  ];
  const lvl = (t: number) => r(lerp(base, ground, t));
  const legAt = (i: 0 | 1, t: number) => r(x + lerp(legs[i][0], legs[i][1], t));
  return (
    <g>
      <rect x={x - 50} y={top} width={100} height={70} rx={4} />
      <path
        pathLength={1}
        d={`M${x - 50},${top} L${x},${top - 28} L${x + 50},${top}`}
      />
      <path pathLength={1} d={`M${x - 50},${top + 35} h100`} />
      {legs.map(([a, b]) => (
        <path
          pathLength={1}
          key={a}
          d={`M${x + a},${base} L${x + b},${ground}`}
        />
      ))}
      {[
        [0.15, 0.5],
        [0.5, 1],
      ].map(([t1, t2]) => (
        <path
          pathLength={1}
          key={t1}
          d={`M${legAt(0, t1)},${lvl(t1)} L${legAt(1, t2)},${lvl(t2)} M${legAt(1, t1)},${lvl(t1)} L${legAt(0, t2)},${lvl(t2)}`}
        />
      ))}
      <path pathLength={1} d={`M${x},${top - 28} v-34`} />
    </g>
  );
}

function Tank({
  cx,
  rx,
  ry,
  top,
  ground,
}: {
  cx: number;
  rx: number;
  ry: number;
  top: number;
  ground: number;
}) {
  return (
    <g>
      <ellipse cx={cx} cy={top} rx={rx} ry={ry} />
      <ellipse cx={cx} cy={top} rx={r(rx * 0.66)} ry={r(ry * 0.66)} />
      <path
        pathLength={1}
        d={`M${cx - rx},${top} V${ground} A${rx},${ry} 0 0 0 ${cx + rx},${ground} V${top}`}
      />
      <path pathLength={1} d={`M${cx},${top} L${cx + rx - 6},${top - 2}`} />
      <path pathLength={1} d={`M${cx},${top} v-38`} />
    </g>
  );
}

function Headframe({
  x,
  top,
  ground,
  mound = true,
}: {
  x: number;
  top: number;
  ground: number;
  mound?: boolean;
}) {
  const p = top + 14;
  const legAt = (side: -1 | 1, t: number) => r(x + side * lerp(7, 30, t));
  const yAt = (t: number) => r(lerp(p, ground, t));
  const braces = [0.12, 0.38, 0.66, 1];
  const d: string[] = [
    `M${x - 30},${ground} L${x - 7},${p} M${x + 30},${ground} L${x + 7},${p}`,
    `M${x - 16},${p} h32`,
    `M${x + 84},${ground} L${x + 9},${top + 44}`,
    `M${x + 16},${top} V${ground - 42}`,
  ];
  for (let i = 0; i < braces.length - 1; i++) {
    const t1 = braces[i];
    const t2 = braces[i + 1];
    d.push(
      `M${legAt(-1, t1)},${yAt(t1)} L${legAt(1, t2)},${yAt(t2)} M${legAt(1, t1)},${yAt(t1)} L${legAt(-1, t2)},${yAt(t2)}`,
    );
  }
  return (
    <g>
      <path pathLength={1} d={d.join(" ")} />
      <circle cx={x} cy={top} r={16} />
      <path
        pathLength={1}
        d={`M${x - 16},${top} h32 M${x},${top - 16} v32 M${x - 11},${top - 11} l22,22 M${x + 11},${top - 11} l-22,22`}
      />
      <path pathLength={1} d={`M${x},${top - 16} v-22`} />
      <path
        pathLength={1}
        d={`M${x - 112},${ground} v-44 h62 v44 M${x - 118},${ground - 44} L${x - 81},${ground - 64} L${x - 44},${ground - 44}`}
      />
      {mound && (
        <path
          pathLength={1}
          d={`M${x + 74},${ground} Q${x + 118},${ground - 66} ${x + 168},${ground}`}
        />
      )}
    </g>
  );
}

function Solar({ x, ground, n }: { x: number; ground: number; n: number }) {
  const d: string[] = [];
  for (let i = 0; i < n; i++) {
    const px = x + i * 42;
    d.push(
      `M${px},${ground - 6} h34 l10,-24 h-34 z M${px + 5},${ground - 18} h34 M${px + 8},${ground - 6} V${ground} M${px + 32},${ground - 6} V${ground}`,
    );
  }
  return <path pathLength={1} d={d.join(" ")} />;
}

export function Node({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle className="art-ring" cx={x} cy={y} r={9} />
      <circle className="art-node" cx={x} cy={y} r={3.5} />
    </g>
  );
}

function Link({
  from,
  to,
  lift = 120,
}: {
  from: [number, number];
  to: [number, number];
  lift?: number;
}) {
  const cx = r((from[0] + to[0]) / 2);
  const cy = r(Math.min(from[1], to[1]) - lift * 0.35);
  return (
    <path
      className="art-flow"
      d={`M${from[0]},${from[1]} Q${cx},${cy} ${to[0]},${to[1]}`}
    />
  );
}

function Hub({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle className="art-ring art-ring--faint" cx={x} cy={y} r={64} />
      <circle className="art-ring art-ring--faint" cx={x} cy={y} r={34} />
      <circle className="art-ring art-pulse" cx={x} cy={y} r={16} />
      <circle className="art-ring" cx={x} cy={y} r={16} />
      <circle className="art-node" cx={x} cy={y} r={6} />
    </g>
  );
}

/**
 * Telemetry scene for the home hero and the page headers.
 *
 * The viewBox frames only the sites + hub and is always fitted ("meet"), so
 * the illustration is never cropped. Ground lines and the distant power line
 * run far outside the viewBox and show through `overflow: visible`, which
 * lets the scene bleed to the edges of whatever section holds it.
 */
export function InfrastructureScene({
  draw = false,
  align = "xMaxYMax",
}: {
  /** Play the one-off line "draw-in" on load (home hero). */
  draw?: boolean;
  align?: "xMaxYMax" | "xMidYMax";
}) {
  const G = 740;
  const hub: [number, number] = [1240, 196];
  const sites: [number, number][] = [
    [850, 418],
    [990, 670],
    [1185, 446],
    [1262, 400],
    [1548, 462],
  ];
  return (
    <svg
      className={`art art--bleed${draw ? " art--draw" : ""}`}
      viewBox="780 116 870 644"
      preserveAspectRatio={`${align} meet`}
      aria-hidden
      focusable="false"
    >
      <g className="art-lines">
        <path pathLength={1} d={`M-3000,${G} H5000`} />
        <path
          pathLength={1}
          className="art-faint"
          d={`M-3000,${G + 14} H5000`}
        />

        <g className="art-faint">
          <Pylon x={520} top={560} ground={G} s={0.75} />
          <Wire from={[-700, 640]} to={[476.5, 582.5]} sag={40} />
          <Wire from={[-700, 672]} to={[485.5, 612.5]} sag={40} />
          <Wire from={[563.5, 582.5]} to={[1127, 500]} sag={46} />
          <Wire from={[554.5, 612.5]} to={[1139, 540]} sag={46} />
          <Wire from={[1243, 500]} to={[2300, 430]} sag={60} />
          <Wire from={[1231, 540]} to={[2300, 470]} sag={60} />
        </g>

        <WaterTower x={850} top={480} ground={G} />
        <path pathLength={1} d={`M905,${G - 12} H930 M905,${G - 6} H930`} />
        <Tank cx={990} rx={60} ry={13} top={708} ground={G} />
        <Tank cx={1090} rx={36} ry={9} top={718} ground={G} />

        <Pylon x={1185} top={470} ground={G} />

        <Turbine x={1262} hub={400} blade={108} ground={G} />
        <Turbine x={1345} hub={452} blade={88} ground={G} />
        <Turbine x={1415} hub={500} blade={70} ground={G} />
        <Solar x={1278} ground={G} n={3} />

        <Headframe x={1548} top={500} ground={G} mound={false} />
      </g>

      <g className="art-tele">
        {sites.map((s) => (
          <Link key={s.join()} from={s} to={hub} />
        ))}
        {sites.map((s) => (
          <Node key={`n${s.join()}`} x={s[0]} y={s[1]} />
        ))}
        <Hub x={hub[0]} y={hub[1]} />
      </g>
    </svg>
  );
}

export type Sector = "water" | "power" | "mining";

/** Smaller spot illustrations for the three sectors (480×300). */
export function SectorArt({ sector }: { sector: Sector }) {
  const G = 252;
  return (
    <svg
      className="art"
      viewBox="0 0 480 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      focusable="false"
    >
      <g className="art-lines">
        <path pathLength={1} d={`M0,${G} H480`} />
        {sector === "water" && (
          <>
            <WaterTower x={110} top={110} ground={G} />
            <path pathLength={1} d={`M165,${G - 12} H228 M165,${G - 6} H228`} />
            <Tank cx={300} rx={74} ry={14} top={220} ground={G} />
            <Tank cx={425} rx={40} ry={9} top={230} ground={G} />
          </>
        )}
        {sector === "power" && (
          <>
            <Pylon x={110} top={96} ground={G} s={0.95} />
            <Wire from={[-20, 140]} to={[54.9, 124.5]} sag={14} />
            <Wire from={[-20, 178]} to={[66.3, 162.5]} sag={14} />
            <Turbine x={285} hub={96} blade={86} ground={G} />
            <Turbine x={390} hub={140} blade={66} ground={G} />
            <Solar x={250} ground={G} n={4} />
          </>
        )}
        {sector === "mining" && (
          <>
            <Headframe x={215} top={96} ground={G} />
            <path
              pathLength={1}
              d={`M330,${G} m0,-22 h70 l14,-16 h22 l12,16 v22 M330,${G - 22} l-10,-18 h82 l-2,18`}
            />
            <circle cx={352} cy={G - 6} r={8} />
            <circle cx={420} cy={G - 6} r={8} />
          </>
        )}
      </g>
      <g className="art-tele">
        {sector === "water" && (
          <>
            <Link from={[110, 48]} to={[300, 182]} lift={140} />
            <Node x={110} y={48} />
            <Node x={300} y={182} />
          </>
        )}
        {sector === "power" && (
          <>
            <Link from={[110, 72]} to={[285, 96]} lift={120} />
            <Node x={110} y={72} />
            <Node x={285} y={96} />
          </>
        )}
        {sector === "mining" && (
          <>
            <Link from={[215, 58]} to={[383, 196]} lift={160} />
            <Node x={215} y={58} />
            <Node x={383} y={196} />
          </>
        )}
      </g>
    </svg>
  );
}
