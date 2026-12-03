export interface ProgramItem {
  id: string;
  index: string;
  name: string;
  shortLine: string;
  description: string;
  duration: string;
  intensity: string;
  batchSlots: string[];
  highlights: string[];
  goalValue: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  summary: string;
  popular?: boolean;
  benefits: string[];
}

export interface TrainerProfile {
  id: string;
  name: string;
  speciality: string;
  experience: string;
  certification: string;
  image: string;
  bio: string;
}

export interface TimetableSlot {
  time: string;
  mon: string;
  tue: string;
  wed: string;
  thu: string;
  fri: string;
  sat: string;
  sun: string;
}

export interface TransformationStory {
  id: string;
  memberName: string;
  program: string;
  timeframe: string;
  beforeMetric: string;
  afterMetric: string;
  outcomeBadge: string;
  quote: string;
  image?: string;
}

export const STATS = [
  { value: '200+', label: 'Active Members' },
  { value: '5', label: 'Expert Trainers' },
  { value: '5 AM – 10 PM', label: 'Daily Floor Access' },
  { value: '6', label: 'Coached Batches Daily' },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'weight-training',
    index: '01',
    name: 'Weight Training',
    shortLine: 'Calibrated free weights, power racks, and structured hypertrophy splits.',
    description:
      'Master compound lifts and targeted muscle building on competition-grade squat racks, calibrated plates, and selectorized isolation stations with floor coach form checks.',
    duration: '60 – 75 Min',
    intensity: 'Moderate to High',
    batchSlots: ['05:30 AM', '08:30 AM', '05:30 PM', '08:30 PM'],
    highlights: [
      'Competition power racks & Olympic lifting platforms',
      'Custom 4-day push/pull/legs progression charts',
      'Form audits & progressive overload tracking',
    ],
    goalValue: 'Muscle Gain & Strength',
  },
  {
    id: 'cardio-hiit',
    index: '02',
    name: 'Cardio & HIIT',
    shortLine: 'High-output metabolic intervals on rowers, assault bikes, and turf.',
    description:
      'Torch stubborn fat and build anaerobic work capacity through coached heart-rate intervals combining sled pushes, battle ropes, ski ergs, and sprint finishers.',
    duration: '45 Min',
    intensity: 'High Output',
    batchSlots: ['07:00 AM', '07:00 PM'],
    highlights: [
      'AirBikes, Concept2 rowers, and 25m sprint turf',
      'Timed interval pacing for steady metabolic burn',
      'Low-impact joint-safe conditioning modifications',
    ],
    goalValue: 'Weight Loss & Fat Burn',
  },
  {
    id: 'yoga',
    index: '03',
    name: 'Yoga',
    shortLine: 'Athletic mobility, deep breathwork, and joint restoration sessions.',
    description:
      'Balance heavy lifting days with guided Ashtanga-inspired flows, hip and thoracic mobility drills, and nervous-system recovery work in our quiet movement studio.',
    duration: '60 Min',
    intensity: 'Restorative & Controlled',
    batchSlots: ['07:00 AM', '07:00 PM'],
    highlights: [
      'Spine decompression & shoulder mobility sequences',
      'Guided pranayama breath control for recovery',
      'Suitable for lifters and complete beginners',
    ],
    goalValue: 'Flexibility, Yoga & Mobility',
  },
  {
    id: 'crossfit',
    index: '04',
    name: 'CrossFit',
    shortLine: 'Functional strength circuits, kettlebell complexes, and daily WODs.',
    description:
      'Push your athletic ceiling with daily coached Workouts of the Day blending Olympic barbell cycling, box jumps, gymnastic rig work, and team conditioning.',
    duration: '60 Min',
    intensity: 'Peak Conditioning',
    batchSlots: ['05:30 AM', '05:30 PM'],
    highlights: [
      'Full pull-up rig, gymnastic rings, and bumper plates',
      'Scaled weights for every fitness baseline',
      'Weekly benchmark WOD tracking on the floor board',
    ],
    goalValue: 'CrossFit & Conditioning',
  },
  {
    id: 'personal-training',
    index: '05',
    name: 'Personal Training',
    shortLine: '1-on-1 biomechanics coaching, tailored programming, and meal guidance.',
    description:
      'Work directly with a dedicated Iconic Fitness World coach who designs every rep, adjusts posture in real time, and aligns your daily macros to hit exact body goals.',
    duration: '60 Min (Flexible)',
    intensity: 'Customized',
    batchSlots: ['05:00 AM – 10:00 PM By Slot'],
    highlights: [
      'Bi-weekly body composition & strength check-ins',
      'Personalized workout & Indian home-meal macro plan',
      'Direct WhatsApp accountability with your coach',
    ],
    goalValue: '1-on-1 Personal Training',
  },
  {
    id: 'zumba',
    index: '06',
    name: 'Zumba',
    shortLine: 'High-energy rhythm conditioning built for endurance and fat burn.',
    description:
      'High-tempo choreography set to driving beats that keeps your heart rate in the aerobic fat-burning zone for a full hour without feeling like a chore.',
    duration: '50 Min',
    intensity: 'Moderate to High',
    batchSlots: ['08:30 AM', '08:30 PM'],
    highlights: [
      'Shock-absorbent studio flooring & acoustic sound',
      'High-calorie burn cardio in a group atmosphere',
      'Zero dance background required to join in',
    ],
    goalValue: 'Endurance & Zumba',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: 'Rs 799',
    period: 'per month',
    summary: 'Flexible full-floor access with zero long-term lock-in.',
    benefits: [
      'Full gym floor access (5 AM – 10 PM)',
      'Access to 2 coached group batches daily',
      'Initial fitness & BMI baseline check',
      'Locker room & shower access',
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    price: 'Rs 2,999',
    period: 'per 3 months',
    popular: true,
    summary: 'Our benchmark 90-day transformation tier with full batch access.',
    benefits: [
      'Unlimited floor access (5 AM – 10 PM)',
      'All 6 daily batches (HIIT, CrossFit, Yoga, Zumba)',
      'Monthly body-composition & strength review',
      'Starter nutrition & macro split roadmap',
      '1 complimentary guest pass per month',
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: 'Rs 8,999',
    period: 'per year',
    summary: 'Maximum annual value built for committed year-round athletes.',
    benefits: [
      'All Quarterly tier benefits included all year',
      '2 one-on-one personal training sessions included',
      '30-day membership freeze option for travel',
      'Priority booking for morning & evening batches',
      'Quarterly transformation progress assessment',
    ],
  },
];

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'arjun',
    name: 'Arjun Verma',
    speciality: 'Strength & Powerlifting',
    experience: '9 Years Experience',
    certification: 'CSCS Certified · Former State Lifter',
    image: '/src/assets/images/trainer_arjun_1796296863666.jpg',
    bio: 'Leads barbell technique clinics and progressive strength blocks for lifters at every stage.',
  },
  {
    id: 'riya',
    name: 'Riya Deshmukh',
    speciality: 'CrossFit & HIIT Conditioning',
    experience: '7 Years Experience',
    certification: 'CrossFit L2 · Metabolic Specialist',
    image: '/src/assets/images/trainer_riya_1796296863908.jpg',
    bio: 'Designs high-output conditioning batches focused on engine building and safe explosive power.',
  },
  {
    id: 'kabir',
    name: 'Kabir Menon',
    speciality: 'Hypertrophy & Bodybuilding',
    experience: '11 Years Experience',
    certification: 'ACE Certified · Sports Nutrition',
    image: '/src/assets/images/trainer_kabir_1796296864799.jpg',
    bio: 'Specializes in physique recomposition, isolation biomechanics, and sustainable Indian meal plans.',
  },
  {
    id: 'meera',
    name: 'Meera Nair',
    speciality: 'Yoga, Mobility & Zumba',
    experience: '6 Years Experience',
    certification: 'RYT-500 Yoga · Licensed Zumba Pro',
    image: '/src/assets/images/trainer_meera_1796296864666.jpg',
    bio: 'Bridges high-tempo group rhythm cardio with restorative mobility flows for injury-free training.',
  },
];

