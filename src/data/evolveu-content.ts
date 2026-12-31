export interface NavItem {
  label: string;
  to: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Why EVOLVEU", to: "/why-evolveu" },
  { label: "Who We Support", to: "/who-we-support" },
  { label: "Areas of Care", to: "/areas-of-care" },
  { label: "Programmes", to: "/programmes" },
  { label: "Our Experts", to: "/our-experts" },
  { label: "Contact", to: "/contact" },
];

export const BRAND_TAGLINE =
  "From Menarche to Menopause. Mind, Body and Beyond. Every Stage, Every Woman.";

export interface PillarItem {
  number: string;
  id: string;
  title: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  focusAreas: string[];
  image: string;
  imageAlt: string;
}

export const PILLARS: PillarItem[] = [
  {
    number: "01",
    id: "nutrition",
    title: "Nutrition",
    tagline: "Nourish. Restore. Optimise.",
    shortDescription:
      "Personalised nutrition for hormonal balance, gut health and lasting energy at every stage.",
    fullDescription:
      "Your nutritional needs shift across every stage of life. We create sustainable, personalised food strategies shaped around your biology, routine and goals.",
    focusAreas: [
      "Hormonal & reproductive nutrition",
      "PCOS & insulin resistance",
      "Thyroid & metabolic health",
      "Weight & body composition",
      "Gut & digestive health",
      "Nutritional deficiencies",
      "Pregnancy & postpartum",
      "Perimenopause & menopause",
      "Healthy ageing",
    ],
    image: "/images/pillar-nutrition.jpg",
    imageAlt: "Vibrant whole-food nourish bowl with leafy greens, chickpeas, avocado, and roasted vegetables",
  },
  {
    number: "02",
    id: "physical-wellness",
    title: "Physical Wellness",
    tagline: "Move. Strengthen. Rebuild.",
    shortDescription:
      "Build strength, mobility and confidence — a body that supports the life you want to live.",
    fullDescription:
      "Physical health goes far beyond a number on a scale. We help you build lasting strength, mobility and resilience through tailored movement and physiotherapy.",
    focusAreas: [
      "Strength & resistance training",
      "Functional fitness",
      "Physiotherapy & rehab",
      "Musculoskeletal health",
      "Pelvic floor health",
      "Mobility & flexibility",
      "Posture & pain care",
      "Bone & muscle health",
      "Age-appropriate fitness",
    ],
    image: "/images/pillar-physical.jpg",
    imageAlt: "Woman practising mindful yoga and strength movement in a sunlit studio",
  },
  {
    number: "03",
    id: "medical-care",
    title: "Medical Care",
    tagline: "Assess. Prevent. Treat.",
    shortDescription:
      "Thoughtful medical evaluation, diagnosis and preventive care tailored to your history.",
    fullDescription:
      "Every symptom deserves proper clinical attention. We offer medical assessment, relevant investigations and preventive care guided by your health story.",
    focusAreas: [
      "Women's health consultations",
      "Hormonal & reproductive care",
      "Thyroid & metabolic care",
      "Symptom evaluation",
      "Targeted investigations",
      "Preventive screenings",
      "Life-stage medical care",
    ],
    image: "/images/pillar-medical.jpg?v=2",
    imageAlt: "Warm female doctor consulting attentively with a woman patient",
  },
  {
    number: "04",
    id: "mental-wellbeing",
    title: "Mental & Emotional Wellbeing",
    tagline: "Understand. Heal. Thrive.",
    shortDescription:
      "Compassionate psychological support for stress, transitions and everyday emotional balance.",
    fullDescription:
      "Stress, relationships and life transitions deeply shape physical health. We offer a safe, judgement-free space where you feel heard and supported.",
    focusAreas: [
      "Emotional wellbeing",
      "Psychological health",
      "Chronic stress",
      "Life transitions",
      "Caregiving & relationship stress",
      "Mind-body connection",
    ],
    image: "/images/pillar-mental.jpg",
    imageAlt: "Woman in soft window light enjoying a calm moment with a warm cup of tea",
  },
];

