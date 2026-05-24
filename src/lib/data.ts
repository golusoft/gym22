import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Award,
  Dumbbell,
  Flame,
  HeartPulse,
  Sparkles,
  Trophy,
  Users,
  Zap,
} from "lucide-react";

export type Plan = {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  period: string;
  badge?: string;
  popular?: boolean;
  features: string[];
  cta: string;
  emi?: string;
};

export const PLANS: Plan[] = [
  {
    id: "monthly",
    name: "Monthly",
    price: 1499,
    oldPrice: 1999,
    period: "/ month",
    features: [
      "Full gym access",
      "Locker & shower facility",
      "Diet consultation (basic)",
      "Free fitness assessment",
      "Group cardio sessions",
    ],
    cta: "Start This Month",
    emi: "Just ₹50/day",
  },
  {
    id: "quarterly",
    name: "Quarterly",
    price: 3999,
    oldPrice: 5499,
    period: "/ 3 months",
    badge: "Save 27%",
    features: [
      "Everything in Monthly",
      "Personal diet plan",
      "Body composition analysis",
      "1 Personal training session",
      "Priority equipment access",
    ],
    cta: "Lock 3 Months",
    emi: "Just ₹44/day",
  },
  {
    id: "halfyearly",
    name: "Half-Yearly",
    price: 6999,
    oldPrice: 10999,
    period: "/ 6 months",
    badge: "Most Popular",
    popular: true,
    features: [
      "Everything in Quarterly",
      "4 Personal training sessions",
      "Custom workout split",
      "Monthly progress photos",
      "Free protein shaker + tee",
      "Sauna & steam access",
    ],
    cta: "Transform In 6 Months",
    emi: "Just ₹38/day",
  },
  {
    id: "yearly",
    name: "Yearly Elite",
    price: 11999,
    oldPrice: 21999,
    period: "/ 12 months",
    badge: "Best Value",
    features: [
      "Everything in Half-Yearly",
      "12 PT sessions / year",
      "Custom transformation roadmap",
      "Quarterly InBody scans",
      "Premium welcome kit",
      "Free guest passes (4/year)",
      "Member-only events access",
    ],
    cta: "Become Elite",
    emi: "Just ₹33/day",
  },
  {
    id: "pt",
    name: "Personal Training",
    price: 5999,
    period: "/ month",
    features: [
      "1-on-1 with elite coach",
      "Custom workout periodization",
      "Macro-calibrated diet plan",
      "Daily WhatsApp support",
      "Weekly progress review",
    ],
    cta: "Hire A Coach",
    emi: "₹200 / session",
  },
];

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const FEATURES: Feature[] = [
  {
    icon: Dumbbell,
    title: "Imported Equipment",
    description:
      "Commercial-grade machines and free weights engineered for serious lifters and complete beginners alike.",
    
  },
  {
    icon: Users,
    title: "Elite Coaches",
    description:
      "Certified trainers with 10+ years of transforming bodies, building champions, and engineering results.",
  },
  {
    icon: HeartPulse,
    title: "Body Composition Lab",
    description:
      "Track muscle, fat, water, and metabolism with quarterly InBody-style assessments included in your plan.",
  },
  {
    icon: Flame,
    title: "Studio Cardio Zone",
    description:
      "Cinematic lighting, premium treadmills, spin bikes and rowers - cardio that doesn't feel like cardio.",
  },
  {
    icon: Sparkles,
    title: "Luxury Locker Rooms",
    description:
      "Hot showers, steam, premium amenities and air-conditioned changing rooms for men and women.",
  },
  {
    icon: Trophy,
    title: "Proven Results",
    description:
      "174+ five-star members. Hundreds of life-changing transformations. The numbers don't lie.",
  },
];

export type Stat = {
  value: number;
  suffix: string;
  label: string;
  icon: LucideIcon;
};

export const STATS: Stat[] = [
  { value: 1200, suffix: "+", label: "Lives Transformed", icon: Flame },
  { value: 174, suffix: "+", label: "5-Star Reviews", icon: Award },
  { value: 12, suffix: "+", label: "Elite Trainers", icon: Users },
  { value: 4.7, suffix: "★", label: "Google Rating", icon: Activity },
];

