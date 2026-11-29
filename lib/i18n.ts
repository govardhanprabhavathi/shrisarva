export type Locale = "en" | "kn";

export interface Dictionary {
  nav: {
    home: string;
    rooms: string;
    amenities: string;
    gallery: string;
    location: string;
    reviews: string;
    contact: string;
    bookVisit: string;
    callNow: string;
    whatsapp: string;
    menuOpen: string;
    menuClose: string;
    langSwitchLabel: string;
  };
  hero: {
    eyebrow: string;
    ctaCall: string;
    ctaWhatsapp: string;
    ctaVisit: string;
    ratingSummary: string;
    hoursBanner: string;
    landmarkPill: string;
    buildingNote: string;
    dossierTitle: string;
    dossierFloorLabel: string;
    dossierFloorValue: string;
    dossierRentLabel: string;
    dossierRentValue: string;
    dossierSecurityLabel: string;
    dossierSecurityValue: string;
    dossierPlusCodeLabel: string;
  };
  trustStrip: {
    ratingTitle: string;
    ratingSub: string;
    cctvTitle: string;
    cctvSub: string;
    acTitle: string;
    acSub: string;
    waterTitle: string;
    waterSub: string;
  };
  sections: {
    amenitiesEyebrow: string;
    amenitiesTitle: string;
    amenitiesSubtitle: string;
    amenitiesCta: string;
    roomsEyebrow: string;
    roomsTitle: string;
    roomsSubtitle: string;
    roomsCta: string;
    galleryEyebrow: string;
    galleryTitle: string;
    gallerySubtitle: string;
    galleryCta: string;
    reviewsEyebrow: string;
    reviewsTitle: string;
    reviewsSubtitle: string;
    reviewsThemeLabel: string;
    reviewsGoogleLink: string;
    reviewsAllPageLink: string;
    locationEyebrow: string;
    locationTitle: string;
    locationSubtitle: string;
    directionsBtn: string;
    plusCodeLabel: string;
    distancesConfirmedTitle: string;
    distancesTodoTitle: string;
    distancesTodoHint: string;
    faqEyebrow: string;
    faqTitle: string;
    faqSubtitle: string;
    finalCtaTitle: string;
    finalCtaSubtitle: string;
  };
  rooms: {
    pageTitle: string;
    pageSubtitle: string;
    startingBadge: string;
    confirmBannerTitle: string;
    foodSectionTitle: string;
    rulesSectionTitle: string;
    rulesVisitorLabel: string;
    rulesCurfewLabel: string;
    rulesNoticeLabel: string;
    rulesDepositLabel: string;
    todoCallNote: string;
    enquireBtn: string;
  };
  amenitiesPage: {
    pageTitle: string;
    pageSubtitle: string;
    safetyFocusTitle: string;
    safetyFocusBody: string;
    foodBannerTitle: string;
    foodBannerBody: string;
  };
  galleryPage: {
    pageTitle: string;
    pageSubtitle: string;
    filterAll: string;
    filterExterior: string;
    filterRooms: string;
    filterCommon: string;
    placeholderNotice: string;
    openLightbox: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  locationPage: {
    pageTitle: string;
    pageSubtitle: string;
    addressCardTitle: string;
    pincodeNote: string;
    hoursCardTitle: string;
    hoursConflictNote: string;
  };
  reviewsPage: {
    pageTitle: string;
    pageSubtitle: string;
    googleRatingLabel: string;
    justdialRatingLabel: string;
    ratingNote: string;
  };
  contact: {
    pageTitle: string;
    pageSubtitle: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    sharingLabel: string;
    sharingOptions: {
      ask: string;
      single: string;
      double: string;
      triple: string;
    };
    moveInLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    whatsappDirectBtn: string;
    successTitle: string;
    successBody: string;
    sendViaWhatsappBtn: string;
    errorFallback: string;
    directCardTitle: string;
    primaryPhoneLabel: string;
    secondaryPhoneLabel: string;
    secondaryConfirmNote: string;
    hoursLabel: string;
  };
  badges: {
    confirm: string;
    todo: string;
    placeholder: string;
  };
  footer: {
    about: string;
    quickLinks: string;
    contactTitle: string;
    visitingHoursLabel: string;
    rights: string;
    parentNote: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      rooms: "Rooms & Rent",
      amenities: "Amenities & Safety",
      gallery: "Gallery",
      location: "Location",
      reviews: "Reviews",
      contact: "Contact",
      bookVisit: "Book a Visit",
      callNow: "Call",
      whatsapp: "WhatsApp",
      menuOpen: "Open navigation menu",
      menuClose: "Close navigation menu",
      langSwitchLabel: "ಕನ್ನಡ",
    },
    hero: {
      eyebrow: "Opposite Tumkur University · Established 2024 · Boys & Girls PG",
      ctaCall: "Call 08460 204891",
      ctaWhatsapp: "WhatsApp Enquiry",
      ctaVisit: "Book a Visit",
      ratingSummary: "4.9 / 5 across 34 Google and 12 Justdial reviews",
      hoursBanner: "Gate entry until 10:00 PM",
      landmarkPill: "2nd Floor, Hashtag Cafe Building, Siddaganga Badavane",
      buildingNote:
        "Calm, parent-trusted stay for boys, girls, students, and working professionals in Siddaganga Badavane, Tumakuru",
      dossierTitle: "Residence overview",
      dossierFloorLabel: "Building",
      dossierFloorValue: "2nd Floor, Hashtag Cafe bldg",
      dossierRentLabel: "Monthly rent",
      dossierRentValue: "₹5,000 – ₹12,000",
      dossierSecurityLabel: "Gate timing",
      dossierSecurityValue: "Until 10:00 PM · 24×7 CCTV",
      dossierPlusCodeLabel: "Plus Code",
    },
    trustStrip: {
      ratingTitle: "4.9 / 5 rating",
      ratingSub: "34 Google & 12 Justdial reviews",
      cctvTitle: "24×7 CCTV",
      cctvSub: "10:00 PM gate closing",
      acTitle: "AC rooms",
      acSub: "Clean and spacious",
      waterTitle: "24-hr hot water",
      waterSub: "Attached bathrooms",
    },
    sections: {
      amenitiesEyebrow: "Verified facilities",
      amenitiesTitle: "Comfort, hygiene, and safety for peace of mind",
      amenitiesSubtitle:
        "Each facility below is verified directly from the PG's Kannada promo poster",
      amenitiesCta: "All amenities & safety",
      roomsEyebrow: "Rooms & monthly rent",
      roomsTitle: "Monthly stay from ₹5,000 to ₹12,000",
      roomsSubtitle:
        "Single, double, and triple sharing options with ₹2,000 security deposit and food/mess facility available.",
      roomsCta: "Room details & rules",
      galleryEyebrow: "Property gallery",
      galleryTitle: "Inside Shri Sarva Boys & Girls PG",
      gallerySubtitle:
        "Real photographs of our building exterior, furnished sharing rooms, and washing machine utility area.",
      galleryCta: "Open full gallery",
      reviewsEyebrow: "Student & parent feedback",
      reviewsTitle: "Homely atmosphere, safety, and tasty food",
      reviewsSubtitle:
        "Published Google Maps reviews from residents and visiting families",
      reviewsThemeLabel: "Guests mention:",
      reviewsGoogleLink: "Read all reviews on Google",
      reviewsAllPageLink: "All testimonials",
      locationEyebrow: "University location",
      locationTitle: "Opposite Tumkur University in Siddaganga Badavane",
      locationSubtitle:
        "Direct access to public transport near BH Road and S S Circle, Tumakuru",
      directionsBtn: "Get Directions",
      plusCodeLabel: "Plus Code",
      distancesConfirmedTitle: "Confirmed landmark",
      distancesTodoTitle: "Other distances (to confirm)",
      distancesTodoHint:
        "Exact travel times to the Bus Stand, Railway Station, and nearest hospital will be added once confirmed by the owner.",
      faqEyebrow: "Common questions",
      faqTitle: "Clear answers for students and parents",
      faqSubtitle:
        "Confirmed rent tiers, ₹2,000 deposit, food/mess availability, and 10:00 PM gate closing policy",
      finalCtaTitle: "Planning a stay near Tumkur University?",
      finalCtaSubtitle:
        "Speak directly with Shri Sarva Boys & Girls PG management for bed availability and the weekly food menu",
    },
    rooms: {
      pageTitle: "Rooms & Monthly Rent",
      pageSubtitle:
        "Single, double, and triple sharing rooms for boys & girls in Siddaganga Badavane, opposite Tumkur University, with ₹2,000 security deposit",
      startingBadge: "Confirmed tariff",
      confirmBannerTitle: "Rent, deposit & meals summary",
      foodSectionTitle: "Food & mess facility",
      rulesSectionTitle: "Entry & house rules",
      rulesVisitorLabel: "Visitor policy",
      rulesCurfewLabel: "Gate closing time",
      rulesNoticeLabel: "Notice period",
      rulesDepositLabel: "Security deposit",
      todoCallNote: "Call 08460 204891 for weekly menu & bed availability",
      enquireBtn: "Enquire for availability",
    },
    amenitiesPage: {
      pageTitle: "Amenities & Hostel Safety",
      pageSubtitle:
        "Verified facilities from the PG's promo poster, built around comfort, hygiene, and parent peace of mind",
      safetyFocusTitle: "Built for safety and homely comfort",
      safetyFocusBody:
        "Shri Sarva is a Boys & Girls PG and student hostel. With 24×7 CCTV monitoring, a 10:00 PM gate closing time (no 24-hour entry), attached bathrooms, 24-hour hot water, and supportive management, residents settle in with confidence.",
      foodBannerTitle: "Food & mess facility available",
      foodBannerBody:
        "Yes, food/mess facility is available and praised as tasty in Google reviews. Call or message on WhatsApp and management will share the weekly menu separately.",
    },
    galleryPage: {
      pageTitle: "Photo Gallery",
      pageSubtitle: "Select any card to inspect it in the lightbox viewer",
      filterAll: "All",
      filterExterior: "Building & location",
      filterRooms: "Rooms & bath",
      filterCommon: "Mess & utility",
      placeholderNotice:
        "Transparency note: Real interior room photos are pending from the owner. Rather than using misleading stock photos, architectural guides indicate what each photo slot represents.",
      openLightbox: "View larger",
      closeLightbox: "Close gallery lightbox",
      prevPhoto: "Previous image",
      nextPhoto: "Next image",
    },
    locationPage: {
      pageTitle: "Location & Landmarks",
      pageSubtitle:
        "2nd Floor, Hashtag Cafe building, opposite Tumkur University, Siddaganga Badavane, 3rd Cross, BH Road / S S Circle, Tumakuru",
      addressCardTitle: "Address",
      pincodeNote:
        "Pincode note: 572101 vs 572102 — owner to confirm exact pincode for Siddaganga Badavane",
      hoursCardTitle: "Gate entry & visiting hours",
      hoursConflictNote:
        "PG gate entry is allowed until 10:00 PM; 24-hour entry is not available. Please call ahead to schedule daytime parent visits.",
    },
    reviewsPage: {
      pageTitle: "Guest Reviews & Ratings",
      pageSubtitle:
        "Rated 4.9 / 5 across Google and Justdial for peaceful living, AC rooms, safety, and tasty food",
      googleRatingLabel: "Google reviews",
      justdialRatingLabel: "Justdial ratings",
      ratingNote:
        "Testimonials below are from Google Maps (shown with 5 stars where individual star counts were not printed in source screenshots).",
    },
    contact: {
      pageTitle: "Contact & Book a Visit",
      pageSubtitle:
        "Send a visit request or message on WhatsApp to check room availability or request the weekly food menu.",
      formTitle: "Book a visit or room enquiry",
      formSubtitle:
        "Submitting records your enquiry and opens a prefilled WhatsApp message link",
      nameLabel: "Student or parent name",
      namePlaceholder: "Full name",
      phoneLabel: "Mobile or WhatsApp number",
      phonePlaceholder: "10-digit mobile number",
      sharingLabel: "Preferred sharing type",
      sharingOptions: {
        ask: "Share options and current availability",
        single: "Single sharing (₹9,000 – ₹12,000)",
        double: "Double sharing (₹6,000 – ₹10,000)",
        triple: "Triple sharing (₹5,000 – ₹8,000)",
      },
      moveInLabel: "Expected move-in date",
      messageLabel: "Questions (weekly menu, AC option, visiting time)",
      messagePlaceholder:
        "Mention if you are a Tumkur University student or working professional",
      submitBtn: "Submit enquiry",
      submittingBtn: "Sending enquiry...",
      whatsappDirectBtn: "Message on WhatsApp",
      successTitle: "Enquiry received",
      successBody:
        "For the fastest reply on current bed availability and the weekly menu, send this message via WhatsApp or call 08460 204891.",
      sendViaWhatsappBtn: "Send via WhatsApp",
      errorFallback:
        "Could not submit right now. Please call 08460 204891 or message directly on WhatsApp.",
      directCardTitle: "Direct contact",
      primaryPhoneLabel: "Primary phone",
      secondaryPhoneLabel: "Alternate numbers (to confirm)",
      secondaryConfirmNote:
        "Partly legible on promo video thumbnail — confirm availability with management",
      hoursLabel: "Gate entry",
    },
    badges: {
      confirm: "To confirm",
      todo: "Menu on request",
      placeholder: "Architectural guide",
    },
    footer: {
      about:
        "Boys & Girls PG and hostel established in 2024 in Siddaganga Badavane, opposite Tumkur University on BH Road / S S Circle, Tumakuru.",
      quickLinks: "Pages",
      contactTitle: "Address & phone",
      visitingHoursLabel: "Gate entry:",
      rights: "Shri Sarva Boys & Girls PG, Tumakuru",
      parentNote: "Accommodation for boys, girls, students, and working professionals",
    },
  },
  kn: {
    nav: {
      home: "ಮುಖಪುಟ",
      rooms: "ಕೊಠಡಿ ಮತ್ತು ಬಾಡಿಗೆ",
      amenities: "ಸೌಲಭ್ಯ ಮತ್ತು ಸುರಕ್ಷತೆ",
      gallery: "ಗ್ಯಾಲರಿ",
      location: "ಸ್ಥಳ",
      reviews: "ವಿಮರ್ಶೆಗಳು",
      contact: "ಸಂಪರ್ಕಿಸಿ",
      bookVisit: "ಭೇಟಿ ಕಾಯ್ದಿರಿಸಿ",
      callNow: "ಕರೆ ಮಾಡಿ",
      whatsapp: "ವಾಟ್ಸಾಪ್",
      menuOpen: "ಮೆನು ತೆರೆಯಿರಿ",
      menuClose: "ಮೆನು ಮುಚ್ಚಿರಿ",
      langSwitchLabel: "English",
    },
    hero: {
      eyebrow: "ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು · ಸ್ಥಾಪನೆ 2024 · ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರ ಪಿಜಿ",
      ctaCall: "ಕರೆ ಮಾಡಿ 08460 204891",
      ctaWhatsapp: "ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ",
      ctaVisit: "ಭೇಟಿ ಕಾಯ್ದಿರಿಸಿ",
      ratingSummary: "Google (34) ಮತ್ತು Justdial (12) ವಿಮರ್ಶೆಗಳಲ್ಲಿ 4.9 / 5 ರೇಟಿಂಗ್",
      hoursBanner: "ರಾತ್ರಿ 10:00 ಗಂಟೆಯವರೆಗೆ ಪ್ರವೇಶ",
      landmarkPill: "2ನೇ ಮಹಡಿ, ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್ ಕೆಫೆ ಕಟ್ಟಡ, ಸಿದ್ದಗಂಗಾ ಬಡಾವಣೆ",
      buildingNote:
        "ತುಮಕೂರಿನ ಸಿದ್ದಗಂಗಾ ಬಡಾವಣೆಯಲ್ಲಿ ಬಾಲಕರು, ಬಾಲಕಿಯರು, ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಉದ್ಯೋಗಸ್ಥರಿಗೆ ಸುರಕ್ಷಿತ ಹಾಗೂ ವಿಶ್ವಾಸಾರ್ಹ ವಸತಿ",
      dossierTitle: "ವಸತಿ ವಿವರ",
      dossierFloorLabel: "ಕಟ್ಟಡ",
      dossierFloorValue: "2ನೇ ಮಹಡಿ, ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್ ಕೆಫೆ ಕಟ್ಟಡ",
      dossierRentLabel: "ತಿಂಗಳ ಬಾಡಿಗೆ",
      dossierRentValue: "₹5,000 – ₹12,000",
      dossierSecurityLabel: "ಗೇಟ್ ಸಮಯ",
      dossierSecurityValue: "ರಾತ್ರಿ 10:00 ರವರೆಗೆ · ಸಿಸಿಟಿವಿ",
      dossierPlusCodeLabel: "ಪ್ಲಸ್ ಕೋಡ್",
    },
    trustStrip: {
      ratingTitle: "4.9 / 5 ರೇಟಿಂಗ್",
      ratingSub: "34 Google ಮತ್ತು 12 Justdial ವಿಮರ್ಶೆಗಳು",
      cctvTitle: "24×7 ಸಿಸಿಟಿವಿ",
      cctvSub: "ರಾತ್ರಿ 10:00 ಗೇಟ್ ನಿಯಮ",
      acTitle: "ಎಸಿ ಕೊಠಡಿಗಳು",
      acSub: "ಸ್ವಚ್ಛ ಮತ್ತು ವಿಶಾಲವಾದ ಕೊಠಡಿಗಳು",
      waterTitle: "24 ಗಂಟೆ ಬಿಸಿ ನೀರು",
      waterSub: "ಅಟ್ಯಾಚ್ಡ್ ಬಾತ್‌ರೂಮ್ ಸಹಿತ",
    },
    sections: {
      amenitiesEyebrow: "ದೃಢೀಕೃತ ಸೌಲಭ್ಯಗಳು",
      amenitiesTitle: "ನೆಮ್ಮದಿ, ಸ್ವಚ್ಛತೆ ಮತ್ತು ಸುರಕ್ಷತೆಗೆ ಆದ್ಯತೆ",
      amenitiesSubtitle:
        "ಕೆಳಗಿನ ಎಲ್ಲಾ ಸೌಲಭ್ಯಗಳನ್ನು ಪಿಜಿಯ ಅಧಿಕೃತ ಕನ್ನಡ ಪ್ರಚಾರ ಪೋಸ್ಟರ್‌ನಿಂದ ದೃಢೀಕರಿಸಲಾಗಿದೆ",
      amenitiesCta: "ಎಲ್ಲಾ ಸೌಲಭ್ಯಗಳನ್ನು ನೋಡಿ",
      roomsEyebrow: "ಕೊಠಡಿಗಳು ಮತ್ತು ಬಾಡಿಗೆ",
      roomsTitle: "ತಿಂಗಳಿಗೆ ₹5,000 ರಿಂದ ₹12,000 ರವರೆಗೆ ವಸತಿ",
      roomsSubtitle:
        "ಸಿಂಗಲ್, ಡಬಲ್ ಮತ್ತು ತ್ರಿಬಲ್ ಶೇರಿಂಗ್ ಆಯ್ಕೆಗಳು, ₹2,000 ಠೇವಣಿ ಮತ್ತು ಊಟ/ಮೆಸ್ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ.",
      roomsCta: "ಕೊಠಡಿ ವಿವರ ಮತ್ತು ನಿಯಮಗಳು",
      galleryEyebrow: "ಕಟ್ಟಡ ಮತ್ತು ಕೊಠಡಿಗಳ ನೋಟ",
      galleryTitle: "ಶ್ರೀ ಸರ್ವ ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರ ಪಿಜಿ ಒಳನೋಟ",
      gallerySubtitle:
        "ಕಟ್ಟಡದ ಹೊರನೋಟ, ಸುಸಜ್ಜಿತ ಶೇರಿಂಗ್ ಕೊಠಡಿಗಳು ಮತ್ತು ವಾಷಿಂಗ್ ಮಷಿನ್ ಪ್ರದೇಶದ ನಿಜವಾದ ಫೋಟೋಗಳು.",
      galleryCta: "ಸಂಪೂರ್ಣ ಗ್ಯಾಲರಿ ತೆರೆಯಿರಿ",
      reviewsEyebrow: "ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಪೋಷಕರ ಅಭಿಪ್ರಾಯ",
      reviewsTitle: "ಮನೆಯಂತಹ ವಾತಾವರಣ, ಸುರಕ್ಷತೆ ಮತ್ತು ರುಚಿಕರ ಊಟ",
      reviewsSubtitle:
        "Google Maps ನಲ್ಲಿ ನಿವಾಸಿಗಳು ಮತ್ತು ಕುಟುಂಬದವರು ನೀಡಿದ ವಿಮರ್ಶೆಗಳು",
      reviewsThemeLabel: "ಅತಿಥಿಗಳ ಅಭಿಪ್ರಾಯ:",
      reviewsGoogleLink: "Google ನಲ್ಲಿ ಎಲ್ಲಾ ವಿಮರ್ಶೆಗಳನ್ನು ಓದಿ",
      reviewsAllPageLink: "ಎಲ್ಲಾ ವಿಮರ್ಶೆಗಳನ್ನು ನೋಡಿ",
      locationEyebrow: "ಪ್ರಮುಖ ಸ್ಥಳ",
      locationTitle: "ಸಿದ್ದಗಂಗಾ ಬಡಾವಣೆಯಲ್ಲಿ ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು",
      locationSubtitle:
        "ತುಮಕೂರಿನ ಬಿ.ಎಚ್. ರೋಡ್ ಮತ್ತು ಎಸ್.ಎಸ್. ಸರ್ಕಲ್ ಸಾರ್ವಜನಿಕ ಸಾರಿಗೆಗೆ ಹತ್ತಿರ",
      directionsBtn: "Google Maps ನಲ್ಲಿ ದಾರಿ ನೋಡಿ",
      plusCodeLabel: "ಪ್ಲಸ್ ಕೋಡ್",
      distancesConfirmedTitle: "ದೃಢೀಕೃತ ಸ್ಥಳ",
      distancesTodoTitle: "ಇತರೆ ದೂರದ ವಿವರ (ದೃಢೀಕರಿಸಬೇಕಿದೆ)",
      distancesTodoHint:
        "ಬಸ್ ನಿಲ್ದಾಣ, ರೈಲ್ವೆ ನಿಲ್ದಾಣ ಮತ್ತು ಆಸ್ಪತ್ರೆಯ ನಿಖರ ದೂರವನ್ನು ಮಾಲೀಕರು ದೃಢೀಕರಿಸಿದ ನಂತರ ಸೇರಿಸಲಾಗುವುದು.",
      faqEyebrow: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
      faqTitle: "ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಪೋಷಕರಿಗೆ ಸ್ಪಷ್ಟ ಮಾಹಿತಿ",
      faqSubtitle:
        "ದೃಢೀಕೃತ ಬಾಡಿಗೆ ದರಗಳು, ₹2,000 ಠೇವಣಿ, ಊಟ/ಮೆಸ್ ಸೌಲಭ್ಯ ಮತ್ತು ರಾತ್ರಿ 10:00 ಗಂಟೆಯ ಗೇಟ್ ನಿಯಮ",
      finalCtaTitle: "ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಹತ್ತಿರ ಪಿಜಿ ಹುಡುಕುತ್ತಿದ್ದೀರಾ?",
      finalCtaSubtitle:
        "ಹಾಸಿಗೆ ಲಭ್ಯತೆ ಮತ್ತು ವಾರದ ಊಟದ ಮೆನುಗಾಗಿ ಶ್ರೀ ಸರ್ವ ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರ ಪಿಜಿ ಆಡಳಿತ ಮಂಡಳಿಯನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ",
    },
    rooms: {
      pageTitle: "ಕೊಠಡಿಗಳು ಮತ್ತು ತಿಂಗಳ ಬಾಡಿಗೆ",
      pageSubtitle:
        "ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು ಸಿದ್ದಗಂಗಾ ಬಡಾವಣೆಯಲ್ಲಿ ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರಿಗೆ ಸಿಂಗಲ್, ಡಬಲ್ ಮತ್ತು ತ್ರಿಬಲ್ ಶೇರಿಂಗ್ ಕೊಠಡಿಗಳು, ₹2,000 ಭದ್ರತಾ ಠೇವಣಿ",
      startingBadge: "ದೃಢೀಕೃತ ದರ",
      confirmBannerTitle: "ಬಾಡಿಗೆ, ಠೇವಣಿ ಮತ್ತು ಊಟದ ಸಾರಾಂಶ",
      foodSectionTitle: "ಊಟ ಮತ್ತು ಮೆಸ್ ಸೌಲಭ್ಯ",
      rulesSectionTitle: "ಪ್ರವೇಶ ಮತ್ತು ಪಿಜಿ ನಿಯಮಗಳು",
      rulesVisitorLabel: "ಸಂದರ್ಶಕರ ನಿಯಮ",
      rulesCurfewLabel: "ಗೇಟ್ ಮುಚ್ಚುವ ಸಮಯ",
      rulesNoticeLabel: "ನೋಟಿಸ್ ಅವಧಿ",
      rulesDepositLabel: "ಭದ್ರತಾ ಠೇವಣಿ",
      todoCallNote: "ವಾರದ ಮೆನು ಮತ್ತು ಲಭ್ಯತೆಗಾಗಿ 08460 204891 ಗೆ ಕರೆ ಮಾಡಿ",
      enquireBtn: "ಲಭ್ಯತೆ ವಿಚಾರಿಸಿ",
    },
    amenitiesPage: {
      pageTitle: "ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಪಿಜಿ ಸುರಕ್ಷತೆ",
      pageSubtitle:
        "ಸ್ವಚ್ಛತೆ, ಅನುಕೂಲ ಮತ್ತು ಪೋಷಕರ ನೆಮ್ಮದಿಗಾಗಿ ಪ್ರಚಾರ ಪೋಸ್ಟರ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸಿದ ಸೌಲಭ್ಯಗಳು",
      safetyFocusTitle: "ಸುರಕ್ಷತೆ ಮತ್ತು ಮನೆಯಂತಹ ವಾತಾವರಣ",
      safetyFocusBody:
        "ಶ್ರೀ ಸರ್ವ ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರ ಪಿಜಿ ಆಗಿದೆ. 24×7 ಸಿಸಿಟಿವಿ ಕಣ್ಗಾವಲು, ರಾತ್ರಿ 10:00 ಗಂಟೆಯ ಗೇಟ್ ಮುಚ್ಚುವ ಸಮಯ (24 ಗಂಟೆ ಪ್ರವೇಶವಿಲ್ಲ), ಅಟ್ಯಾಚ್ಡ್ ಬಾತ್‌ರೂಮ್ ಮತ್ತು 24 ಗಂಟೆ ಬಿಸಿ ನೀರಿನ ಸೌಲಭ್ಯವಿದೆ.",
      foodBannerTitle: "ಊಟ ಮತ್ತು ಮೆಸ್ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ",
      foodBannerBody:
        "ಹೌದು, ಊಟ ಮತ್ತು ಮೆಸ್ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದ್ದು Google ವಿಮರ್ಶೆಗಳಲ್ಲಿ ರುಚಿಕರವಾಗಿದೆ ಎಂದು ಮೆಚ್ಚಲಾಗಿದೆ. ವಾರದ ಮೆನುವನ್ನು ವಿಚಾರಣೆಯಲ್ಲಿ ಪ್ರತ್ಯೇಕವಾಗಿ ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ.",
    },
    galleryPage: {
      pageTitle: "ಫೋಟೋ ಗ್ಯಾಲರಿ",
      pageSubtitle: "ದೊಡ್ಡದಾಗಿ ನೋಡಲು ಯಾವುದೇ ಚಿತ್ರದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ",
      filterAll: "ಎಲ್ಲಾ",
      filterExterior: "ಕಟ್ಟಡ ಮತ್ತು ಸ್ಥಳ",
      filterRooms: "ಕೊಠಡಿ ಮತ್ತು ಬಾತ್‌ರೂಮ್",
      filterCommon: "ಮೆಸ್ ಮತ್ತು ವಾಷಿಂಗ್",
      placeholderNotice:
        "ಪಾರದರ್ಶಕ ಸೂಚನೆ: ಕೊಠಡಿಯ ನಿಜವಾದ ಫೋಟೋಗಳು ಮಾಲೀಕರಿಂದ ಬರಬೇಕಿದೆ. ನಕಲಿ ಸ್ಟಾಕ್ ಫೋಟೋಗಳ ಬದಲು ಸ್ಪಷ್ಟವಾದ ಮಾದರಿ ಚಿತ್ರಗಳನ್ನು ತೋರಿಸಲಾಗಿದೆ.",
      openLightbox: "ದೊಡ್ಡದಾಗಿ ನೋಡಿ",
      closeLightbox: "ಗ್ಯಾಲರಿ ಮುಚ್ಚಿ",
      prevPhoto: "ಹಿಂದಿನ ಚಿತ್ರ",
      nextPhoto: "ಮುಂದಿನ ಚಿತ್ರ",
    },
    locationPage: {
      pageTitle: "ಸ್ಥಳ ಮತ್ತು ವಿಳಾಸ",
      pageSubtitle:
        "2ನೇ ಮಹಡಿ, ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್ ಕೆಫೆ ಕಟ್ಟಡ, ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು, ಸಿದ್ದಗಂಗಾ ಬಡಾವಣೆ, 3ನೇ ಕ್ರಾಸ್, ಬಿ.ಎಚ್. ರೋಡ್ / ಎಸ್.ಎಸ್. ಸರ್ಕಲ್, ತುಮಕೂರು",
      addressCardTitle: "ಪಿಜಿ ವಿಳಾಸ",
      pincodeNote:
        "ಪಿನ್‌ಕೋಡ್ ಸೂಚನೆ: 572101 vs 572102 — ಸಿದ್ದಗಂಗಾ ಬಡಾವಣೆಯ ನಿಖರ ಪಿನ್‌ಕೋಡ್ ಖಚಿತಪಡಿಸಬೇಕಿದೆ",
      hoursCardTitle: "ಗೇಟ್ ಪ್ರವೇಶ ಮತ್ತು ಭೇಟಿ ಸಮಯ",
      hoursConflictNote:
        "ಪಿಜಿ ಗೇಟ್ ಪ್ರವೇಶ ರಾತ್ರಿ 10:00 ಗಂಟೆಯವರೆಗೆ ಮಾತ್ರ ಲಭ್ಯವಿದೆ; 24 ಗಂಟೆ ಪ್ರವೇಶ ಲಭ್ಯವಿಲ್ಲ. ಹಗಲಿನಲ್ಲಿ ಭೇಟಿ ನೀಡುವ ಮೊದಲು ಕರೆ ಮಾಡಿ.",
    },
    reviewsPage: {
      pageTitle: "ಅತಿಥಿಗಳ ವಿಮರ್ಶೆಗಳು ಮತ್ತು ರೇಟಿಂಗ್",
      pageSubtitle:
        "Google ಮತ್ತು Justdial ನಲ್ಲಿ 4.9 / 5 ರೇಟಿಂಗ್ — ಶಾಂತ ವಾತಾವರಣ, ಎಸಿ ಕೊಠಡಿ, ಸುರಕ್ಷತೆ ಮತ್ತು ರುಚಿಕರ ಊಟಕ್ಕೆ ಮೆಚ್ಚುಗೆ",
      googleRatingLabel: "Google ವಿಮರ್ಶೆಗಳು",
      justdialRatingLabel: "Justdial ರೇಟಿಂಗ್",
      ratingNote:
        "ಕೆಳಗಿನ ವಿಮರ್ಶೆಗಳು Google Maps ನಿಂದ ಪಡೆಯಲಾಗಿದೆ (ಮೂಲ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ನಲ್ಲಿ ಸ್ಟಾರ್ ಸಂಖ್ಯೆ ಕಾಣದ ಕಡೆ 5 ಸ್ಟಾರ್ ತೋರಿಸಲಾಗಿದೆ).",
    },
    contact: {
      pageTitle: "ಸಂಪರ್ಕಿಸಿ ಮತ್ತು ಭೇಟಿ ಕಾಯ್ದಿರಿಸಿ",
      pageSubtitle:
        "ಕೊಠಡಿ ಲಭ್ಯತೆ ಅಥವಾ ವಾರದ ಊಟದ ಮೆನು ಪಡೆಯಲು ಭೇಟಿ ವಿನಂತಿ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಕಳುಹಿಸಿ.",
      formTitle: "ಭೇಟಿ ಕಾಯ್ದಿರಿಸಿ ಅಥವಾ ಕೊಠಡಿ ವಿಚಾರಣೆ",
      formSubtitle:
        "ಸಲ್ಲಿಸಿದ ನಂತರ ನೇರವಾಗಿ ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಕಳುಹಿಸುವ ಲಿಂಕ್ ಸಿಗುತ್ತದೆ",
      nameLabel: "ವಿದ್ಯಾರ್ಥಿ ಅಥವಾ ಪೋಷಕರ ಹೆಸರು",
      namePlaceholder: "ಪೂರ್ಣ ಹೆಸರು",
      phoneLabel: "ಮೊಬೈಲ್ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆ",
      phonePlaceholder: "10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      sharingLabel: "ಬೇಕಾದ ಶೇರಿಂಗ್ ವಿಧ",
      sharingOptions: {
        ask: "ಲಭ್ಯವಿರುವ ಆಯ್ಕೆಗಳು ತಿಳಿಸಿ",
        single: "ಸಿಂಗಲ್ ಶೇರಿಂಗ್ (₹9,000 – ₹12,000)",
        double: "ಡಬಲ್ ಶೇರಿಂಗ್ (₹6,000 – ₹10,000)",
        triple: "ತ್ರಿಬಲ್ ಶೇರಿಂಗ್ (₹5,000 – ₹8,000)",
      },
      moveInLabel: "ಸೇರುವ ನಿರೀಕ್ಷಿತ ದಿನಾಂಕ",
      messageLabel: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳು (ವಾರದ ಮೆನು, ಎಸಿ ಆಯ್ಕೆ, ಭೇಟಿ ಸಮಯ)",
      messagePlaceholder:
        "ನೀವು ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ವಿದ್ಯಾರ್ಥಿಯೇ ಅಥವಾ ಉದ್ಯೋಗಸ್ಥರೇ ಎಂದು ತಿಳಿಸಿ",
      submitBtn: "ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ",
      submittingBtn: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...",
      whatsappDirectBtn: "ವಾಟ್ಸಾಪ್ ಚಾಟ್ ಮಾಡಿ",
      successTitle: "ನಿಮ್ಮ ವಿಚಾರಣೆ ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
      successBody:
        "ತಕ್ಷಣದ ಮಾಹಿತಿ ಮತ್ತು ವಾರದ ಮೆನುಗಾಗಿ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಸಂದೇಶ ಕಳುಹಿಸಿ ಅಥವಾ 08460 204891 ಗೆ ಕರೆ ಮಾಡಿ.",
      sendViaWhatsappBtn: "ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಕಳುಹಿಸಿ",
      errorFallback:
        "ಈಗ ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು 08460 204891 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ.",
      directCardTitle: "ನೇರ ಸಂಪರ್ಕ",
      primaryPhoneLabel: "ಮುಖ್ಯ ದೂರವಾಣಿ",
      secondaryPhoneLabel: "ಪರ್ಯಾಯ ಸಂಖ್ಯೆಗಳು (ಖಚಿತಪಡಿಸಬೇಕಿದೆ)",
      secondaryConfirmNote:
        "ಪ್ರಚಾರ ವೀಡಿಯೊ ಚಿತ್ರದಲ್ಲಿ ಕಂಡ ಸಂಖ್ಯೆಗಳು — ಮಾಲೀಕರೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ",
      hoursLabel: "ಗೇಟ್ ಪ್ರವೇಶ",
    },
    badges: {
      confirm: "ಖಚಿತಪಡಿಸಿ",
      todo: "ವಿನಂತಿಯ ಮೇರೆಗೆ ಮೆನು",
      placeholder: "ಮಾದರಿ ಚಿತ್ರ",
    },
    footer: {
      about:
        "2024ರಲ್ಲಿ ಸ್ಥಾಪನೆಯಾದ ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರ ಪಿಜಿ ಮತ್ತು ವಸತಿ ನಿಲಯ — ತುಮಕೂರಿನ ಸಿದ್ದಗಂಗಾ ಬಡಾವಣೆಯಲ್ಲಿ ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು.",
      quickLinks: "ಪುಟಗಳು",
      contactTitle: "ವಿಳಾಸ ಮತ್ತು ದೂರವಾಣಿ",
      visitingHoursLabel: "ಗೇಟ್ ಪ್ರವೇಶ:",
      rights: "ಶ್ರೀ ಸರ್ವ ಬಾಲಕರು ಮತ್ತು ಬಾಲಕಿಯರ ಪಿಜಿ, ತುಮಕೂರು",
      parentNote: "ಬಾಲಕರು, ಬಾಲಕಿಯರು, ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಉದ್ಯೋಗಸ್ಥರಿಗೆ",
    },
  },
};
