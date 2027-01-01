# Zunova waitlist

One-page waitlist for Zunova, a Girama Lifescience brand. Built with Next.js, Tailwind CSS, and a Google Apps Script backend that writes to Google Sheets and emails Gmail.

The header and footer use the **new wordmark** from `Doc/CONCEPT 2B.pdf`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Until `GOOGLE_SCRIPT_URL` is set, the form stays in preview mode and does not save.

## Connect Google Sheets and Gmail

1. Open the Google Sheet ``.
2. In the Sheet, open **Extensions → Apps Script**.
3. Replace the default code with `google-apps-script/Code.gs`.
4. Open **Project Settings** and paste `google-apps-script/appsscript.json` into the manifest if you want the listed scopes.
5. In **Project Settings → Script properties**, you can set:
   - `NOTIFY_EMAIL` = ` , `
   - `SPREADSHEET_ID` = ``
   The script already uses these values if the properties are empty.
6. Click **Deploy → New deployment → Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
7. Copy the Web app URL. It ends in `/exec`.
8. Put that URL in `.env.local`:

```bash
GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```

9. Restart `npm run dev`, submit a test row, and check the Sheet and inbox.

The Next.js route `/api/waitlist` validates the form, then forwards the row to Apps Script. That avoids browser CORS problems with Google.

## PWA

On a phone, the site can be added to the home screen. The service worker registers in production builds:

```bash
npm run build
npm start
```

## Languages

English is at `/`. Hindi, Gujarati, Marathi, Punjabi, Malayalam, Tamil and Telugu are at `/hi`, `/gu`, `/mr`, `/pa`, `/ml`, `/ta` and `/te`. English has its own root layout in `src/app/(en)`; the other seven share `src/app/[lang]`, which is built ahead of time for each language. Every page has its own `<html lang>`, title, description, hreflang links, structured data and script font.

The header switch shows English, Hindi and Gujarati. The footer lists all eight languages. Both keep UTM tags. Old `?lang=hi` and `?lang=gu` links redirect to `/hi` and `/gu`, and `/en` redirects to `/`.

- The list of languages is in `src/lib/langs.ts`.
- Copy is in `src/lib/copy.ts` (English, Hindi, Gujarati) and `src/lib/translations/` (the other five). The five newer translations were drafted by AI and need a native speaker's check.
- Titles, descriptions, hreflang and structured data are built from the copy in `src/lib/seo.ts`.
- Each page has its own share image (WhatsApp, Facebook, X) showing its headline: `public/og.png` for English and `public/og/<code>.png` for the others. They are fixed files, so **after changing a headline (`h1`), run `node scripts/og-images.mjs`** and check the new images. The script needs Google Chrome and does not change the English image.

To add another language: add it to `src/lib/langs.ts`, add its copy file in `src/lib/translations/` and list it in `TEXT` in `src/lib/copy.ts`, add its font in `src/fonts/indic.ts` and `scripts/og-images.mjs`, run that script to make its share image, add it to `LANG_LABELS` in `google-apps-script/Code.gs`, and add it to the page list in `public/llms.txt`.

## Search and AI files

- `/robots.txt` and `/sitemap.xml` come from `src/app/robots.ts` and `src/app/sitemap.ts`.
- `/llms.txt` is a plain summary of the brand for AI tools. It is a static file in `public/`, so update it when the products or launch status change.
- `/.well-known/security.txt` gives a contact for security reports. **Its `Expires` date must be renewed before 30 December 2027.**

## What the form collects

Required: name, WhatsApp number, 18+ WhatsApp consent.

Optional: city, email.

Optional research, with a separate consent: role, stage, diet, and current difficulties. The form asks people not to send medicine names, doses, weight, or lab reports.
