import { useEffect, useState } from 'react';
import { ClockDial } from './ClockDial';
import { schedule } from './schedule';
import { activityAt, toMinutes } from './time';

const currentSecond = () => Math.floor(Date.now() / 1000) * 1000;
const format = (d: Date, seconds = true) =>
  d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: seconds ? '2-digit' : undefined });

export function App() {
  const [now, setNow] = useState(currentSecond);
  const [preview, setPreview] = useState('');

  useEffect(() => {
    const id = setInterval(() => setNow(currentSecond()), 250);
    return () => clearInterval(id);
  }, []);

  const time = new Date(now);
  if (preview) time.setHours(0, toMinutes(preview), 0);
  const active = activityAt(schedule, time.getHours() * 60 + time.getMinutes());
  const end = active && new Date(new Date(time).setHours(0, toMinutes(active.end)));

  return (
    <main>
      <ClockDial schedule={schedule} time={time} active={active} />
      <section>
        <time>{format(time)}</time>
        {active && end && (
          <>
            <h1>{active.label}</h1>
            <p>Until {format(end, false)}</p>
          </>
        )}
        {import.meta.env.DEV && (
          <label>Preview time <input type="time" value={preview} onChange={(e) => setPreview(e.target.value)} /></label>
        )}
      </section>
    </main>
  );
}
