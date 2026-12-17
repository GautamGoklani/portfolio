/** Qualifications, newest first. No CGPA: it's optional with work experience. */

export interface Qualification {
  degree: string;
  institution: string;
  start: number;
  end: number;
}

export const EDUCATION: readonly Qualification[] = [
  {
    degree: 'B.Tech in Computer Engineering',
    institution: 'R.K. University, Rajkot',
    start: 2021,
    end: 2024,
  },
  {
    degree: 'Diploma in Computer Engineering',
    institution: 'Government Polytechnic, Jamnagar',
    start: 2018,
    end: 2021,
  },
];
