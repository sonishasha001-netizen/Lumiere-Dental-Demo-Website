<?php
declare(strict_types=1);

/**
 * Lumière Dental — Central Configuration
 * Replace demo clinic details and database credentials below before deploying to production.
 */

if (session_status() === PHP_SESSION_NONE) {
    ini_set('session.use_strict_mode', '1');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'httponly' => true,
        'samesite' => 'Lax',
        'secure' => (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off'),
    ]);
    session_start();
}

// --- Database Credentials (Configure for Hostinger / MySQL) ---
define('DB_HOST', getenv('DB_HOST') ?: 'localhost');
define('DB_PORT', getenv('DB_PORT') ?: '3306');
define('DB_NAME', getenv('DB_NAME') ?: 'lumiere_dental');
define('DB_USER', getenv('DB_USER') ?: 'root');
define('DB_PASS', getenv('DB_PASS') ?: '');

// --- Demo Clinic Brand & Contact Information (Easily Replaceable) ---
define('BRAND_NAME', 'Lumière Dental');
define('BRAND_TAGLINE', 'Precision Dentistry. Beautifully Delivered.');
define('HERO_HEADLINE', 'Smiles crafted with precision');
define('HERO_DESCRIPTION', 'Thoughtful dental care, modern techniques and personalized attention to help you feel confident in every smile.');

define('CLINIC_ADDRESS', '418 Sterling Avenue, New Delhi, India.');
define('CLINIC_PHONE', '+91 98765 43210');
define('CLINIC_PHONE_TEL', '+919876543210');
define('CLINIC_EMAIL', 'hello@lumieredental-demo.com');
define('WHATSAPP_NUMBER', '919876543210');
define('WHATSAPP_MESSAGE', 'Hello Lumière Dental, I would like to enquire about a dental consultation.');

define('WORKING_HOURS', [
    ['day' => 'Monday – Friday', 'hours' => '8:00 AM – 7:00 PM'],
    ['day' => 'Saturday', 'hours' => '9:00 AM – 5:00 PM'],
    ['day' => 'Sunday', 'hours' => 'By Appointment'],
]);

// --- Treatments Data (8 Core Treatments) ---
define('TREATMENTS_DATA', [
    [
        'slug' => 'whitening',
        'name' => 'Teeth Whitening',
        'image' => 'assets/images/treatments/whitening.jpg',
        'teaser' => 'Calibrated LED brightening for natural enamel radiance.',
        'summary' => 'In-clinic enamel brightening calibrated to lift deep surface discoloration while protecting tooth sensitivity.',
        'details' => 'Guided shade mapping with desensitizing mineral conditioning for naturally luminous results.',
    ],
    [
        'slug' => 'veneers',
        'name' => 'Veneers',
        'image' => 'assets/images/treatments/veneers.jpg',
        'teaser' => 'Ultra-thin layered porcelain for balanced smile symmetry.',
        'summary' => 'Ultra-thin hand-layered porcelain shells crafted for balanced symmetry, translucency, and natural contours.',
        'details' => 'Conservative enamel preparation paired with bespoke shade and facial proportion planning.',
    ],
    [
        'slug' => 'implants',
        'name' => 'Dental Implants',
        'image' => 'assets/images/treatments/implants.jpg',
        'teaser' => 'Titanium root replacements engineered for lasting strength.',
        'summary' => 'Biocompatible titanium root replacements designed to restore natural chewing strength and bone stability.',
        'details' => '3D digital planning for precise placement and custom-matched ceramic crown integration.',
    ],
    [
        'slug' => 'aligners',
        'name' => 'Clear Aligners',
        'image' => 'assets/images/treatments/aligners.jpg',
        'teaser' => 'Discreet custom trays mapped via 3D intraoral scanning.',
        'summary' => 'Discreet, removable clear orthodontic trays engineered to guide teeth into harmonious alignment.',
        'details' => 'Digital intraoral scanning replaces messy impressions with predictable staged movement.',
    ],
    [
        'slug' => 'crowns',
        'name' => 'Dental Crowns',
        'image' => 'assets/images/treatments/crowns.jpg',
        'teaser' => 'Monolithic ceramic restorations matched to natural luster.',
        'summary' => 'High-strength monolithic zirconia and porcelain restorations that protect weakened teeth seamlessly.',
        'details' => 'Precision marginal fit engineered to match neighboring enamel luster and natural bite forces.',
    ],
    [
        'slug' => 'checkup',
        'name' => 'Dental Check-up',
        'image' => 'assets/images/treatments/checkup.jpg',
        'teaser' => 'Comprehensive digital diagnostics and gentle preventive care.',
        'summary' => 'Comprehensive oral examinations, low-dose digital imaging, and gentle ultrasonic hygiene care.',
        'details' => 'Thorough preventive diagnostics focused on early detection and calm, unhurried visits.',
    ],
    [
        'slug' => 'gum-care',
        'name' => 'Gum Care',
        'image' => 'assets/images/treatments/gum-care.jpg',
        'teaser' => 'Targeted periodontal care for healthy tissue foundation.',
        'summary' => 'Targeted periodontal therapy to restore healthy gingival attachment and calm tissue inflammation.',
        'details' => 'Micro-ultrasonic cleaning and soft-tissue conditioning tailored for long-term foundation health.',
    ],
    [
        'slug' => 'kids-dentistry',
        'name' => 'Kids Dentistry',
        'image' => 'assets/images/treatments/kids-dentistry.jpg',
        'teaser' => 'Calm, gentle visits tailored around growing smiles.',
        'summary' => 'Gentle, reassuring dental care designed around young patients to build lifelong healthy habits.',
        'details' => 'Preventive sealants, growth monitoring, and calm chairside guidance at your child’s pace.',
    ],
]);

