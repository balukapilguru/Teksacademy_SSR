// IIT certifications offered per course, shown in the "Offering Programs" table
// (src/components/coursePage/UniversitiesTable.jsx).
//
// The course API returns one generic "TIH IIT Certification Program" row with all
// three IIT logos for every course. This config narrows that row to the
// institutes and certifications that actually apply to the course, and removes
// it for courses that have no IIT certification.

export const IIT_INSTITUTES = {
  patna: {
    name: "IIT Patna Vishlesan I-Hub Foundation",
    logo: "/assets/img/partners-images/patna.webp",
    alt: "IIT Patna Vishlesan I-Hub Foundation",
  },
  palakkad: {
    name: "IIT Palakkad Technology IHub Foundation",
    logo: "/assets/img/partners-images/palakkad.webp",
    alt: "IIT Palakkad Technology IHub Foundation",
  },
  bombay: {
    name: "Technology Innovation Hub at IIT Bombay",
    logo: "/assets/img/partners-images/mumbai.webp",
    alt: "Technology Innovation Hub at IIT Bombay",
  },
};

// Course key -> certifications, in display order.
export const IIT_CERTIFICATIONS_BY_COURSE = {
  dataAnalytics: [
    { institute: "patna", name: "Advanced Certification in Data Analytics with Generative AI" },
    { institute: "bombay", name: "Professional Certification in Data Analytics with Generative AI" },
  ],
  fullStack: [
    { institute: "patna", name: "Advanced Certification in Full Stack Development with Generative AI" },
    { institute: "bombay", name: "Professional Certification in Full Stack Development with Generative AI" },
  ],
  cloudDevops: [
    { institute: "patna", name: "Advanced Certification in Cloud Computing & DevOps with Generative AI" },
    { institute: "bombay", name: "Professional Certification in Cloud Computing and DevOps with Generative AI" },
  ],
  dataScience: [
    { institute: "palakkad", name: "Advanced Certification in Data Science with Generative AI" },
    { institute: "bombay", name: "Professional Certification in Data Science with Generative AI" },
  ],
  bim: [{ institute: "patna", name: "Advanced Certification in BIM" }],
  digitalMarketing: [{ institute: "patna", name: "Advanced Certification in Digital Marketing" }],
  cyberSecurity: [{ institute: "patna", name: "Advanced Certification in Cyber Security" }],
  aiRobotics: [
    { institute: "palakkad", name: "Advanced Certification in AI with specialization in Robotics" },
  ],
};

// Slug keyword -> course key. Checked in order; first match wins.
// Courses with no match (Advanced Excel, Business Analytics, Medical Coding,
// Multimedia, SAP FICO/MM/SD, Testing Tools, ...) get no IIT row.
const COURSE_KEY_RULES = [
  [/data-science/, "dataScience"],
  [/data-analytics/, "dataAnalytics"],
  [/full-stack|java|python/, "fullStack"],
  [/aws|devops/, "cloudDevops"],
  [/bim|revit|autocad/, "bim"],
  [/digital-marketing/, "digitalMarketing"],
  [/cyber-security/, "cyberSecurity"],
  [/generative-ai|gen-ai/, "aiRobotics"],
];

export const getIitCourseKey = (courseSlug = "") => {
  const slug = String(courseSlug).toLowerCase();
  const rule = COURSE_KEY_RULES.find(([pattern]) => pattern.test(slug));
  return rule ? rule[1] : null;
};

export const getIitCertifications = (courseSlug) => {
  const key = getIitCourseKey(courseSlug);
  if (!key) return [];
  return IIT_CERTIFICATIONS_BY_COURSE[key].map((cert) => ({
    ...cert,
    instituteName: IIT_INSTITUTES[cert.institute].name,
  }));
};

const isIitRow = (row) => /\bIIT\b/i.test(row?.universityName || "");

// Applies the per-course IIT certifications to the table rows.
// Without a courseSlug the rows are returned unchanged.
export const applyIitCertifications = (rows, courseSlug) => {
  if (!courseSlug) return rows;
  const certs = getIitCertifications(courseSlug);

  return rows.flatMap((row) => {
    if (!isIitRow(row)) return [row];
    if (certs.length === 0) return [];

    const instituteKeys = [...new Set(certs.map((c) => c.institute))];
    return [
      {
        ...row,
        image: instituteKeys.map((key) => ({
          src: IIT_INSTITUTES[key].logo,
          alt: IIT_INSTITUTES[key].alt,
        })),
        certifications: certs,
      },
    ];
  });
};
