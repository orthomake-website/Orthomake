/** Copy for the "Your Journey" page and the summary on the home page. */

export const journeyIntro =
  "Whether you are new to limb loss or an experienced prosthetic user, our goal is to provide a personalized, evidence-based process that restores mobility, confidence, and independence.";

export const healing = {
  title: "Before you begin: healing and preparation",
  paragraphs: [
    "After surgery, your body needs time to heal. During this stage, the focus is on wound healing, reducing swelling, and preparing your residual limb for prosthetic fitting.",
    "Compression therapy is often used to help shape the limb and support recovery. Compression socks or bandaging reduce swelling and shape your limb.",
    "A stable limb volume is essential for a comfortable and secure socket fit. At the same time, we review funding options. Once funding is confirmed, we finalize the prosthetic design and schedule fabrication.",
  ],
};

export type JourneyStep = {
  number: number;
  title: string;
  /** Short label used on the home page. */
  shortTitle: string;
  body: string;
};

export const journeySteps: JourneyStep[] = [
  {
    number: 1,
    title: "Initial consultation and clinical assessment",
    shortTitle: "Consultation and assessment",
    body: "Your journey begins with a conversation about your medical history, daily activities, mobility challenges, and personal goals. We also assess your residual limb, skin condition, muscle strength, joint movement, and functional abilities. This helps us understand your individual needs, discuss suitable prosthetic options, and explain the next steps.",
  },
  {
    number: 2,
    title: "Prosthetic planning",
    shortTitle: "Prosthetic planning",
    body: "Together, we develop a personalized prosthetic plan based on your clinical needs and goals. We discuss suitable socket designs, suspension systems, prosthetic components, expected costs, and available funding options. Our goal is to help you make informed decisions about your prosthetic care.",
  },
  {
    number: 3,
    title: "Casting, fabrication and fitting",
    shortTitle: "Casting, fabrication and fitting",
    body: "Your prosthesis is designed and prepared according to your individual requirements. During fitting, we carefully check socket comfort, alignment, stability, and function. Adjustments are made as needed to achieve an appropriate fit and support safe, comfortable movement.",
  },
  {
    number: 4,
    title: "Mobility training and rehabilitation",
    shortTitle: "Mobility training",
    body: "Learning to use a prosthesis takes time and practice, particularly for first-time users. Where appropriate, we work with your physiotherapist and rehabilitation team to support balance, walking, daily activities, and confidence in using your prosthesis.",
  },
  {
    number: 5,
    title: "Ongoing care and support",
    shortTitle: "Ongoing care and support",
    body: "Your prosthetic needs may change over time due to changes in residual limb volume, activity level, or general health. Regular follow-up visits, adjustments, and maintenance help maintain comfort, function, and the long-term performance of your prosthesis.",
  },
];
