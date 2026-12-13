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
          "The timing of your first prosthetic fitting varies from person to person. It depends on factors such as wound healing, swelling, overall health, physical condition and readiness for rehabilitation.",
"In many cases, prosthetic fitting can begin once the surgical incision has healed sufficiently, swelling is well managed and your healthcare team considers you ready for prosthetic rehabilitation.",
"Before fitting, your surgeon or physician and rehabilitation team will monitor your recovery and assess your readiness. A physiatrist (rehabilitation physician) may evaluate your rehabilitation potential and refer you to a prosthetic clinic when appropriate.",
"While waiting for prosthetic fitting, you can begin preparing through recommended exercises, maintaining joint mobility and muscle strength, and following instructions for residual limb care.",
"Your healthcare team will guide you on the appropriate timing based on your recovery and individual needs.",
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
          "A prosthesis is individually designed and fitted to meet your physical needs, comfort, lifestyle and personal goals. The customization process considers several factors, including:",
"**Residual limb characteristics:** The shape, volume, skin condition and length of your residual limb help determine the design of the socket and suspension system.",
"**Physical abilities and mobility:** Your strength, balance, activity level and functional abilities help guide the selection of prosthetic components.",
"**Lifestyle and personal goals:** Your daily activities, work, hobbies and mobility goals are considered when selecting the most appropriate prosthetic options.",
"**Comfort and fit:** The socket is designed to provide a secure and comfortable fit while distributing pressure appropriately across your residual limb.",
"Your certified prosthetist takes measurements or a digital scan to develop a socket tailored to your residual limb. The prosthesis is then assembled, fitted and adjusted to ensure proper alignment, comfort and function.",
"As your residual limb changes over time, further adjustments or modifications may be needed to maintain a good fit and support your changing needs.",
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
          "Changes in the fit or comfort of your prosthesis can occur over time, particularly as the volume and shape of your residual limb change. You may notice pressure, rubbing, skin irritation, discomfort or difficulty wearing your prosthesis.",
"If your prosthesis becomes uncomfortable or does not fit properly:",
"**Check your residual limb:** Look for redness, blisters, pressure marks, swelling or skin breakdown.",
"**Avoid forcing the fit:** If wearing your prosthesis causes pain or significant discomfort, stop using it until you receive professional advice.",
"**Contact your prosthetist:** Arrange an assessment to identify the cause of the problem. Your prosthetist can evaluate the fit and make the necessary adjustments or modifications.",
"**Monitor changes:** Changes in your residual limb volume, body weight or activity level may affect how your prosthesis fits.",
"Do not attempt to modify the socket or prosthetic components yourself. If you notice signs of infection, an open wound or worsening pain, contact your healthcare provider promptly.",
"Regular follow-up appointments with your prosthetist can help maintain a comfortable fit and ensure your prosthesis continues to meet your needs.",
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
          "Learning to walk with a prosthesis can be challenging at first, but with proper fitting, rehabilitation and practice, many people develop the skills and confidence to walk more comfortably and independently.",
