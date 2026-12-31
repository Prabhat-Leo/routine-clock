import { useEffect, useState } from 'react';
import { ClockDial } from './ClockDial';
import { schedule } from './schedule';
import { activityAt, toMinutes } from './time';

const currentSecond = () => Math.floor(Date.now() / 1000) * 1000;
const format = (d: Date, seconds = true) =>
  d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: seconds ? '2-digit' : undefined });

export function App() {
  const [now, setNow] = useState(currentSecond);
  const [preview, setPreview] = useState<number | null>(null); // minutes after midnight
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setPreview((p) => ((p ?? 0) + 1) % 1440), 50);
    return () => clearInterval(id);
  }, [playing]);

  useEffect(() => {
    const id = setInterval(() => setNow(currentSecond()), 250);
    return () => clearInterval(id);
  }, []);

  const time = new Date(now);
  if (preview !== null) time.setHours(0, preview, 0);
  const active = activityAt(schedule, time.getHours() * 60 + time.getMinutes());
  const end = active && new Date(new Date(time).setHours(0, toMinutes(active.end)));
  const widgetParam = new URLSearchParams(window.location.search).get('widget');
  const isWidget = widgetParam !== null;
  const dialOnly = widgetParam === 'dial';

  return (
    <main className={isWidget ? 'widget' : undefined}>
      {!isWidget && active && end && (
        <div key={active.start} className="toast" role="status">
          Now: <strong>{active.label}</strong> until {format(end, false)}
        </div>
      )}
      <ClockDial schedule={schedule} time={time} active={active} />
      {!dialOnly && (
        <section>
          <time>{format(time)}</time>
          {active && end && (
            <>
              <h1>{active.label}</h1>
              <p>Until {format(end, false)}</p>
            </>
          )}
          {!isWidget && import.meta.env.DEV && (
            <div>
              <label>
                Preview time{' '}
                <input type="time" value={preview === null ? '' : time.toTimeString().slice(0, 5)}
                  onChange={(e) => { setPlaying(false); setPreview(e.target.value ? toMinutes(e.target.value) : null); }} />
              </label>{' '}
              <button onClick={() => { setPreview((p) => p ?? time.getHours() * 60 + time.getMinutes()); setPlaying(!playing); }}>
                {playing ? 'Pause' : 'Fast forward'}
              </button>{' '}
              <button onClick={() => { setPlaying(false); setPreview(null); }}>Live</button>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
