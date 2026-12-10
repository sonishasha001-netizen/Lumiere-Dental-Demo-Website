export type PageRoute =
  | 'home'
  | 'about'
  | 'treatments'
  | 'doctor'
  | 'gallery'
  | 'contact'
  | 'appointment';

export const CLINIC_INFO = {
  brandName: 'Lumière Dental',
  tagline: 'Precision Dentistry. Beautifully Delivered.',
  heroHeadline: 'Smiles crafted with precision',
  heroDescription:
    'Thoughtful dental care, modern techniques and personalized attention to help you feel confident in every smile.',
  address: '418 Sterling Avenue, New Delhi, India.',
  phone: '+91 98765 43210',
  phoneTel: '+919876543210',
  email: 'hello@lumieredental-demo.com',
  whatsappNumber: '919876543210',
  whatsappMessage: 'Hello Lumière Dental, I would like to enquire about a dental consultation.',
  workingHours: [
    {day: 'Monday – Friday', hours: '8:00 AM – 7:00 PM'},
    {day: 'Saturday', hours: '9:00 AM – 5:00 PM'},
    {day: 'Sunday', hours: 'By Appointment'},
  ],
};

export const MEDIA_ASSETS = {
  heroMain: '/assets/aistudio/e86557ad0a0ff755cdf1edfee657a2fc_7c9a225d.jpg',
  heroDentist: '/images/hero/hero-dentist.jpg',
  smileMacro: '/src/assets/images/smile_macro_transformation_1796735199963.jpg',
  clinicSuite: '/src/assets/images/clinic_suite_cta_1796735204183.jpg',
  drAaravSharma: '/images/doctors/dr-aarav-sharma.jpg',
};

export interface TreatmentItem {
  slug: string;
  name: string;
  image: string;
  teaser: string;
  summary: string;
  details: string;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    slug: 'whitening',
    name: 'Teeth Whitening',
    image: '/images/treatments/whitening.jpg',
    teaser: 'Calibrated LED brightening for natural enamel radiance.',
    summary:
      'In-clinic enamel brightening calibrated to lift deep surface discoloration while protecting tooth sensitivity.',
    details: 'Guided shade mapping with desensitizing mineral conditioning for naturally luminous results.',
  },
  {
    slug: 'veneers',
    name: 'Veneers',
    image: '/images/treatments/veneers.jpg',
    teaser: 'Ultra-thin layered porcelain for balanced smile symmetry.',
    summary:
      'Ultra-thin hand-layered porcelain shells crafted for balanced symmetry, translucency, and natural contours.',
    details: 'Conservative enamel preparation paired with bespoke shade and facial proportion planning.',
  },
  {
    slug: 'implants',
    name: 'Dental Implants',
    image: '/images/treatments/implants.jpg',
    teaser: 'Titanium root replacements engineered for lasting strength.',
    summary:
      'Biocompatible titanium root replacements designed to restore natural chewing strength and bone stability.',
    details: '3D digital planning for precise placement and custom-matched ceramic crown integration.',
  },
  {
    slug: 'aligners',
    name: 'Clear Aligners',
    image: '/images/treatments/aligners.jpg',
    teaser: 'Discreet custom trays mapped via 3D intraoral scanning.',
    summary:
      'Discreet, removable clear orthodontic trays engineered to guide teeth into harmonious alignment.',
    details: 'Digital intraoral scanning replaces messy impressions with predictable staged movement.',
  },
  {
    slug: 'crowns',
    name: 'Dental Crowns',
    image: '/images/treatments/crowns.jpg',
    teaser: 'Monolithic ceramic restorations matched to natural luster.',
    summary:
      'High-strength monolithic zirconia and porcelain restorations that protect weakened teeth seamlessly.',
    details: 'Precision marginal fit engineered to match neighboring enamel luster and natural bite forces.',
  },
  {
    slug: 'checkup',
    name: 'Dental Check-up',
    image: '/images/treatments/checkup.jpg',
    teaser: 'Comprehensive digital diagnostics and gentle preventive care.',
    summary:
      'Comprehensive oral examinations, low-dose digital imaging, and gentle ultrasonic hygiene care.',
    details: 'Thorough preventive diagnostics focused on early detection and calm, unhurried visits.',
  },
  {
    slug: 'gum-care',
    name: 'Gum Care',
    image: '/images/treatments/gum-care.jpg',
    teaser: 'Targeted periodontal care for healthy tissue foundation.',
    summary:
      'Targeted periodontal therapy to restore healthy gingival attachment and calm tissue inflammation.',
    details: 'Micro-ultrasonic cleaning and soft-tissue conditioning tailored for long-term foundation health.',
  },
  {
    slug: 'kids-dentistry',
    name: 'Kids Dentistry',
    image: '/images/treatments/kids-dentistry.jpg',
    teaser: 'Calm, gentle visits tailored around growing smiles.',
    summary:
      'Gentle, reassuring dental care designed around young patients to build lifelong healthy habits.',
    details: 'Preventive sealants, growth monitoring, and calm chairside guidance at your child’s pace.',
  },
];