export interface LifeStage {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const LIFE_STAGES: LifeStage[] = [
  {
    id: "womanhood",
    title: "The first steps into womanhood",
    description:
      "From the first cycle through adolescence, understanding your body builds the foundation for lifelong health.",
    image: "/images/life-journey.jpg",
    imageAlt: "Women of different ages smiling and laughing together outdoors",
  },
  {
    id: "reproductive",
    title: "The reproductive years",
    description:
      "Informed, individual care for menstrual health, fertility planning, pregnancy and postpartum recovery.",
    image: "/images/pillar-nutrition.jpg",
    imageAlt: "Fresh, colourful nourishing whole-food meal prepared for women's health",
  },
  {
    id: "hormonal-metabolic",
    title: "Hormonal & metabolic health",
    description:
      "Clarity and connected care for PCOS, thyroid concerns, insulin resistance, fatigue and weight changes.",
    image: "/images/pillar-medical.jpg?v=2",
    imageAlt: "Warm female doctor consulting attentively with a woman patient",
  },
  {
    id: "balancing-roles",
    title: "Women balancing many roles",
    description:
      "Practical support that helps you make space for nourishment, movement and rest — without putting yourself last.",
    image: "/images/pillar-mental.jpg",
    imageAlt: "Woman in soft window light enjoying a calm moment with a warm cup of tea",
  },
  {
    id: "midlife",
    title: "Midlife, perimenopause & menopause",
    description:
      "Move through hormonal, sleep, mood and strength shifts with confidence and clarity for the years ahead.",
    image: "/images/pillar-physical.jpg",
    imageAlt: "Woman practising mindful movement and strength training in a bright studio",
  },
  {
    id: "longevity",
    title: "Healthy ageing & longevity",
    description:
      "Build strength, mobility and functional independence today for a vibrant, resilient future.",
    image: "/images/hero-woman.jpg",
    imageAlt: "Woman preparing fresh vegetables in a bright kitchen",
  },
];

export interface ClientReview {
  id: string;
  name: string;
  programme: string;
  quote: string;
  image: string;
  imageAlt: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: "ananya",
    name: "Ananya S.",
    programme: "Evolve Foundation",
    quote:
      "For the first time, nobody handed me a generic diet chart. EVOLVEU connected my nutrition, sleep and cycle symptoms into one clear plan that actually fits my workday.",
    image: "/images/review-1.jpg?v=2",
    imageAlt: "Young Indian woman in glasses and a navy jacket smiling outdoors in the city",
  },
  {
    id: "meera",
    name: "Meera K.",
    programme: "Evolve Elevate",
    quote:
      "Working with the team felt calm, personal and deeply reassuring. My energy is steadier, my digestion feels lighter, and I finally understand what my body needs.",
    image: "/images/review-2.jpg?v=2",
    imageAlt: "Indian woman smiling warmly in natural daylight",
  },
  {
    id: "ria",
    name: "Ria D.",
    programme: "Evolve Unfold",
    quote:
      "After having my baby, I felt exhausted and overwhelmed by conflicting advice. Having nutrition, gentle movement and emotional support in one place changed everything.",
    image: "/images/review-3.jpg?v=2",
    imageAlt: "Indian woman wearing glasses and a sage-green kurta smiling warmly outdoors",
  },
  {
    id: "kavita",
    name: "Kavita R.",
    programme: "Evolve Longevity",
    quote:
      "Navigating perimenopause felt confusing until I joined EVOLVEU. Instead of brushing off my sleep and mood shifts, they listened closely and built a steady, realistic rhythm.",
    image: "/images/review-4.jpg?v=2",
    imageAlt: "Smiling Indian woman in a plaid shirt seated at a modern table",
  },
  {
    id: "sonali",
    name: "Sonali M.",
    programme: "Evolve Elevate",
    quote:
      "I came in wanting better strength and metabolic health, and walked away feeling truly supported as a whole person. Every check-in feels thoughtful and unhurried.",
    image: "/images/review-5.jpg?v=2",
    imageAlt: "Young Indian woman sitting and sketching outdoors in warm sunlight",
  },
];

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin by listening to your health history, lifestyle, emotions and personal goals.",
  },
  {
    number: "02",
    title: "Assess",
    description:
      "We identify your priorities and the right clinical or lifestyle evaluations for you.",
  },
  {
    number: "03",
    title: "Personalise",
    description:
      "We shape a tailored roadmap combining the exact areas of care you need.",
  },
  {
    number: "04",
    title: "Implement",
    description:
      "We turn recommendations into realistic, sustainable steps that fit your daily life.",
  },
  {
    number: "05",
    title: "Monitor & Evolve",
    description:
      "Regular reviews adapt your plan as your body, routine and goals evolve.",
  },
];

