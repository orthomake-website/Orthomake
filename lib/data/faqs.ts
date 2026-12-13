/**
 * Frequently asked questions, grouped by topic.
 *
 * Every answer here comes from the clinic's own brief, either from its FAQ
 * list or from its "Your Journey" and "Prosthetic Solutions" copy. Medical
 * answers should only ever come from the clinic.
 *
 * A question whose `answer` is `null` is still waiting on the clinic. It is
 * hidden on the site until an answer is added, so nothing half-finished is
 * shown to patients.
 */

export type Faq = {
  id: string;
  question: string;
  /** One string per paragraph, or null if the clinic hasn't answered yet. */
  answer: string[] | null;
  /** Optional link shown after the answer. */
  link?: { href: string; label: string };
};

export type FaqGroup = {
  id: string;
  title: string;
  faqs: Faq[];
  /** Shown instead of the questions when none in the group has an answer yet. */
  emptyMessage?: string;
};

export const faqIntro =
  "Whether you are preparing for your first prosthesis, considering an upgrade, or experiencing changes in the fit of your current device, we are here to help. Here are answers to some commonly asked questions about prosthetic care.";

export const faqGroups: FaqGroup[] = [
  {
    id: "understanding",
    title: "Understanding prosthetic care",
    faqs: [
      {
        id: "What is a prosthetic limb?",
        question: "What is a prosthetic limb?",
        answer: [
          "prosthesis is an artificial limb designed to replace a missing body part, such as an arm or leg. It is individually designed and fitted to help people who have experienced limb loss regain mobility, function, and independence.",
  "A lower-limb prosthesis typically consists of several components, including a socket, suspension system, structural components, and a prosthetic foot or knee, depending on the level of amputation.",
  "The socket is the part of the prosthesis that connects to your residual limb. It is carefully designed to provide a comfortable and secure fit while supporting your body during standing and walking.",
  "Modern prostheses are available in different designs and technologies to meet individual needs, activity levels, and functional goals. The right prosthesis depends on several factors, including your residual limb condition, physical abilities, lifestyle, and personal preferences.",
  "With appropriate fitting, rehabilitation, and ongoing care, a prosthesis can help you return to many of the activities that are important in your daily life.",
        ],
      },
      {
        id: "who-can-benefit",
        question: "Who can benefit from a prosthesis?",
        answer: [
          "People who have experienced limb loss or were born with a limb difference may benefit from a prosthesis. A prosthesis can help replace a missing part of the body and support mobility, daily activities, independence and participation in work, recreation and other meaningful activities.",
"The potential benefits depend on several factors, including the individual's overall health, residual limb condition, physical abilities, lifestyle and personal goals.",
          ],
      },
      {
        id: "types",
        question: "What types of prostheses are available?",
        answer: [
         "Several types of prostheses are available to replace different parts of the body following limb loss. The type of prosthesis recommended depends on the level of amputation, individual needs, activity level and functional goals.",

  "Upper-limb prostheses replace part or all of a missing arm or hand. They include:",
  "**Partial hand prostheses:** Replace part of a missing hand or fingers.",
  "**Transradial prostheses:** For individuals with an amputation below the elbow.",
  "**Transhumeral prostheses:** For individuals with an amputation above the elbow.",
  "**Shoulder-level prostheses:** For individuals with an amputation at or near the shoulder.",
  "Upper-limb prostheses may be passive (primarily cosmetic or supportive), body-powered or externally powered, such as myoelectric prostheses that use muscle signals to control movement.",
  "Lower-limb prostheses replace part or all of a missing leg and include:",
  "**Partial foot prostheses:** Replace part of a missing foot.",
  "**Transtibial prostheses:** For individuals with an amputation below the knee.",
  "**Knee disarticulation prostheses:** For individuals with an amputation through the knee joint.",
  "**Transfemoral prostheses:** For individuals with an amputation above the knee.",
  "**Hip-level prostheses:** For individuals with an amputation at the hip joint or through the pelvis.",
  "Lower-limb prostheses can incorporate different types of prosthetic feet and knees, ranging from mechanical designs to advanced microprocessor-controlled systems.",
  "The most appropriate prosthesis depends on factors such as your residual limb characteristics, physical abilities, lifestyle and personal goals. A Canadian-certified prosthetist can assess your needs and help determine the most suitable options."
],
        link: { href: "/prosthetic-solutions", label: "See prosthetic solutions" },
      },
    ],
  },
  {
    id: "after-amputation",
    title: "After amputation",
    faqs: [
      {
        id: "immediately-after",
        question: "What can I expect after an amputation?",
        answer: [
          "Following an amputation, the initial focus is on recovery, wound healing and preparing your residual limb for rehabilitation and, eventually, prosthetic fitting.",

"During this period, several factors contribute to a successful recovery and rehabilitation:",

"**Pain management:** Pain should be appropriately managed to allow you to participate in daily activities and rehabilitation.",
"**Wound healing:** The surgical incision should heal properly, with no signs of infection or other complications.",
"**Swelling management:** Swelling in the residual limb should gradually decrease and become more stable.",
"**Movement and flexibility:** Maintaining muscle strength, joint mobility and flexibility is important to help prepare for future prosthetic use.",
"**General mobility:** Gradually improving your strength, balance and ability to move independently will support your rehabilitation.",

"Recovery and preparation take different amounts of time for each person, depending on the type of amputation, overall health and individual healing progress.",

"You can actively contribute to your recovery by following your healthcare team's recommendations, participating in prescribed exercises and taking care of your residual limb. With appropriate preparation and rehabilitation, you can work towards regaining independence and achieving your mobility goals.",

        ],
      },
      {
        id: "wound-healing",
        question: "How long does wound healing take?",
        answer: [
          "Wound healing after an amputation varies from person to person. In many cases, the surgical incision takes approximately 4 to 8 weeks to heal, although complete healing may take longer depending on the type and level of amputation, overall health, circulation and other individual factors.", 
        
"During this period, proper wound care is essential. Your healthcare team will monitor the healing process, manage swelling and provide guidance on caring for your residual limb.",
"Once the incision has healed sufficiently and swelling is well managed, you can progress towards prosthetic assessment and fitting, depending on your overall recovery and rehabilitation readiness.",

"If you notice increasing redness, warmth, swelling, unusual drainage, wound opening or worsening pain, contact your healthcare team promptly, as these may indicate a complication.",
        ],
      },
      {
        id: "phantom-sensation",
        question: "What is phantom limb sensation?",
        answer: [
          "Phantom limb sensation is the feeling that an amputated part of your limb is still present. You may experience sensations such as tingling, itching, pressure or the feeling that your missing limb is moving or changing position.",

"These sensations are common after amputation. While phantom limb sensations are not necessarily painful, some people experience phantom limb pain, which may feel like burning, aching, cramping or sharp pain in the missing part of the limb.",
"Both experiences are real and can vary from person to person. If you experience persistent or painful symptoms, speak with your healthcare team, as different approaches are available to help manage them.",
"For more information about phantom limb sensations, pain and available management approaches, see the University Hospitals Sussex patient information guide.",
        ],
          link: { href: "https://www.uhsussex.nhs.uk/resources/phantom-limb-sensation-pain-following-amputation/?utm_source=chatgpt.com", label: "Phantom limb sensation/pain" },
      },
      {
        id: "phantom-pain",
        question: "What is phantom limb pain?",
        answer: [
          "Phantom limb pain is pain that feels as though it is coming from the part of your limb that has been amputated. Although the limb is no longer present, the pain is real and is related to changes in how the brain and nervous system process signals following amputation.",

"The pain can vary in intensity and may feel like burning, stabbing, cramping, squeezing, throbbing or shooting sensations. It can occur shortly after amputation or develop later.",
"Phantom limb pain varies from person to person and may change over time. Several treatment approaches are available to help manage symptoms and improve comfort.",
"For more information about phantom limb pain and its management, see the University Hospitals Sussex patient information guide.",
        ],
        link: { href: "https://www.uhsussex.nhs.uk/resources/phantom-limb-sensation-pain-following-amputation/?utm_source=chatgpt.com", label: "Phantom limb sensation/pain" },
      },
      {
        id: "swelling",
        question: "Why is my residual limb swollen?",
        answer: [
          "Swelling in the residual limb is common after amputation, particularly during the early stages of recovery. It occurs as part of the body's natural healing response following surgery. Fluid can accumulate in the tissues, causing the residual limb to appear swollen.",

"Swelling may also be influenced by reduced movement and changes in circulation following amputation.",

"**How can swelling be managed?**",

"Several approaches may help reduce swelling:",
"**Proper positioning:** Follow your healthcare team's advice on positioning your residual limb to help manage swelling.",
"**Compression:** A properly fitted compression bandage or shrinker may help control swelling when recommended by your healthcare team.",
"**Gentle exercises:** Appropriate movement and muscle exercises can help promote circulation.",
"**Regular monitoring:** Changes in swelling should be monitored, particularly during preparation for prosthetic fitting.",
"The appropriate approach depends on the stage of recovery, type of amputation and wound healing. Compression and positioning should always follow professional guidance.",
        ],
      },
      {
        id: "skin-care",
        question: "How do I care for the skin on my residual limb?",
        answer: [
          "Taking care of the skin on your residual limb is important for preventing irritation, maintaining skin health and ensuring comfortable prosthetic use.",

"Some basic skin-care practices include:",

"**Daily cleaning:** Gently wash your residual limb with mild soap and lukewarm water.",
"**Thorough drying:** Carefully dry the skin, particularly around skin folds.",
"**Moisturizing:** Apply a gentle, fragrance-free moisturizer to prevent dry or cracked skin. Allow it to absorb completely before putting on your prosthesis, as oily residues may affect the fit of your liner and socket. If you are unsure which moisturizer is suitable, ask your healthcare provider for advice. Avoid applying moisturizer to open wounds or areas of broken skin unless advised by your healthcare provider.",
"**Daily inspection:** Check your skin for redness, blisters, pressure marks, irritation or wounds.",
"**Proper prosthetic hygiene:** Keep your socket and liner clean and follow the manufacturer's care instructions.",
"If you notice persistent redness, skin breakdown, blisters or signs of infection, contact your prosthetist or healthcare provider.",

"For more information, see:",
                  ],
      link: { href: "https://amputee-coalition.org/skin-care-101/", label: "Skin care for amputees" },  

  },
  {
    id: "getting-started",
    title: "Getting started",
    faqs: [
      {
        id: "first-prosthesis",
        question: "How do I get my first prosthesis?",
        answer: [
          "Getting your first prosthesis usually begins with a medical and rehabilitation assessment following amputation. The process typically involves the following steps:",
"**1-Medical assessment:** Your surgeon or physician monitors your recovery and wound healing. Once appropriate, you may be referred to a physiatrist (rehabilitation physician) for further assessment and rehabilitation planning.",
"**2-Rehabilitation assessment:** The physiatrist evaluates your overall health, physical abilities, mobility and rehabilitation potential to determine whether you are ready for prosthetic rehabilitation.",
"**3-Referral to a prosthetic clinic:** If you are considered a suitable candidate, you may be referred to a prosthetic clinic for assessment by a certified prosthetist.",
"**4-Prosthetic assessment and funding approval:** Your prosthetist evaluates your residual limb, discusses your mobility goals and recommends suitable prosthetic options. The recommended prosthesis and required documentation are then submitted to the appropriate funding program for approval.",
"**5-Measurements and fitting:** Once funding is approved, measurements or a digital scan are taken to develop a socket that fits your residual limb. Your initial prosthesis is then fitted and adjusted as needed.",
"**6-Rehabilitation and training:** You work with your prosthetist and rehabilitation team, which may include a physiotherapist, to learn how to use your prosthesis safely and effectively.",

"The timeline varies depending on your healing progress, overall health, funding approval and individual rehabilitation needs. Your healthcare team will guide you through each stage of the process.",
        ],
        link: { href: "/your-journey", label: "See each step of your journey" },
      },
      {
        id: "when-to-start",
        question: "When can I start using a prosthesis after amputation?",
        answer: [
          "Most patients begin prosthetic fitting 6 to 12 weeks after surgery, once the wound is healed and swelling is controlled. Your prosthetist will assess your readiness individually.",
        ],
      },
      {
        id: "first-appointment",
        question: "What should I expect during my first appointment?",
        answer: [
          "We start with a conversation about your medical history, daily activities, mobility challenges, and personal goals. We also assess your residual limb, skin condition, muscle strength, joint movement, and functional abilities.",
          "This helps us understand your individual needs, discuss suitable prosthetic options, and explain the next steps.",
        ],
      },
    ],
  },
  {
    id: "fitting",
    title: "Fitting and rehabilitation",
    faqs: [
      {
        id: "customized",
        question: "How is a prosthesis customized for each individual?",
        answer: [
          "Together, we develop a personalized plan based on your clinical needs and goals, including suitable socket designs, suspension systems, and prosthetic components. During fitting, we check socket comfort, alignment, stability, and function, and make adjustments as needed.",
        ],
      },
      {
        id: "how-long-to-make",
        question: "How long does it take to make a prosthesis?",
        answer: null,
      },
      {
        id: "uncomfortable",
        question: "What if my prosthesis becomes uncomfortable or does not fit properly?",
        answer: [
          "Socket discomfort can result from volume changes, poor fit, or pressure points. Small adjustments or socket modifications are often needed as the limb changes shape. Please call us if your prosthesis becomes uncomfortable.",
        ],
      },
      {
        id: "follow-up",
        question: "Will I need follow-up appointments after receiving my prosthesis?",
        answer: [
          "Yes. In the first year, adjustments may be needed frequently, every few weeks or months. Over time, changes become less frequent.",
          "Your needs may also change with residual limb volume, activity level, or general health. Regular follow-up visits, adjustments, and maintenance help keep your prosthesis comfortable and working well.",
        ],
      },
      {
        id: "physiotherapy",
        question: "Will I need physiotherapy or prosthetic training?",
        answer: [
          "Learning to use a prosthesis takes time and practice, particularly for first-time users. Where appropriate, we work with your physiotherapist and rehabilitation team to support balance, walking, daily activities, and confidence.",
        ],
      },
      {
        id: "walking-difficult",
        question: "Is walking with a prosthesis difficult?",
        answer: [
          "At first, yes. Walking requires training and practice. With rehabilitation, most users improve significantly in balance and confidence.",
        ],
      },
      {
        id: "learn-to-walk",
        question: "How long does it take to learn to walk with a prosthesis?",
        answer: [
          "It can take weeks to months, depending on fitness, amputation level, and motivation. Consistent therapy improves outcomes.",
        ],
      },
      {
        id: "walk-normally",
        question: "Will I be able to walk normally again?",
        answer: [
          "Many people regain independent walking. However, your walking pattern may differ slightly depending on the level of amputation, strength, balance, and prosthetic design.",
        ],
      },
    ],
  },
  {
    id: "maintenance",
    title: "Prosthetic components and maintenance",
    faqs: [
      {
        id: "sports",
        question: "Can I walk, exercise, or participate in sports with a prosthesis?",
        answer: null,
      },
      {
        id: "lifespan",
        question: "How long does a prosthesis last, and when should it be replaced?",
        answer: null,
      },
      {
        id: "care",
        question: "How should I care for my prosthesis?",
        answer: null,
      },
    ],
    emptyMessage:
      "For questions about looking after, repairing or replacing your prosthesis, please call us and we will be happy to help.",
  },
  {
    id: "funding",
    title: "Funding and insurance in Ontario",
    faqs: [
      {
        id: "ohip",
        question: "Does OHIP cover the cost of a prosthesis?",
        answer: null,
      },
      {
        id: "other-funding",
        question: "What other funding options are available for prosthetic devices in Ontario?",
        answer: null,
      },
      {
        id: "private-insurance",
        question: "Does private insurance cover prosthetic devices?",
        answer: null,
      },
    ],
    emptyMessage:
      "We review your funding options with you before any work begins. Once funding is confirmed, we finalize your prosthetic design and schedule fabrication. Please call us to talk through what applies to you.",
  },
  {
    id: "contact",
    title: "Contacting Orthomake",
    faqs: [
      {
        id: "arrange-assessment",
        question: "How do I arrange a prosthetic assessment at Orthomake?",
        answer: [
          "Call us, or send an appointment request through our contact page and we will call you back.",
        ],
        link: { href: "/contact#request", label: "Request an appointment" },
      },
    ],
  },
];

/** Questions shown on the home page, by id. */
export const featuredFaqIds = ["when-to-start", "first-appointment", "uncomfortable"];
