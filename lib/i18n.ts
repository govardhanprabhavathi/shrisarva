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
      eyebrow: "Opposite Tumkur University · Established 2024 · Women only",
      ctaCall: "Call 08460 204891",
      ctaWhatsapp: "WhatsApp Enquiry",
      ctaVisit: "Book a Visit",
      ratingSummary: "4.9 / 5 across 34 Google and 12 Justdial reviews",
      hoursBanner: "Call to confirm visiting hours",
      landmarkPill: "2nd Floor, Hashtag Cafe Building, BH Road / S S Circle",
      buildingNote:
        "Calm, parent-trusted stay for students and working women in Ashok Nagar, Tumkur",
      dossierTitle: "Residence overview",
      dossierFloorLabel: "Building",
      dossierFloorValue: "2nd Floor, Hashtag Cafe bldg",
      dossierRentLabel: "Starting rent",
      dossierRentValue: "From ₹6,000 / month",
      dossierSecurityLabel: "Security",
      dossierSecurityValue: "24×7 CCTV · Attached baths",
      dossierPlusCodeLabel: "Plus Code",
    },
    trustStrip: {
      ratingTitle: "4.9 / 5 rating",
      ratingSub: "34 Google & 12 Justdial reviews",
      cctvTitle: "24×7 CCTV",
      cctvSub: "Women's hostel monitoring",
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
      roomsTitle: "Monthly stay starting from ₹6,000",
      roomsSubtitle:
        "Only confirmed pricing is listed here. Call management for bed availability, sharing types, and deposit terms.",
      roomsCta: "Room details & rules",
      galleryEyebrow: "Property preview",
      galleryTitle: "Building guide and room photo slots",
      gallerySubtitle:
        "Located in the terracotta and blue-glass building above Hashtag Cafe. Real room photos are pending from the owner; no stock room photos are used.",
      galleryCta: "Open full gallery",
      reviewsEyebrow: "Student & parent feedback",
      reviewsTitle: "Homely atmosphere, safety, and tasty food",
      reviewsSubtitle:
        "Published Google Maps reviews from residents and visiting families",
      reviewsThemeLabel: "Guests mention:",
      reviewsGoogleLink: "Read all reviews on Google",
      reviewsAllPageLink: "All testimonials",
      locationEyebrow: "University location",
      locationTitle: "Opposite Tumkur University on BH Road",
      locationSubtitle:
        "Direct access to public transport near S S Circle and Ashok Nagar",
      directionsBtn: "Get Directions",
      plusCodeLabel: "Plus Code",
      distancesConfirmedTitle: "Confirmed landmark",
      distancesTodoTitle: "Other distances (to confirm)",
      distancesTodoHint:
        "Exact travel times to the Bus Stand, Railway Station, and nearest hospital will be added once confirmed by the owner.",
      faqEyebrow: "Common questions",
      faqTitle: "Clear answers for students and parents",
      faqSubtitle:
        "Policies not yet published — such as meal timings, curfew, and deposit terms — are noted openly for you to confirm on call",
      finalCtaTitle: "Planning a stay near Tumkur University?",
      finalCtaSubtitle:
        "Speak directly with Shri Sarva Ladies PG management to check bed availability, food details, and visiting hours",
    },
    rooms: {
      pageTitle: "Rooms & Monthly Rent",
      pageSubtitle:
        "Starting from ₹6,000/month for women students and working professionals opposite Tumkur University",
      startingBadge: "Starting tariff",
      confirmBannerTitle: "Details to confirm before booking",
      foodSectionTitle: "Food & dining",
      rulesSectionTitle: "House rules & policies",
      rulesVisitorLabel: "Visitor policy",
      rulesCurfewLabel: "Gate / curfew timings",
      rulesNoticeLabel: "Notice period",
      rulesDepositLabel: "Security deposit & refund",
      todoCallNote: "Call 08460 204891 to confirm",
      enquireBtn: "Enquire for availability",
    },
    amenitiesPage: {
      pageTitle: "Amenities & Women's Safety",
      pageSubtitle:
        "Verified facilities from the PG's promo poster, built around comfort, hygiene, and parent peace of mind",
      safetyFocusTitle: "Built for safety and homely comfort",
      safetyFocusBody:
        "Shri Sarva is strictly a women's PG and girls' hostel. With 24×7 CCTV monitoring, attached bathrooms, 24-hour hot water, and responsive on-site management noted by residents, outstation students settle in with confidence.",
      foodBannerTitle: "Resident feedback on food",
      foodBannerBody:
        "While the daily menu and meal timings are not yet published, food taste and satisfaction are among the most frequently praised points in Google reviews.",
    },
    galleryPage: {
      pageTitle: "Photo Gallery",
      pageSubtitle:
        "Select any card to inspect it in the lightbox viewer",
      filterAll: "All",
      filterExterior: "Building & location",
      filterRooms: "Rooms & bath",
      filterCommon: "Dining & utility",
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
        "2nd Floor, Hashtag Cafe building, opposite Tumkur University, 3rd Cross, BH Road / S S Circle, Ashok Nagar, Tumkur",
      addressCardTitle: "Address",
      pincodeNote:
        "Pincode note: 572101 (Justdial) vs 572102 (Google) — owner to confirm exact pincode",
      hoursCardTitle: "Visiting & open hours",
      hoursConflictNote:
        "Online listings conflict (Open 24 hrs on Justdial vs closes 10 PM on Google). Call before arriving to confirm visiting hours.",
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
        "Send a visit request or message on WhatsApp. Parents and students can call directly to clarify room, food, and safety questions.",
      formTitle: "Book a visit or room enquiry",
      formSubtitle:
        "Submitting records your enquiry and opens a prefilled WhatsApp message link",
      nameLabel: "Student or parent name",
      namePlaceholder: "Full name",
      phoneLabel: "Mobile or WhatsApp number",
      phonePlaceholder: "10-digit mobile number",
      sharingLabel: "Preferred sharing type",
      sharingOptions: {
        ask: "Share options and rent",
        single: "Single room (if available)",
        double: "2-sharing",
        triple: "3-sharing / multi-sharing",
      },
      moveInLabel: "Expected move-in date",
      messageLabel: "Questions (food, deposit, timings)",
      messagePlaceholder:
        "Mention if you are a Tumkur University student or working professional",
      submitBtn: "Submit enquiry",
      submittingBtn: "Sending enquiry...",
      whatsappDirectBtn: "Message on WhatsApp",
      successTitle: "Enquiry received",
      successBody:
        "For the fastest reply on current bed availability and visiting hours, send this message via WhatsApp or call 08460 204891.",
      sendViaWhatsappBtn: "Send via WhatsApp",
      errorFallback:
        "Could not submit right now. Please call 08460 204891 or message directly on WhatsApp.",
      directCardTitle: "Direct contact",
      primaryPhoneLabel: "Primary phone",
      secondaryPhoneLabel: "Alternate numbers (to confirm)",
      secondaryConfirmNote:
        "Partly legible on promo video thumbnail — confirm availability with management",
      hoursLabel: "Visiting hours",
    },
    badges: {
      confirm: "To confirm",
      todo: "Pending",
      placeholder: "Architectural guide",
    },
    footer: {
      about:
        "Women's PG and girls' hostel established in 2024, opposite Tumkur University on BH Road / S S Circle, Ashok Nagar, Tumkur.",
      quickLinks: "Pages",
      contactTitle: "Address & phone",
      visitingHoursLabel: "Visiting hours:",
      rights: "Shri Sarva Ladies PG, Tumkur",
      parentNote: "Exclusively for women students and working women",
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
      eyebrow: "ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು · ಸ್ಥಾಪನೆ 2024 · ಮಹಿಳೆಯರಿಗೆ ಮಾತ್ರ",
      ctaCall: "ಕರೆ ಮಾಡಿ 08460 204891",
      ctaWhatsapp: "ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ",
      ctaVisit: "ಭೇಟಿ ಕಾಯ್ದಿರಿಸಿ",
      ratingSummary: "Google (34) ಮತ್ತು Justdial (12) ವಿಮರ್ಶೆಗಳಲ್ಲಿ 4.9 / 5 ರೇಟಿಂಗ್",
      hoursBanner: "ಭೇಟಿ ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸಲು ಕರೆ ಮಾಡಿ",
      landmarkPill: "2ನೇ ಮಹಡಿ, ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್ ಕೆಫೆ ಕಟ್ಟಡ, ಬಿ.ಎಚ್. ರೋಡ್ / ಎಸ್.ಎಸ್. ಸರ್ಕಲ್",
      buildingNote:
        "ತುಮಕೂರಿನ ಅಶೋಕ ನಗರದಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿನಿಯರು ಮತ್ತು ಉದ್ಯೋಗಸ್ಥ ಮಹಿಳೆಯರಿಗೆ ಸುರಕ್ಷಿತ ಹಾಗೂ ವಿಶ್ವಾಸಾರ್ಹ ವಸತಿ",
      dossierTitle: "ವಸತಿ ವಿವರ",
      dossierFloorLabel: "ಕಟ್ಟಡ",
      dossierFloorValue: "2ನೇ ಮಹಡಿ, ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್ ಕೆಫೆ ಮೇಲೆ (ಟೆರಾಕೋಟಾ ಮತ್ತು ನೀಲಿ ಗಾಜು)",
      dossierRentLabel: "ಆರಂಭಿಕ ಬಾಡಿಗೆ",
      dossierRentValue: "ತಿಂಗಳಿಗೆ ₹6,000 ರಿಂದ",
      dossierSecurityLabel: "ಸುರಕ್ಷತೆ",
      dossierSecurityValue: "24×7 ಸಿಸಿಟಿವಿ · ಅಟ್ಯಾಚ್ಡ್ ಬಾತ್‌ರೂಮ್",
      dossierPlusCodeLabel: "ಪ್ಲಸ್ ಕೋಡ್",
    },
    trustStrip: {
      ratingTitle: "4.9 / 5 ರೇಟಿಂಗ್",
      ratingSub: "34 Google ಮತ್ತು 12 Justdial ವಿಮರ್ಶೆಗಳು",
      cctvTitle: "24×7 ಸಿಸಿಟಿವಿ",
      cctvSub: "ಮಹಿಳೆಯರ ಸುರಕ್ಷತೆಗೆ ಆದ್ಯತೆ",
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
      roomsTitle: "ತಿಂಗಳಿಗೆ ₹6,000 ರಿಂದ ಪ್ರಾರಂಭವಾಗುವ ವಸತಿ",
      roomsSubtitle:
        "ಕೇವಲ ದೃಢೀಕೃತ ಬೆಲೆಯನ್ನು ಮಾತ್ರ ತೋರಿಸಲಾಗಿದೆ. ಹಾಸಿಗೆ ಲಭ್ಯತೆ, ಶೇರಿಂಗ್ ಆಯ್ಕೆಗಳು ಮತ್ತು ಠೇವಣಿ ವಿವರಗಳಿಗೆ ಕರೆ ಮಾಡಿ.",
      roomsCta: "ಕೊಠಡಿ ವಿವರ ಮತ್ತು ನಿಯಮಗಳು",
      galleryEyebrow: "ಕಟ್ಟಡದ ನೋಟ",
      galleryTitle: "ಕಟ್ಟಡ ಮತ್ತು ಗ್ಯಾಲರಿ ಮಾಹಿತಿ",
      gallerySubtitle:
        "ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್ ಕೆಫೆ ಮೇಲಿನ ಟೆರಾಕೋಟಾ ಮತ್ತು ನೀಲಿ ಗಾಜಿನ ಕಟ್ಟಡದಲ್ಲಿದೆ. ಕೊಠಡಿಯ ನಿಜವಾದ ಫೋಟೋಗಳನ್ನು ಮಾಲೀಕರು ಸೇರಿಸಲಿದ್ದಾರೆ; ನಕಲಿ ಸ್ಟಾಕ್ ಫೋಟೋಗಳನ್ನು ಬಳಸುವುದಿಲ್ಲ.",
      galleryCta: "ಸಂಪೂರ್ಣ ಗ್ಯಾಲರಿ ತೆರೆಯಿರಿ",
      reviewsEyebrow: "ವಿದ್ಯಾರ್ಥಿನಿಯರು ಮತ್ತು ಪೋಷಕರ ಅಭಿಪ್ರಾಯ",
      reviewsTitle: "ಮನೆಯಂತಹ ವಾತಾವರಣ, ಸುರಕ್ಷತೆ ಮತ್ತು ರುಚಿಕರ ಊಟ",
      reviewsSubtitle:
        "Google Maps ನಲ್ಲಿ ನಿವಾಸಿಗಳು ಮತ್ತು ಕುಟುಂಬದವರು ನೀಡಿದ ವಿಮರ್ಶೆಗಳು",
      reviewsThemeLabel: "ಅತಿಥಿಗಳ ಅಭಿಪ್ರಾಯ:",
      reviewsGoogleLink: "Google ನಲ್ಲಿ ಎಲ್ಲಾ ವಿಮರ್ಶೆಗಳನ್ನು ಓದಿ",
      reviewsAllPageLink: "ಎಲ್ಲಾ ವಿಮರ್ಶೆಗಳನ್ನು ನೋಡಿ",
      locationEyebrow: "ಪ್ರಮುಖ ಸ್ಥಳ",
      locationTitle: "ಬಿ.ಎಚ್. ರೋಡ್‌ನಲ್ಲಿ ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು",
      locationSubtitle:
        "ಎಸ್.ಎಸ್. ಸರ್ಕಲ್ ಮತ್ತು ಅಶೋಕ ನಗರದ ಸಾರ್ವಜನಿಕ ಸಾರಿಗೆಗೆ ಹತ್ತಿರ",
      directionsBtn: "Google Maps ನಲ್ಲಿ ದಾರಿ ನೋಡಿ",
      plusCodeLabel: "ಪ್ಲಸ್ ಕೋಡ್",
      distancesConfirmedTitle: "ದೃಢೀಕೃತ ಸ್ಥಳ",
      distancesTodoTitle: "ಇತರೆ ದೂರದ ವಿವರ (ದೃಢೀಕರಿಸಬೇಕಿದೆ)",
      distancesTodoHint:
        "ಬಸ್ ನಿಲ್ದಾಣ, ರೈಲ್ವೆ ನಿಲ್ದಾಣ ಮತ್ತು ಆಸ್ಪತ್ರೆಯ ನಿಖರ ದೂರವನ್ನು ಮಾಲೀಕರು ದೃಢೀಕರಿಸಿದ ನಂತರ ಸೇರಿಸಲಾಗುವುದು.",
      faqEyebrow: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
      faqTitle: "ವಿದ್ಯಾರ್ಥಿನಿಯರು ಮತ್ತು ಪೋಷಕರಿಗೆ ಸ್ಪಷ್ಟ ಮಾಹಿತಿ",
      faqSubtitle:
        "ಊಟದ ಮೆನು, ಕರ್ಫ್ಯೂ ಅಥವಾ ಠೇವಣಿ ನಿಯಮಗಳನ್ನು ಮಾಲೀಕರಿಂದ ದೃಢೀಕರಿಸಬೇಕಾದಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಸೂಚಿಸಲಾಗಿದೆ",
      finalCtaTitle: "ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಹತ್ತಿರ ಪಿಜಿ ಹುಡುಕುತ್ತಿದ್ದೀರಾ?",
      finalCtaSubtitle:
        "ಪ್ರಸ್ತುತ ಕೊಠಡಿ ಲಭ್ಯತೆ, ಊಟದ ವಿವರ ಮತ್ತು ಭೇಟಿ ಸಮಯಕ್ಕಾಗಿ ಶ್ರೀ ಸರ್ವ ಲೇಡೀಸ್ ಪಿಜಿ ಆಡಳಿತ ಮಂಡಳಿಯನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ",
    },
    rooms: {
      pageTitle: "ಕೊಠಡಿಗಳು ಮತ್ತು ತಿಂಗಳ ಬಾಡಿಗೆ",
      pageSubtitle:
        "ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು ವಿದ್ಯಾರ್ಥಿನಿಯರು ಮತ್ತು ಉದ್ಯೋಗಸ್ಥ ಮಹಿಳೆಯರಿಗೆ ತಿಂಗಳಿಗೆ ₹6,000 ರಿಂದ ಪ್ರಾರಂಭ",
      startingBadge: "ಆರಂಭಿಕ ದರ",
      confirmBannerTitle: "ಬುಕಿಂಗ್ ಮುನ್ನ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಬೇಕಾದ ವಿವರಗಳು",
      foodSectionTitle: "ಊಟ ಮತ್ತು ಆಹಾರ ವ್ಯವಸ್ಥೆ",
      rulesSectionTitle: "ಪಿಜಿ ನಿಯಮಗಳು",
      rulesVisitorLabel: "ಸಂದರ್ಶಕರ ನಿಯಮ",
      rulesCurfewLabel: "ರಾತ್ರಿ ಪ್ರವೇಶ / ಕರ್ಫ್ಯೂ ಸಮಯ",
      rulesNoticeLabel: "ನೋಟಿಸ್ ಅವಧಿ",
      rulesDepositLabel: "ಭದ್ರತಾ ಠೇವಣಿ ಮತ್ತು ಮರುಪಾವತಿ",
      todoCallNote: "ಖಚಿತಪಡಿಸಲು 08460 204891 ಗೆ ಕರೆ ಮಾಡಿ",
      enquireBtn: "ಲಭ್ಯತೆ ವಿಚಾರಿಸಿ",
    },
    amenitiesPage: {
      pageTitle: "ಸೌಲಭ್ಯಗಳು ಮತ್ತು ಮಹಿಳೆಯರ ಸುರಕ್ಷತೆ",
      pageSubtitle:
        "ಸ್ವಚ್ಛತೆ, ಅನುಕೂಲ ಮತ್ತು ಪೋಷಕರ ನೆಮ್ಮದಿಗಾಗಿ ಪ್ರಚಾರ ಪೋಸ್ಟರ್‌ನಲ್ಲಿ ದೃಢೀಕರಿಸಿದ ಸೌಲಭ್ಯಗಳು",
      safetyFocusTitle: "ಸುರಕ್ಷತೆ ಮತ್ತು ಮನೆಯಂತಹ ವಾತಾವರಣ",
      safetyFocusBody:
        "ಶ್ರೀ ಸರ್ವ ಕೇವಲ ಮಹಿಳೆಯರಿಗಾಗಿ ಮೀಸಲಾದ ಪಿಜಿ ಆಗಿದೆ. 24×7 ಸಿಸಿಟಿವಿ ಕಣ್ಗಾವಲು, ಅಟ್ಯಾಚ್ಡ್ ಬಾತ್‌ರೂಮ್, 24 ಗಂಟೆ ಬಿಸಿ ನೀರು ಮತ್ತು ಸಹಕಾರಿ ಆಡಳಿತ ಮಂಡಳಿಯಿಂದಾಗಿ ಹೊರಗಿನಿಂದ ಬರುವ ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ ಸುರಕ್ಷಿತ ಅನುಭವ ನೀಡುತ್ತದೆ.",
      foodBannerTitle: "ಊಟದ ಬಗ್ಗೆ ನಿವಾಸಿಗಳ ಅಭಿಪ್ರಾಯ",
      foodBannerBody:
        "ದೈನಂದಿನ ಮೆನು ಮತ್ತು ಸಮಯ ಇನ್ನೂ ಪ್ರಕಟವಾಗಿಲ್ಲ, ಆದರೆ Google ವಿಮರ್ಶೆಗಳಲ್ಲಿ ಇಲ್ಲಿನ ಊಟದ ರುಚಿಯನ್ನು ಅತಿ ಹೆಚ್ಚು ಮೆಚ್ಚಲಾಗಿದೆ.",
    },
    galleryPage: {
      pageTitle: "ಫೋಟೋ ಗ್ಯಾಲರಿ",
      pageSubtitle:
        "ದೊಡ್ಡದಾಗಿ ನೋಡಲು ಯಾವುದೇ ಚಿತ್ರದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ",
      filterAll: "ಎಲ್ಲಾ",
      filterExterior: "ಕಟ್ಟಡ ಮತ್ತು ಸ್ಥಳ",
      filterRooms: "ಕೊಠಡಿ ಮತ್ತು ಬಾತ್‌ರೂಮ್",
      filterCommon: "ಊಟ ಮತ್ತು ವಾಷಿಂಗ್",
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
        "2ನೇ ಮಹಡಿ, ಹ್ಯಾಶ್‌ಟ್ಯಾಗ್ ಕೆಫೆ ಕಟ್ಟಡ, ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು, 3ನೇ ಕ್ರಾಸ್, ಬಿ.ಎಚ್. ರೋಡ್ / ಎಸ್.ಎಸ್. ಸರ್ಕಲ್, ಅಶೋಕ ನಗರ, ತುಮಕೂರು",
      addressCardTitle: "ಪಿಜಿ ವಿಳಾಸ",
      pincodeNote:
        "ಪಿನ್‌ಕೋಡ್ ಸೂಚನೆ: 572101 (Justdial) vs 572102 (Google) — ನಿಖರ ಪಿನ್‌ಕೋಡ್ ಖಚಿತಪಡಿಸಬೇಕಿದೆ",
      hoursCardTitle: "ಭೇಟಿ ಮತ್ತು ತೆರೆಯುವ ಸಮಯ",
      hoursConflictNote:
        "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ವಿಭಿನ್ನ ಸಮಯ ತೋರಿಸಲಾಗಿದೆ (Justdial: 24 ಗಂಟೆ, Google: ರಾತ್ರಿ 10 ಗಂಟೆಗೆ ಮುಚ್ಚುತ್ತದೆ). ಭೇಟಿ ನೀಡುವ ಮೊದಲು ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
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
        "ಭೇಟಿ ವಿನಂತಿಯನ್ನು ಕಳುಹಿಸಿ ಅಥವಾ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಸಂದೇಶ ಕಳುಹಿಸಿ. ಕೊಠಡಿ, ಊಟ ಮತ್ತು ಸುರಕ್ಷತಾ ಪ್ರಶ್ನೆಗಳಿಗೆ ಪೋಷಕರು ಕರೆ ಮಾಡಬಹುದು.",
      formTitle: "ಭೇಟಿ ಕಾಯ್ದಿರಿಸಿ ಅಥವಾ ಕೊಠಡಿ ವಿಚಾರಣೆ",
      formSubtitle:
        "ಸಲ್ಲಿಸಿದ ನಂತರ ನೇರವಾಗಿ ವಾಟ್ಸಾಪ್ ಸಂದೇಶ ಕಳುಹಿಸುವ ಲಿಂಕ್ ಸಿಗುತ್ತದೆ",
      nameLabel: "ವಿದ್ಯಾರ್ಥಿನಿ ಅಥವಾ ಪೋಷಕರ ಹೆಸರು",
      namePlaceholder: "ಪೂರ್ಣ ಹೆಸರು",
      phoneLabel: "ಮೊಬೈಲ್ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಸಂಖ್ಯೆ",
      phonePlaceholder: "10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      sharingLabel: "ಬೇಕಾದ ಶೇರಿಂಗ್ ವಿಧ",
      sharingOptions: {
        ask: "ಆಯ್ಕೆಗಳು ಮತ್ತು ಬಾಡಿಗೆ ತಿಳಿಸಿ",
        single: "ಸಿಂಗಲ್ ಕೊಠಡಿ (ಲಭ್ಯವಿದ್ದರೆ)",
        double: "2-ಶೇರಿಂಗ್",
        triple: "3-ಶೇರಿಂಗ್ / ಮಲ್ಟಿ-ಶೇರಿಂಗ್",
      },
      moveInLabel: "ಸೇರುವ ನಿರೀಕ್ಷಿತ ದಿನಾಂಕ",
      messageLabel: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಗಳು (ಊಟ, ಠೇವಣಿ, ಸಮಯ)",
      messagePlaceholder:
        "ನೀವು ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ವಿದ್ಯಾರ್ಥಿನಿಯೇ ಅಥವಾ ಉದ್ಯೋಗಸ್ಥ ಮಹಿಳೆಯೇ ಎಂದು ತಿಳಿಸಿ",
      submitBtn: "ವಿಚಾರಣೆ ಸಲ್ಲಿಸಿ",
      submittingBtn: "ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...",
      whatsappDirectBtn: "ವಾಟ್ಸಾಪ್ ಚಾಟ್ ಮಾಡಿ",
      successTitle: "ನಿಮ್ಮ ವಿಚಾರಣೆ ಸ್ವೀಕರಿಸಲಾಗಿದೆ",
      successBody:
        "ತಕ್ಷಣದ ಮಾಹಿತಿಗಾಗಿ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಸಂದೇಶ ಕಳುಹಿಸಿ ಅಥವಾ 08460 204891 ಗೆ ಕರೆ ಮಾಡಿ.",
      sendViaWhatsappBtn: "ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಕಳುಹಿಸಿ",
      errorFallback:
        "ಈಗ ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು 08460 204891 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮಾಡಿ.",
      directCardTitle: "ನೇರ ಸಂಪರ್ಕ",
      primaryPhoneLabel: "ಮುಖ್ಯ ದೂರವಾಣಿ",
      secondaryPhoneLabel: "ಪರ್ಯಾಯ ಸಂಖ್ಯೆಗಳು (ಖಚಿತಪಡಿಸಬೇಕಿದೆ)",
      secondaryConfirmNote:
        "ಪ್ರಚಾರ ವೀಡಿಯೊ ಚಿತ್ರದಲ್ಲಿ ಕಂಡ ಸಂಖ್ಯೆಗಳು — ಮಾಲೀಕರೊಂದಿಗೆ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ",
      hoursLabel: "ಭೇಟಿ ಸಮಯ",
    },
    badges: {
      confirm: "ಖಚಿತಪಡಿಸಿ",
      todo: "ಬಾಕಿ ಇದೆ",
      placeholder: "ಮಾದರಿ ಚಿತ್ರ",
    },
    footer: {
      about:
        "2024ರಲ್ಲಿ ಸ್ಥಾಪನೆಯಾದ ಮಹಿಳೆಯರ ಪಿಜಿ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿನಿಯರ ವಸತಿ ನಿಲಯ — ತುಮಕೂರಿನ ಬಿ.ಎಚ್. ರೋಡ್ / ಎಸ್.ಎಸ್. ಸರ್ಕಲ್‌ನಲ್ಲಿ ತುಮಕೂರು ವಿಶ್ವವಿದ್ಯಾಲಯದ ಎದುರು.",
      quickLinks: "ಪುಟಗಳು",
      contactTitle: "ವಿಳಾಸ ಮತ್ತು ದೂರವಾಣಿ",
      visitingHoursLabel: "ಭೇಟಿ ಸಮಯ:",
      rights: "ಶ್ರೀ ಸರ್ವ ಲೇಡೀಸ್ ಪಿಜಿ, ತುಮಕೂರು",
      parentNote: "ವಿದ್ಯಾರ್ಥಿನಿಯರು ಮತ್ತು ಉದ್ಯೋಗಸ್ಥ ಮಹಿಳೆಯರಿಗೆ ಮಾತ್ರ",
    },
  },
};
