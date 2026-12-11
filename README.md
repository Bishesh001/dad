# Jai Baishno Devi Traders

Website for an agricultural commodity trading and wholesale business in Nepal. Next.js, Tailwind CSS, React Three Fiber, Framer Motion.

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # enquiry validation and WhatsApp message
npm run build && npm start
```

## Where to change things

| What | File |
|---|---|
| Phone numbers, WhatsApp number, page title, description | `lib/constants.ts` |
| Products and descriptions | `lib/products.ts` |
| Colours, fonts, spacing tokens | `app/globals.css` |
| Enquiry rules / WhatsApp message | `lib/validation.ts`, `lib/whatsapp.ts` |
| 3D wheat field | `components/3d/FarmScene.tsx` |

## Images

Replace a file in `public/images/` with the same name and the site picks it up.

| File | Used for | Status |
|---|---|---|
| `owner.jpg` | **Owner's photograph** (portrait, at least 900 px wide) | Supplied |
| `logo.png` | Logo (transparent); also update `app/icon.png` for the browser tab | Supplied |
| `wheat.jpg` | Wheat card, introduction | From the web, 640 px: replace |
| `flax-seeds.jpg` | Flax card | From the web, 533 px: replace |
| `mustard-seeds.jpg` | Mustard card | From the web, 600 px: replace |
| `paddy.jpg` | Paddy card, large banner, link previews | From the web: replace |
| `rice.jpg` | Rice card, introduction | From the web: replace |
| `lentils.jpg` | Lentils card | From the web: replace |
| `cover-poster.jpg` | First frame of the cover video, shown until it loads | Rendered |
| `wheat-field.jpg` | Still of the footer's 3D field, shown while it loads or without WebGL | Rendered from the scene |

## Cover video

`public/videos/cover.mp4` (1600x900, 18 s loop) and `cover-mobile.mp4` (phones), seed to harvest, silent. To use different footage, replace both files and `public/images/cover-poster.jpg`, keeping the names. Keep the plant about 27% from the left and the sky pale, so the title stays readable.

## Before launch

- [ ] **Image rights:** the product photos came from web search results. Replace them with your own or licensed photos.
- [ ] **Third phone number:** `+977 078400006` looks like a 078 landline. It is shown as supplied, but dials `+97778400006`. Confirm it.
- [ ] **Domain:** set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) before building. It drives the canonical URL, sitemap and link previews; until then they point to `example.com`.
