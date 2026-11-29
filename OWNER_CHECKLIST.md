# Shri Sarva Boys & Girls PG — Owner Checklist (`CONFIRM` / `TODO`)

All business data is centralized in [`lib/site.ts`](lib/site.ts). Nothing has been invented—every unverified field is marked `CONFIRM` or `TODO`.

## Confirmed by Owner

- **Locality**: Siddaganga Badavane, Tumakuru (opposite Tumkur University, 2nd Floor Hashtag Cafe building, BH Road / S S Circle)
- **Gate Closing & Entry**: Gate entry allowed until **10:00 PM**; **24-hour entry is not available**
- **Monthly Rent & Deposit**:
  - Triple sharing: **₹5,000 – ₹8,000 / month**
  - Double sharing: **₹6,000 – ₹10,000 / month**
  - Single sharing: **₹9,000 – ₹12,000 / month**
  - Security deposit: **₹2,000**
- **Meals / Mess**: Food / mess facility is available (weekly menu shared separately)
- **Rules**: Visitor & notice-period rules follow PG management guidelines
- **Google Maps Listing & Coordinates**: `https://maps.app.goo.gl/G5FcvbEZGe3HUyxC9` (`13.3357579, 77.1181913`)
- **Exterior & Interior Photos**: `public/images/heroimg.jpeg`, `public/images/buildingexterior.jpeg`, `public/images/bedroom.jpeg`, `public/images/bedroom2.jpeg`, and `public/images/washing.jpeg` integrated into the hero and gallery

## Remaining Items to `CONFIRM`

1. **Pincode (`572101` vs `572102`)**
   - Confirm the exact pincode for Siddaganga Badavane, update `site.address.pincode` in `lib/site.ts`, and add `postalCode` to `LodgingJsonLd` in `components/LodgingJsonLd.tsx`.
2. **WhatsApp & Secondary Phone Numbers**
   - Confirm whether `08460204891` supports WhatsApp, or replace `whatsappNumberE164` with the owner's direct WhatsApp mobile.
   - Verify the two partly legible numbers from the promo video thumbnail: `8747870399` and `9743267887`.
3. **Individual Review Star Ratings**
   - All 6 Google testimonials currently display 5 stars where individual star counts were not visible in source screenshots (`ratingConfirmed: false`).

## Remaining Items marked `TODO`

1. **Additional Interior Photos (`/public/images/`)**
   - Real exterior, bedroom, and washing machine photos are live; optional photos of attached bathrooms and mess dining area can be added anytime.
2. **Weekly Food Menu & Meal Timings**
   - Share the weekly menu (and meal timings) to publish directly on `/rooms` and `/amenities`.
3. **Cropped Line on Kannada Promo Poster**
   - The last line of the owner's Kannada promo poster was cropped (`site.posterCroppedNote`). Confirm and add the missing amenity if applicable.
4. **Exact Distances**
   - Currently displays *"Opposite Tumkur University"*. Add confirmed travel times/distances to Tumkur Bus Stand, Tumkur Railway Station, and nearest hospital.
5. **Enquiry Email Delivery**
   - Set `RESEND_API_KEY` and `ENQUIRY_TO_EMAIL` in `.env.local` / Vercel Environment Variables so `/api/enquiry` sends email alerts in addition to WhatsApp prefill.