export interface DoctorProfile {
  name: string;
  role: string;
  experience: string;
  image: string;
  bio: string;
  focus: string[];
}

export const DOCTOR_PROFILE: DoctorProfile = {
  name: 'Dr. Aarav Sharma',
  role: 'Chief Dental Surgeon',
  experience: '12+ Years of Experience',
  image: MEDIA_ASSETS.drAaravSharma,
  bio: 'Dr. Aarav Sharma is a dedicated dental professional who believes in combining modern dental techniques with personalized patient care. His approach focuses on comfortable treatments, thoughtful diagnosis and creating healthy, confident smiles.',
  focus: [
    'General Dentistry',
    'Cosmetic Dentistry',
    'Smile Makeovers',
    'Dental Implants',
    'Preventive Dental Care',
  ],
};

export interface GalleryItem {
  title: string;
  category: string;
  image: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    title: 'Primary Operatory Suite',
    category: 'Clinic Interiors',
    image: MEDIA_ASSETS.clinicSuite,
    caption: 'Monolithic charcoal cabinetry, ergonomic seating, and shadowless surgical illumination.',
  },
  {
    title: 'Precision Clinical Care',
    category: 'Dental Environments',
    image: MEDIA_ASSETS.heroDentist,
    caption: 'High-magnification loupes and calm chairside workflows during restorative care.',
  },
  {
    title: 'Private Reception Lounge',
    category: 'Clinic Interiors',
    image: '/images/gallery/lounge-reception.jpg',
    caption: 'Quiet architectural reception space finished in fluted walnut paneling and dark marble.',
  },
  {
    title: '3D CBCT Imaging Bay',
    category: 'Dental Equipment',
    image: '/images/gallery/cbct-imaging.jpg',
    caption: 'Low-dose volumetric imaging used for precision implant and diagnostic planning.',
  },
  {
    title: 'Class-B Sterilization Suite',
    category: 'Dental Equipment',
    image: '/images/gallery/sterilization-bay.jpg',
    caption: 'Dedicated vacuum autoclave workflow and sealed stainless instrument cassettes.',
  },
  {
    title: 'Digital CAD/CAM Studio',
    category: 'Cosmetic Dentistry',
    image: '/images/gallery/cadcam-studio.jpg',
    caption: 'Chairside ceramic milling unit crafting custom monolithic crowns and restorations.',
  },
  {
    title: 'Digital Smile Consultation',
    category: 'Clinic Interiors',
    image: '/images/gallery/consult-suite.jpg',
    caption: 'Private consultation lounge for reviewing digital smile plans in complete comfort.',
  },
  {
    title: 'Surgical Ring Illumination',
    category: 'Dental Care Details',
    image: '/images/gallery/operatory-lighting.jpg',
    caption: 'Color-calibrated overhead LED lighting engineered for accurate shade matching.',
  },
  {
    title: 'Architectural Clinic Corridor',
    category: 'Clinic Interiors',
    image: '/images/gallery/clinic-hallway.jpg',
    caption: 'Dark stone architectural hallway with warm ambient sconces leading to private suites.',
  },
];

export const APPOINTMENT_TIMES = [
  '08:30 AM',
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
];