export const TIMETABLE: TimetableSlot[] = [
  {
    time: '05:30 AM – 06:30 AM',
    mon: 'CrossFit',
    tue: 'Weight Training',
    wed: 'CrossFit',
    thu: 'Weight Training',
    fri: 'CrossFit',
    sat: 'CrossFit',
    sun: 'Closed',
  },
  {
    time: '07:00 AM – 08:00 AM',
    mon: 'Cardio & HIIT',
    tue: 'Yoga',
    wed: 'Cardio & HIIT',
    thu: 'Yoga',
    fri: 'Cardio & HIIT',
    sat: 'Yoga',
    sun: 'Yoga',
  },
  {
    time: '08:30 AM – 09:30 AM',
    mon: 'Weight Training',
    tue: 'Zumba',
    wed: 'Weight Training',
    thu: 'Zumba',
    fri: 'Weight Training',
    sat: 'Zumba',
    sun: 'Open Gym',
  },
  {
    time: '05:30 PM – 06:30 PM',
    mon: 'Weight Training',
    tue: 'CrossFit',
    wed: 'Weight Training',
    thu: 'CrossFit',
    fri: 'Weight Training',
    sat: 'CrossFit',
    sun: 'Closed',
  },
  {
    time: '07:00 PM – 08:00 PM',
    mon: 'Cardio & HIIT',
    tue: 'Yoga',
    wed: 'Cardio & HIIT',
    thu: 'Yoga',
    fri: 'Cardio & HIIT',
    sat: 'Cardio & HIIT',
    sun: 'Closed',
  },
  {
    time: '08:30 PM – 09:30 PM',
    mon: 'Zumba',
    tue: 'Weight Training',
    wed: 'Zumba',
    thu: 'Weight Training',
    fri: 'Zumba',
    sat: 'Weight Training',
    sun: 'Closed',
  },
];

