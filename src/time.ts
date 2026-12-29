import type { Activity } from './schedule';

export const toMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

export const duration = (a: Activity) => (toMinutes(a.end) - toMinutes(a.start) + 1440) % 1440;

// Start is included, end is not. Works across midnight.
export const activityAt = (list: Activity[], minute: number) =>
  list.find((a) => (minute - toMinutes(a.start) + 1440) % 1440 < duration(a));

// Everything in the 12 hours from now, in minutes counted from today's midnight.
export const upcoming = (list: Activity[], now: number) =>
  [-1440, 0, 1440]
    .flatMap((day) =>
      list.map((activity) => {
        const start = toMinutes(activity.start) + day;
        const end = start + duration(activity);
        return { activity, start, end, from: Math.max(start, now), to: Math.min(end, now + 720) };
      }),
    )
    .filter((s) => s.from < s.to);
