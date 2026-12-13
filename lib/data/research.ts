/** Copy for the "About & Research" page. */

export const clinician = {
  name: "Hossein Gholizadeh, PhD, CP(c)",
  role: "Canadian-certified prosthetist and researcher",
  bio: [
    "Hossein Gholizadeh is a Canadian-certified prosthetist with more than 30 years of international clinical, academic, and research experience in prosthetics.",
    "He holds a Bachelor's degree in Prosthetics and Orthotics, as well as a Master's degree and PhD in Biomedical Engineering. He completed his postdoctoral research at the University of Ottawa, focusing on prosthetic rehabilitation and advanced prosthetic technologies.",
    "Throughout his career, he has collaborated with leading prosthetic manufacturers on research and clinical evaluation projects aimed at advancing prosthetic technology and improving patient outcomes. He is also the founder of the Canadian Prosthetics & Orthotics Journal (CPOJ), an international, peer-reviewed scientific journal.",
    "With more than 60 scientific publications, his expertise includes prosthetic socket design, suspension systems, advanced prosthetic technologies, gait analysis, and lower-limb rehabilitation. His research contributions have received international recognition, including the ISPO Forchheimer Prize.",
  ],
  highlights: [
    "More than 30 years of clinical, academic and research experience",
    "More than 60 scientific publications",
    "Founder of the Canadian Prosthetics & Orthotics Journal",
    "Recipient of the ISPO Forchheimer Prize",
  ],
};

export const approach = {
  title: "Where research meets clinical practice",
  paragraphs: [
    "At Orthomake, we believe that better prosthetic care begins with combining scientific research and clinical expertise. Our approach integrates evidence-based knowledge, biomechanical principles, and hands-on clinical experience to guide prosthetic assessment, design, fitting, and follow-up.",
    "With a strong background in prosthetic research and innovation, we aim to translate scientific findings into practical clinical solutions, helping individuals achieve better comfort, function, mobility, and quality of life.",
  ],
};

export type ResearchProject = {
  title: string;
  /** e.g. "Sponsored by War Amps Canada" or "2024 · Canadian Prosthetics & Orthotics Journal" */
  meta?: string;
  /** One plain-language sentence. Leave out until the clinic supplies one. */
  summary?: string;
  link?: { href: string; label: string };
};

export const currentResearch: ResearchProject[] = [
  {
    title: "Evaluation of a new temporary prosthesis",
    meta: "Sponsored by War Amps Canada",
    link: {
      href: "https://pubmed.ncbi.nlm.nih.gov/39628639/",
      label: "Read the article on PubMed",
    },
  },
  { title: "A biomechanical evaluation of the Pro-Flex Terra prosthetic foot" },
  { title: "Development of a knee disarticulation sitting adapter" },
  { title: "Development of a hip flexion contracture adapter" },
];

export const previousResearchIntro =
  "This research has focused on improving prosthetic design, socket fit, suspension technology, and functional mobility, drawing on clinical, academic, and research experience in lower-limb prosthetics.";

/**
 * The brief stops after two projects. Add the rest of the clinic's final
 * list here (5 to 10 is a good number).
 */
export const previousResearch: ResearchProject[] = [
  {
    title: "Development of a new temporary training prosthesis",
    meta: "2024 · Canadian Prosthetics & Orthotics Journal",
    summary:
      "A temporary training prosthesis designed to support people with below-knee (transtibial) amputation during early prosthetic rehabilitation.",
  },
  { title: "Evaluation of advanced vacuum suspension systems" },
];

export type ResearchProject = {
  title: string;
  /** e.g. "Sponsored by War Amps Canada" or "2024 · Canadian Prosthetics & Orthotics Journal" */
  meta?: string;
  /** One plain-language sentence. Leave out until the clinic supplies one. */
  summary?: string;
  link?: { href: string; label: string };
};

export const currentResearch: ResearchProject[] = [
  {
    title: "Evaluation of a new temporary prosthesis",
    meta: "Sponsored by War Amps Canada",
    link: {
      href: "https://pubmed.ncbi.nlm.nih.gov/39628639/",
      label: "Read the article on PubMed",
    },
  },
  { title: "A biomechanical evaluation of the Pro-Flex Terra prosthetic foot" },
  { title: "Development of a knee disarticulation sitting adapter" },
  { title: "Development of a hip flexion contracture adapter" },
];

export const previousResearchIntro =
  "This research has focused on improving prosthetic design, socket fit, suspension technology, and functional mobility, drawing on clinical, academic, and research experience in lower-limb prosthetics.";

/**
 * The brief stops after two projects. Add the rest of the clinic's final
 * list here (5 to 10 is a good number).
 */
export const previousResearch: ResearchProject[] = [
  {
    title: "Development of a new temporary training prosthesis",
    meta: "2024 · Canadian Prosthetics & Orthotics Journal",
    summary:
      "A temporary training prosthesis designed to support people with below-knee (transtibial) amputation during early prosthetic rehabilitation.",
  },
  { title: "Evaluation of advanced vacuum suspension systems" },
];