export const TRANSFORMATIONS: TransformationStory[] = [
  {
    id: 'rohan',
    memberName: 'Rohan Kulkarni',
    program: 'Weight Training & Nutrition',
    timeframe: '16 Weeks',
    beforeMetric: '89 kg · 26% Body Fat',
    afterMetric: '76 kg · 14% Body Fat',
    outcomeBadge: '-13 kg Fat Loss · +45 kg Deadlift',
    quote:
      'I walked in struggling with knee pain and zero consistency. Coach Arjun rebuilt my squat pattern from scratch and the 5:30 AM batch turned discipline into autopilot.',
    image: '/src/assets/images/transform_rohan_1796296865272.jpg',
  },
  {
    id: 'ananya',
    memberName: 'Ananya Rao',
    program: 'CrossFit & Cardio HIIT',
    timeframe: '12 Weeks',
    beforeMetric: '68 kg · 0 Pull-ups',
    afterMetric: '60 kg · 6 Strict Pull-ups',
    outcomeBadge: '-8 kg · 2x Conditioning Output',
    quote:
      'No gimmicks, just intense 45-minute coached sessions after work. Dropping 8 kilos while hitting my first strict pull-ups gave me confidence I never had.',
    image: '/src/assets/images/transform_ananya_1796296866879.jpg',
  },
  {
    id: 'vikram',
    memberName: 'Vikramjit Singh',
    program: 'Personal Training & Mobility',
    timeframe: '20 Weeks',
    beforeMetric: '62 kg · Chronic Lower Back Stiffness',
    afterMetric: '71 kg · 120 kg Squat',
    outcomeBadge: '+9 kg Lean Mass · Pain-Free Lifting',
    quote:
      'Pairing Kabir’s hypertrophy splits with Meera’s Saturday mobility sessions fixed my desk posture and helped me add 9 kilos of solid strength.',
  },
];

export const TRIAL_GOALS = [
  'Weight Loss & Fat Burn',
  'Muscle Gain & Strength',
  'CrossFit & Conditioning',
  'Flexibility, Yoga & Mobility',
  'Endurance & Zumba',
  '1-on-1 Personal Training',
];

export const TRIAL_TIMES = [
  'Morning · 05:30 AM Batch',
  'Morning · 07:00 AM Batch',
  'Morning · 08:30 AM Batch',
  'Evening · 05:30 PM Batch',
  'Evening · 07:00 PM Batch',
  'Night · 08:30 PM Batch',
];