export type Trainer = {
  name: string;
  role: string;
  experience: string;
  specialties: string[];
  certifications: string[];
  image: string;
  socials: { instagram?: string; youtube?: string };
  results: string;
};

export const TRAINERS: Trainer[] = [
  {
    name: "Rohit Kumar",
    role: "Head Strength Coach",
    experience: "12 Years",
    specialties: ["Powerlifting", "Hypertrophy", "Strength Periodization"],
    certifications: ["ACE-CPT", "ISSA Strength"],
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80",
    socials: { instagram: "#" },
    results: "320+ clients transformed",
  },
  {
    name: "Priya Singh",
    role: "Women's Fitness Lead",
    experience: "9 Years",
    specialties: ["Fat Loss", "Pre/Post Natal", "Toning"],
    certifications: ["NASM-CPT", "Pre/Post Natal Cert."],
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80",
    socials: { instagram: "#" },
    results: "210+ women transformed",
  },
  {
    name: "Amit Raj",
    role: "Bodybuilding Specialist",
    experience: "10 Years",
    specialties: ["Muscle Gain", "Contest Prep", "Nutrition"],
    certifications: ["IFBB Certified", "Sports Nutrition"],
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=80",
    socials: { instagram: "#" },
    results: "5x State Bodybuilding Coach",
  },
  {
    name: "Neha Verma",
    role: "Yoga & Mobility Coach",
    experience: "8 Years",
    specialties: ["Flexibility", "Recovery", "Mind-Body"],
    certifications: ["RYT-500", "Mobility Coach"],
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80",
    socials: { instagram: "#" },
    results: "Zero injuries in 4 years",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  rating: number;
  quote: string;
  avatar: string;
  result: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Aman Sharma",
    role: "Software Engineer",
    rating: 5,
    quote:
      "Joined 90 kg, walking out 74 kg. The coaches treated me like family. This isn't a gym, it's a life upgrade.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    result: "Lost 16 kg in 6 months",
  },
  {
    name: "Sneha Kumari",
    role: "Teacher",
    rating: 5,
    quote:
      "As a woman I was nervous to start. Within a week I felt safe, strong and seen. Today I deadlift 80 kg.",
    avatar:
      "https://images.unsplash.com/photo-1502323777036-f29e3972d82f?auto=format&fit=crop&w=400&q=80",
    result: "Gained strength + confidence",
  },
  {
    name: "Rahul Mehta",
    role: "Business Owner",
    rating: 5,
    quote:
      "Premium machines, spotless hygiene, and trainers who actually care. Worth every single rupee.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    result: "Reversed pre-diabetic markers",
  },
  {
    name: "Pooja Devi",
    role: "Homemaker",
    rating: 5,
    quote:
      "Priya ma'am understood my body, my schedule and my goals. From size XXL to M in 8 months.",
    avatar:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80",
    result: "Lost 22 kg postpartum",
  },
  {
    name: "Vikash Yadav",
    role: "College Student",
    rating: 5,
    quote:
      "Came in skinny, walked out shredded. The bodybuilding program here is genuinely world-class.",
    avatar:
      "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&w=400&q=80",
    result: "Gained 9 kg lean muscle",
  },
  {
    name: "Anjali Raj",
    role: "Doctor",
    rating: 5,
    quote:
      "I recommend this gym to every patient. Hygienic, modern, and led by people who understand fitness science.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
    result: "BP normalized in 90 days",
  },
];

export type Transformation = {
  name: string;
  duration: string;
  before: string;
  after: string;
  loss: string;
  goal: string;
  story: string;
};

