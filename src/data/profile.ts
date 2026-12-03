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

// The career timeline, newest first. `when` is optional — add dates as e.g. '2025 – Present'.
export const career = [
  {
    org: 'Rippling',
    role: 'Software Engineer', // TODO: confirm title
    when: 'Present',
    blurb: 'Building the platform that runs HR, IT and finance for companies in one place.', // TODO: what do you work on?
    current: true,
  },
  {
    org: 'Toradex',
    role: 'Intern',
    when: '',
    blurb: 'Internship at the Swiss embedded-computing company.', // TODO: what did you build?
  },
  {
    org: 'NYU Tandon School of Engineering',
    role: 'Research Intern',
    when: '',
    blurb: 'Research internship in New York.', // TODO: research topic
  },
  {
    org: 'BITS Pilani, K. K. Birla Goa Campus',
    role: 'B.E. Computer Science',
    when: '',
    blurb: 'Where the presses first started rolling.',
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
