import { certificatesPdfHref } from "./content";

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  year: string;
  category: "Science" | "Innovation" | "Leadership" | "Engineering" | "Impact";
  summary: string;
  significance: string;
  image: string;
  pdfPage: string;
  x?: number;
  y?: number;
  size?: "small" | "medium" | "large";
};

export const certificates: Certificate[] = [
  {
    id: "independence-day-2009",
    title: "Independence Day Model Competition",
    issuer: "District Government, Khairpur",
    date: "14 August 2009",
    year: "2009",
    category: "Science",
    summary: "First-position commendation in a model competition held during Pakistan Independence Day celebrations.",
    significance: "The earliest documented milestone in the collection, reflecting an early interest in building and presenting ideas.",
    image: "/certificates/certificate-4.jpg",
    pdfPage: `${certificatesPdfHref}#page=4`,
    x: 9,
    y: 36,
    size: "small"
  },
  {
    id: "sindh-science-fair-2013",
    title: "Best Physics Team Project",
    issuer: "Sindh Science Fair / Pakistan Science Foundation",
    date: "19-21 November 2013",
    year: "2013",
    category: "Science",
    summary: "Best of Category Team Project award in Physics at Sindh Science Fair 2013-2014.",
    significance: "This award established the hands-on physics and electronics foundation that later developed into PHOMET.",
    image: "/certificates/certificate-8.jpg",
    pdfPage: `${certificatesPdfHref}#page=8`,
    x: 9,
    y: 64,
    size: "medium"
  },
  {
    id: "intel-national-science-fair-2014",
    title: "Intel National Science Fair",
    issuer: "Intel Education / Pakistan Science Foundation",
    date: "26-29 January 2014",
    year: "2014",
    category: "Innovation",
    summary: "National Science Fair participation representing PakTurk International Schools and Colleges, Khairpur.",
    significance: "The project advanced from regional recognition to a national-stage science and engineering event.",
    image: "/certificates/certificate-2.jpg",
    pdfPage: `${certificatesPdfHref}#page=2`,
    x: 36,
    y: 24,
    size: "large"
  },
  {
    id: "helmet-phone-nie",
    title: "Helmet Phone / PHOMET",
    issuer: "National Institute of Electronics",
    date: "26-29 January 2014",
    year: "2014",
    category: "Innovation",
    summary: "Recognition for the originality, circuit complexity, and practical application of the Helmet Phone project.",
    significance: "PHOMET combined a solar-rechargeable helmet, Bluetooth communication, and emergency-contact sensors into a safety-focused prototype.",
    image: "/certificates/certificate-7.jpg",
    pdfPage: `${certificatesPdfHref}#page=7`,
    x: 36,
    y: 50,
    size: "medium"
  },
  {
    id: "phomet-press",
    title: "PHOMET National Recognition",
    issuer: "PakTurk International Schools and Colleges",
    date: "12 February 2014",
    year: "2014",
    category: "Innovation",
    summary: "Published coverage of PHOMET receiving Best Physics Project and a National Institute of Electronics special award.",
    significance: "The archived article documents both the project story and its two distinctions at the national olympiad.",
    image: "/certificates/certificate-3.jpg",
    pdfPage: `${certificatesPdfHref}#page=3`,
    x: 36,
    y: 76,
    size: "medium"
  },
  {
    id: "science-festival-2016",
    title: "Science Festival Organizer",
    issuer: "Khwarizmi Science Society / Sukkur IBA",
    date: "30 August 2016",
    year: "2016",
    category: "Leadership",
    summary: "Certificate of appreciation for organizing a science festival with Khwarizmi Science Society at Sukkur IBA.",
    significance: "A transition from participating in technical events to helping organize a public science-learning experience.",
    image: "/certificates/certificate-1.jpg",
    pdfPage: `${certificatesPdfHref}#page=1`,
    x: 64,
    y: 36,
    size: "medium"
  },
  {
    id: "electrobuilt-2018",
    title: "Electrobuilt VI",
    issuer: "Iqra University",
    date: "13 December 2018",
    year: "2018",
    category: "Engineering",
    summary: "Participation in the Electrobuilt VI project competition at Iqra University's EDC Campus, Karachi.",
    significance: "Continued project-building experience at university level, connecting electronics work to formal engineering education.",
    image: "/certificates/certificate-5.jpg",
    pdfPage: `${certificatesPdfHref}#page=5`,
    x: 64,
    y: 64,
    size: "large"
  },
  {
    id: "impact-skills-2024",
    title: "QS ImpACT Skills Challenge Award",
    issuer: "QS ImpACT Awards",
    date: "2024",
    year: "2024",
    category: "Impact",
    summary: "Achievement award for SDG Metropolis and its commitment to sustainability, leadership, and community impact.",
    significance: "The resume records Danyal's contribution as the ML developer for the sustainability-focused mobile game.",
    image: "/certificates/certificate-6.jpg",
    pdfPage: `${certificatesPdfHref}#page=6`,
    x: 91,
    y: 36,
    size: "medium"
  },
  {
    id: "industry-4-smart-manufacturing-2024",
    title: "Industry 4.0 & Smart Manufacturing",
    issuer: "NED University / GetInnovative4Impact",
    date: "15 May 2024",
    year: "2024",
    category: "Engineering",
    summary: "Project competition participation in Industry 4.0 and Smart Manufacturing at NED University, Karachi.",
    significance: "This recent credential connects the engineering background with automation and modern manufacturing systems.",
    image: "/certificates/certificate-9.jpg",
    pdfPage: `${certificatesPdfHref}#page=9`,
    x: 91,
    y: 64,
    size: "large"
  }
];
