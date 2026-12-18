export const CLINIC_INFO = {
  name: 'ACTIVE INCLUSIVE AND THERAPY SERVICES',
  shortName: 'Active Inclusive',
  subtitle: 'Therapy Services',
  category: 'Physical Therapy & Rehabilitation Clinic',
  address: 'Behind Deeper Life High School, Kado, Jahi 900108, Federal Capital Territory, Nigeria',
  shortAddress: 'Kado, Jahi 900108, Abuja, FCT',
  phoneDisplay: '08129295100',
  phoneHref: 'tel:08129295100',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Behind+Deeper+Life+High+School,+Kado,+Jahi+900108,+Federal+Capital+Territory,+Nigeria',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Behind%20Deeper%20Life%20High%20School%2C%20Kado%2C%20Jahi%20900108%2C%20Abuja%2C%20Nigeria&t=&z=15&ie=UTF8&iwloc=&output=embed',
};

export const IMAGES = {
  hero: '/src/assets/images/hero_lavender_meadow_1797586612365.jpg',
  about: '/src/assets/images/abuja_clinic_sanctuary_1797587337545.jpg',
  featured: '/src/assets/images/abuja_featured_physio_session_1797587338240.jpg',
  mobility: '/src/assets/images/abuja_mobility_rehab_1797587337767.jpg',
  balance: '/src/assets/images/abuja_balance_strength_1797587341480.jpg',
  manual: '/src/assets/images/abuja_manual_therapy_1797587339082.jpg',
  clinicExteriorPrimary: '/assets/aistudio/image_029ed6e4.png',
  clinicExteriorEntrance: '/assets/aistudio/image_c83b2802.png',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Personalized Care',
    description:
      'Every care plan is shaped around your specific movement goals, daily responsibilities, and comfort level.',
  },
  {
    index: '02',
    title: 'Patient-Centered Approach',
    description:
      'Attentive one-on-one support that listens closely to your concerns and respects your pace throughout recovery.',
  },
  {
    index: '03',
    title: 'Inclusive Rehabilitation',
    description:
      'A welcoming clinical environment thoughtfully structured to support individuals with diverse mobility needs.',
  },
];

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'mobility', label: 'Mobility & Movement' },
  { id: 'strength', label: 'Strength & Balance' },
  { id: 'recovery', label: 'Recovery & Pain Support' },
];

