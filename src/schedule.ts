export interface Activity { label: string; start: string; end: string; color: string }

const a = (label: string, start: string, end: string, color: string): Activity => ({ label, start, end, color });

// 24-hour times, in order. Each end must equal the next start.
export const schedule: Activity[] = [
  a('Sleep', '22:00', '06:00', '#4F3564'),
  a('Flex', '06:00', '07:00', '#31A09A'),
  a('Read', '07:00', '07:45', '#E46C54'),
  a('Prep', '07:45', '09:00', '#4D7E9E'),
  a('College', '09:00', '12:00', '#295890'),
  a('Lunch', '12:00', '13:00', '#F0B340'),
  a('College', '13:00', '15:45', '#295890'),
  a('Relax', '15:45', '16:30', '#5E7489'),
  a('Snack', '16:30', '17:00', '#E47D21'),
  a('Code', '17:00', '18:00', '#1E9CB2'),
  a('Gym', '18:00', '19:00', '#D84C33'),
  a('Recover', '19:00', '19:30', '#208D87'),
  a('Dinner', '19:30', '20:00', '#F0C93E'),
  a('Study', '20:00', '22:00', '#33864E'),
];