export const TRANSFORMATIONS: Transformation[] = [
  {
    name: "Aman Sharma",
    duration: "6 Months",
    before:
      "https://images.unsplash.com/photo-1583500178690-f7fd39b0d536?auto=format&fit=crop&w=800&q=80",
    after:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80",
    loss: "-16 kg",
    goal: "Fat Loss",
    story:
      "Sedentary engineer who turned his life around with disciplined training and macro-tracked nutrition.",
  },
  {
    name: "Vikash Yadav",
    duration: "8 Months",
    before:
      "https://images.unsplash.com/photo-1605296867424-35fc25c9212a?auto=format&fit=crop&w=800&q=80",
    after:
      "https://images.unsplash.com/photo-1571019613914-85f342c6a11e?auto=format&fit=crop&w=800&q=80",
    loss: "+9 kg lean",
    goal: "Muscle Gain",
    story:
      "From skinny college student to district-level physique athlete under Coach Amit's hypertrophy plan.",
  },
  {
    name: "Pooja Devi",
    duration: "8 Months",
    before:
      "https://images.unsplash.com/photo-1571907480495-c3d3f91d1fbc?auto=format&fit=crop&w=800&q=80",
    after:
      "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=800&q=80",
    loss: "-22 kg",
    goal: "Postpartum Reset",
    story:
      "Reclaimed her strength and energy with a women-only training plan led by Coach Priya.",
  },
  {
    name: "Rahul Mehta",
    duration: "5 Months",
    before:
      "https://images.unsplash.com/photo-1582610116397-edb318620f90?auto=format&fit=crop&w=800&q=80",
    after:
      "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?auto=format&fit=crop&w=800&q=80",
    loss: "-11 kg",
    goal: "Health Reversal",
    story:
      "Reversed pre-diabetic markers and dropped 4 inches off his waist with a busy-CEO friendly plan.",
  },
];

export type GalleryItem = {
  src: string;
  category: "Strength" | "Cardio" | "Studio" | "Community" | "Ambience";
  alt: string;
};

export const GALLERY: GalleryItem[] = [
  {
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
    category: "Strength",
    alt: "Premium strength training floor",
  },
  {
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
    category: "Cardio",
    alt: "Cinematic cardio zone with treadmills",
  },
  {
    src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80",
    category: "Strength",
    alt: "Heavy duty squat racks",
  },
  {
    src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80",
    category: "Studio",
    alt: "Group functional studio",
  },
  {
    src: "https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=1200&q=80",
    category: "Community",
    alt: "Community workout session",
  },
  {
    src: "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1200&q=80",
    category: "Ambience",
    alt: "Premium ambient lighting in gym",
  },
  {
    src: "https://images.unsplash.com/photo-1581122584612-713f89daa8eb?auto=format&fit=crop&w=1200&q=80",
    category: "Strength",
    alt: "Dumbbell rack",
  },
  {
    src: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1200&q=80",
    category: "Cardio",
    alt: "Spin cycling area",
  },
  {
    src: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=1200&q=80",
    category: "Ambience",
    alt: "Neon premium gym vibe",
  },
];

export type FAQ = {
  q: string;
  a: string;
};

export const FAQS: FAQ[] = [
  {
    q: "Is Fitness First Gym truly unisex and beginner friendly?",
    a: "Absolutely. We have dedicated zones, separate changing rooms, and certified female coaches. Over 40% of our members are women - many of whom started with zero gym experience.",
  },
  {
    q: "Can I book a free trial before joining?",
    a: "Yes. Every visitor gets a complimentary 1-day premium trial including a body composition assessment and goal-setting session with a senior coach. No card, no commitment.",
  },
  {
    q: "What makes this gym different from others in Sheikhpura?",
    a: "Imported commercial-grade equipment, certified coaches with 10+ years of experience, hygienic AC interiors, and a documented transformation track record (1,200+ members).",
  },
  {
    q: "Do you offer personal training and custom diet plans?",
    a: "Yes. Our Personal Training and Yearly Elite plans include 1-on-1 coaching, periodized workout programming, macro-calibrated diet plans, and daily WhatsApp support.",
  },
  {
    q: "What are your timings?",
    a: "We are open 5:00 AM - 10:30 PM Monday to Saturday, and 6:00 AM - 9:00 PM on Sundays - so you can train on your schedule.",
  },
  {
    q: "Do you provide women-only timings?",
    a: "Yes. Dedicated women-only slots are available every morning and evening, supervised by our female head coach, Priya.",
  },
  {
    q: "Is there a joining fee or hidden cost?",
    a: "Zero joining fees. Zero hidden costs. The price you see is the price you pay - and it includes your assessment, locker, and welcome kit.",
  },
];

export const REASONS = [
  { icon: Zap, label: "Open 17.5 Hours", value: "5 AM - 10:30 PM" },
  { icon: Trophy, label: "Google Rating", value: "4.7 / 5" },
  { icon: Users, label: "Active Members", value: "1,200+" },
  { icon: Sparkles, label: "Trial Session", value: "100% Free" },
];