export const SERVICES = [
  {
    id: 'physical-therapy',
    title: 'Physical Therapy',
    category: 'recovery',
    iconName: 'Activity',
    image: IMAGES.featured,
    imagePosition: 'object-center',
    shortDescription:
      'Structured one-on-one physiotherapy sessions focused on restoring comfortable joint motion, posture, and physical function.',
    overview:
      'Our physical therapy sessions provide thoughtful, evidence-informed hands-on care and guided movement exercises tailored to your current physical condition and long-term daily comfort.',
    focusAreas: [
      'Comprehensive movement and posture evaluation',
      'Guided joint mobilization and gentle manual techniques',
      'Progressive home-friendly movement routines',
    ],
  },
  {
    id: 'mobility-movement-rehab',
    title: 'Mobility and Movement Rehabilitation',
    category: 'mobility',
    iconName: 'MoveRight',
    image: IMAGES.mobility,
    imagePosition: 'object-center',
    shortDescription:
      'Targeted movement retraining designed to support smoother walking patterns, joint flexibility, and everyday ease of motion.',
    overview:
      'Mobility and movement rehabilitation helps address stiffness, restricted range of motion, and movement compensations through deliberate, supportive physical guidance.',
    focusAreas: [
      'Gait awareness and walking confidence support',
      'Range-of-motion exercises for upper and lower limbs',
      'Gradual pacing suited to your daily routine',
    ],
  },
  {
    id: 'pain-management-support',
    title: 'Pain Management Support',
    category: 'recovery',
    iconName: 'HeartHandshake',
    image: IMAGES.manual,
    imagePosition: 'object-center',
    shortDescription:
      'Gentle manual care and therapeutic movement strategies aimed at easing musculoskeletal tension and physical discomfort.',
    overview:
      'We work alongside you to identify movement habits and muscular tension patterns that contribute to discomfort, offering supportive physical techniques to help you move more comfortably.',
    focusAreas: [
      'Soft tissue and gentle manual support techniques',
      'Postural awareness for work and rest',
      'Low-impact movement strategies for daily relief',
    ],
  },
  {
    id: 'post-injury-rehabilitation',
    title: 'Post-Injury Rehabilitation',
    category: 'recovery',
    iconName: 'ShieldCheck',
    image: IMAGES.mobility,
    imagePosition: 'object-[65%_25%]',
    shortDescription:
      'Paced, supportive rehabilitation programs assisting individuals as they rebuild confidence and physical capacity after injury.',
    overview:
      'Recovering from a physical setback requires patience and structured progression. We provide attentive guidance to help reintroduce safe movement step by step.',
    focusAreas: [
      'Stage-appropriate tissue loading and gentle activation',
      'Restoring functional joint stability',
      'Ongoing adjustments aligned with your recovery pace',
    ],
  },
  {
    id: 'strength-conditioning-support',
    title: 'Strength and Conditioning Support',
    category: 'strength',
    iconName: 'Dumbbell',
    image: IMAGES.balance,
    imagePosition: 'object-[70%_35%]',
    shortDescription:
      'Guided resistance and endurance exercises tailored to build supportive muscular strength and everyday physical resilience.',
    overview:
      'Strength and conditioning support focuses on safe, controlled resistance exercises that help reinforce joint stability and support everyday physical tasks.',
    focusAreas: [
      'Controlled resistance band and bodyweight progressions',
      'Core and postural endurance support',
      'Safe technique coaching to protect joints',
    ],
  },
  {
    id: 'functional-movement-training',
    title: 'Functional Movement Training',
    category: 'mobility',
    iconName: 'Compass',
    image: IMAGES.featured,
    imagePosition: 'object-[25%_30%]',
    shortDescription:
      'Practical movement coaching centered on real-world activities such as standing, reaching, lifting, and navigating stairs.',
    overview:
      'Functional movement training bridges clinical exercises with the movements that matter most in your daily home, work, and community life.',
    focusAreas: [
      'Everyday task mechanics and safe body alignment',
      'Sit-to-stand, reaching, and transitional movement practice',
      'Practical adaptations for greater independence',
    ],
  },
  {
    id: 'balance-coordination-training',
    title: 'Balance and Coordination Training',
    category: 'strength',
    iconName: 'Scale',
    image: IMAGES.balance,
    imagePosition: 'object-center',
    shortDescription:
      'Focused stability exercises supporting steadier posture, spatial awareness, and confidence during daily movement.',
    overview:
      'Balance and coordination training offers calm, supervised stability exercises aimed at improving proprioception, weight-shifting control, and steady footing.',
    focusAreas: [
      'Static and dynamic postural stability drills',
      'Single-leg and weight-transfer coordination practice',
      'Supportive environment designed for safe progression',
    ],
  },
  {
    id: 'personalized-rehab-programs',
    title: 'Personalized Rehabilitation Programs',
    category: 'mobility',
    iconName: 'Sparkles',
    image: IMAGES.about,
    imagePosition: 'object-center',
    shortDescription:
      'Bespoke multi-stage therapy plans combining mobility, strength, and manual care around your unique rehabilitation goals.',
    overview:
      'Because no two recovery paths are alike, we design individualized rehabilitation programs that bring together the right blend of sessions and periodic progress reviews.',
    focusAreas: [
      'Individualized goal setting during initial consultation',
      'Integrated blend of manual care and active movement',
      'Regular check-ins to adapt your program thoughtfully',
    ],
  },
];

export const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Initial Consultation',
    description: 'Understanding your needs, concerns, and recovery goals.',
    detail:
      'We begin with an unhurried conversation about your physical history, daily movement challenges, and what meaningful progress looks like for you.',
  },
  {
    number: '02',
    title: 'Personalized Assessment',
    description: 'Understanding your movement and functional needs.',
    detail:
      'Through gentle, structured observation of posture, joint mobility, and functional movement, we identify areas where tailored support will be most helpful.',
  },
  {
    number: '03',
    title: 'Individualized Therapy',
    description: 'Developing a suitable therapy and rehabilitation plan.',
    detail:
      'Your therapist creates a clear, realistic plan pairing attentive in-clinic sessions with practical guidance you can carry into everyday life.',
  },
  {
    number: '04',
    title: 'Progress and Support',
    description: 'Supporting your progress and adjusting your care plan when appropriate.',
    detail:
      'As your strength and confidence grow, we review how you are feeling and refine your sessions so your care evolves alongside your goals.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Personalized Patient Care',
    description:
      'Every individual receives attentive, unhurried care tailored to their unique physical needs and comfort.',
    iconName: 'UserCheck',
  },
  {
    title: 'Inclusive Therapy Approach',
    description:
      'Welcoming, accessible rehabilitation support crafted with respect for all ages, backgrounds, and abilities.',
    iconName: 'Heart',
  },
  {
    title: 'Focus on Functional Movement',
    description:
      'Sessions prioritize practical movements that help you navigate daily routines with greater ease.',
    iconName: 'Activity',
  },
  {
    title: 'Compassionate Support',
    description:
      'Warm, reassuring guidance at every stage so you feel heard, respected, and encouraged throughout recovery.',
    iconName: 'HandHeart',
  },
  {
    title: 'Individualized Treatment Planning',
    description:
      'Thoughtfully structured rehabilitation plans built around your specific goals rather than one-size-fits-all routines.',
    iconName: 'ClipboardList',
  },
  {
    title: 'Welcoming Environment',
    description:
      'A calm, clean, and modern clinic space in Kado, Jahi, designed to promote focus, comfort, and peace of mind.',
    iconName: 'Sun',
  },
];
