export type ConfirmStatus = "CONFIRMED" | "CONFIRM" | "TODO";

export interface SecondaryPhone {
  number: string;
  display: string;
  status: ConfirmStatus;
  note: string;
}

export interface AmenityItem {
  id: string;
  icon:
    | "snowflake"
    | "flame"
    | "indian-rupee"
    | "wifi"
    | "bus"
    | "bath"
    | "washing-machine"
    | "cctv";
  titleEn: string;
  titleKn: string;
  descEn: string;
  descKn: string;
  category: "comfort" | "safety" | "convenience";
  verified: boolean;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  ratingConfirmed: boolean;
  quote: string;
  tags: string[];
  source: "Google";
}

export interface GalleryPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  category: "exterior" | "rooms" | "common";
  isPlaceholder: boolean;
  status: ConfirmStatus;
  titleEn: string;
  titleKn: string;
  captionEn: string;
  captionKn: string;
  altEn: string;
  altKn: string;
}

export interface RoomTier {
  id: string;
  titleEn: string;
  titleKn: string;
  priceLabelEn: string;
  priceLabelKn: string;
  status: ConfirmStatus;
  highlightsEn: string[];
  highlightsKn: string[];
  noteEn: string;
  noteKn: string;
}

export interface FaqItem {
  id: string;
  category: "safety" | "rules" | "food" | "rent";
  status: ConfirmStatus;
  questionEn: string;
  questionKn: string;
  answerEn: string;
  answerKn: string;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://shrisarvaladiespg.vercel.app";

export const site = {
  name: "Shri Sarva Ladies PG",
  shortName: "Shri Sarva",
  googleListingName: "Shri Sarva Ladies PG",
  typeEn: "Women's PG & Girls' Hostel",
  typeKn: "ಮಹಿಳೆಯರ ಪಿಜಿ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿನಿಯರ ವಸತಿ ನಿಲಯ",
  audienceEn: "Women, college students, and working women (girls only)",
  audienceKn: "ವಿದ್ಯಾರ್ಥಿನಿಯರು ಮತ್ತು ಉದ್ಯೋಗಸ್ಥ ಮಹಿಳೆಯರಿಗೆ ಮಾತ್ರ",
  established: 2024,

  tagline: {
    en: "Safe, comfortable and affordable stay for women",
    kn: "ಸುರಕ್ಷಿತ, ಸುಖಕರ ಹಾಗೂ ಕೈಗೆಟುಕುವ ದರದಲ್ಲಿ ವಾಸ್ತವ್ಯ!",
  },

  heroHeadline: {
    en: "Safe, comfortable stay for women, opposite Tumkur University",
    kn: "ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು ಮಹಿಳೆಯರಿಗೆ ಸುರಕ್ಷಿತ ಹಾಗೂ ಸುಖಕರ ವಾಸ್ತವ್ಯ",
  },

  contact: {
    primaryPhoneRaw: "08460204891",
    primaryPhoneDisplay: "08460 204891",
    primaryTelHref: "tel:08460204891",
    // CONFIRM: Verify if 08460204891 is WhatsApp-enabled or replace with direct mobile number.
    whatsappNumberE164: "918460204891",
    whatsappNumberStatus: "CONFIRM" as ConfirmStatus,
    whatsappPrefill:
      "Hi, I'm interested in a room at Shri Sarva Ladies PG",
    secondaryNumbers: [
      {
        number: "8747870399",
        display: "87478 70399",
        status: "CONFIRM",
        note: "Partly legible on promo video thumbnail — confirm with owner",
      },
      {
        number: "9743267887",
        display: "97432 67887",
        status: "CONFIRM",
        note: "Partly legible on promo video thumbnail — confirm with owner",
      },
    ] as SecondaryPhone[],
    enquiryEmailStatus: "TODO" as ConfirmStatus,
  },

  address: {
    building: "2nd Floor, Hashtag Cafe building",
    buildingKn: "2ನೇ ಮಹಡಿ, ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್ ಕೆಫೆ ಕಟ್ಟಡ",
    landmarkEn: "Opposite Tumkur University",
    landmarkKn: "ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು",
    street: "3rd Cross, BH Road / S S Circle, Ashok Nagar",
    streetKn: "3ನೇ ಕ್ರಾಸ್, ಬಿ.ಎಚ್. ರೋಡ್ / ಎಸ್.ಎಸ್. ಸರ್ಕಲ್, ಅಶೋಕ ನಗರ",
    city: "Tumkur",
    cityKn: "ತುಮಕೂರು",
    state: "Karnataka",
    stateKn: "ಕರ್ನಾಟಕ",
    pincode: "572101 / 572102 (to confirm)",
    pincodeCandidates: ["572101", "572102"],
    pincodeStatus: "CONFIRM" as ConfirmStatus,
    plusCode: "84P9+87 Tumkur",
    formattedEn:
      "2nd Floor, Hashtag Cafe building, opposite Tumkur University, 3rd Cross, BH Road / S S Circle, Ashok Nagar, Tumkur, Karnataka",
    formattedKn:
      "2ನೇ ಮಹಡಿ, ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್ ಕೆಫೆ ಕಟ್ಟಡ, ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು, 3ನೇ ಕ್ರಾಸ್, ಬಿ.ಎಚ್. ರೋಡ್ / ಎಸ್.ಎಸ್. ಸರ್ಕಲ್, ಅಶೋಕ ನಗರ, ತುಮಕೂರು, ಕರ್ನಾಟಕ",
    mapsEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=77.1115%2C13.3305%2C77.1245%2C13.3415&layer=mapnik",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=84P9%2B87+Tumkur+Karnataka",
    geo: {
      latitude: null as number | null,
      longitude: null as number | null,
      status: "TODO" as ConfirmStatus,
    },
  },

  hours: {
    status: "CONFIRM" as ConfirmStatus,
    conflictNote:
      "Listed as Open 24 hrs on Justdial and closes 10 PM on Google. Confirm visiting hours and gate curfew separately.",
    displayEn: "Call to confirm visiting hours",
    displayKn: "ಭೇಟಿ ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸಲು ಕರೆ ಮಾಡಿ",
  },

  rent: {
    startingFrom: 6000,
    formattedStarting: "₹6,000",
    status: "CONFIRM" as ConfirmStatus,
    confirmNotesEn:
      "Starting rent is listed at ₹6,000/month. Call or message on WhatsApp to confirm room sharing options, security deposit, and whether meals are included.",
    confirmNotesKn:
      "ಆರಂಭಿಕ ಬಾಡಿಗೆ ತಿಂಗಳಿಗೆ ₹6,000 ಎಂದು ನಮೂದಿಸಲಾಗಿದೆ. ಶೇರಿಂಗ್ ವಿಧಗಳು, ಠೇವಣಿ ಮತ್ತು ಊಟದ ವಿವರಗಳನ್ನು ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
  },

  roomTiers: [
    {
      id: "starting-ac-pg",
      titleEn: "Women's PG room (AC available)",
      titleKn: "ಮಹಿಳೆಯರ ಪಿಜಿ ಕೊಠಡಿ (ಎಸಿ ಲಭ್ಯ)",
      priceLabelEn: "From ₹6,000 / month",
      priceLabelKn: "ತಿಂಗಳಿಗೆ ₹6,000 ರಿಂದ ಆರಂಭ",
      status: "CONFIRM",
      highlightsEn: [
        "AC rooms with attached bathrooms",
        "24-hour hot water and free Wi-Fi",
        "Free washing machine and 24×7 CCTV",
      ],
      highlightsKn: [
        "ಅಟ್ಯಾಚ್ಡ್ ಬಾತ್‌ರೂಮ್ ಸಹಿತ ಎಸಿ ಕೊಠಡಿಗಳು",
        "24 ಗಂಟೆ ಬಿಸಿ ನೀರು ಮತ್ತು ಉಚಿತ ವೈ-ಫೈ",
        "ಉಚಿತ ವಾಷಿಂಗ್ ಮಷಿನ್ ಮತ್ತು 24×7 ಸಿಸಿಟಿವಿ",
      ],
      noteEn: "Confirm sharing type and deposit on call",
      noteKn: "ಶೇರಿಂಗ್ ವಿಧ ಮತ್ತು ಠೇವಣಿ ವಿವರಕ್ಕೆ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿ",
    },
    {
      id: "sharing-options-todo",
      titleEn: "Single, double, or multi-sharing",
      titleKn: "ಸಿಂಗಲ್, ಡಬಲ್ ಅಥವಾ ಮಲ್ಟಿ-ಶೇರಿಂಗ್",
      priceLabelEn: "Tariff confirmed on enquiry",
      priceLabelKn: "ವಿಚಾರಣೆಯಲ್ಲಿ ದರ ಖಚಿತಪಡಿಸಲಾಗುವುದು",
      status: "TODO",
      highlightsEn: [
        "Bed-wise tariff: to be confirmed by owner",
        "Security deposit and notice period: to be confirmed",
        "Meal inclusion and timings: to be confirmed",
      ],
      highlightsKn: [
        "ಪ್ರತಿ ಹಾಸಿಗೆಯ ನಿಖರ ದರ: ಮಾಲೀಕರಿಂದ ದೃಢೀಕರಿಸಬೇಕಿದೆ",
        "ಭದ್ರತಾ ಠೇವಣಿ ಮತ್ತು ನೋಟಿಸ್ ಅವಧಿ: ದೃಢೀಕರಿಸಬೇಕಿದೆ",
        "ಊಟದ ಸೇರ್ಪಡೆ ಮತ್ತು ಸಮಯ: ದೃಢೀಕರಿಸಬೇಕಿದೆ",
      ],
      noteEn: "Call 08460 204891 for current bed availability",
      noteKn: "ಪ್ರಸ್ತುತ ಲಭ್ಯತೆಗಾಗಿ 08460 204891 ಗೆ ಕರೆ ಮಾಡಿ",
    },
  ] as RoomTier[],

  rating: {
    score: 4.9,
    googleReviews: 34,
    justdialRatings: 12,
    totalCount: 46,
    googleReviewsUrl:
      "https://www.google.com/maps/search/?api=1&query=Shri+Sarva+Ladies+PG+Tumkur",
    googleReviewsUrlStatus: "CONFIRM" as ConfirmStatus,
  },

  amenities: [
    {
      id: "ac-rooms",
      icon: "snowflake",
      titleEn: "AC rooms",
      titleKn: "ಎಸಿ ಕೊಠಡಿಗಳು",
      descEn: "Air-conditioned rooms verified on the PG poster and noted in resident reviews",
      descKn: "ಪೋಸ್ಟರ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸಿದ ಮತ್ತು ಅತಿಥಿಗಳಿಂದ ಮೆಚ್ಚುಗೆ ಪಡೆದ ಎಸಿ ಕೊಠಡಿಗಳು",
      category: "comfort",
      verified: true,
    },
    {
      id: "hot-water",
      icon: "flame",
      titleEn: "24-hour hot water",
      titleKn: "24 ಗಂಟೆ ಬಿಸಿ ನೀರು",
      descEn: "Round-the-clock hot water supply for early classes and work schedules",
      descKn: "ಬೆಳಗಿನ ತರಗತಿ ಮತ್ತು ಕೆಲಸದ ಸಮಯಕ್ಕೆ 24 ಗಂಟೆಯೂ ಬಿಸಿ ನೀರಿನ ಸೌಲಭ್ಯ",
      category: "comfort",
      verified: true,
    },
    {
      id: "attached-bath",
      icon: "bath",
      titleEn: "Attached bathrooms",
      titleKn: "ಅಟ್ಯಾಚ್ಡ್ ಬಾತ್‌ರೂಮ್",
      descEn: "Private attached bathrooms in rooms for daily hygiene and privacy",
      descKn: "ದೈನಂದಿನ ಸ್ವಚ್ಛತೆ ಮತ್ತು ಅನುಕೂಲಕ್ಕಾಗಿ ಕೊಠಡಿಗೆ ಹೊಂದಿಕೊಂಡ ಸ್ನಾನಗೃಹಗಳು",
      category: "comfort",
      verified: true,
    },
    {
      id: "cctv",
      icon: "cctv",
      titleEn: "24×7 CCTV security",
      titleKn: "24×7 ಸಿಸಿಟಿವಿ ಭದ್ರತೆ",
      descEn: "Continuous CCTV monitoring focused on women's safety and parent reassurance",
      descKn: "ಮಹಿಳೆಯರ ಸುರಕ್ಷತೆಗಾಗಿ ನಿರಂತರ ಸಿಸಿಟಿವಿ ಕಣ್ಗಾವಲು ವ್ಯವಸ್ಥೆ",
      category: "safety",
      verified: true,
    },
    {
      id: "wifi",
      icon: "wifi",
      titleEn: "Free Wi-Fi",
      titleKn: "ಉಚಿತ ವೈ-ಫೈ",
      descEn: "Complimentary internet access for coursework, classes, and remote work",
      descKn: "ಆನ್‌ಲೈನ್ ತರಗತಿ, ಅಧ್ಯಯನ ಮತ್ತು ಕೆಲಸಕ್ಕಾಗಿ ಉಚಿತ ವೈ-ಫೈ ಸೌಲಭ್ಯ",
      category: "convenience",
      verified: true,
    },
    {
      id: "washing-machine",
      icon: "washing-machine",
      titleEn: "Free washing machine",
      titleKn: "ಉಚಿತ ವಾಷಿಂಗ್ ಮಷಿನ್",
      descEn: "Shared washing machine included at no extra laundry charge",
      descKn: "ಹೆಚ್ಚುವರಿ ಶುಲ್ಕವಿಲ್ಲದೆ ಉಚಿತ ವಾಷಿಂಗ್ ಮಷಿನ್ ಬಳಕೆಯ ಸೌಲಭ್ಯ",
      category: "convenience",
      verified: true,
    },
    {
      id: "public-transport",
      icon: "bus",
      titleEn: "Close to public transport",
      titleKn: "ಸಾರ್ವಜನಿಕ ಸಾರಿಗೆಗೆ ಹತ್ತಿರ",
      descEn: "Situated on BH Road near S S Circle, directly opposite Tumkur University",
      descKn: "ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು, ಬಿ.ಎಚ್. ರೋಡ್ ಸಾರಿಗೆ ಮಾರ್ಗಗಳಿಗೆ ಹತ್ತಿರ",
      category: "convenience",
      verified: true,
    },
    {
      id: "affordable",
      icon: "indian-rupee",
      titleEn: "Affordable rates",
      titleKn: "ಕೈಗೆಟುಕುವ ದರ",
      descEn: "Monthly stay listed from ₹6,000/month with sharing details confirmed on call",
      descKn: "ತಿಂಗಳಿಗೆ ₹6,000 ರಿಂದ ಪ್ರಾರಂಭವಾಗುವ ಕೈಗೆಟುಕುವ ವಸತಿ ದರಗಳು",
      category: "comfort",
      verified: true,
    },
  ] as AmenityItem[],

  posterCroppedNote: {
    status: "TODO" as ConfirmStatus,
    en: "The last line of the owner's Kannada promo poster was cropped — management can confirm any additional amenity.",
    kn: "ಮಾಲೀಕರ ಕನ್ನಡ ಪ್ರಚಾರ ಪೋಸ್ಟರ್‌ನ ಕೊನೆಯ ಸಾಲು ಕತ್ತರಿಸಲ್ಪಟ್ಟಿದೆ — ಹೆಚ್ಚುವರಿ ಸೌಲಭ್ಯವನ್ನು ಮಾಲೀಕರು ದೃಢೀಕರಿಸಬೇಕು.",
  },

  food: {
    reviewHighlightEn:
      "Multiple Google reviewers specifically praise the food as tasty and satisfying, including outstation students from Bangalore.",
    reviewHighlightKn:
      "ಬೆಂಗಳೂರಿನಿಂದ ಬಂದ ವಿದ್ಯಾರ್ಥಿನಿಯರು ಸೇರಿದಂತೆ ಅನೇಕರು ಇಲ್ಲಿನ ಊಟ ರುಚಿಕರವಾಗಿದೆ ಎಂದು ಮೆಚ್ಚಿದ್ದಾರೆ.",
    menuStatus: "TODO" as ConfirmStatus,
    timingsStatus: "TODO" as ConfirmStatus,
    includedInRentStatus: "CONFIRM" as ConfirmStatus,
  },

  rules: {
    visitors: "To be confirmed",
    curfew: "To be confirmed",
    noticePeriod: "To be confirmed",
    depositRefund: "To be confirmed",
  },

  distances: {
    confirmed: [
      {
        placeEn: "Tumkur University",
        placeKn: "ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯ",
        distanceEn: "Directly opposite (across university road)",
        distanceKn: "ನೇರ ಎದುರು ಭಾಗದಲ್ಲಿ",
      },
    ],
    todoPlaces: [
      {
        placeEn: "Tumkur Bus Stand",
        placeKn: "ತುಮಕೂರು ಬಸ್ ನಿಲ್ದಾಣ",
        status: "To confirm" as const,
      },
      {
        placeEn: "Tumkur Railway Station",
        placeKn: "ತುಮಕೂರು ರೈಲ್ವೆ ನಿಲ್ದಾಣ",
        status: "To confirm" as const,
      },
      {
        placeEn: "Nearest Hospital",
        placeKn: "ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆ",
        status: "To confirm" as const,
      },
    ],
  },

  reviewThemes: [
    { id: "homely", labelEn: "Homely", labelKn: "ಮನೆಯಂತಹ ವಾತಾವರಣ" },
    { id: "clean", labelEn: "Clean", labelKn: "ಸ್ವಚ್ಛತೆ" },
    { id: "safe", labelEn: "Safe", labelKn: "ಸುರಕ್ಷಿತ" },
    { id: "tasty-food", labelEn: "Tasty food", labelKn: "ರುಚಿಕರ ಊಟ" },
    { id: "ac-rooms", labelEn: "AC rooms", labelKn: "ಎಸಿ ಕೊಠಡಿಗಳು" },
  ],

  reviews: [
    {
      id: "noor",
      author: "Noor S.",
      rating: 5,
      ratingConfirmed: false,
      quote:
        "The PG rooms are clean, spacious, and well-maintained with AC facilities. The environment is peaceful and comfortable. The management is supportive and responsive to any concerns. Security is good.",
      tags: ["AC rooms", "Clean", "Safe"],
      source: "Google",
    },
    {
      id: "sushma",
      author: "Sushma S.",
      rating: 5,
      ratingConfirmed: false,
      quote:
        "This ladies PG feels just like a second home. Such a safe, clean, and comfortable place for girls. The atmosphere here is very peaceful and homely.",
      tags: ["Homely", "Safe", "Clean"],
      source: "Google",
    },
    {
      id: "jayasree",
      author: "Jayasree M.",
      rating: 5,
      ratingConfirmed: false,
      quote:
        "The pg is really nice and especially the food. We have come from Bangalore and are staying in hostel in Tumkur and we are really satisfied with the food.",
      tags: ["Tasty food", "Homely"],
      source: "Google",
    },
    {
      id: "sowmya",
      author: "Sowmya N.",
      rating: 5,
      ratingConfirmed: false,
      quote:
        "The best pg for ladies, with good facilities all around Tumkur district.",
      tags: ["Safe", "Clean"],
      source: "Google",
    },
    {
      id: "harini",
      author: "Harini R.",
      rating: 5,
      ratingConfirmed: false,
      quote: "Nice well infrastructure pg and also good food.",
      tags: ["Tasty food", "Clean"],
      source: "Google",
    },
    {
      id: "kiran",
      author: "Kiran T.",
      rating: 5,
      ratingConfirmed: false,
      quote:
        "My sister was there previously, she said it is a very standard pg for ladies and food is very tasty.",
      tags: ["Tasty food", "Safe"],
      source: "Google",
    },
  ] as ReviewItem[],

  gallery: [
    {
      id: "exterior-facade",
      src: "/images/exterior-facade.webp",
      width: 1200,
      height: 800,
      category: "exterior",
      isPlaceholder: true,
      status: "TODO",
      titleEn: "Building exterior (2nd floor above Hashtag Cafe)",
      titleKn: "ಕಟ್ಟಡದ ಹೊರನೋಟ (ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್ ಕೆಫೆಯ 2ನೇ ಮಹಡಿ)",
      captionEn:
        "Architectural guide showing terracotta wood-look panels and blue glass. Real exterior photo to be added by owner.",
      captionKn:
        "ಟೆರಾಕೋಟಾ ಫಲಕಗಳು ಮತ್ತು ನೀಲಿ ಗಾಜಿನ ಕಟ್ಟಡದ ಮಾದರಿ ಚಿತ್ರ. ಮಾಲೀಕರ ನಿಜವಾದ ಫೋಟೋ ಸೇರಿಸಬೇಕಿದೆ.",
      altEn:
        "Architectural illustration of Shri Sarva Ladies PG building exterior with terracotta panels and blue glass above Hashtag Cafe",
      altKn:
        "ಶ್ರೀ ಸರ್ವ ಲೇಡೀಸ್ ಪಿಜಿ ಕಟ್ಟಡದ ಹೊರನೋಟದ ಮಾದರಿ ಚಿತ್ರ",
    },
    {
      id: "exterior-entrance",
      src: "/images/entrance-landmark.webp",
      width: 1200,
      height: 800,
      category: "exterior",
      isPlaceholder: true,
      status: "TODO",
      titleEn: "University Road access (3rd Cross, BH Road)",
      titleKn: "ವಿಶ್ವವಿದ್ಯಾಲಯ ರಸ್ತೆ ಪ್ರವೇಶ (3ನೇ ಕ್ರಾಸ್, ಬಿ.ಎಚ್. ರೋಡ್)",
      captionEn:
        "Situated directly across the road from Tumkur University near S S Circle. Street-level photo pending.",
      captionKn:
        "ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು, ಎಸ್.ಎಸ್. ಸರ್ಕಲ್ ಹತ್ತಿರ. ನಿಜವಾದ ರಸ್ತೆ ನೋಟದ ಫೋಟೋ ಸೇರಿಸಬೇಕಿದೆ.",
      altEn:
        "Location diagram showing Shri Sarva Ladies PG directly opposite Tumkur University on BH Road",
      altKn:
        "ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರಿನ ಸ್ಥಳದ ಮಾದರಿ ಚಿತ್ರ",
    },
    {
      id: "room-ac-todo",
      src: "/images/room-ac-guide.webp",
      width: 1200,
      height: 800,
      category: "rooms",
      isPlaceholder: true,
      status: "TODO",
      titleEn: "AC ladies bedroom (photo pending)",
      titleKn: "ಎಸಿ ಕೊಠಡಿ (ಫೋಟೋ ಸೇರಿಸಬೇಕಿದೆ)",
      captionEn:
        "Real room photos will be uploaded by the owner. We intentionally avoid using stock room photos.",
      captionKn:
        "ಮಾಲೀಕರಿಂದ ನಿಜವಾದ ಕೊಠಡಿ ಫೋಟೋಗಳು ಬರಬೇಕಿದೆ. ನಾವು ಸ್ಟಾಕ್ ಫೋಟೋಗಳನ್ನು ಬಳಸುತ್ತಿಲ್ಲ.",
      altEn:
        "Architectural illustration for AC bedroom slot awaiting real owner photograph",
      altKn:
        "ಶ್ರೀ ಸರ್ವ ಲೇಡೀಸ್ ಪಿಜಿ ಎಸಿ ಕೊಠಡಿಯ ಮಾದರಿ ಚಿತ್ರ",
    },
    {
      id: "bathroom-todo",
      src: "/images/attached-bathroom-guide.webp",
      width: 1200,
      height: 800,
      category: "rooms",
      isPlaceholder: true,
      status: "TODO",
      titleEn: "Attached bathroom and 24-hr hot water (photo pending)",
      titleKn: "ಅಟ್ಯಾಚ್ಡ್ ಬಾತ್‌ರೂಮ್ ಮತ್ತು ಬಿಸಿ ನೀರು (ಫೋಟೋ ಬಾಕಿ)",
      captionEn:
        "Verified facility from the PG promo poster. Real interior photograph pending from owner.",
      captionKn:
        "ಪ್ರಚಾರ ಪೋಸ್ಟರ್‌ನಲ್ಲಿ ದೃಢೀಕೃತ ಸೌಲಭ್ಯ. ನಿಜವಾದ ಫೋಟೋ ಮಾಲೀಕರಿಂದ ಬರಬೇಕಿದೆ.",
      altEn:
        "Architectural illustration for attached bathroom and hot water slot awaiting real owner photograph",
      altKn:
        "ಅಟ್ಯಾಚ್ಡ್ ಬಾತ್‌ರೂಮ್ ಮಾದರಿ ಚಿತ್ರ",
    },
    {
      id: "dining-utility-todo",
      src: "/images/common-utility-guide.webp",
      width: 1200,
      height: 800,
      category: "common",
      isPlaceholder: true,
      status: "TODO",
      titleEn: "Dining and washing machine area (photo pending)",
      titleKn: "ಊಟದ ಸ್ಥಳ ಮತ್ತು ವಾಷಿಂಗ್ ಮಷಿನ್ (ಫೋಟೋ ಬಾಕಿ)",
      captionEn:
        "Free washing machine verified; food praised by guests. Real photograph pending from owner.",
      captionKn:
        "ಉಚಿತ ವಾಷಿಂಗ್ ಮಷಿನ್ ಮತ್ತು ಉತ್ತಮ ಊಟ. ನಿಜವಾದ ಫೋಟೋ ಮಾಲೀಕರಿಂದ ಬರಬೇಕಿದೆ.",
      altEn:
        "Architectural illustration for dining and washing machine area awaiting real owner photograph",
      altKn:
        "ಊಟ ಮತ್ತು ವಾಷಿಂಗ್ ಮಷಿನ್ ಪ್ರದೇಶದ ಮಾದರಿ ಚಿತ್ರ",
    },
  ] as GalleryPhoto[],

  faqs: [
    {
      id: "safety-security",
      category: "safety",
      status: "CONFIRMED",
      questionEn: "What safety measures are in place for women and students?",
      questionKn: "ಮಹಿಳೆಯರು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ ಯಾವ ಸುರಕ್ಷತಾ ಕ್ರಮಗಳಿವೆ?",
      answerEn:
        "Shri Sarva is exclusively for women and students, with 24×7 CCTV monitoring. Google reviewers also note supportive management and good security. Call 08460 204891 to confirm warden presence and gate entry procedures.",
      answerKn:
        "ಶ್ರೀ ಸರ್ವ ಮಹಿಳೆಯರಿಗೆ ಮಾತ್ರ ಮೀಸಲಾದ ಪಿಜಿ ಆಗಿದ್ದು 24×7 ಸಿಸಿಟಿವಿ ಭದ್ರತೆಯನ್ನು ಹೊಂದಿದೆ. ವಾರ್ಡನ್ ಹಾಗೂ ಪ್ರವೇಶ ನಿಯಮಗಳ ವಿವರಕ್ಕೆ 08460 204891 ಗೆ ಕರೆ ಮಾಡಿ.",
    },
    {
      id: "visiting-hours",
      category: "rules",
      status: "CONFIRM",
      questionEn: "What are the visiting hours and gate timings?",
      questionKn: "ಭೇಟಿ ಸಮಯ ಮತ್ತು ರಾತ್ರಿ ಪ್ರವೇಶ ಸಮಯ ಎಷ್ಟು?",
      answerEn:
        "Visiting and closing hours need confirmation because online listings conflict (listed as Open 24 hrs on Justdial and closes 10 PM on Google). Curfew and visitor rules are to be confirmed on call at 08460 204891.",
      answerKn:
        "ಭೇಟಿ ಸಮಯವನ್ನು ದೃಢೀಕರಿಸಬೇಕಿದೆ (ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ವಿಭಿನ್ನ ಸಮಯ ತೋರಿಸಲಾಗಿದೆ). ಕರ್ಫ್ಯೂ ಮತ್ತು ಸಂದರ್ಶಕರ ನಿಯಮಗಳಿಗಾಗಿ 08460 204891 ಗೆ ಕರೆ ಮಾಡಿ.",
    },
    {
      id: "food-meals",
      category: "food",
      status: "TODO",
      questionEn: "Is food provided, and what are the menu and meal timings?",
      questionKn: "ಊಟದ ಸೌಲಭ್ಯ ಇದೆಯೇ? ಮೆನು ಮತ್ತು ಸಮಯ ಏನು?",
      answerEn:
        "Multiple Google reviewers praise the food as tasty and satisfying. The daily menu, meal timings, and whether meals are included in the ₹6,000/month starting rent should be confirmed directly with management.",
      answerKn:
        "ಹಲವು ಅತಿಥಿಗಳು ಇಲ್ಲಿನ ಊಟ ತುಂಬಾ ರುಚಿಕರವಾಗಿದೆ ಎಂದು ತಿಳಿಸಿದ್ದಾರೆ. ಮೆನು, ಸಮಯ ಮತ್ತು ₹6,000 ಬಾಡಿಗೆಯಲ್ಲಿ ಊಟ ಸೇರಿದೆಯೇ ಎಂಬುದನ್ನು ಮಾಲೀಕರೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
    },
    {
      id: "rent-deposit",
      category: "rent",
      status: "CONFIRM",
      questionEn: "What is the monthly rent, sharing options, and security deposit?",
      questionKn: "ತಿಂಗಳ ಬಾಡಿಗೆ, ಶೇರಿಂಗ್ ವಿಧಗಳು ಮತ್ತು ಭದ್ರತಾ ಠೇವಣಿ ಎಷ್ಟು?",
      answerEn:
        "Starting rent is listed from ₹6,000/month. Exact sharing options (single, 2-sharing, 3-sharing), AC vs non-AC tariffs, and security deposit terms are confirmed on call or WhatsApp at 08460 204891.",
      answerKn:
        "ಆರಂಭಿಕ ಬಾಡಿಗೆ ತಿಂಗಳಿಗೆ ₹6,000 ರಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ. ಶೇರಿಂಗ್ ಆಯ್ಕೆಗಳು, ಎಸಿ ದರ ಮತ್ತು ಠೇವಣಿ ವಿವರಗಳನ್ನು ತಿಳಿಯಲು 08460 204891 ಗೆ ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ.",
    },
    {
      id: "notice-period",
      category: "rules",
      status: "TODO",
      questionEn: "What is the notice period and deposit refund policy?",
      questionKn: "ನೋಟಿಸ್ ಅವಧಿ ಮತ್ತು ಠೇವಣಿ ಮರುಪಾವತಿ ನಿಯಮ ಏನು?",
      answerEn:
        "Notice period and deposit refund terms are not published yet and should be confirmed directly with the PG owner during your enquiry or visit.",
      answerKn:
        "ನೋಟಿಸ್ ಅವಧಿ ಮತ್ತು ಠೇವಣಿ ಮರುಪಾವತಿ ನಿಯಮಗಳನ್ನು ಭೇಟಿ ಅಥವಾ ವಿಚಾರಣೆಯ ಸಮಯದಲ್ಲಿ ಮಾಲೀಕರೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
    },
  ] as FaqItem[],

  seo: {
    keywords: [
      "ladies PG in Tumkur",
      "girls hostel near Tumkur University",
      "women's PG BH Road Tumkur",
      "Shri Sarva Ladies PG",
      "ladies hostel Ashok Nagar Tumkur",
      "AC ladies PG Tumkur",
    ],
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || site.contact.whatsappPrefill);
  return `https://wa.me/${site.contact.whatsappNumberE164}?text=${text}`;
}
