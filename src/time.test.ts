import { expect, test } from 'vitest';
import { schedule } from './schedule';
import { activityAt, duration, toMinutes, upcoming } from './time';

test('schedule is continuous and totals 24 hours', () => {
  schedule.forEach((a, i) => expect(a.end).toBe(schedule[(i + 1) % schedule.length].start));
  expect(schedule.reduce((sum, a) => sum + duration(a), 0)).toBe(1440);
});

test('the rolling dial always holds exactly 12 hours', () => {
  for (let now = 0; now < 1440; now++)
    expect(upcoming(schedule, now).reduce((sum, s) => sum + s.to - s.from, 0)).toBe(720);
});

test('boundaries', () => {
  const at = (t: string) => activityAt(schedule, toMinutes(t))?.label;
  expect([at('00:00'), at('05:59'), at('06:00'), at('12:00'), at('23:59')]).toEqual(['Sleep', 'Sleep', 'Flex', 'Lunch', 'Sleep']);
});
