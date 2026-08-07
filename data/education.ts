export type EducationItem = {
  number: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa: string;
  coursework: string[];
};

export const education: EducationItem[] = [
  {
    number: "01",
    degree: "Master of Science in Computer Science",
    institution: "Oregon State University",
    location: "Corvallis, Oregon",
    period: "Sep 2022 — Mar 2024",
    gpa: "3.75 / 4.00",
    coursework: [
      "Database Management Systems",
      "Scalable Querying and Machine Learning",
      "Parallel Programming",
      "Computer Architecture",
    ],
  },
  {
    number: "02",
    degree: "Bachelor of Technology in Computer Science",
    institution: "Annamacharya Institute of Technology and Sciences",
    location: "Tirupati, India",
    period: "Jul 2016 — Aug 2020",
    gpa: "7.2 / 10.00",
    coursework: [
      "Operating Systems",
      "Software Engineering",
      "Database Management Systems",
      "Java",
      "Data Structures and Algorithms",
    ],
  },
];