"The adjustment period varies from person to person and depends on factors such as the level of amputation, physical strength, balance, overall health and previous mobility.",
"During rehabilitation, you will gradually learn how to:",
"- Put on and take off your prosthesis.",
"- Stand and maintain your balance.",
"- Walk safely on different surfaces.",
"- Navigate stairs, slopes and uneven ground.",
"- Improve your walking pattern, endurance and confidence.",
"Your prosthetist works with you to ensure your prosthesis fits properly, while your physiotherapist helps you develop the strength, balance and walking skills needed for everyday activities.",
"With time, practice and appropriate support, many people become more comfortable and confident using their prosthesis in daily life.",
        ],
      },
      {
        id: "learn-to-walk",
        question: "How long does it take to learn to walk with a prosthesis?",
        answer: [
          "The time it takes to learn to walk with a prosthesis varies from person to person. Some individuals develop basic walking skills within a few weeks, while others may need several months of rehabilitation and practice.",
"The learning process depends on several factors, including:",
"**Level and type of amputation:** The level of amputation can influence balance, mobility and the skills needed for walking.",
"**Physical condition:** Muscle strength, balance, flexibility and overall health affect rehabilitation progress.",
"**Prosthetic fit and function:** A properly fitted prosthesis helps support comfort, stability and walking ability.",
"**Previous mobility:** Your activity level and mobility before amputation may influence how quickly you adapt.",
"**Rehabilitation and practice:** Regular physiotherapy and consistent practice help develop walking skills and confidence.",
"Rehabilitation usually progresses gradually, starting with standing and balance exercises, followed by walking with support and eventually practising more challenging activities such as stairs, slopes and uneven surfaces.",
"Your prosthetist and physiotherapist will work with you to monitor your progress and adjust your rehabilitation plan according to your needs and goals. Remember that progress is individual, and there is no fixed timeline for learning to walk with a prosthesis.",
        ],
      },
      {
        id: "walk-normally",
        question: "Will I be able to walk normally again?",
        answer: [
          "Many people can regain the ability to walk with a prosthesis and return to many of their daily activities. However, walking with a prosthesis may feel and look different from walking before amputation. The level of mobility and walking ability achieved varies from person to person.",
"Several factors influence walking ability, including:",
"**Level of amputation:** The level of amputation affects the muscles and joints involved in walking and the functional demands placed on the prosthesis.",
"**Physical condition:** Muscle strength, balance, flexibility and overall health play important roles in rehabilitation.",
"**Prosthetic fit and function:** A properly fitted prosthesis with suitable components can support comfort, stability and mobility.",
"**Rehabilitation and practice:** Physiotherapy and regular practice help improve walking ability, balance, coordination and confidence.",
"**Personal goals and lifestyle:** Your daily activities, environment and mobility goals help guide your rehabilitation.",
"With appropriate prosthetic care, rehabilitation and ongoing support, many people achieve a good level of mobility and independence. Your prosthetist and rehabilitation team can help establish realistic goals based on your individual needs and abilities.",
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
        answer: [
          "Yes. Many people with limb loss can walk, exercise and participate in recreational activities or sports with a prosthesis. The activities you can comfortably and safely perform depend on your physical abilities, level of amputation, prosthetic components and rehabilitation progress.",
"Your prosthetist can help determine whether your current prosthesis is suitable for your intended activities or whether specific components or a different prosthetic design may be needed.",
"Getting started usually involves:",
"**Walking and daily activities:** Gradually building your walking ability, balance and endurance.",
"**Exercise and fitness:** Participating in suitable activities to improve strength, flexibility and cardiovascular fitness.",
"**Recreational activities and sports:** Exploring activities such as cycling, swimming, hiking or other sports, depending on your abilities and prosthetic needs.",
"**Specialized prostheses:** Some activities may require specific prosthetic designs or components developed for sports and higher activity levels.",
"Your prosthetist and physiotherapist can help you choose appropriate activities, prepare for increased physical demands and progress safely towards your goals.",
"With proper guidance, training and suitable prosthetic equipment, a prosthesis can support an active lifestyle.",
            ],
      },
      {
        id: "lifespan",
        question: "How long does a prosthesis last, and when should it be replaced?",
        answer: [
          "The lifespan of a prosthesis varies depending on the type of prosthesis, the materials and components used, how frequently it is worn, activity level and changes in your residual limb.",
"A prosthesis does not necessarily need to be replaced as a complete unit. In many cases, individual components can be repaired, adjusted or replaced to maintain comfort, safety and function.",
"You may need adjustments, repairs or a replacement if:",
"**Fit changes:** Changes in the shape or volume of your residual limb affect how the socket fits.",
"**Discomfort develops:** You experience persistent pressure, rubbing, skin irritation or pain.",
"**Components wear out:** The socket, liner, suspension system or other components show signs of wear or damage.",
"**Your needs change:** Changes in your activity level, mobility, lifestyle or functional goals require different prosthetic features.",
"**The prosthesis is damaged:** Structural damage or component failure affects its safety or performance.",
"Regular follow-up appointments with your prosthetist help identify changes in fit, wear and function. Your prosthetist can assess whether adjustments, repairs or a new prosthesis are needed.",
"The timing of replacement may also depend on the requirements of your funding program and its replacement guidelines.",
            ],
      },
      {
        id: "care",
        question: "How should I care for my prosthesis?",
        answer: [
          "Proper care and regular maintenance help keep your prosthesis clean, comfortable and functioning safely. Daily care is important for maintaining the condition of your prosthetic components and preventing unnecessary wear.",
"Some basic care practices include:",
"**Clean the socket:** Wipe the inside of the socket regularly with a soft, damp cloth and allow it to dry completely.",
"**Clean the liner:** Wash your liner according to the manufacturer's instructions. Make sure it is completely dry before using it again.",
"**Check for damage:** Regularly inspect your socket, liner, suspension system and other components for cracks, wear or damage.",
"**Keep it dry:** Avoid exposing your prosthesis to excessive moisture unless it is specifically designed for water activities.",
"**Avoid extreme temperatures:** Keep your prosthesis away from excessive heat, direct sunlight and freezing conditions.",
"**Follow manufacturer instructions:** Different prosthetic components may require specific cleaning and maintenance procedures.",
"If you notice unusual noises, loose components, cracks, damage or changes in how your prosthesis functions, contact your prosthetist for an assessment. Do not attempt to repair or modify prosthetic components yourself.",
"Regular follow-up appointments with your prosthetist can help ensure your prosthesis remains in good condition and continues to fit and function properly.",
          ],  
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
        answer: [
          "Ontario's Assistive Devices Program (ADP), funded by the Ministry of Health, helps eligible Ontario residents cover the cost of a prosthetic limb. Although this funding is associated with Ontario's public healthcare system, it is provided through ADP rather than directly through OHIP.",
"For conventional upper- and lower-limb prostheses, ADP generally covers 75% of its approved price, and you are responsible for the remaining 25%. The amount you pay may be higher if you choose components or services that are not covered by the program.",
"To qualify, you generally must:",
"- Be an Ontario resident.",
"- Have a valid Ontario health card.",
"- Require a prosthesis because of the partial or complete absence of an arm or leg due to a non-work-related injury or disease, or a congenital condition.",
"If you receive financial assistance through Ontario Works, the Ontario Disability Support Program (ODSP) or Assistance for Children with Severe Disabilities, you may qualify for 100% coverage of the ADP-approved amount.",

"**How do I apply?**",
"The application process involves an assessment by an ADP-registered amputee team, which includes a physician, prosthetist and physiotherapist or occupational therapist. The team determines your prosthetic needs and submits the funding application for approval.",
"It is important to obtain funding approval before purchasing your prosthesis. Additional funding sources, such as private insurance or charitable organizations, may also help cover costs not paid by ADP.",
        ],  
      },
      {
        id: "other-funding",
        question: "What other funding options are available for prosthetic devices in Ontario?",
        answer: null,
      },
      {
        id: "private-insurance",
        question: "Does private insurance cover prosthetic devices?",
        answer: [
          "Yes. Many private health insurance plans in Canada provide coverage for prosthetic devices, including artificial limbs. However, the amount covered and eligibility requirements vary depending on your insurance provider and individual policy.",
"Depending on your plan, private insurance may help cover some or all of the costs not covered by Ontario's Assistive Devices Program (ADP), including your portion of the approved prosthesis cost.",
"Before proceeding with a prosthetic purchase, consider the following steps:",
"**Review your policy:** Check whether prosthetic devices are covered and what reimbursement limits, exclusions or replacement restrictions apply.",
"**Contact your insurance provider:** Confirm the amount of coverage available and whether prior authorization is required.",
"**Obtain a cost estimate:** Ask your prosthetist for a detailed quote and supporting documentation to submit to your insurer.",
"**Confirm coverage before purchasing:** Obtain written confirmation of the approved amount to understand your potential out-of-pocket costs.",
"Your prosthetist can help provide the necessary documentation and guide you through the funding process.",
       ],  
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