export interface ProgrammeItem {
  id: string;
  name: string;
  duration: string;
  subtitle: string;
  description: string;
  accentTone: "forest" | "botanical" | "sage" | "pistachio";
}

export const PROGRAMMES: ProgrammeItem[] = [
  {
    id: "longevity",
    name: "EVOLVE LONGEVITY",
    duration: "A year-long partnership",
    subtitle: "For the health and life ahead.",
    description:
      "A proactive year-long partnership focused on strength, metabolic wellbeing, prevention and healthy ageing — evolving alongside your life.",
    accentTone: "forest",
  },
  {
    id: "elevate",
    name: "EVOLVE ELEVATE",
    duration: "A six-month guided journey",
    subtitle: "Build momentum and lasting change.",
    description:
      "Six months of continuous guidance to work on multiple health priorities, build stronger routines and see consistent progress.",
    accentTone: "botanical",
  },
  {
    id: "foundation",
    name: "EVOLVE FOUNDATION",
    duration: "A three-month guided programme",
    subtitle: "Build healthier everyday foundations.",
    description:
      "Three months of practical, guided support to turn your personalised health plan into sustainable daily habits.",
    accentTone: "sage",
  },
  {
    id: "unfold",
    name: "EVOLVE UNFOLD",
    duration: "15-day assessment & roadmap",
    subtitle: "Understand where you are today.",
    description:
      "A focused 15-day health assessment that brings your key insights together and maps out clear, considered next steps.",
    accentTone: "pistachio",
  },
];

export interface FounderProfile {
  name: string;
  role: string;
  experienceSummary: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export const FOUNDERS: FounderProfile[] = [
  {
    name: "Dt. Shweta Nagar",
    role: "Co-Founder, EVOLVEU",
    experienceSummary: "19 years in clinical nutrition & wellness",
    bio: "With 19 years of clinical experience, Shweta supports individuals with PCOS, hormonal imbalances, insulin resistance, diabetes, liver disorders, complex gut conditions, food intolerances, histamine concerns and cancer nutrition — working with CEOs, doctors, educators and professionals.",
    image: "/images/founder-shweta.jpg?v=2",
    imageAlt: "Portrait of Dt. Shweta Nagar, Co-Founder of EVOLVEU",
  },
  {
    name: "Heena Dadlani",
    role: "Co-Founder, EVOLVEU",
    experienceSummary: "Six years in clinical nutrition & health transformation",
    bio: "With six years of experience working with celebrities, politicians, entrepreneurs, CEOs and professionals, Heena specialises in metabolic health, insulin resistance, inflammation-focused nutrition, hormonal health and gut health — pairing clinical depth with genuine human connection.",
    image: "/images/founder-heena.jpg?v=2",
    imageAlt: "Portrait of Heena Dadlani, Co-Founder of EVOLVEU",
  },
];

export const EXPERT_DISCIPLINES = [
  {
    title: "Nutritionists",
    description:
      "Personalised nutrition assessment, metabolic health and hormonal dietary care.",
  },
  {
    title: "Physiotherapists & Fitness Professionals",
    description:
      "Physical assessment, rehabilitation, functional fitness and strength conditioning.",
  },
  {
    title: "Medical Doctors",
    description:
      "Clinical evaluation, diagnosis, hormonal care, preventive screening and referrals.",
  },
  {
    title: "Psychotherapists",
    description:
      "Therapeutic support for stress, emotional wellbeing, relationships and life transitions.",
  },
];

export const SUPPORT_INTEREST_OPTIONS = [
  "Nutrition",
  "Physical Wellness",
  "Medical Care",
  "Mental & Emotional Wellbeing",
  "Women's Health & Life-stage Support",
  "Healthy Ageing & Longevity",
  "I'm not sure yet",
];
