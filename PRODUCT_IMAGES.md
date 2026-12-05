# Product photo repair

## Root cause

All 13 product database records used relative `/__l5e/assets-v1/<asset-id>/<filename>.jpg` URLs. These are Lovable-hosted media endpoints, not files in Netlify's public directory. On Netlify the browser requested the same paths from Netlify, which does not serve those endpoints. The original files exist: all 13 URLs returned HTTP 200 with `image/jpeg` from the shop's published Lovable host. No filename or capitalization changes were necessary.

## Fix

`src/lib/images.ts` resolves Lovable media paths to the absolute original host, `https://just-glow-skincare-shop.lovable.app`. Every product image rendering location uses that helper: shared product cards, product detail pages, persisted shopping bags, and management thumbnails. Collection images use it too; local `/images/` paths and existing absolute URLs are unchanged. Future private-storage uploads retain the existing public image proxy rather than exposing the bucket. Product social preview tags use the same resolved photo.

No product data, prices, descriptions, categories, layouts, original photos, or bucket policies were changed.

## Actual locations and repository contents

- Current customer-uploaded photos: Lovable's hosted asset service. The complete product-to-photo URL inventory is below.
- Original uploads are available in this project's user uploads, with `Just_glow_*.jfif.jpeg` names (including the `jfif-2.jpeg` Combo upload).
- Four existing pointers are tracked under `src/assets/products/`: Body Treat Soap, Lotion + Soap Bundle, Combo, and Triple Action Scar Removal. Other current media references come from the product database, not image imports.
- Eleven earlier product images remain tracked under `public/images/products/`, but are not the current uploaded product photos; they were not substituted for the customer's photos.
- All five collection photos remain tracked under `public/images/collections/`. Vite copies its public directory to build output.
- The `product-images` storage bucket is private and currently contains no files. None of the 13 current photos use that bucket, so changing its visibility would not fix this problem.
- Hosted photo binaries intentionally remain outside Git. The repair includes the URL resolver, tests, and this complete source-controlled inventory; it does not claim that the hosted binaries are bundled in Netlify's build.

## Verification

- All 13 original hosted photo URLs: HTTP 200, `image/jpeg`.
- Live preview: homepage favourites/latest products, shop (13 photos), all 13 product details, all five collection pages, collection index, and a populated cart rendered images with positive natural dimensions.
- Shop verified at 923×537 and 390×844; no product image HTTP errors across the browser checks.
- Five focused tests passed (image resolution and route regression); preview build check passed.
- Management thumbnails use the shared fix, but authenticated management was not separately exercised.
- Netlify deployment itself still needs the updated commit redeployed. Its URL was requested but not provided at verification time, so the external deployed page and its build artifact were not directly verified. Keeping the original Lovable image host available is required for these hosted URLs.

## Files changed

- `src/lib/images.ts` (new shared URL resolver)
- `src/lib/images.test.ts` (new regression tests)
- `src/components/site/ProductCard.tsx`
- `src/components/site/CollectionCard.tsx`
- `src/routes/product.$slug.tsx`
- `src/routes/cart.tsx`
- `src/routes/admin.tsx`
- `src/routes/collections.$slug.tsx` (missing social-card metadata)
- `AGENTS.md` (image hosting architecture rule)
- `roadmap.md` (repair checklist)
- `PRODUCT_IMAGES.md` (this report and photo inventory)

## Verified photo inventory
| Product | Original hosted photo (verified HTTP 200) |
| --- | --- |
| Just Glow Triple Action Scar Removal | https://just-glow-skincare-shop.lovable.app/__l5e/assets-v1/345e82aa-02df-4a1d-8b94-3150dc70d789/triple_action_scar_removal_10k.jpg |
| Just Glow Miracle Oil for Redness of Face & Glowing Skin | https://just-glow-skincare-shop.lovable.app/__l5e/assets-v1/c43965be-985a-4342-b829-6c1acdbc3281/miracle_oil_for_redness_of_face_and_glowing_skin_5k.jpg |
| Just Glow Radiance Shield Cream | https://just-glow-skincare-shop.lovable.app/__l5e/assets-v1/4b72f4b7-fff5-43d7-8e39-946f4375ce2e/radiance_shield_cream_10k.jpg |
| Just Glow Extra Lightening Lotion | https://just-glow-skincare-shop.lovable.app/__l5e/assets-v1/2630a4bc-fa93-4f37-b147-1e12191679ca/extra_lightening_lotion_10k.jpg |
| Just Glow Combo | https://just-glow-skincare-shop.lovable.app/__l5e/assets-v1/7d2b4954-4914-462d-bc05-14a2ddea864e/just_glow_combo_52k.jpg |
| Just Glow Extra Lightening Lotion + Soap Bundle | https://just-glow-skincare-shop.lovable.app/__l5e/assets-v1/baccc30e-85f5-49a8-94d2-ed72ef0ec860/extra_lightening_lotion_soap_20k.jpg |
| Just Glow Super Lightening Body Milk Lotion | https://just-glow-skincare-shop.lovable.app/__l5e/assets-v1/c298c1d7-add5-4ede-93ac-0cd258eefac9/super_lightening_body_milk_lotion_10k.jpg |
| Just Glow Super Lightening Face Cream | https://just-glow-skincare-shop.lovable.app/__l5e/assets-v1/c7a580ca-7f1e-493e-89c6-8bba4f66aa08/super_lightening_face_cream_8k.jpg |
| Just Glow Body Treat Soap | https://just-glow-skincare-shop.lovable.app/__l5e/assets-v1/931e07de-40d3-4186-b24e-8dc80c752317/body_treat_soap_8k.jpg |
| Super Lightening Scrub | https://just-glow-skincare-shop.lovable.app/__l5e/assets-v1/a84d5aaa-0b77-403b-b3a9-6d6cb8aca384/super_lightening_scrub_8k.jpg |
| Just Glow Super Lightening Soap | https://just-glow-skincare-shop.lovable.app/__l5e/assets-v1/b88e5fea-2563-463b-a24b-098f3d47300a/super_lightening_soap_8k.jpg |
| Just Glow Extra Lightening Soap | https://just-glow-skincare-shop.lovable.app/__l5e/assets-v1/b988f5f7-43b4-4860-a5fb-31fa1157b2da/extra_lightening_soap_10k.jpg |
| Just Glow Super Lightening Oil | https://just-glow-skincare-shop.lovable.app/__l5e/assets-v1/a816d84c-22b5-4d4f-b5a2-b7596aaf32c6/super_lightening_oil_5k.jpg |
