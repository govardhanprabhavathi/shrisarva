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
  name: "Shri Sarva Boys & Girls PG",
  shortName: "Shri Sarva",
  googleListingName: "Shri Sarva Boys & Girls PG",
  typeEn: "Boys & Girls PG & Hostel",
  typeKn: "ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರ ಪಿಜಿ ಮತ್ತು ವಸತಿ ನಿಲಯ",
  audienceEn: "Students and working professionals (Boys & Girls)",
  audienceKn: "ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಉದ್ಯೋಗಸ್ಥರಿಗೆ (ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರು)",
  established: 2024,

  tagline: {
    en: "Safe, comfortable and affordable stay for boys & girls",
    kn: "ಸುರಕ್ಷಿತ, ಸುಖಕರ ಹಾಗೂ ಕೈಗೆಟುಕುವ ದರದಲ್ಲಿ ವಾಸ್ತವ್ಯ!",
  },

  heroHeadline: {
    en: "Safe, comfortable stay for boys & girls, opposite Tumkur University",
    kn: "ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರಿಗೆ ಸುರಕ್ಷಿತ ಹಾಗೂ ಸುಖಕರ ವಾಸ್ತವ್ಯ",
  },

  contact: {
    primaryPhoneRaw: "08460204891",
    primaryPhoneDisplay: "08460 204891",
    primaryTelHref: "tel:08460204891",
    whatsappNumberE164: "918460204891",
    whatsappNumberStatus: "CONFIRM" as ConfirmStatus,
    whatsappPrefill:
      "Hi, I'm interested in a room at Shri Sarva Boys & Girls PG",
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
    street: "Siddaganga Badavane, 3rd Cross, BH Road / S S Circle",
    streetKn: "ಸಿದ್ದಗಂಗಾ ಬಡಾವಣೆ, 3ನೇ ಕ್ರಾಸ್, ಬಿ.ಎಚ್. ರೋಡ್ / ಎಸ್.ಎಸ್. ಸರ್ಕಲ್",
    city: "Tumakuru",
    cityKn: "ತುಮಕೂರು",
    state: "Karnataka",
    stateKn: "ಕರ್ನಾಟಕ",
    pincode: "572101 / 572102 (to confirm)",
    pincodeCandidates: ["572101", "572102"],
    pincodeStatus: "CONFIRM" as ConfirmStatus,
    plusCode: "84P9+87 Tumkur",
    formattedEn:
      "2nd Floor, Hashtag Cafe building, opposite Tumkur University, Siddaganga Badavane, 3rd Cross, BH Road / S S Circle, Tumakuru, Karnataka",
    formattedKn:
      "2ನೇ ಮಹಡಿ, ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್ ಕೆಫೆ ಕಟ್ಟಡ, ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು, ಸಿದ್ದಗಂಗಾ ಬಡಾವಣೆ, 3ನೇ ಕ್ರಾಸ್, ಬಿ.ಎಚ್. ರೋಡ್ / ಎಸ್.ಎಸ್. ಸರ್ಕಲ್, ತುಮಕೂರು, ಕರ್ನಾಟಕ",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s13.3357579,77.1181913!6i17!3m1!1sen!5m1!1sen",
    directionsUrl: "https://maps.app.goo.gl/G5FcvbEZGe3HUyxC9",
    geo: {
      latitude: 13.3357579 as number | null,
      longitude: 77.1181913 as number | null,
      status: "CONFIRMED" as ConfirmStatus,
    },
  },

  hours: {
    status: "CONFIRMED" as ConfirmStatus,
    gateClosingTime: "10:00 PM",
    twentyFourHourEntry: false,
    displayEn: "Gate entry until 10:00 PM (no 24-hour entry)",
    displayKn: "ರಾತ್ರಿ 10:00 ಗಂಟೆಯವರೆಗೆ ಮಾತ್ರ ಪ್ರವೇಶ (24 ಗಂಟೆ ಪ್ರವೇಶ ಲಭ್ಯವಿಲ್ಲ)",
    visitingNoteEn:
      "PG gate entry is allowed until 10:00 PM. 24-hour entry is not available. Call to confirm daytime visiting hours.",
    visitingNoteKn:
      "ಪಿಜಿ ಗೇಟ್ ಪ್ರವೇಶ ರಾತ್ರಿ 10:00 ಗಂಟೆಯವರೆಗೆ ಮಾತ್ರ ಲಭ್ಯವಿದೆ (24 ಗಂಟೆ ಪ್ರವೇಶವಿಲ್ಲ). ಹಗಲಿನ ಭೇಟಿ ಸಮಯಕ್ಕೆ ಕರೆ ಮಾಡಿ.",
  },

  rent: {
    startingFrom: 5000,
    formattedStarting: "₹5,000",
    depositAmount: 2000,
    formattedDeposit: "₹2,000",
    status: "CONFIRMED" as ConfirmStatus,
    confirmNotesEn:
      "Monthly rent varies by room & AC preference: Triple sharing ₹5,000–₹8,000, Double sharing ₹6,000–₹10,000, Single sharing ₹9,000–₹12,000. Security deposit is ₹2,000. Food/mess facility is available.",
    confirmNotesKn:
      "ತಿಂಗಳ ಬಾಡಿಗೆ ಕೊಠಡಿ ಮತ್ತು ಎಸಿ ಆಯ್ಕೆಗೆ ಅನುಗುಣವಾಗಿ: ತ್ರಿಬಲ್ ಶೇರಿಂಗ್ ₹5,000–₹8,000, ಡಬಲ್ ಶೇರಿಂಗ್ ₹6,000–₹10,000, ಸಿಂಗಲ್ ಶೇರಿಂಗ್ ₹9,000–₹12,000. ಭದ್ರತಾ ಠೇವಣಿ ₹2,000. ಊಟ/ಮೆಸ್ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ.",
  },

  roomTiers: [
    {
      id: "triple-sharing",
      titleEn: "Triple sharing",
      titleKn: "ತ್ರಿಬಲ್ ಶೇರಿಂಗ್",
      priceLabelEn: "₹5,000 – ₹8,000 / month",
      priceLabelKn: "ತಿಂಗಳಿಗೆ ₹5,000 – ₹8,000",
      status: "CONFIRMED",
      highlightsEn: [
        "Attached bathroom & 24-hour hot water",
        "Food / mess facility available",
        "Free Wi-Fi, washing machine & 24×7 CCTV",
      ],
      highlightsKn: [
        "ಅಟ್ಯಾಚ್ಡ್ ಬಾತ್‌ರೂಮ್ ಮತ್ತು 24 ಗಂಟೆ ಬಿಸಿ ನೀರು",
        "ಊಟ / ಮೆಸ್ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ",
        "ಉಚಿತ ವೈ-ಫೈ, ವಾಷಿಂಗ್ ಮಷಿನ್ ಮತ್ತು 24×7 ಸಿಸಿಟಿವಿ",
      ],
      noteEn: "Security deposit: ₹2,000",
      noteKn: "ಭದ್ರತಾ ಠೇವಣಿ: ₹2,000",
    },
    {
      id: "double-sharing",
      titleEn: "Double sharing",
      titleKn: "ಡಬಲ್ ಶೇರಿಂಗ್",
      priceLabelEn: "₹6,000 – ₹10,000 / month",
      priceLabelKn: "ತಿಂಗಳಿಗೆ ₹6,000 – ₹10,000",
      status: "CONFIRMED",
      highlightsEn: [
        "AC & non-AC options (confirm availability)",
        "Attached bathroom & 24-hour hot water",
        "Food / mess facility available",
      ],
      highlightsKn: [
        "ಎಸಿ ಮತ್ತು ನಾನ್-ಎಸಿ ಆಯ್ಕೆಗಳು (ಲಭ್ಯತೆ ಖಚಿತಪಡಿಸಿ)",
        "ಅಟ್ಯಾಚ್ಡ್ ಬಾತ್‌ರೂಮ್ ಮತ್ತು 24 ಗಂಟೆ ಬಿಸಿ ನೀರು",
        "ಊಟ / ಮೆಸ್ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ",
      ],
      noteEn: "Security deposit: ₹2,000",
      noteKn: "ಭದ್ರತಾ ಠೇವಣಿ: ₹2,000",
    },
    {
      id: "single-sharing",
      titleEn: "Single sharing",
      titleKn: "ಸಿಂಗಲ್ ಶೇರಿಂಗ್",
      priceLabelEn: "₹9,000 – ₹12,000 / month",
      priceLabelKn: "ತಿಂಗಳಿಗೆ ₹9,000 – ₹12,000",
      status: "CONFIRMED",
      highlightsEn: [
        "Private room with attached bathroom",
        "AC option, 24-hr hot water & free Wi-Fi",
        "Food / mess facility available",
      ],
      highlightsKn: [
        "ಅಟ್ಯಾಚ್ಡ್ ಬಾತ್‌ರೂಮ್ ಸಹಿತ ಪ್ರತ್ಯೇಕ ಕೊಠಡಿ",
        "ಎಸಿ ಆಯ್ಕೆ, 24 ಗಂಟೆ ಬಿಸಿ ನೀರು ಮತ್ತು ಉಚಿತ ವೈ-ಫೈ",
        "ಊಟ / ಮೆಸ್ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ",
      ],
      noteEn: "Security deposit: ₹2,000",
      noteKn: "ಭದ್ರತಾ ಠೇವಣಿ: ₹2,000",
    },
  ] as RoomTier[],

  rating: {
    score: 4.9,
    googleReviews: 34,
    justdialRatings: 12,
    totalCount: 46,
    googleReviewsUrl: "https://maps.app.goo.gl/G5FcvbEZGe3HUyxC9",
    googleReviewsUrlStatus: "CONFIRMED" as ConfirmStatus,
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
      descEn: "Continuous CCTV monitoring and 10:00 PM gate closing for resident safety",
      descKn: "ನಿವಾಸಿಗಳ ಸುರಕ್ಷತೆಗಾಗಿ ನಿರಂತರ ಸಿಸಿಟಿವಿ ಕಣ್ಗಾವಲು ಮತ್ತು ರಾತ್ರಿ 10:00 ಗೇಟ್ ನಿಯಮ",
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
      descEn: "Situated in Siddaganga Badavane on BH Road, directly opposite Tumkur University",
      descKn: "ಸಿದ್ದಗಂಗಾ ಬಡಾವಣೆ, ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು, ಬಿ.ಎಚ್. ರೋಡ್ ಸಾರಿಗೆ ಮಾರ್ಗಗಳಿಗೆ ಹತ್ತಿರ",
      category: "convenience",
      verified: true,
    },
    {
      id: "affordable",
      icon: "indian-rupee",
      titleEn: "Affordable rates",
      titleKn: "ಕೈಗೆಟುಕುವ ದರ",
      descEn: "Monthly stay from ₹5,000/month (triple sharing) with ₹2,000 deposit",
      descKn: "ತಿಂಗಳಿಗೆ ₹5,000 ರಿಂದ ಪ್ರಾರಂಭ (ತ್ರಿಬಲ್ ಶೇರಿಂಗ್) ಮತ್ತು ₹2,000 ಠೇವಣಿ",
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
    available: true,
    reviewHighlightEn:
      "Yes, food and mess facility is available. Multiple Google reviewers praise the food as tasty and satisfying; the weekly menu can be shared separately on enquiry.",
    reviewHighlightKn:
      "ಹೌದು, ಊಟ ಮತ್ತು ಮೆಸ್ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ. ಹಲವು Google ವಿಮರ್ಶಕರು ಊಟ ರುಚಿಕರವಾಗಿದೆ ಎಂದು ಮೆಚ್ಚಿದ್ದಾರೆ; ವಾರದ ಮೆನುವನ್ನು ವಿಚಾರಣೆಯಲ್ಲಿ ಪ್ರತ್ಯೇಕವಾಗಿ ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ.",
    menuStatus: "TODO" as ConfirmStatus,
    timingsStatus: "TODO" as ConfirmStatus,
    includedInRentStatus: "CONFIRM" as ConfirmStatus,
  },

  rules: {
    curfewEn: "10:00 PM gate closing (no 24-hr entry)",
    curfewKn: "ರಾತ್ರಿ 10:00 ಗಂಟೆಗೆ ಗೇಟ್ ಮುಚ್ಚಲಾಗುತ್ತದೆ (24 ಗಂಟೆ ಪ್ರವೇಶವಿಲ್ಲ)",
    visitorsEn: "As per PG management guidelines",
    visitorsKn: "ಪಿಜಿ ಆಡಳಿತ ಮಂಡಳಿಯ ನಿಯಮಗಳ ಪ್ರಕಾರ",
    noticePeriodEn: "As per PG management guidelines",
    noticePeriodKn: "ಪಿಜಿ ಆಡಳಿತ ಮಂಡಳಿಯ ನಿಯಮಗಳ ಪ್ರಕಾರ",
    depositEn: "₹2,000 security deposit",
    depositKn: "₹2,000 ಭದ್ರತಾ ಠೇವಣಿ",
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
      id: "building-exterior",
      src: "/images/buildingexterior.jpeg",
      width: 900,
      height: 1600,
      category: "exterior",
      isPlaceholder: false,
      status: "CONFIRMED",
      titleEn: "Building exterior and entrance",
      titleKn: "ಕಟ್ಟಡದ ಹೊರನೋಟ ಮತ್ತು ಪ್ರವೇಶ ದ್ವಾರ",
      captionEn:
        "Terracotta wood-look panels and glass facade opposite Tumkur University in Siddaganga Badavane.",
      captionKn:
        "ಸಿದ್ದಗಂಗಾ ಬಡಾವಣೆಯಲ್ಲಿ ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರಿನ ಕಟ್ಟಡ ಮತ್ತು ಪ್ರವೇಶ ದ್ವಾರ.",
      altEn:
        "Shri Sarva Boys & Girls PG building exterior with terracotta panels, glass facade, and main entrance",
      altKn: "ಶ್ರೀ ಸರ್ವ ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರ ಪಿಜಿ ಕಟ್ಟಡದ ಹೊರನೋಟ ಮತ್ತು ಪ್ರವೇಶ ದ್ವಾರ",
    },
    {
      id: "bedroom-furnished",
      src: "/images/bedroom2.jpeg",
      width: 940,
      height: 1600,
      category: "rooms",
      isPlaceholder: false,
      status: "CONFIRMED",
      titleEn: "Furnished PG bedroom",
      titleKn: "ಸುಸಜ್ಜಿತ ಪಿಜಿ ಕೊಠಡಿ",
      captionEn:
        "Clean tiled room with beds, individual wardrobe with mirror, curtains, and natural ventilation.",
      captionKn:
        "ಹಾಸಿಗೆಗಳು, ಕನ್ನಡಿ ಸಹಿತ ವಾರ್ಡ್‌ರೋಬ್, ಕರ್ಟನ್‌ಗಳು ಮತ್ತು ಉತ್ತಮ ಗಾಳಿ ಬೆಳಕಿರುವ ಸ್ವಚ್ಛ ಕೊಠಡಿ.",
      altEn:
        "Furnished double-bed PG bedroom with wardrobe, mirror, curtains, and ceiling fan",
      altKn: "ಶ್ರೀ ಸರ್ವ ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರ ಪಿಜಿಯ ಸುಸಜ್ಜಿತ ಕೊಠಡಿ",
    },
    {
      id: "bedroom-sharing",
      src: "/images/bedroom.jpeg",
      width: 910,
      height: 1599,
      category: "rooms",
      isPlaceholder: false,
      status: "CONFIRMED",
      titleEn: "Room sharing options",
      titleKn: "ಶೇರಿಂಗ್ ಕೊಠಡಿ ಆಯ್ಕೆಗಳು",
      captionEn:
        "Single, double, and triple sharing rooms with spacious tiled flooring and attached room access.",
      captionKn:
        "ಸಿಂಗಲ್, ಡಬಲ್ ಮತ್ತು ತ್ರಿಬಲ್ ಶೇರಿಂಗ್ ಆಯ್ಕೆಗಳೊಂದಿಗೆ ವಿಶಾಲವಾದ ಕೊಠಡಿಗಳು.",
      altEn:
        "Shri Sarva Boys & Girls PG bedroom showing spacious flooring and single, 2-sharing, and 3-sharing beds",
      altKn: "ಶ್ರೀ ಸರ್ವ ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರ ಪಿಜಿ ಶೇರಿಂಗ್ ಕೊಠಡಿಗಳು",
    },
    {
      id: "washing-area",
      src: "/images/washing.jpeg",
      width: 967,
      height: 1600,
      category: "common",
      isPlaceholder: false,
      status: "CONFIRMED",
      titleEn: "Washing machine and utility area",
      titleKn: "ವಾಷಿಂಗ್ ಮಷಿನ್ ಮತ್ತು ಯುಟಿಲಿಟಿ ಪ್ರದೇಶ",
      captionEn:
        "Free washing machine and hand-wash basin area maintained cleanly for residents.",
      captionKn:
        "ನಿವಾಸಿಗಳಿಗಾಗಿ ಸ್ವಚ್ಛವಾಗಿ ನಿರ್ವಹಿಸಲಾದ ಉಚಿತ ವಾಷಿಂಗ್ ಮಷಿನ್ ಮತ್ತು ವಾಶ್ ಬೇಸಿನ್ ಪ್ರದೇಶ.",
      altEn:
        "Washing machine and washbasin with mirror in the utility area at Shri Sarva Boys & Girls PG",
      altKn: "ಶ್ರೀ ಸರ್ವ ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರ ಪಿಜಿಯ ವಾಷಿಂಗ್ ಮಷಿನ್ ಪ್ರದೇಶ",
    },
  ] as GalleryPhoto[],

  faqs: [
    {
      id: "safety-security",
      category: "safety",
      status: "CONFIRMED",
      questionEn: "What safety measures are in place for boys and girls?",
      questionKn: "ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರಿಗೆ ಯಾವ ಸುರಕ್ಷತಾ ಕ್ರಮಗಳಿವೆ?",
      answerEn:
        "Shri Sarva Boys & Girls PG provides 24×7 CCTV monitoring and a strict 10:00 PM gate closing time (no 24-hour entry). Google reviewers also note supportive management and good security.",
      answerKn:
        "ಶ್ರೀ ಸರ್ವ ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರ ಪಿಜಿ 24×7 ಸಿಸಿಟಿವಿ ಭದ್ರತೆ ಮತ್ತು ರಾತ್ರಿ 10:00 ಗಂಟೆಯ ಗೇಟ್ ನಿಯಮವನ್ನು ಹೊಂದಿದೆ (24 ಗಂಟೆ ಪ್ರವೇಶ ಲಭ್ಯವಿಲ್ಲ).",
    },
    {
      id: "visiting-hours",
      category: "rules",
      status: "CONFIRMED",
      questionEn: "What are the gate timings and visitor rules?",
      questionKn: "ಗೇಟ್ ಸಮಯ ಮತ್ತು ಸಂದರ್ಶಕರ ನಿಯಮಗಳು ಏನು?",
      answerEn:
        "PG gate entry is allowed until 10:00 PM, and 24-hour entry is not available. Visitor and notice-period rules apply as per PG management guidelines. Call 08460 204891 to schedule a daytime visit.",
      answerKn:
        "ಪಿಜಿ ಗೇಟ್ ಪ್ರವೇಶ ರಾತ್ರಿ 10:00 ಗಂಟೆಯವರೆಗೆ ಮಾತ್ರ ಲಭ್ಯವಿದೆ (24 ಗಂಟೆ ಪ್ರವೇಶವಿಲ್ಲ). ಸಂದರ್ಶಕರ ಮತ್ತು ನೋಟಿಸ್ ಅವಧಿಯ ನಿಯಮಗಳು ಪಿಜಿ ಆಡಳಿತ ಮಂಡಳಿಯ ಮಾರ್ಗಸೂಚಿಗಳ ಪ್ರಕಾರ ಇರುತ್ತವೆ.",
    },
    {
      id: "food-meals",
      category: "food",
      status: "CONFIRMED",
      questionEn: "Is food / mess facility available, and can we see the menu?",
      questionKn: "ಊಟ / ಮೆಸ್ ಸೌಲಭ್ಯ ಇದೆಯೇ? ಮೆನು ನೋಡಬಹುದೇ?",
      answerEn:
        "Yes, food and mess facility is available, and Google reviewers frequently praise the meals as tasty. We can share the weekly menu separately when you call or message on WhatsApp.",
      answerKn:
        "ಹೌದು, ಊಟ ಮತ್ತು ಮೆಸ್ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ. ವಾರದ ಮೆನುವನ್ನು ನೀವು ಕರೆ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿದಾಗ ಪ್ರತ್ಯೇಕವಾಗಿ ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ.",
    },
    {
      id: "rent-deposit",
      category: "rent",
      status: "CONFIRMED",
      questionEn: "What is the monthly rent by sharing type and security deposit?",
      questionKn: "ಶೇರಿಂಗ್ ವಿಧಗಳ ತಿಂಗಳ ಬಾಡಿಗೆ ಮತ್ತು ಭದ್ರತಾ ಠೇವಣಿ ಎಷ್ಟು?",
      answerEn:
        "Monthly rent is ₹5,000 – ₹8,000 for Triple sharing, ₹6,000 – ₹10,000 for Double sharing, and ₹9,000 – ₹12,000 for Single sharing (depending on room & AC option). Security deposit is ₹2,000.",
      answerKn:
        "ತಿಂಗಳ ಬಾಡಿಗೆ: ತ್ರಿಬಲ್ ಶೇರಿಂಗ್ ₹5,000 – ₹8,000, ಡಬಲ್ ಶೇರಿಂಗ್ ₹6,000 – ₹10,000, ಸಿಂಗಲ್ ಶೇರಿಂಗ್ ₹9,000 – ₹12,000. ಭದ್ರತಾ ಠೇವಣಿ ₹2,000 ಆಗಿದೆ.",
    },
    {
      id: "notice-period",
      category: "rules",
      status: "CONFIRMED",
      questionEn: "What are the visitor and notice-period rules?",
      questionKn: "ಸಂದರ್ಶಕರು ಮತ್ತು ನೋಟಿಸ್ ಅವಧಿ ನಿಯಮಗಳು ಏನು?",
      answerEn:
        "Visitor and notice-period rules follow PG management guidelines. Security deposit is ₹2,000; please check full terms with management on 08460 204891 during enquiry or admission.",
      answerKn:
        "ಸಂದರ್ಶಕರು ಮತ್ತು ನೋಟಿಸ್ ಅವಧಿಯ ನಿಯಮಗಳು ಪಿಜಿ ಆಡಳಿತ ಮಂಡಳಿಯ ನಿಯಮಗಳ ಪ್ರಕಾರ ಇರುತ್ತವೆ. ಭದ್ರತಾ ಠೇವಣಿ ₹2,000.",
    },
  ] as FaqItem[],

  seo: {
    keywords: [
      "boys and girls PG in Tumakuru",
      "boys and girls PG Siddaganga Badavane Tumakuru",
      "boys and girls hostel near Tumkur University",
      "PG on BH Road Tumkur",
      "Shri Sarva Boys & Girls PG",
      "AC PG Tumkur",
    ],
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || site.contact.whatsappPrefill);
  return `https://wa.me/${site.contact.whatsappNumberE164}?text=${text}`;
}
