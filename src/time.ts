import type { Activity } from './schedule';

export const toMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

export const duration = (a: Activity) => (toMinutes(a.end) - toMinutes(a.start) + 1440) % 1440;

// Start is included, end is not. Works across midnight.
export const activityAt = (list: Activity[], minute: number) =>
  list.find((a) => (minute - toMinutes(a.start) + 1440) % 1440 < duration(a));

// The 12 hours that start where the current activity started, so it is always shown whole.
// The last block is cut short to close the ring. The current activity comes first.
export const ringSegments = (list: Activity[], now: number) => {
  const current = activityAt(list, now);
  if (!current) return [];
  const begin = toMinutes(current.start) - (toMinutes(current.start) > now ? 1440 : 0);
  return list
    .map((activity) => {
      const from = begin + ((toMinutes(activity.start) - begin + 2880) % 1440);
      return { activity, from, to: Math.min(from + duration(activity), begin + 720) };
    })
    .filter((s) => s.from < s.to)
    .sort((a, b) => a.from - b.from);
};
