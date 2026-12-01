/** Copy for the "Prosthetic Solutions" page and the home page summary. */

export const solutionsIntro = [
  "A prosthesis is an artificial limb designed to support mobility, independence, and participation in everyday activities. Modern prosthetic technology offers a wide range of options that can be tailored to each person's physical needs, lifestyle, and mobility goals.",
  "The most appropriate prosthesis depends on several factors, including the level of limb loss, residual limb characteristics, physical abilities, daily activities, and personal goals.",
];

export type Solution = {
  slug: string;
  title: string;
  /** Plain-language name shown under the title. */
  plainName?: string;
  body: string;
  /**
   * Where the decorative diagram marks the level of limb loss: a number
   * from 0 (hip) to 1 (sole of the foot), or "foot" for the front of the foot.
   */
  level: number | "foot";
};

export const solutions: Solution[] = [
  {
    slug: "partial-foot",
    title: "Partial foot prosthesis",
    body: "For individuals with amputation involving part of the foot. Depending on the level of limb loss, options may include custom toe or forefoot prostheses, shoe inserts, and specialized foot orthotic-prosthetic designs.",
    level: "foot",
  },
  {
    slug: "ankle-disarticulation",
    title: "Ankle disarticulation (Syme) prosthesis",
    plainName: "Through the ankle",
    body: "Designed for individuals with amputation through the ankle joint. These prostheses accommodate the shape and end-bearing characteristics of the residual limb.",
    level: 0.86,
  },
  {
    slug: "transtibial",
    title: "Transtibial prosthesis",
    plainName: "Below the knee",
    body: "Designed for individuals with amputation below the knee. Typically includes a custom socket, suspension system, connecting components, and prosthetic foot.",
    level: 0.64,
  },
  {
    slug: "transfemoral",
    title: "Transfemoral and knee disarticulation prosthesis",
    plainName: "Above or through the knee",
    body: "Designed for individuals with amputation above or through the knee joint. Typically includes a custom socket, suspension system, mechanical or microprocessor-controlled knee, and prosthetic foot.",
    level: 0.32,
  },
  {
    slug: "hip-hemipelvectomy",
    title: "Hip disarticulation and hemipelvectomy prosthesis",
    plainName: "At the hip or pelvis",
    body: "Designed for individuals with limb loss at the hip or involving part of the pelvis. These specialized prostheses may include a pelvic socket, prosthetic hip joint, knee, and foot.",
    level: 0.04,
  },
];
