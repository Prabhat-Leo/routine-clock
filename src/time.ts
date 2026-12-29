import type { Activity } from './schedule';

export const toMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

export const duration = (a: Activity) => (toMinutes(a.end) - toMinutes(a.start) + 1440) % 1440;

// Start is included, end is not. Works across midnight.
export const activityAt = (list: Activity[], minute: number) =>
  list.find((a) => (minute - toMinutes(a.start) + 1440) % 1440 < duration(a));

// The pieces of each activity that fall on one dial (0 = AM, 1 = PM), in dial minutes.
export const dialSegments = (list: Activity[], half: 0 | 1) =>
  list.flatMap((activity) => {
    const start = toMinutes(activity.start);
    // the second copy, shifted back a day, covers the part after midnight
    return [start, start - 1440].flatMap((s) => {
      const from = Math.max(s, half * 720);
      const to = Math.min(s + duration(activity), half * 720 + 720);
      return from < to ? [{ activity, from: from - half * 720, to: to - half * 720 }] : [];
    });
  });
