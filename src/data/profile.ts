// Everything on the front page lives here. Edit this file to update the paper.

export const BIRTHDAY = '2003-06-30';

export function ageOn(date: Date, birthday = BIRTHDAY): number {
  const [y, m, d] = birthday.split('-').map(Number);
  let age = date.getFullYear() - y;
  const beforeBirthday =
    date.getMonth() + 1 < m || (date.getMonth() + 1 === m && date.getDate() < d);
  if (beforeBirthday) age -= 1;
  return age;
}

export const profile = {
  name: 'Yashovardhan Bapat',
  shortName: 'Yasho',
  paper: 'The Daily Yasho',
  motto: 'All the News That’s Fit to Commit',
  links: {
    github: 'https://github.com/Yasho-Bapat',
    linkedin: 'https://www.linkedin.com/in/yashovardhan-bapat-b18477220/',
    email: 'mailto:yashobapat3006@gmail.com',
  },
};

// The career timeline, oldest first (read left to right). `when` is optional — add dates as e.g. '2025 – Present'.
export const career = [
  {
    org: 'BITS Pilani, K. K. Birla Goa Campus',
    role: 'B.E. Computer Science',
    when: '',
    blurb: 'Where the presses first started rolling.'
  },
  {
    org: 'NYU Tandon School of Engineering',
    role: 'Research Intern',
    when: '',
    blurb: 'Research internship in New York.', // TODO: research topic
  },
  {
    org: 'Toradex',
    role: 'Intern',
    when: '',
    blurb: 'Internship at the Swiss embedded-computing company.', // TODO: what did you build?
  },
  {
    org: 'Rippling',
    role: 'Software Engineer', // TODO: confirm title
    when: 'Present',
    blurb: 'Building the platform that runs HR, IT and finance for companies in one place.', // TODO: what do you work on?
    current: true
  },
];

export const leisure = {
  sports: [
    { title: 'Football', text: 'Plays it, watches it, argues about it.' },
    { title: 'Formula 1', text: 'Sunday mornings are reserved. Lights out and away we go.' },
  ],
  arts: [
    { title: 'Piano', text: 'The instrument of choice.' },
    { title: 'Drums', text: 'Can hold a groove. Neighbours have been notified.' },
  ],
  society: [
    { title: 'PlayStation 5', text: 'Controller in hand most weekends.' },
    { title: 'Friends', text: 'Hanging out is non-negotiable.' },
    { title: 'Long Drives', text: 'Windows down, playlist on, no destination required.' },
  ],
};

// Airports by IATA code, used to measure trips as the crow flies.
const airports = {
  BLR: { city: 'Bengaluru', lat: 13.1986, lon: 77.7066 },
  BOM: { city: 'Mumbai', lat: 19.0896, lon: 72.8656 },
  GOI: { city: 'Goa', lat: 15.3808, lon: 73.8314 },
  JFK: { city: 'New York', lat: 40.6413, lon: -73.7781 },
  SIN: { city: 'Singapore', lat: 1.3644, lon: 103.9915 },
};

type Airport = keyof typeof airports;

// Add a line here after every trip. Each entry is one leg.
export const trips: [Airport, Airport][] = [
  ['BLR', 'JFK'],
  ['BLR', 'BOM'],
  ['GOI', 'BLR'],
  ['BLR', 'SIN'],
];

function greatCircleKm(a: Airport, b: Airport): number {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const from = airports[a];
  const to = airports[b];
  const dLat = rad(to.lat - from.lat);
  const dLon = rad(to.lon - from.lon);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(rad(from.lat)) * Math.cos(rad(to.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

export const kmTravelled = Math.round(trips.reduce((sum, [a, b]) => sum + greatCircleKm(a, b), 0));
