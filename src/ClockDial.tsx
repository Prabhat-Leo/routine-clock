import type { Activity } from './schedule';
import { dialSegments } from './time';

const RING = 770, WIDTH = 180, GAP = 1.3;

const point = (deg: number, r: number) => {
  const rad = (deg * Math.PI) / 180;
  return `${r * Math.sin(rad)} ${-r * Math.cos(rad)}`;
};
const arc = (from: number, to: number, reverse = false) => {
  const [a, b] = reverse ? [to, from] : [from, to];
  return `M ${point(a, RING)} A ${RING} ${RING} 0 ${Math.abs(to - from) > 180 ? 1 : 0} ${reverse ? 0 : 1} ${point(b, RING)}`;
};
const hand = (length: number) => `M -22 0 L -8 ${-length} A 8 8 0 0 1 8 ${-length} L 22 0 Z`;

interface Props { schedule: Activity[]; time: Date; active?: Activity }

export function ClockDial({ schedule, time, active }: Props) {
  const h = time.getHours(), m = time.getMinutes(), s = time.getSeconds();
  const half = h < 12 ? 0 : 1;

  return (
    <svg className="dial" viewBox="-880 -880 1760 1760" role="img"
      aria-label={`${half ? 'PM' : 'AM'} routine clock${active ? `, now ${active.label}` : ''}`}>
      {dialSegments(schedule, half).map(({ activity, from, to }) => {
        const span = (to - from) / 2 - GAP; // 1 minute = 0.5 degrees
        // short blocks get thinner so their round ends stay inside their time
        const width = Math.min(WIDTH, (span * Math.PI * RING) / 180);
        const cap = ((width / 2 / RING) * 180) / Math.PI;
        const start = from / 2 + GAP / 2 + cap;
        const d = arc(start, Math.max(start + 0.01, to / 2 - GAP / 2 - cap));
        const mid = (from + to) / 4;
        const id = `label-${half}-${from}`;
        const isActive = activity === active;
        return (
          <g key={id} className={active && !isActive ? 'segment dim' : 'segment'}>
            {isActive && <path d={d} stroke="var(--cream)" strokeWidth={width + 16} />}
            <path d={d} stroke={activity.color} strokeWidth={width} />
            <path id={id} d={arc(mid - 45, mid + 45, mid > 90 && mid < 270)} stroke="none" />
            <text className={to - from <= 45 ? 'label small' : 'label'}>
              <textPath href={`#${id}`} startOffset="50%">
                <tspan dy="0.35em">{activity.label === 'Sleep' ? '☾ ' : ''}{activity.label.toUpperCase()}</tspan>
              </textPath>
            </text>
          </g>
        );
      })}

      <circle r="636" className="face" />
      {Array.from({ length: 60 }, (_, i) => (
        <line key={i} className={i % 5 ? 'tick' : 'tick major'} y1={i % 5 ? -590 : -578} y2="-604" transform={`rotate(${i * 6})`} />
      ))}
      {Array.from({ length: 12 }, (_, i) => {
        const [x, y] = point((i + 1) * 30, 520).split(' ');
        return <text key={i} x={x} y={y} dy="0.35em" className="number">{i + 1}</text>;
      })}

      <path className="hand" d={hand(310)} transform={`rotate(${(h % 12) * 30 + m / 2})`} />
      <path className="hand" d={hand(445)} transform={`rotate(${m * 6 + s / 10})`} />
      <line className="second" y1="70" y2="-550" stroke={active?.color} transform={`rotate(${s * 6})`} />
      <circle r="27" className="pin" />
    </svg>
  );
}
