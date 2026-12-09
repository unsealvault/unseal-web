# CURRENT STATE (read this first; older sections below are history and may be outdated)

- Pricing, limits and fees shown in the UI mirror the API (`lib/letter-pricing.ts`): 20/40/60/80 points by text length, 20 points per 10 MB of media, max 10 files and 50 MB, manage fees 15 + 15 points.
- Public pages (About, FAQ, Terms, Privacy, Refund, Pricing) were rewritten to match the backend: letters can be deleted at any time, early unseal exists (15 points), no "recovery tokens", points rules and refund effects are stated, account data / IP / service providers are disclosed in the Privacy Policy.
- Removed dead code: `capsule/paid-letter-checkout.tsx`, `success-card.tsx`, the duplicate `public-vault` page and `public-vault-teaser.tsx`. `/payment` now only confirms that points will be added.
- Register form shows an agreement line linking Terms and Privacy.

---

# Frontend changes — Unseal Points, bonus offers, referral

Matches the API in `api.zip` (see its `API_CHANGES.md`).

## Fixed (old years/paymentToken model → points)
- `graphql/payment.ts`, `hooks/use-payment.ts`: checkout is now `createPaymentCheckout(packageId)`, then poll `paymentStatus(transactionId)` until `credited`, then refresh balance. Payment history uses package/points fields.
- `hooks/use-capsule-form.ts`: no per-letter payment. Sealing requires login; cost is estimated client-side (`lib/letter-pricing.ts`, mirrors the server) and balance is checked. `userId` / `paymentToken` are no longer sent. Errors use `getGraphQLErrorMessage`.
- `lib/auth-fetch.ts`: `sealLetter` removed from the Turnstile list (the API no longer requires it); captcha widget removed from the capsule form.
- Media uploader: audio/video/files are no longer locked for <=2 year letters (more media = more points). Total cap 10 files.
- Delivery dropdown: added "10 Years".
- Home pricing section + FAQ answer rewritten for points. Payment history page rewritten for packages.

## New
- `/points` page: balances, bonus offers (claim), buy packages, referral code/link/stats, birthday date.
- Navbar points badge (red dot when an offer can be claimed), "My Points & Offers" menu item, dashboard banner.
- Register form: optional referral code; `?ref=CODE` links pre-fill it and are remembered for Google sign-in (`lib/referral.ts`).
- Admin: `/admin/campaigns` (create / edit / enable-disable campaigns; claimed counts).
- `/pricing`: "Buy Points" buttons now start checkout (login required).

## Not touched — please review wording
`terms`, `refund`, `privacy`, `about`, `blog` pages may still describe the old "free up to 2 years / pay per letter" pricing.

## Cleanup (form limits and old prices)
- Media uploader: no per-type caps any more (was image 5 / audio 2 / video 1 / file 5, video 15 MB, audio 10 MB, file 5 MB). Same as the pricing calculator: any mix, max 10 files and 60 MB combined (checked on selection).
- `api/uploadthing/core.ts`: video/audio/files up to 64 MB each, images 16 MB, `blob` added so doc/docx/txt/zip upload works (before, only pdf was allowed).
- Removed dead old-model components `capsule/paid-letter-checkout.tsx` and `success-card.tsx` (old per-letter prices, \$3 tip).
- Seal button: removed the duplicate click wrapper (the form submit already handles it).
- Prices removed from terms, privacy, FAQ and contact. Only `/refund` keeps package prices (plus `/pricing`, `/points` and the home pricing section).

## Pricing calculator, home pricing
- Calculator "Seal This Letter": logged in -> goes to the home form and puts the cursor in the textarea (`/?write=1`, handled by `components/compose-focus.tsx`); logged out -> `/login?redirect=/?write=1`, then back to the form after login.
- Calculator: "Custom date" option with a date picker (up to 10 years; 2 years when Bonus Points is selected). Removed the unused `applyPreset`.
- Home pricing section: package tiles are now buy buttons (same checkout as /pricing; login first if needed) with the checkout status note.

## Letter characters in the form
- `letter-composer.tsx`: hard limit 20,000 characters (was no limit; extra text only disabled the seal button silently), live `n / 20,000` counter, and the same tier hints as the calculator (5k free, 10k +10, 15k +20, 20k +30). Helper: `getCharacterTierInfo` in `lib/letter-pricing.ts`.

## Base letter = 20 points
- `lib/letter-pricing.ts` and the pricing calculator: BASE_POINTS 10 -> 20 (matches the API). Plan cards now Essential 20 pts, Memories Plus 50, Time Capsule 70; FAQ, home pricing text, seal button comment updated. Signup bonus (200) now covers 10 Essential letters.


---

# Media pricing by size (step 2)

Matches the API "Media pricing by size" section.
- Media cost = every 10 MB (or part) of total attachments = 10 points (1-10 MB = 10 ... 91-100 MB = 100). Max 10 files, 100 MB total. `lib/letter-pricing.ts` mirrors the server (`getAttachmentPoints({ totalFiles, sizeMB })`, `checkAttachmentLimits({ totalFiles, sizeMB })`).
- Users see the ORIGINAL file size (media uploader, cost) and points are computed from it. Images are still compressed in the background before upload (`lib/prepare-attachments.ts`); the original sizes are sent as `imageOriginalSizes` in `sealLetter`. The server charges max(measured, declared) per image.
- `estimateAttachmentBytes` replaced by `totalAttachmentBytes` (plain sum of file sizes). The media uploader now also shows the points for the selected files.
- Pricing page: slider up to 100 MB, calculator uses the new rule, example cards: Essential 10 pts, Memories Plus 40 pts (up to 30 MB), Time Capsule 110 pts (up to 100 MB); FAQ and home pricing text updated.
- UploadThing route: per-file limit raised to 128MB (accepted size literal); the real 100 MB total cap is checked in the form and the API.
