
export type FundingLink = {
  href: string;
  label: string;
};

export type FundingList = {
  title: string;
  items: string[];
};

export type FundingSubsection = {
  title: string;
  paragraphs: string[];
  link?: FundingLink;
};

export type FundingSection = {
  id: string;
  title: string;
  paragraphs: string[];
  lists?: FundingList[];
  link?: FundingLink;
  subsections?: FundingSubsection[];
};

export const fundingIntro = [
  "There are several funding programs and insurance options that may help cover the cost of prosthetic devices and related services in Ontario.",

  "At ORTHOMAKE, we understand that navigating funding options can be challenging. We aim to help you understand available funding programs, explore potential coverage and guide you through the process of accessing prosthetic care.",
];

export const fundingSections: FundingSection[] = [
  {
    id: "adp",
    title: "Assistive Devices Program (ADP)",
    paragraphs: [
      "ORTHOMAKE is a registered vendor with the Ontario Assistive Devices Program (ADP), administered by the Ministry of Health.",

      "ADP provides financial assistance to eligible Ontario residents who require prosthetic devices. For eligible conventional limb prostheses, ADP generally contributes 75% of the approved price, up to the applicable program maximum. The remaining balance is the responsibility of the patient and may be covered, in whole or in part, through private insurance or other funding sources.",

      "ADP funding is subject to program guidelines and approval. An assessment through an ADP-registered amputee team is required.",
    ],
    lists: [
      {
        title: "To qualify, you generally must:",
        items: [
          "Be an Ontario resident.",
          "Have a valid Ontario health card.",
          "Have a long-term physical disability.",
        ],
      },
      {
        title: "ADP does not cover:",
        items: [
          "Prosthetic socks and shrinkers.",
          "Prosthetic repairs and maintenance.",
          "Recreational prosthetic devices.",
          "Prostheses intended solely for cosmetic purposes.",
        ],
      },
    ],
    link: {
      href: "https://www.ontario.ca/page/assistive-devices-program",
      label: "Learn more about the Assistive Devices Program",
    },
  },

  {
    id: "odsp",
    title: "Ontario Disability Support Program (ODSP)",
    paragraphs: [
      "Individuals receiving ODSP may qualify for additional financial assistance towards eligible prosthetic devices, components, supplies and related costs.",

      "Eligible individuals receiving ODSP may qualify for 100% coverage of the ADP-approved cost of eligible prosthetic devices, eliminating the usual patient contribution. Additional financial assistance may also be available for prosthetic supplies, such as socks and shrinkers, depending on individual eligibility and ODSP coverage.",

      "Coverage depends on individual eligibility and program guidelines. Contact your ODSP caseworker to discuss your prosthetic care needs and available benefits.",
    ],
    link: {
      href: "https://www.ontario.ca/page/ontario-disability-support-program-health-and-disability-benefits",
      label: "Learn more about ODSP health and disability benefits",
    },
  },

  {
    id: "ontario-works",
    title: "Ontario Works (OW)",
    paragraphs: [
      "Individuals receiving Ontario Works may be eligible for financial assistance towards prosthetic devices and related costs.",

      "Ontario Works may help cover eligible expenses not covered by the Assistive Devices Program. Additional assistance may be available through discretionary health-related benefits.",

      "Eligibility and coverage depend on individual circumstances and approval by the Ontario Works office.",

      "We recommend discussing your prosthetic care needs and estimated costs with your caseworker.",
    ],
    link: {
      href: "https://www.ontario.ca/page/ontario-works-health-related-benefits",
      label: "Learn more about Ontario Works health-related benefits",
    },
  },

  {
    id: "wsib",
    title: "Workplace Safety and Insurance Board (WSIB)",
    paragraphs: [
      "If your limb loss resulted from a workplace injury or occupational disease, the Workplace Safety and Insurance Board (WSIB) may provide coverage for prosthetic devices, components, repairs and related services.",

      "Coverage is subject to an approved claim, individual entitlement and WSIB authorization. Your prosthetic needs and recommended components must be reviewed through the appropriate approval process.",
    ],
    link: {
      href: "https://www.wsib.ca/en/injured-or-ill-people/resources-injured-or-ill-people/your-guide-benefits-support-and-next-steps",
      label: "Visit the WSIB website",
    },
  },

  {
    id: "vac-caf",
    title: "Veterans Affairs Canada (VAC) and Canadian Armed Forces (CAF)",
    paragraphs: [
      "Eligible Canadian veterans and Canadian Armed Forces members may qualify for financial assistance towards prosthetic devices, components, accessories, repairs and maintenance.",

      "Coverage depends on individual eligibility, benefit entitlement and applicable program requirements. Prior authorization may be required.",
    ],
    link: {
      href: "https://veterans.gc.ca/en/mental-and-physical-health",
      label: "Learn more about Veterans Affairs Canada benefits",
    },
  },

  {
    id: "ni​hb",
    title: "Non-Insured Health Benefits (NIHB)",
    paragraphs: [
      "The Non-Insured Health Benefits program provides eligible First Nations and Inuit clients with coverage for medically necessary prosthetic devices, components and related supplies.",

      "Coverage is subject to program guidelines, eligible provider requirements and prior approval where required.",
    ],
    link: {
      href: "https://www.sac-isc.gc.ca/eng/1585322956405/1585322984543#s7-4-1",
      label: "Learn more about NIHB benefits",
    },
  },

  {
    id: "private-insurance",
    title: "Private Health Insurance",
    paragraphs: [
      "Many private health insurance plans provide coverage for prosthetic devices, components, replacement parts and related services.",

      "The amount of coverage varies depending on your insurance policy, annual limits and eligibility requirements.",
    ],
    lists: [
      {
        title:
          "Before beginning your prosthetic fitting, we recommend contacting your insurance provider to confirm:",
        items: [
          "Whether prosthetic devices are included in your plan.",
          "The maximum coverage available.",
          "Whether a prescription or prior authorization is required.",
          "Whether replacement components, repairs and supplies are covered.",
        ],
      },
    ],
    // Additional paragraph follows the list.
  },

  {
    id: "war-amps",
    title: "The War Amps",
    paragraphs: [
      "The War Amps offers financial assistance and support to Canadian amputees through two programs.",
    ],
    subsections: [
      {
        title: "Adult Amputee Program",
        paragraphs: [
          "Available to Canadian amputees aged 18 and older, this program provides financial assistance towards artificial limbs, along with resources and support for individuals living with limb loss.",

          "Applicants must enrol in the program and first access applicable provincial, private or workplace insurance coverage.",
        ],
        link: {
          href: "https://waramps.ca/ways-we-help/adult-amputees/",
          label: "Learn more about the Adult Amputee Program",
        },
      },
      {
        title: "Child Amputee (CHAMP) Program",
        paragraphs: [
          "CHAMP supports Canadian children under 18 who were born missing a limb or experienced limb loss due to injury or medical causes.",

          "The program offers financial assistance for artificial limbs, including recreational devices, as well as ongoing adjustments, repairs, travel assistance and support for children and their families.",
        ],
        link: {
          href: "https://waramps.ca/ways-we-help/child-amputees/",
          label: "Learn more about the CHAMP Program",
        },
      },
    ],
  },
];

// Additional private insurance information.
export const privateInsuranceAdditional =
  "Before proceeding with your prosthetic fitting, ORTHOMAKE can provide a detailed written cost estimate outlining the proposed prosthetic device, applicable funding contributions and any remaining patient balance. This estimate can be submitted to your private insurance provider or relevant funding program to help determine coverage and obtain pre-authorization, where required.";

export const fundingDisclaimer =
  "Funding eligibility, coverage amounts and approval requirements vary by program and individual circumstances. All funding is subject to the applicable program guidelines and authorization. Please confirm your eligibility with the relevant funding provider before proceeding.";

export const fundingCallToAction = {
  title: "Need Help Understanding Your Funding Options?",
  body: "Understanding your funding options is an important part of starting your prosthetic journey. At ORTHOMAKE, we can help you explore available funding sources and understand the steps involved in accessing prosthetic care.",
  closing:
    "Contact us to discuss your prosthetic needs and funding options.",
};
