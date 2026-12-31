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

1. Open the Google Sheet `1Dc2H9uYYSWZb5LFiwYLCezW7DXtuXJ7aO3dlh8qrljE`.
2. In the Sheet, open **Extensions → Apps Script**.
3. Replace the default code with `google-apps-script/Code.gs`.
4. Open **Project Settings** and paste `google-apps-script/appsscript.json` into the manifest if you want the listed scopes.
5. In **Project Settings → Script properties**, you can set:
   - `NOTIFY_EMAIL` = `info@zunovacare.com, koladiyaraj22@gmail.com`
   - `SPREADSHEET_ID` = `1Dc2H9uYYSWZb5LFiwYLCezW7DXtuXJ7aO3dlh8qrljE`
   The script already uses these values if the properties are empty.
6. Click **Deploy → New deployment → Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
7. Copy the Web app URL. It ends in `/exec`.
8. Put that URL in `.env.local`:

```bash
GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/AKfycbxCK3lnGqxndYoFr9NI2CECcMYzrlu5w3HuI1bDmG4A93_QtJRT8WeAQ-EsKO8bfJaiHg/exec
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

English, Hindi, and Gujarati. Use the header switcher, or `?lang=hi` / `?lang=gu`.

## What the form collects

Required: name, WhatsApp number, 18+ WhatsApp consent.

Optional: city, email.

Optional research, with a separate consent: role, stage, diet, and current difficulties. The form asks people not to send medicine names, doses, weight, or lab reports.
