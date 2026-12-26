import type { ReactNode } from "react";
import { TIMES } from "@/lib/daytime";

type Time = (typeof TIMES)[number];

const INK = "#2b1b33";

/** Shown only when the page is wearing this time of day (see globals.css). */
function At({ time, children }: { time: Time; children: ReactNode }) {
  return <g className={`only-${time}`}>{children}</g>;
}

function Put({ x, y, s = 1, children }: { x: number; y: number; s?: number; children: ReactNode }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
}

const Stem = ({ h }: { h: number }) => (
  <path
    d={`M0 0V${-h}M0 ${-h * 0.2}Q-16 ${-h * 0.28}-18 ${-h * 0.55}M0 ${-h * 0.2}Q15 ${-h * 0.25} 18 ${-h * 0.48}`}
    fill="none" stroke="var(--leaf)" strokeWidth="5" strokeLinecap="round"
  />
);

const Tulip = ({ c }: { c: string }) => (
  <>
    <Stem h={42} />
    <path d="M-15-68Q-17-38 0-38T15-68L6-58L0-73L-6-58z" fill={c} />
  </>
);

const Sunflower = () => (
  <>
    <Stem h={84} />
    <g fill="#ffc83d">
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cy="-118" rx="7" ry="15" transform={`rotate(${i * 30} 0 -96)`} />
      ))}
    </g>
    <circle cy="-96" r="14" fill="#5a3420" />
  </>
);

const Poppy = ({ c }: { c: string }) => (
  <>
    <Stem h={54} />
    <circle cx="-11" cy="-62" r="14" fill={c} />
    <circle cx="11" cy="-62" r="14" fill={c} />
    <circle cy="-70" r="14" fill={c} />
    <circle cy="-61" r="6" fill={INK} />
  </>
);

const Moonbell = ({ c }: { c: string }) => (
  <>
    <circle cx="16" cy="-50" r="26" fill={c} opacity=".14" />
    <path d="M0 0Q-4-60 16-62" fill="none" stroke="var(--leaf)" strokeWidth="5" strokeLinecap="round" />
    <path d="M4-38Q4-64 16-64T28-38L22-42L16-36L10-42z" fill={c} />
  </>
);

const Tree = () => (
  <>
    <path d="M-7 48L-4-20L-26-46L-20-50L-2-32L0-60H6L6-30L24-50L30-45L8-18L9 48z" fill="#3b2c35" />
    <g fill="var(--tree)">
      <circle cx="-30" cy="-62" r="30" /><circle cx="32" cy="-60" r="32" /><circle cy="-92" r="36" />
    </g>
    <g fill="var(--tree-light)">
      <circle cx="-12" cy="-72" r="25" /><circle cx="26" cy="-84" r="20" />
    </g>
  </>
);

const Cloud = () => <path d="M-70 20a22 22 0 010-44a34 34 0 0162-14a28 28 0 0148 14a22 22 0 0112 44z" fill="#fff" />;

const Bird = () => (
  <path d="M-22-8Q-10-16 0 0Q10-16 22-8" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".75" />
);

const Butterfly = ({ c }: { c: string }) => (
  <>
    <g fill={c}>
      <ellipse cx="-9" cy="-6" rx="9" ry="11" transform="rotate(-25 -9 -6)" />
      <ellipse cx="9" cy="-6" rx="9" ry="11" transform="rotate(25 9 -6)" />
      <circle cx="-7" cy="8" r="6" /><circle cx="7" cy="8" r="6" />
    </g>
    <path d="M0-12V14" stroke={INK} strokeWidth="3" strokeLinecap="round" />
  </>
);