// --- Demo Dentist Profile (Fictional Demonstration Content) ---
define('DOCTOR_DATA', [
    'name' => 'Dr. Aarav Sharma',
    'role' => 'Chief Dental Surgeon',
    'experience' => '12+ Years of Experience',
    'image' => 'assets/images/doctors/dr-aarav-sharma.jpg',
    'bio' => 'Dr. Aarav Sharma is a dedicated dental professional who believes in combining modern dental techniques with personalized patient care. His approach focuses on comfortable treatments, thoughtful diagnosis and creating healthy, confident smiles.',
    'focus' => [
        'General Dentistry',
        'Cosmetic Dentistry',
        'Smile Makeovers',
        'Dental Implants',
        'Preventive Dental Care',
    ],
]);

// --- Gallery Items (9 Distinct High-Resolution Photographs) ---
define('GALLERY_DATA', [
    [
        'title' => 'Primary Operatory Suite',
        'category' => 'Clinic Interiors',
        'image' => 'assets/images/gallery/clinic-suite.jpg',
        'caption' => 'Monolithic charcoal cabinetry, ergonomic seating, and shadowless surgical illumination.',
    ],
    [
        'title' => 'Precision Clinical Care',
        'category' => 'Dental Environments',
        'image' => 'assets/images/hero/hero-dentist.jpg',
        'caption' => 'High-magnification loupes and calm chairside workflows during restorative care.',
    ],
    [
        'title' => 'Private Reception Lounge',
        'category' => 'Clinic Interiors',
        'image' => 'assets/images/gallery/lounge-reception.jpg',
        'caption' => 'Quiet architectural reception space finished in fluted walnut paneling and dark marble.',
    ],
    [
        'title' => '3D CBCT Imaging Bay',
        'category' => 'Dental Equipment',
        'image' => 'assets/images/gallery/cbct-imaging.jpg',
        'caption' => 'Low-dose volumetric imaging used for precision implant and diagnostic planning.',
    ],
    [
        'title' => 'Class-B Sterilization Suite',
        'category' => 'Dental Equipment',
        'image' => 'assets/images/gallery/sterilization-bay.jpg',
        'caption' => 'Dedicated vacuum autoclave workflow and sealed stainless instrument cassettes.',
    ],
    [
        'title' => 'Digital CAD/CAM Studio',
        'category' => 'Cosmetic Dentistry',
        'image' => 'assets/images/gallery/cadcam-studio.jpg',
        'caption' => 'Chairside ceramic milling unit crafting custom monolithic crowns and restorations.',
    ],
    [
        'title' => 'Digital Smile Consultation',
        'category' => 'Clinic Interiors',
        'image' => 'assets/images/gallery/consult-suite.jpg',
        'caption' => 'Private consultation lounge for reviewing digital smile plans in complete comfort.',
    ],
    [
        'title' => 'Surgical Ring Illumination',
        'category' => 'Dental Care Details',
        'image' => 'assets/images/gallery/operatory-lighting.jpg',
        'caption' => 'Color-calibrated overhead LED lighting engineered for accurate shade matching.',
    ],
    [
        'title' => 'Architectural Clinic Corridor',
        'category' => 'Clinic Interiors',
        'image' => 'assets/images/gallery/clinic-hallway.jpg',
        'caption' => 'Dark stone architectural hallway with warm ambient sconces leading to private suites.',
    ],
]);
