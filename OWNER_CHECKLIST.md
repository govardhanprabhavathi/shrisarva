# Shri Sarva Ladies PG — Owner Checklist (`CONFIRM` / `TODO`)

All business data is centralized in [`lib/site.ts`](lib/site.ts). Nothing has been invented—every unverified field is marked `CONFIRM` or `TODO` in config and UI. Update [`lib/site.ts`](lib/site.ts) and replace placeholder images in `public/images/` once confirmed with the owner.

## Items to `CONFIRM`

1. **Pincode conflict (`572101` vs `572102`)**
   - Justdial lists `572101`; Google lists `572102`.
   - Update `site.address.pincode` in `lib/site.ts` and add `postalCode` to `LodgingJsonLd` in `components/LodgingJsonLd.tsx`.
2. **Visiting & Closing Hours**
   - Justdial lists *Open 24 hrs*; Google lists *Closes 10 PM*.
   - Currently displays *"Call to confirm visiting hours"*. Confirm actual parent/visitor hours vs. resident entry/curfew hours.
3. **WhatsApp & Secondary Phone Numbers**
   - Confirm whether `08460204891` (Justdial number) supports WhatsApp, or replace `whatsappNumberE164` with the owner's direct WhatsApp mobile.
   - Verify the two partly legible numbers from the promo video thumbnail: `8747870399` and `9743267887`.
4. **Rent, Sharing Types & Deposit (`₹6,000/month`)**
   - Confirm which room type starts at `₹6,000/month` (e.g., 3-sharing / 4-sharing, non-AC vs AC).
   - Confirm tariffs for Single, 2-sharing, 3-sharing, security deposit amount, and whether food is included in the monthly rent.
5. **Google Maps Listing & Coordinates** *(Confirmed via `https://maps.app.goo.gl/G5FcvbEZGe3HUyxC9`)*
   - Exact coordinates (`13.3357579, 77.1181913`) and Google Maps listing link are populated in `lib/site.ts`.
6. **Individual Review Star Ratings**
   - All 6 Google testimonials currently display 5★ where individual star ratings were not visible in source screenshots (`ratingConfirmed: false`).

## Items marked `TODO`

1. **Real Photos (`/public/images/`)**
   - Replace `exterior-facade.webp` and `entrance-landmark.webp` with real exterior photos (terracotta wood-look panels & blue glass above Hashtag Cafe).
   - Replace `room-ac-guide.webp`, `attached-bathroom-guide.webp`, and `common-utility-guide.webp` with real interior photos. *(No stock room photos were used.)*
2. **Cropped Line on Kannada Promo Poster**
   - The last line of the owner's Kannada promo poster was cropped (`site.posterCroppedNote`). Confirm and add the missing amenity if applicable.
3. **Food Menu & Meal Timings**
   - Confirm daily/weekly menu (breakfast, lunch, dinner, veg/non-veg) and meal timings.
4. **House Rules & Policies**
   - Visitor policy (parents/guests)
   - Curfew / gate timings
   - Notice period before vacating
   - Security deposit refund policy
5. **Exact Distances & Coordinates**
   - Currently displays only *"Opposite Tumkur University"*. Add confirmed distances/travel times to:
     - Tumkur Bus Stand
     - Tumkur Railway Station
     - Nearest Hospital
   - Add exact latitude/longitude to `site.address.geo` in `lib/site.ts` to activate `GeoCoordinates` in `LodgingBusiness` JSON-LD.
6. **Enquiry Email Delivery**
   - Set `RESEND_API_KEY` and `ENQUIRY_TO_EMAIL` in `.env.local` / Vercel Environment Variables so `/api/enquiry` sends email alerts in addition to WhatsApp prefill.