const FACES: Record<Time, ReactNode> = {
  morning: (
    <>
      <circle cx="-9" cy="-4" r="3.4" fill={INK} /><circle cx="9" cy="-4" r="3.4" fill={INK} />
      <path d="M-8 6Q0 15 8 6" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  afternoon: (
    <>
      <path d="M-20-9H20V-6Q19 4 10 4T1-5H-1Q-1 4-10 4T-20-6z" fill={INK} />
      <path d="M-8 10Q0 18 8 10" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  evening: (
    <>
      <path d="M-13-3Q-9-9-5-3M5-3Q9-9 13-3" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="-15" cy="5" r="4" fill="#ff8f8f" /><circle cx="15" cy="5" r="4" fill="#ff8f8f" />
      <path d="M-6 7Q0 13 6 7" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  night: (
    <>
      <path d="M-14-4Q-9 2-4-4M4-4Q9 2 14-4" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cy="9" r="3.4" fill={INK} />
    </>
  ),
};

/** The flower in the middle: smiling, in sunglasses, blushing, then asleep. */
const Mona = () => (
  <>
    <Stem h={92} />
    <g className="sway">
      <g transform="translate(0 -112)">
        <g fill="var(--petal)">
          {Array.from({ length: 10 }, (_, i) => (
            <ellipse key={i} cy="-37" rx="13" ry="21" transform={`rotate(${i * 36})`} />
          ))}
        </g>
        <circle r="27" fill="#ffd66b" />
        {TIMES.map((t) => <At key={t} time={t}>{FACES[t]}</At>)}
      </g>
    </g>
  </>
);

// x, y, size. The middle of the picture is what a phone shows; the rest fills wide screens.
const BED: [number, number, number][] = [
  [90, 690, 1.3], [180, 706, 1], [262, 692, 1.2], [350, 704, 1.4], [420, 694, 1.1],
  [496, 704, 1.35], [540, 694, 1], [578, 708, 1.15], [702, 706, 1.1], [742, 694, 1.4], [784, 706, 1.05],
  [860, 694, 1.3], [935, 706, 1.05], [1020, 692, 1.35], [1105, 704, 1.1], [1195, 690, 1.3],
];
const bed = (draw: (i: number) => ReactNode) =>
  BED.map(([x, y, s], i) => <Put key={x} x={x} y={y} s={s}>{draw(i)}</Put>);

const pick = (colours: string[], i: number) => colours[i % colours.length];

export function Scene() {
  return (
    <div className="scene" aria-hidden="true">
      <svg className="sky" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMin slice">
        <At time="night">
          {Array.from({ length: 70 }, (_, i) => (
            <circle
              key={i} className="star" fill="#fff"
              cx={(i * 197 + 31) % 1280} cy={(i * 83 + 17) % 440} r={0.8 + (i % 4) * 0.4}
              style={{ animationDelay: `${-(i % 7) * 0.6}s` }}
            />
          ))}
          <g transform="translate(236 -16) scale(.7)">
            <circle cx="752" cy="62" r="62" fill="var(--accent)" opacity=".1" />
            <path d="M764 34A31 31 0 1 0 782 78A26 26 0 1 1 764 34z" fill="#f4eeff" />
          </g>
        </At>
        <At time="afternoon">
          <circle cx="762" cy="26" r="46" fill="#ffe28a" opacity=".25" />
          <circle cx="762" cy="26" r="21" fill="#ffd257" />
          <g className="clouds" opacity=".4">
            <Put x={515} y={26} s={0.36}><Cloud /></Put>
            <Put x={250} y={150} s={1}><Cloud /></Put>
            <Put x={1050} y={190} s={1.1}><Cloud /></Put>
          </g>
        </At>
      </svg>
      <svg className="land" viewBox="0 380 1280 340" preserveAspectRatio="xMidYMax slice">
        <At time="morning">
          <circle cx="575" cy="512" r="84" fill="#ffe0a8" opacity=".28" />
          <circle cx="575" cy="512" r="44" fill="#ffe3a6" />
        </At>
        <At time="evening">
          <circle cx="575" cy="518" r="96" fill="#ffc46b" opacity=".25" />
          <circle cx="575" cy="518" r="52" fill="#ffc15e" />
          <Put x={752} y={500} s={0.55}><Bird /></Put>
          <Put x={778} y={516} s={0.4}><Bird /></Put>
        </At>
        <At time="afternoon">
          <Put x={560} y={478} s={0.55}><Bird /></Put>
          <Put x={592} y={464} s={0.4}><Bird /></Put>
        </At>

        <path d="M0 570L150 450L270 530L420 430L560 524L690 456L830 545L1010 420L1130 510L1280 440V720H0z" fill="var(--hill)" />
        <path d="M150 450L186 474L164 471L148 486L118 476zM420 430L460 460L436 456L418 474L384 458zM690 456L728 480L706 477L688 492L650 477zM1010 420L1052 454L1026 450L1008 470L970 451z" fill="var(--cap)" />
        <path d="M0 640Q320 570 640 606T1280 590V720H0z" fill="var(--mid)" />
        <Put x={110} y={590} s={1.15}><Tree /></Put>
        <Put x={235} y={606} s={0.75}><Tree /></Put>
        <Put x={1180} y={568} s={1.15}><Tree /></Put>
        <Put x={1060} y={590} s={0.7}><Tree /></Put>
        <path d="M0 672Q360 620 720 652T1280 640V720H0z" fill="var(--ground)" />

        <At time="morning">
          {bed((i) => <Tulip c={pick(["#ff7fa3", "#ffd76e", "#fff1f4", "#f25f8c"], i)} />)}
          <Put x={560} y={566} s={0.9}><Butterfly c="#ffd9e4" /></Put>
          <Put x={738} y={546} s={0.7}><Butterfly c="#ffe19a" /></Put>
        </At>
        <At time="afternoon">{bed(() => <Sunflower />)}</At>
        <At time="evening">{bed((i) => <Poppy c={pick(["#ff5c4d", "#ff8a5c", "#e23d5a"], i)} />)}</At>
        <At time="night">{bed((i) => <Moonbell c={pick(["#b9a6ff", "#8fb8ff", "#e6b8ff"], i)} />)}</At>

        <Put x={640} y={704} s={0.85}><Mona /></Put>
        <At time="night">
          <g fill="#fff" opacity=".8" fontFamily="var(--font-syne), sans-serif" fontWeight="700">
            <text x="678" y="588" fontSize="16">z</text>
            <text x="689" y="572" fontSize="21">z</text>
          </g>
        </At>
      </svg>
      {Array.from({ length: 16 }, (_, i) => (
        <i
          key={i} className="bit"
          style={{
            left: `${(i * 61.8 + 7) % 100}%`,
            scale: `${0.6 + ((i * 0.37) % 0.9)}`,
            animationDuration: `${9 + ((i * 5) % 9)}s`,
            animationDelay: `${-((i * 2.7) % 17)}s`,
          }}
        />
      ))}
    </div>
  );
}
