export interface HeroSlide {
  id: string;
  tag: string;
  headlineTop: string;
  headlineBottom: string;
  subtitle: string;
  cardTitle: string;
  rating: string;
  image: string;
}

export interface VideoStory {
  id: string;
  category: string;
  duration: string;
  name: string;
  subtitle: string;
  rating: string;
  quote: string;
  videoUrl: string;
  progress: number;
}

export interface TestimonialItem {
  id: string;
  quoteHighlight: string;
  quoteMuted: string;
  author: string;
  role: string;
  year: string;
}

export interface BlogPost {
  id: string;
  category: string;
  author: string;
  authorAvatar: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
}

export interface TreatmentDetail {
  id: string;
  title: string;
  badge: string;
  duration: string;
  summary: string;
  conditions: string[];
  approach: string;
  image: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  credentials: string;
  role: string;
  experience: string;
  focus: string;
  bio: string;
  image: string;
}

export const CLINIC_INFO = {
  brandName: "Shifa Homoeopathic",
  fullName: "Shifa Homoeopathic Clinic",
  doctorName: "Dr. Adam Farid Nadaf",
  experienceShort: "25 Years of Homoeopathic Practice",
  phone: "9860807780",
  whatsapp: "9860807780",
  email: "adam.nadaf@gmail.com",
  instagram: "@adam.nadaf.33",
  instagramUrl: "https://instagram.com/adam.nadaf.33",
  address: "Near Chand-Tara Masjid, Shahunagar, Jaysingpur",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Treatments", href: "/treatments" },
  { label: "About Us", href: "/about" },
  { label: "Stories", href: "/stories" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const HERO_TAGS = [
  "Liver Cirrhosis",
  "Kidney Failure",
  "Acute Renal Failure",
  "Cancer Support",
  "Individualized Care",
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "01",
    tag: "Liver Cirrhosis",
    headlineTop: "Gentle, Root-Cause",
    headlineBottom: "Homoeopathic Care",
    subtitle:
      "Dr. Adam Farid Nadaf brings 25 years of dedicated Homoeopathic practice—delivering individualized, non-toxic care for Liver Cirrhosis, Kidney Failure, and chronic illnesses.",
    cardTitle: "25 years of trusted Homoeopathic healing",
    rating: "4.9",
    image: "/images/hero-doctor.jpg",
  },
  {
    id: "02",
    tag: "Kidney Failure",
    headlineTop: "Dedicated Care For",
    headlineBottom: "Kidney Recovery",
    subtitle:
      "Individualized Homoeopathic treatment focused on supporting renal function, easing symptoms, and restoring overall vitality naturally.",
    cardTitle: "Targeted renal & constitutional support",
    rating: "4.9",
    image: "/images/hero-doctor.jpg",
  },
  {
    id: "03",
    tag: "Acute Renal Failure",
    headlineTop: "Restoring Balance In",
    headlineBottom: "Acute Renal Failure",
    subtitle:
      "Careful case-taking and constitutional Homoeopathic remedies designed to support recovery in Acute Renal Failure (ARF) without harsh side effects.",
    cardTitle: "Gentle support for ARF recovery",
    rating: "4.9",
    image: "/images/hero-doctor.jpg",
  },
  {
    id: "04",
    tag: "Cancer Support",
    headlineTop: "Compassionate",
    headlineBottom: "Supportive Care",
    subtitle:
      "Holistic Homoeopathic consultation aimed at improving comfort, strength, and quality of life alongside individualized disease management.",
    cardTitle: "Holistic comfort & immunity support",
    rating: "5.0",
    image: "/images/hero-doctor.jpg",
  },
  {
    id: "05",
    tag: "Individualized Care",
    headlineTop: "25 Years Of",
    headlineBottom: "Homoeopathic Practice",
    subtitle:
      "Every patient receives a personalized Homoeopathic treatment plan tailored to their unique constitution and health history.",
    cardTitle: "Consult directly with Dr. Adam Farid Nadaf",
    rating: "4.9",
    image: "/images/hero-doctor.jpg",
  },
];

export const PROCESS_STEPS = [
  {
    label: "Case Taking",
    progress: 100,
    description:
      "Detailed consultation with Dr. Adam Farid Nadaf covering complete medical history, reports, and constitutional symptoms.",
  },
  {
    label: "Analysis",
    progress: 78,
    description:
      "Careful evaluation of root causes across Liver Cirrhosis, Kidney Failure, Acute Renal Failure, and chronic conditions.",
  },
  {
    label: "Remedy Plan",
    progress: 54,
    description:
      "Individualized Homoeopathic treatment tailored to each patient's sensitivity and recovery stage.",
  },
  {
    label: "Follow-Up",
    progress: 35,
    description:
      "Regular monitoring and supportive adjustments to track lab markers and sustain long-term recovery.",
  },
];

export const VIDEO_STORIES: VideoStory[] = [
  {
    id: "arf-recovery",
    category: "Acute Renal Failure",
    duration: "Video 01",
    name: "Acute Renal Failure",
    subtitle: "Patient Recovery Story",
    rating: "5.0",
    quote:
      '"Real patient recovery journey with individualized Homoeopathic care for Acute Renal Failure (ARF)."',
    videoUrl: "/videos/story-1.mp4",
    progress: 38,
  },
  {
    id: "liver-cirrhosis-recovery",
    category: "Liver Cirrhosis",
    duration: "Video 02",
    name: "Liver Cirrhosis",
    subtitle: "Patient Recovery Story",
    rating: "5.0",
    quote:
      '"Documented patient recovery experience under 25 years of Dr. Adam Farid Nadaf\'s Homoeopathic practice."',
    videoUrl: "/videos/story-2.mp4",
    progress: 45,
  },
  {
    id: "cancer-recovery",
    category: "Cancer Care",
    duration: "Video 03",
    name: "Cancer Recovery",
    subtitle: "Patient Recovery Story",
    rating: "5.0",
    quote:
      '"Inspiring patient recovery story sharing strength, comfort, and holistic Homoeopathic support."',
    videoUrl: "/videos/story-3.mp4",
    progress: 42,
  },
  {
    id: "kidney-failure-recovery",
    category: "Kidney Failure",
    duration: "Video 04",
    name: "Kidney Failure",
    subtitle: "Patient Recovery Story",
    rating: "5.0",
    quote:
      '"Patient sharing their steady improvement and renewed daily vitality through individualized treatment."',
    videoUrl: "/videos/story-4.mp4",
    progress: 50,
  },
  {
    id: "clinic-testimonial",
    category: "Patient Testimonial",
    duration: "Video 05",
    name: "Homoeopathic Healing",
    subtitle: "Verified Patient Feedback",
    rating: "4.9",
    quote:
      '"Authentic feedback from our clinic on gentle, root-cause Homoeopathic consultation and care."',
    videoUrl: "/videos/story-5.mp4",
    progress: 35,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quoteHighlight: "We experienced remarkable recovery in Acute Renal Failure",
    quoteMuted:
      "through Dr. Adam Farid Nadaf's individualized Homoeopathic treatment and attentive care.",
    author: "ARF Recovery Patient",
    role: "Acute Renal Failure Care",
    year: "2026",
  },
  {
    id: "t2",
    quoteHighlight: "Liver Cirrhosis symptoms stabilized with gentle remedies",
    quoteMuted:
      "thanks to 25 years of classical Homoeopathic expertise and consistent follow-up guidance.",
    author: "Liver Cirrhosis Patient",
    role: "Liver Care Plan",
    year: "2026",
  },
  {
    id: "t3",
    quoteHighlight: "Supportive Homoeopathic care restored daily strength",
    quoteMuted:
      "and comfort during a challenging cancer recovery journey with zero harsh side effects.",
    author: "Cancer Recovery Family",
    role: "Supportive Homoeopathy",
    year: "2026",
  },
  {
    id: "t4",
    quoteHighlight: "Kidney Failure management became hopeful and steady",
    quoteMuted:
      "with personalized constitutional remedies tailored closely to our diagnostic reports.",
    author: "Renal Care Patient",
    role: "Kidney Failure Support",
    year: "2026",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "liver-cirrhosis-homoeopathy",
    category: "Speciality",
    author: "Dr. Adam Farid Nadaf",
    authorAvatar: "/images/dr-adam-nadaf.jpg",
    readTime: "6 min read",
    date: "25 Yrs Practice",
    title: "Homoeopathic Approach to Liver Cirrhosis",
    excerpt:
      "How individualized Homoeopathic treatment supports liver function and eases chronic hepatic symptoms gently.",
    content: [
      "Liver Cirrhosis requires careful, continuous clinical attention. In classical Homoeopathic practice, treatment focuses on the whole patient—evaluating digestive strength, fluid balance, fatigue levels, and lab trends.",
      "With 25 years of Homoeopathic practice, Dr. Adam Farid Nadaf designs individualized remedy plans aimed at supporting hepatic resilience and improving day-to-day comfort.",
      "Regular follow-ups and transparent review of diagnostic reports help track progress safely alongside supportive lifestyle guidance.",
    ],
    image: "/images/remedies-bottles.jpg",
  },
  {
    id: "kidney-failure-arf-care",
    category: "Renal Care",
    author: "Dr. Adam Farid Nadaf",
    authorAvatar: "/images/dr-adam-nadaf.jpg",
    readTime: "7 min read",
    date: "25 Yrs Practice",
    title: "Understanding Kidney Failure & ARF Support",
    excerpt:
      "Exploring gentle, individualized Homoeopathic consultation for Kidney Failure and Acute Renal Failure (ARF).",
    content: [
      "Kidney Failure and Acute Renal Failure (ARF) can be overwhelming for patients and families. Individualized Homoeopathy looks closely at urine output, swelling, appetite, and constitutional triggers.",
      "Gentle, non-toxic Homoeopathic dilutions are selected to support renal vitality without adding chemical burden to sensitive kidneys.",
      "For consultations or case reviews, reach out directly via Mobile / WhatsApp at 9860807780.",
    ],
    image: "/images/blog-skin-care.jpg",
  },
  {
    id: "individualized-homoeopathic-treatment",
    category: "Consultation",
    author: "Dr. Adam Farid Nadaf",
    authorAvatar: "/images/dr-adam-nadaf.jpg",
    readTime: "5 min read",
    date: "25 Yrs Practice",
    title: "Why Individualized Homoeopathic Treatment Matters",
    excerpt:
      "Why no two patients receive the same prescription—and how 25 years of clinical experience guides remedy selection.",
    content: [
      "True Homoeopathic consultation goes beyond naming a disease. Every person experiences illness differently—from sleep patterns to thermal sensitivity and emotional stress.",
      "By matching the exact constitutional profile, individualized Homoeopathic treatment aims for deeper, longer-lasting recovery across various diseases.",
    ],
    image: "/images/blog-consultation.jpg",
  },
  {
    id: "cancer-supportive-homoeopathy",
    category: "Recovery",
    author: "Dr. Adam Farid Nadaf",
    authorAvatar: "/images/dr-adam-nadaf.jpg",
    readTime: "8 min read",
    date: "25 Yrs Practice",
    title: "Supportive Homoeopathy in Chronic & Cancer Care",
    excerpt:
      "Supporting patient strength, appetite, and emotional calm through gentle Homoeopathic remedies.",
    content: [
      "Patients facing severe chronic illnesses benefit greatly from compassionate, individualized supportive care.",
      "Our clinic documents real patient recovery stories showing improved comfort, energy, and resilience through dedicated Homoeopathic follow-ups.",
    ],
    image: "/images/clinic-apothecary.jpg",
  },
];

export const TREATMENTS_DETAIL: TreatmentDetail[] = [
  {
    id: "liver-cirrhosis",
    title: "Liver Cirrhosis",
    badge: "Key Speciality",
    duration: "Individualized Plan",
    summary:
      "Dedicated Homoeopathic consultation and constitutional treatment supporting liver health, digestion, and overall vitality.",
    conditions: [
      "Chronic Liver Cirrhosis",
      "Hepatic Fatigue & Weakness",
      "Digestive & Fluid Balance",
      "Long-Term Liver Support",
    ],
    approach:
      "Individualized remedies guided by 25 years of clinical Homoeopathic experience.",
    image: "/images/remedies-bottles.jpg",
  },
  {
    id: "kidney-failure",
    title: "Kidney Failure",
    badge: "Key Speciality",
    duration: "Individualized Plan",
    summary:
      "Gentle, non-toxic Homoeopathic care designed to support renal function and comfort without adding chemical load.",
    conditions: [
      "Chronic Kidney Support",
      "Swelling & Fluid Retention",
      "Appetite & Energy Recovery",
      "Report-Guided Follow-Ups",
    ],
    approach:
      "Careful constitutional prescribing tailored to renal sensitivity.",
    image: "/images/blog-skin-care.jpg",
  },
  {
    id: "acute-renal-failure",
    title: "Acute Renal Failure (ARF)",
    badge: "Key Speciality",
    duration: "Focused Care",
    summary:
      "Prompt, individualized Homoeopathic consultation and supportive remedies for Acute Renal Failure recovery.",
    conditions: [
      "Acute Renal Failure (ARF)",
      "Renal Recovery Support",
      "Systemic Balance",
      "Close Case Monitoring",
    ],
    approach:
      "Structured case evaluation and close follow-up with Dr. Adam Farid Nadaf.",
    image: "/images/clinic-apothecary.jpg",
  },
  {
    id: "homoeopathic-consultation",
    title: "Homoeopathic Consultation",
    badge: "Service",
    duration: "In-Clinic & WhatsApp",
    summary:
      "Comprehensive one-on-one case-taking with Dr. Adam Farid Nadaf—in person at Jaysingpur or via WhatsApp 9860807780.",
    conditions: [
      "Detailed Case History",
      "Diagnostic Report Review",
      "Constitutional Assessment",
      "Direct Doctor Guidance",
    ],
    approach:
      "25 years of Homoeopathic practice dedicated to attentive listening.",
    image: "/images/blog-consultation.jpg",
  },
  {
    id: "various-diseases",
    title: "Treatment for Various Diseases",
    badge: "Service",
    duration: "Tailored Duration",
    summary:
      "Safe, root-cause Homoeopathic care for chronic respiratory, skin, digestive, joint, and immunity-related conditions.",
    conditions: [
      "Chronic & Recurring Illnesses",
      "Skin & Allergy Conditions",
      "Digestive & Joint Care",
      "Family & Pediatric Immunity",
    ],
    approach:
      "Gentle remedies suitable for all age groups without harsh side effects.",
    image: "/images/patient-outdoors.jpg",
  },
  {
    id: "individualized-treatment",
    title: "Individualized Homoeopathic Treatment",
    badge: "Service",
    duration: "Custom Protocol",
    summary:
      "Personalized Homoeopathic formulations selected specifically for each patient's physical and constitutional profile.",
    conditions: [
      "Custom Remedy Selection",
      "Supportive Cancer Care",
      "Potency Adjustments",
      "Ongoing Follow-Up Care",
    ],
    approach:
      "One patient, one tailored plan—never a one-size-fits-all prescription.",
    image: "/images/hero-doctor.jpg",
  },
];

export const DOCTORS_TEAM: DoctorProfile[] = [
  {
    id: "adam-nadaf",
    name: "Dr. Adam Farid Nadaf",
    credentials: "Homoeopathic Practitioner • 25 Years Experience",
    role: "Lead Homoeopathic Consultant",
    experience: "25 Years Practice",
    focus: "Liver Cirrhosis, Kidney Failure, Acute Renal Failure (ARF)",
    bio: "Dr. Adam Farid Nadaf is an experienced Homoeopathic Practitioner with 25 years of experience in Homoeopathic practice, specializing in Liver Cirrhosis, Kidney Failure, Acute Renal Failure (ARF), and individualized treatment for various diseases.",
    image: "/images/dr-adam-nadaf.jpg",
  },
];
