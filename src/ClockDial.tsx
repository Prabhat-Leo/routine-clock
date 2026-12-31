import type { Activity } from './schedule';
import { upcoming } from './time';

const RING = 770, WIDTH = 180, GAP = 1.3;
const CRUMBLE = 20, SETTLE = 40; // minutes of dial that fade out at "now" and in 12 hours ahead

const point = (deg: number, r: number) => {
  const rad = (deg * Math.PI) / 180;
  return `${r * Math.sin(rad)} ${-r * Math.cos(rad)}`;
};
const arc = (from: number, to: number, reverse = false) => {
  const [a, b] = reverse ? [to, from] : [from, to];
  return `M ${point(a, RING)} A ${RING} ${RING} 0 ${Math.abs(to - from) > 180 ? 1 : 0} ${reverse ? 0 : 1} ${point(b, RING)}`;
};
const hand = (length: number) => `M -22 0 L -8 ${-length} A 8 8 0 0 1 8 ${-length} L 22 0 Z`;

// A soft-edged wedge covering the visible part of a block. Times are dial minutes.
const slices = (from: number, to: number, now: number) => {
  const result = [];
  for (let t = from; t < to; t += 4) {
    const next = Math.min(t + 4, to), mid = (t + next) / 2;
    const opacity = Math.max(0, Math.min(1, (mid - now) / CRUMBLE, (now + 720 - mid) / SETTLE));
    result.push(
      <path key={t} fill="white" fillOpacity={opacity}
        d={`M 0 0 L ${point(t / 2, 1100)} A 1100 1100 0 0 1 ${point(next / 2 + 0.2, 1100)} Z`} />,
    );
  }
  return result;
};

interface Props { schedule: Activity[]; time: Date; active?: Activity }

export function ClockDial({ schedule, time, active }: Props) {
  const h = time.getHours(), m = time.getMinutes(), s = time.getSeconds();
  const now = h * 60 + m + s / 60;
  const head = (now / 2) % 360;

  return (
    <svg className="dial" viewBox="-1010 -1010 2020 2020" role="img"
      aria-label={`Routine for the next 12 hours${active ? `, now ${active.label}` : ''}`}>
      <filter id="sand" filterUnits="userSpaceOnUse" x="-1200" y="-1200" width="2400" height="2400">
        <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" />
        <feDisplacementMap in="SourceGraphic" scale="55" xChannelSelector="R" yChannelSelector="G" />
      </filter>

      {/* the current block is drawn last so it pops out above its neighbours */}
      {upcoming(schedule, now).sort((a, b) => Number(a.activity === active) - Number(b.activity === active)).map(({ activity, start, end, from, to }) => {
        const span = (end - start) / 2 - GAP; // 1 minute = 0.5 degrees
        // short blocks get thinner so their round ends stay inside their time
        const width = Math.min(WIDTH, (span * Math.PI * RING) / 180);
        const cap = ((width / 2 / RING) * 180) / Math.PI;
        const first = start / 2 + GAP / 2 + cap;
        const last = Math.max(first + 0.01, end / 2 - GAP / 2 - cap);
        const d = arc(first, last);
        const mid = (from + to) / 4; // the label stays centred on what is still visible
        const flipped = ((mid % 360) + 360) % 360;
        const id = `block-${start}`;
        const cut = start < now || end > now + 720 - SETTLE;
        const isActive = activity === active && start <= now;
        return (
          <g key={id} className={isActive ? 'segment pop' : active ? 'segment dim' : 'segment'}>
            {cut && (
              <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="-1100" y="-1100" width="2200" height="2200">
                <g filter="url(#sand)">{slices(Math.max(start - 2, now), Math.min(end + 2, now + 720), now)}</g>
              </mask>
            )}
            <g mask={cut ? `url(#${id}-mask)` : undefined}>
              {isActive && <path d={d} stroke="var(--cream)" strokeWidth={width + 16} />}
              <path d={d} stroke={activity.color} strokeWidth={width} />
            </g>
            {to - from >= 30 && (
              <>
                <path id={id} d={arc(mid - 45, mid + 45, flipped > 90 && flipped < 270)} stroke="none" />
                <text className={to - from <= 60 ? 'label small' : 'label'}>
                  <textPath href={`#${id}`} startOffset="50%">
                    <tspan dy="0.35em">{activity.label === 'Sleep' ? '☾ ' : ''}{activity.label.toUpperCase()}</tspan>
                  </textPath>
                </text>
              </>
            )}
          </g>
        );
      })}

      {/* the marble and the sand it kicks up */}
      <g transform={`rotate(${head})`}>
        {Array.from({ length: 36 }, (_, i) => (
          <circle key={i} className="grain" fill={active?.color} r={3 + (i % 4)}
            cx={-((i * 13) % 50)} cy={-RING + ((i * 47) % 170) - 85} style={{ animationDelay: `${-(i * 0.37) % 3}s` }} />
        ))}
        <circle className="marble" cy={-RING} r="30" />
      </g>

      <circle r="636" className="face" />
      {Array.from({ length: 60 }, (_, i) => (
        <line key={i} className={i % 5 ? 'tick' : 'tick major'} y1={i % 5 ? -590 : -578} y2="-604" transform={`rotate(${i * 6})`} />
      ))}
      {Array.from({ length: 12 }, (_, i) => {
        const [x, y] = point((i + 1) * 30, 520).split(' ');
        return <text key={i} x={x} y={y} dy="0.35em" className="number">{i + 1}</text>;
      })}

      <path className="hand" d={hand(310)} transform={`rotate(${head})`} />
      <path className="hand" d={hand(445)} transform={`rotate(${m * 6 + s / 10})`} />
      <line className="second" y1="70" y2="-550" stroke={active?.color} transform={`rotate(${s * 6})`} />
      <circle r="27" className="pin" />
    </svg>
  );
}
