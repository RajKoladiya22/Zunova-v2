# Zunova website audit and improvement plan

**Site:** https://zunovacare.com/ (dev: http://localhost:3000)
**Audited:** 31 December 2026
**Goal:** 500+ valid enquiries from organic traffic and ads
**Brand sources:** Zunova Brand Concept v1.2 (39 pages), Concept 2B logo update

---

## 0. How to use this file

1. Put this file in the project root.
2. Do the **launch blockers** in section 2 first. Do not spend on ads until all five are closed.
3. Paste the Cursor prompts from section 15 one at a time, in order. Test at localhost:3000 after each one.
4. Finish with the QA checklist in section 17.

### What was checked, and how

| Checked | Method |
|---|---|
| Layout at 1440, 1280, 1024, 768 and 375 px | Live site in a real browser, with screenshots and measured element positions |
| Colours, fonts, sizes, spacing, contrast | Computed styles from the live page. Contrast calculated with the WCAG formula |
| Form errors, success state, data sent | Live form with its network call blocked. **Nothing was sent to your sheet** |
| Head tags, headings, schema, robots, sitemap | Live HTML and direct requests |
| Component and file names | Read from the running dev build. It has the same copy and head tags as the live site |
| Hindi and Gujarati | Loaded live. Both work |

### What could not be verified

- **Whether a real submission reaches your Google Sheet.** This needs a real entry, so you must test it (blocker B1).
- **Who can open the Google Sheet**, and whether the deployed Apps Script matches `google-apps-script/Code.gs`. The code itself has now been read (section 3.5).
- **Real-user Core Web Vitals.** No field data or throttled Lighthouse run was available. File sizes below are measured. Speed scores are not claimed.
- **Google indexing status.** Check this in Search Console.
- **Real iPhone and Android devices.** Mobile was emulated.
- One console error, "An unknown error occurred when fetching the script", appeared in the test browser and may relate to the service worker. Check it in Chrome before treating it as a bug.

Findings in section 3 are **confirmed**. General recommendations are kept separate in section 4.

---

## 1. Executive summary

Zunova has a stronger base than most pre-launch sites. The brand identity is distinctive, the tone is honest, the desktop layout is clean, there is no sideways scrolling at any tested width, and all three languages work.

**It is not ready for paid traffic**, for five reasons:

1. The hero product image is labelled **"Pediatric Daily Synbiotic"**, a children's probiotic you are not selling.
2. The form can **refuse to submit without showing an error**.
3. There is **no analytics**, so you cannot tell which channel or ad brings enquiries.
4. The copy links the products to GLP-1 treatment and symptoms, close to what FSSAI challenged in October 2026.
5. Nobody has confirmed that live submissions are saved.

After those, the biggest gains are on mobile. The form starts 668 px down an 812 px screen, the submit button is at 1,244 px, and the page is about 16 screens long.

| Area | Verdict | Main reason |
|---|---|---|
| Brand identity | Strong | Distinctive, consistent palette and type |
| Desktop design | Good | Clear layout, some unreadable accent text |
| Mobile design | Needs work | Form too low, page too long |
| Form and conversion | **Blocked** | Hidden error, no tracking |
| Trust | **Blocked** | Wrong product on the packs |
| SEO | Weak | No canonical, sitemap, robots file, share image or schema |
| AI search (GEO) | Weak | Little factual brand information to quote |
| Compliance | **At risk** | Needs legal review before ads |

---

## 2. Launch blockers

| ID | Blocker | Done when |
|---|---|---|
| **B1** | Confirm that live submissions are saved | You submit one real entry on zunovacare.com and see the row in the sheet. If the page says "This is a preview", `GOOGLE_SCRIPT_URL` is missing on the live server |
| **B2** | Remove the "Pediatric Daily Synbiotic" packs | No image shows a product, age group or claim you are not selling |
| **B3** | Fix the hidden form error | Optional answers can never block a submission silently |
| **B4** | Add tracking | Each enquiry has a source, medium and campaign in the sheet |
| **B5** | Legal review of GLP-1 wording | A food-regulatory lawyer has approved the page and ad copy |

### More on B5

On 8 October 2026 FSSAI issued show-cause notices over **Celevida GLP+**, a protein product from Dr Reddy's and Nestlé Health Science. Amazon, Flipkart and Netmeds also received notices. Reported objections:

- The name and claims created a misleading association with GLP-1/GIP therapies.
- "High protein support for lean muscle preservation during GLP-1/GIP therapies" implied suitability for a specific condition.
- A disclaimer about the name was not enough to correct the overall impression.

These are notices, not final rulings. Zunova's page is more careful, and it says plainly that it does not treat anything. But if a disclaimer did not settle the matter there, you should not rely on yours. **Lower-risk approach:** describe the food and the eating occasion, and leave out the treatment.

This is not legal advice.

---

## 3. Confirmed issues

Priority reflects business impact. File names come from your dev build.

### 3.1 Critical

| ID | Section/Element | Current problem | Why it matters | Recommended fix | Priority | Implementation details |
|---|---|---|---|---|---|---|
| C1 | Product section, image 1 | Tub and sachet read "PEDIATRIC DAILY SYNBIOTIC, probiotic + prebiotic supplement, 30 sachets". The brand guide shows the same label, so this is the original concept art | A children's label on an adult product destroys trust and misdescribes the range | Replace with art for your actual products, or blank-label packs | Critical | `PackScenes.tsx`, `/public/brand/range/protein.jpg`. See Prompt 2 |
| C2 | Product section, images 2 to 4 | The lozenge is shown as a "Daily Synbiotic" pouch. The hydration stick is shown as a bottle. The group shot includes "Recovery Blend" | The pictures contradict the text beside them | One correct image per product: tub, stick, lozenge pack | Critical | `water.jpg`, `meal.jpg`, `homes.jpg` |
| C3 | Form, "Help us plan the range" | If a visitor answers an optional question, does not tick the research box, and closes the panel, submit does nothing visible. The error is inside the closed panel and focus jumps to the wrong checkbox | Your most engaged visitors are lost, and they think the site is broken | Move these questions to a second step after signup | Critical | `WaitlistForm` in `WaitlistApp.tsx`. Prompt 1 is a quick fix, Prompt 4 the full one |
| C4 | Whole site | No GA4, Meta Pixel, Clarity or tag manager. The form does not send UTM values | You cannot manage a budget or tell organic from paid | Save UTM values with each lead, then add consented analytics | Critical | See section 12 and Prompt 3 |
| C5 | Headings, problem cards, day section | "GLP-1 users run into many everyday problems" sits beside the products, with cards on constipation, reflux, vomiting and loss of strength | Close to the association FSSAI challenged. It can also trigger ad rejection | Rewrite around small meals and appetite | Critical | `copy.ts`, all three languages. See section 11 |

### 3.2 High

| ID | Section/Element | Current problem | Why it matters | Recommended fix | Priority | Implementation details |
|---|---|---|---|---|---|---|
| H1 | Mobile hero | Form starts at y=668 of 812. Submit is at y=1,244. No button shows on the first screen | Most ad traffic will be mobile, and visitors must scroll to act | Shorten the hero and form so submit ends within about 812 px | High | See section 7. Prompt 4 and Prompt 5 |
| H2 | Form | Four fields, a panel and a consent box before the button. Only name and WhatsApp are needed | Every extra field costs signups | Step 1: name, WhatsApp, consent. Step 2: everything else, optional | High | Prompt 4 |
| H3 | Hero headline | The largest text is "Every day, link by link." It is a slogan inside a `<p>`. The real H1 is 29.6 px beside its 76.8 px | A new visitor cannot tell what Zunova is in five seconds | Make "Good nutrition, even on small meals" the main headline. Use the slogan as a small brand line | High | `Hero`: swap `t.tag` and `t.h1` |
| H4 | Product sub-headings | Orchid `#A14C77` text is hard-coded on every theme. Contrast is **2.06:1** on Deep Teal, **3.13:1** on Plum and **3.06:1** on Lilac. Minimum is 4.5:1 | The lines explaining who each product is for are close to unreadable | Use the theme's own accent colour | High | `SolutionsShowcase.tsx`: `style={{ color: "#A14C77" }}` becomes `style={{ color: theme.accent }}` |
| H5 | Page length | 13,378 px at 375 px wide, about 16.5 screens. The product section alone is 3,633 px | Key trust content is rarely reached | Cut to about 8,000 px or less | High | See section 9 |
| H6 | Success screen | Says "You are on the list" and stops. No next step, share link or question | This is the moment of highest interest, and it is wasted | Add three quick questions and a WhatsApp share button | High | Prompt 4 |
| H7 | Demand validation | No question about product choice, current habits or price | 500 names will not prove that anyone will pay | Ask those three things in step 2 | High | Section 10.3 |
| H8 | Link sharing | No Open Graph or Twitter tags | WhatsApp and Instagram shares may show no designed preview, and these are your main organic channels | Add tags and a 1200 x 630 image | High | Prompt 6 |
| H9 | Title tag | "Zunova waitlist" | Says nothing about the product, and nobody searches for it | "Zunova \| Light protein and hydration for smaller meals" | High | Prompt 6 |
| H10 | robots.txt and sitemap.xml | Both return 404 | Slower, less certain discovery | Add `robots.ts` and `sitemap.ts` | High | Prompt 6 |
| H11 | Trust | The company name appears only in 14 px footer text. No people, address or story | Visitors are asked for a phone number by a brand they do not know | Add a short "Who is behind Zunova" block | High | Section 9, step 6 |

### 3.3 Medium

| ID | Section/Element | Current problem | Why it matters | Recommended fix | Priority | Implementation details |
|---|---|---|---|---|---|---|
| M1 | Font loading | 477 KB of fonts preload for everyone. 416 KB (87%) is Hindi and Gujarati type that English visitors do not need | Slower on mobile data | Do not preload the Indic fonts on English pages | Medium | `next/font` config: `preload: false` for Anek Devanagari and Anek Gujarati |
| M2 | Hindi and Gujarati SEO | Languages switch in the browser with `?lang=`. The server always sends English HTML with `lang="en"` and one title | Search engines may never index the Hindi or Gujarati text | Create `/hi` and `/gu` pages | Medium | Prompt 7 |
| M3 | Input borders | Lilac border on white is 1.8:1. The guideline for controls is 3:1 | Fields are hard to see, especially outdoors | Border `#7F5876` (5.9:1), from your Plum nucleus gradient | Medium | `Field` and `Select`: replace `border-lilac` |
| M4 | Checkboxes | Set to 20 px but squeezed to 13 px wide | Hard to tap, and this is the required consent box | Add `shrink-0`, size 22 px | Medium | Checkbox inputs in `WaitlistForm` |
| M5 | "Help us plan the range" row | Only the 20 px text line is tappable, though the row looks 44 px tall | Taps on the padding do nothing | Not needed once step 2 exists. Until then, move the padding to `<summary>` | Medium | `summary`: `py-3 min-h-12 flex items-center` |
| M6 | Form errors | Error text is not announced to screen readers. Error fields look the same as normal ones | Users miss what went wrong | Add `role="alert"` and a visible error border | Medium | Border `#A14C77` 2 px when `aria-invalid="true"` |
| M7 | Inactive product text | Faded to 55% opacity. Body text drops to 4.07:1 on Deep Teal and 3.43:1 on Lilac | Hard to read while scrolling | Raise to 80% or remove the fade | Medium | `.sol-feature { opacity: .8 }` |
| M8 | Focus outline | Orchid outline is 2.06:1 on Deep Teal | Keyboard users lose their place | Lilac outline on dark sections | Medium | `.bg-deep :focus-visible, .bg-teal :focus-visible { outline-color: #CBBCD2 }` |
| M9 | "Who this waitlist is for" cards | Empty striped blocks fill the top of each card. On mobile the section is 1,653 px tall | Looks unfinished and adds length | Remove the stripes, use compact rows | Medium | `WhoCards.tsx`: remove `.who-prism` |
| M10 | Pack images on tablet and mobile | The cut-out edges look jagged when enlarged | Cheapens a premium brand | Export clean transparent WebP or PNG, at least 1600 px on the long side | Medium | `homes.jpg` is only 800 x 416 but displays at 512 px wide, so it is soft on high-density screens |
| M11 | Pack art logo | The pack art shows the older U and O. Your site header already uses the Concept 2B version | Two logos on one page | Use the 2B wordmark on new pack art | Medium | Include in Prompt 2's image brief |
| M12 | Privacy text | Says data goes only to a Google Sheet | It becomes untrue once analytics or a pixel is added | Update it in the same release as tracking | Medium | `p1d`, `p2d`, `p3d` in `copy.ts` |
| M13 | Privacy location | `/privacy` returns 404. The policy is only a section on the page | Ad platforms and partners expect a policy URL, and it adds 1,109 px on mobile | Move it to `/privacy` and link to it | Medium | Prompt 8 |
| M14 | Canonical tag | Missing | UTM links and `?lang=` create duplicate URLs | Add canonicals per page | Medium | Prompt 6 |
| M15 | Structured data | None | Search engines get no clear brand facts | Add Organization and WebSite schema | Medium | Prompt 6 |
| M16 | Install-app banner | The site can prompt visitors to install it as an app | Competes with the only action that matters | Turn off until launch | Medium | Do not render `InstallBanner` |

### 3.4 Low

| ID | Section/Element | Current problem | Why it matters | Recommended fix | Priority | Implementation details |
|---|---|---|---|---|---|---|
| L1 | Mobile sticky button | Still says "Join the waitlist" after the visitor has joined | Confusing | Hide it after success | Low | Share a `joined` state with `MobileBar` |
| L2 | Unsubscribe message | The FAQ offers "reply STOP". The success message mentions only email | Inconsistent | Mention both | Low | `okP` in `copy.ts` |
| L3 | Product heading | "Zunova is being made for these days" does not say which days | Vague | "What we are making" | Low | `solH` |
| L4 | Footer logo | Starts further right than the links below it | Breaks the left edge | Align the letters with the links | Low | Offset the chain, not the wordmark |
| L5 | Problem icon file | Named `fliides.png` | Easy to break later | Rename to `fluids.png` | Low | Update the reference too |
| L6 | Image alt text | "Zunova bottle" and "Zunova refill pouch" do not describe the product being explained | Weak for accessibility and search | Describe the real product shown | Low | `SCENES` in `PackScenes.tsx` |
| L7 | Unused copy | `proof1` to `proof4` exist in three languages but are never shown | Useful trust lines are wasted | Show them under the hero | Low | Section 11 |
| L8 | favicon.ico | Returns 404, though PNG icons work | Some tools look only for the .ico | Add `/favicon.ico` | Low | `src/app/favicon.ico` |

### 3.5 Server and data issues (from reading the code)

The flow is: form, then `/api/waitlist`, then Google Apps Script, then the `Waitlist` sheet and a notification email. Validation, script locking and header-based columns are done well. These need fixing:

| ID | Section/Element | Current problem | Why it matters | Recommended fix | Priority | Implementation details |
|---|---|---|---|---|---|---|
| S1 | Notification email | Each signup emails the full name, phone, role, stage, nausea and digestion answers to two inboxes, one of them a personal Gmail | The privacy text says details are kept in a private Google Sheet. The emails are extra copies that a deletion request would miss | Email only the ID, time and source, with a link to the sheet | High | `notify_`, `mailText_`, `mailHtml_` in `Code.gs` |
| S2 | Sheet input | Name and city are written as typed. Text starting with `=` can run as a formula | A fake signup could damage the sheet or try to send its data elsewhere. Also, `+91` numbers may lose the plus sign | Write such values as plain text | High | `appendRecord_` in `Code.gs` |
| S3 | Duplicates | The same number creates a new row each time | Your count of 500 would be inflated | Save the row, but mark it as a duplicate | High | New "Duplicate" column |
| S4 | Abuse control | No rate limit | One bot could fill the sheet and use up the email quota | Add a generous limit per IP and per phone | High | `route.ts` |
| S5 | README | The live Apps Script URL is written in `README.md`, which Git does not ignore | Anyone with that URL can add fake rows and skip your website. It does not let them read the sheet | Remove it. If the repository was ever public or shared widely, make a new deployment and update the server setting | High | `README.md`, step 8 |
| S6 | Local testing | `GOOGLE_SCRIPT_URL` is set locally, so localhost signups are meant to go to the same sheet | Test rows mix with real leads | Name test entries "TEST" and delete them, or use a second sheet and deployment | Medium | `.env.local` |
| S7 | Email quota | One email per recipient per signup. Google limits daily script emails, and as far as I know the limit is about 100 recipients a day on a free Gmail account | With two recipients, alerts could stop after about 50 signups in a day. **The leads would still be saved** | Use one recipient, and skip the email when the quota is low | Medium | `MailApp.getRemainingDailyQuota()` |

### 3.6 Corrections to my earlier comments

- I said the Hindi and Gujarati links seemed to show English. **They work.** The problem is only that search engines may not see them (M2).
- I said some problem-card text repeats. On screen, the short and long versions replace each other, so **visitors do not see a repeat**.

---

## 4. General recommendations (not confirmed faults)

- Split "I am 18 or older" from the WhatsApp consent if your lawyer advises it.
- Restrict the Google Sheet to named people with two-step verification.
- Set `poweredByHeader: false` in the Next.js config.
- Make sure you can prove "No added sugar" and "Tested before it is sold" before launch. Avoid "100%" in claims, because FSSAI told food businesses in October 2026 to stop using it.
- Check the "Zunova" trademark. My search for the brand returned similar pharma names, including Zynovia Lifecare and Zuventus.

---

## 5. What to keep

- The palette, wordmark, protein-chain pattern and fully rounded buttons.
- Red Hat Display with Red Hat Text.
- The honest tone: "No miracle promises" and "Nothing goes on sale until lab reports are in our hands".
- The two-column desktop hero with the form on the right.
- The mobile sticky button that hides when the form is visible.
- 50 px input height and 16 px input text, which prevents iPhone zoom.
- Indian mobile number validation, the honeypot field and reduced-motion support.
- The safety advice on severe vomiting and calling a doctor. Do not cut it.

---

## 6. Design tokens

### 6.1 Colours

All from Brand Concept v1.2. No new brand colours are needed.

| Token | HEX | Use |
|---|---|---|
| Deep Teal | `#00423F` | Main background, headings on light |
| Zunova Teal | `#005551` | Second dark background, logo |
| Tide | `#05615D` | Pattern shapes only |
| Plum | `#3C0025` | Primary button on light, warning card |
| Orchid | `#A14C77` | Small accents **on white or Mist only** |
| Lilac | `#CBBCD2` | Accent text on dark, button on dark |
| Mist | `#F1EDF1` | Page background, body text on dark |
| White | `#FFFFFF` | Cards, headings on dark |
| Field border | `#7F5876` | Input borders (from the Plum nucleus gradient) |

### 6.2 Allowed text pairs

| Text | On | Contrast | Use for text? |
|---|---|---|---|
| White | Deep Teal | 11.3:1 | Yes |
| White | Plum | 17.2:1 | Yes |
| Mist | Deep Teal | 9.8:1 | Yes |
| Deep Teal | Mist | 9.8:1 | Yes |
| Plum | Lilac | 9.6:1 | Yes |
| Deep Teal | Lilac | 6.3:1 | Yes |
| Lilac | Deep Teal | 6.3:1 | Yes |
| Orchid | White | 5.5:1 | Yes |
| Orchid | Mist | 4.75:1 | Yes |
| Lilac | Tide | 4.06:1 | **No** |
| Orchid | Plum | 3.1:1 | **No** |
| Orchid | Lilac | 3.1:1 | **No** |
| Orchid | Deep Teal | 2.1:1 | **No** |

### 6.3 Typography

| Role | Font | Mobile | Desktop | Line height | Weight |
|---|---|---|---|---|---|
| H1 | Red Hat Display | 34 px | 56 px | 1.1 | 500 |
| H2 | Red Hat Display | 28 px | 44 px | 1.12 | 500 |
| H3 | Red Hat Display | 21 px | 24 px | 1.25 | 500 |
| Lead text | Red Hat Text | 17 px | 20 px | 1.5 | 400 |
| Body | Red Hat Text | 16 px | 18 px | 1.55 | 400 |
| Label, eyebrow | Red Hat Text | 14 px | 14 px | 1.4 | 600 |
| Small print | Red Hat Text | 14 px | 14 px | 1.5 | 400 |

```css
--text-h1: clamp(2.125rem, 1.35rem + 3.3vw, 3.5rem);
--text-h2: clamp(1.75rem, 1.35rem + 1.7vw, 2.75rem);
--text-h3: clamp(1.3125rem, 1.25rem + 0.3vw, 1.5rem);
--text-lead: clamp(1.0625rem, 1rem + 0.3vw, 1.25rem);
--text-body: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
```

- Letter spacing: -0.02em on the English H1 only. Use 0 for Hindi and Gujarati, because tight spacing harms those scripts.
- Line height for Hindi and Gujarati headings: at least 1.25.
- Paragraph width: 60 to 65 characters (`max-width: 38rem`).
- Body text is now 20.16 px on desktop. Reducing it to 18 px shortens the page and strengthens the headings.

### 6.4 Spacing, corners and shadows

| Token | Mobile | Desktop |
|---|---|---|
| Section padding, top and bottom | 56 px | 88 px |
| Heading to content | 24 px | 40 px |
| Card gap | 12 px | 16 px |
| Card padding | 20 px | 28 px |
| Page side margin | 20 px | 32 px |
| Maximum content width | n/a | 1240 px |

- Corners: cards 28 px, inputs 14 px, buttons 999 px. No other values.
- Shadow: one only, `0 8px 24px rgba(0, 66, 63, 0.08)`, for white cards on Mist or Lilac.

---

## 7. Responsive layout

Your existing breakpoints (640, 768 and 1024 px) are fine. Keep them.

| Width | Hero | Products | Other cards | Header |
|---|---|---|---|---|
| **375 to 639** | One column, form straight after the subhead | One column of compact cards | One column | 64 px, logo and language switch |
| **640 to 767** | Same | Two columns | Two columns | 64 px |
| **768 to 1023** | One column, form max 560 px wide | Two columns | Two columns | 72 px, with button |
| **1024 to 1279** | Two columns, form 420 px | Four columns, or 2 x 2 | Two columns | 80 px |
| **1280 and up** | Two columns, form 460 px | Four columns | Four columns | 80 px |

### Mobile first-screen target (375 x 812)

| Element | Height | Ends at |
|---|---|---|
| Header | 64 | 64 |
| Top padding | 20 | 84 |
| Eyebrow and gap | 28 | 112 |
| H1, two lines, and gap | 87 | 199 |
| Subhead, three lines, and gap | 96 | 295 |
| Form padding and title | 56 | 351 |
| Name field and gap | 92 | 443 |
| WhatsApp field and gap | 92 | 535 |
| Consent and gap | 76 | 611 |
| Submit button | 52 | **663** |

This is a design target with about 150 px to spare. Measure the result. Browser toolbars reduce the visible height on real phones.

**At 768 px today:** the hero shows a "Join the waitlist" button directly above the form of the same name. Hide that extra button below 1024 px.

---

## 8. Brand and visual direction

**What works:** Deep Teal and Plum feel calm, premium and different from the bright whites and neons common in supplements. The chain links the logo to protein in a way competitors cannot copy.

**What weakens it:** wrong pack art, blank striped cards, and text-heavy sections with no food in sight.

**Refined direction: "Indian table, precise science."**

- **Product images:** one pack per product on a plain Mist or Lilac background. One light source from the top left, soft shadow, no props.
- **Food images:** real small Indian meals beside a glass or sachet, such as half a bowl of dal, one roti, or curd with poha. Natural light, plain crockery.
- **Avoid:** weighing scales, tape measures, before-and-after bodies, injection pens, white coats and stock photos of people laughing at salads.
- **People:** hands and everyday kitchens are enough. If you use real customers later, get written consent.
- **Pattern:** one chain pattern per screen at most.
- **Motion:** keep it to button and accordion feedback. Remove the card tilt effect.

---

## 9. Section-by-section redesign

Target order. Each step names the existing component.

**1. Header** (`Header`)
Keep. Reduce to 64 px on mobile and 80 px on desktop.

**2. Hero and form** (`Hero`, `WaitlistForm`)
New headline order, shorter subhead, two-field form. Show three proof points under the form. Move the medical disclaimer below the form.

**3. What we are making** (`SolutionsShowcase`)
Replace the long scrolling scene with four equal cards: clear whey protein, plant protein, hydration stick, ginger lozenge. Each has one correct image, a name, one line on what it is, and an allergen line ("Contains milk", "Contains soy"). Keep "Recipes are still being tested, so details may change."

**4. Made for smaller meals** (`Why`, `ProblemsBento`)
Cut seven cards to four: protein, breakfast, water, office days. Remove the gut and strength cards.

**5. How it fits your day** (`Day`)
Keep the three-step layout and the doctor card.

**6. Our promises and who we are** (`Values`, new block)
Keep the four promises. Add company name, city, a real contact, and two sentences from the founder. Use only facts you can prove.

**7. Questions** (`Faq`)
Keep. Add the questions in section 11.3.

**8. Final call to action** (new)
Deep Teal band, one heading, one button that scrolls to the form.

**9. Footer** (`Footer`)
Add links to `/privacy` and, when ready, `/about`.

**Remove from the page:** `Who` (its choices move to step 2 of the form) and `Privacy` (moves to `/privacy`).

---

## 10. Conversion plan

### 10.1 Form, step 1

| Field | Required | Notes |
|---|---|---|
| Your name | Yes | `name="name"`, `autocomplete="name"` |
| WhatsApp number | Yes | `type="tel"`, `name="phone"`, fixed "+91" hint, helper text: "Launch updates only. No spam." |
| Age and WhatsApp consent | Yes | Never pre-ticked |

Button: **"Get launch updates"**. It says what happens next. "Join the waitlist" is a fair alternative to test against it.

### 10.2 Success screen

> **You are on the list**
> We will message you on WhatsApp when the first products are ready.
> **Help us choose what to launch first.** Three quick questions.

### 10.3 Form, step 2 (optional, after the lead is saved)

1. **Which would you try first?** Clear whey protein / Plant protein / Hydration stick / Ginger lozenge / Not sure
2. **What do you use now?** Regular protein powder / Electrolyte drinks / Home food only / Something else / Nothing
3. **What feels fair for a month's supply of your first choice?** Under ₹500 / ₹500 to ₹999 / ₹1,000 to ₹1,499 / ₹1,500 to ₹2,499 / ₹2,500 or more
4. **Which describes you?** (optional) Use the existing five role options
5. City (optional)

Keep the research consent box **visible beside the button**. If it is not ticked, show the error there. The lead is already saved either way.

Remove "Nausea around food", "Constipation or loose stools" and "Feeling weaker on smaller meals" from the form. They are sensitive health answers and sit too close to a treatment promise. Ask about them in interviews instead.

### 10.4 Sharing

After step 2 or "Skip", show **"Share with someone who would find this useful"**, linking to:

`https://wa.me/?text=` + URL-encoded: "Zunova is making light protein and hydration drinks for Indian homes. You can join the free launch list: https://zunovacare.com/?utm_source=whatsapp&utm_medium=referral&utm_campaign=share"

### 10.5 Offer

"Be first to know" is a weak reason to act. If the business can honour it, test **"Founding list: first access and a launch-day price"**. Do not publish it until the price is agreed.

### 10.6 What counts as proof of demand

| Signal | Suggested bar |
|---|---|
| Valid enquiries | 500+ |
| Step 2 completed | 40% or more |
| One product clearly leads | 35% or more choose it first |
| Price | At least half choose a range that covers your costs |
| Interviews | 15 to 20 completed calls |

These bars are judgement calls, not industry standards.

---

## 11. Replacement copy

Edit `src/lib/copy.ts`. **Change all three languages together**, or the old GLP-1 wording will stay live in Hindi and Gujarati. Have a native speaker check both.

### 11.1 Main strings

| Key | New English copy |
|---|---|
| `h1` | Good nutrition, even on small meals |
| `tag` | Every day, link by link. |
| `sub` | Light protein drinks, an electrolyte stick and a ginger lozenge, being made for Indian homes. |
| `fh` | Get launch updates |
| `go`, `navJoin` | Get launch updates |
| `proof1` | Made for Indian plates |
| `proof2` | Vegetarian range planned |
| `proof3` | Full ingredient list on every pack |
| `solH` | What we are making |
| `solIntro` | A small set of everyday foods for people who eat smaller meals. |
| `sol3` | A ginger lozenge in saunf-nimbu flavour |
| `sol3p` | Made with dried ginger and ginger extract. It is a food, not a treatment. |
| `m4for` | A chewable ginger lozenge |
| `m4p` | Dried ginger and ginger extract, in saunf-nimbu flavour. |
| `whyH` | Smaller meals, made simpler |
| `whyIntro` | When you eat less, it is harder to fit everything on the plate. |
| `dayIntro` | A short daily set that sits next to home food. |
| `day2p` | The hydration stick is an everyday drink. It does not treat dehydration. If someone is vomiting or cannot keep fluids down, call a doctor. |
| `okP` | Thank you. We will message you on WhatsApp when the first products are ready. Reply STOP or write to info@zunovacare.com to leave the list at any time. |

Why `day2p` changes: FSSAI withdrew permission for foods to use "ORS" in names and labels in October 2025. The current line only says the stick is not ORS, but leaving the term out is simpler and keeps the safety message.

### 11.2 Cards to keep

| Keys | Heading | Text |
|---|---|---|
| `why1` | Protein is easy to miss | Dal, roti and rice can fill you up before you have had much protein. |
| `why2` | Breakfast gets skipped | Poha, paratha and chai are easy to leave half-eaten. |
| `why4` | Water gets forgotten | When you eat less, it is easy to drink less too. |
| `why7` | Office days are harder | Canteen meals and late dinners leave little room for planning. |

Remove from display: `why3`, `why5`, `why8`. `why6` is already unused.

### 11.3 FAQ

Keep `q1` to `q4`, `q6`, `q7` and `q8`. Ask your lawyer whether `q5` should name GLP-1 medicines. Add:

- **What is Zunova?** Zunova is an Indian nutrition brand by Girama Lifescience Pvt. Ltd. It is developing protein drinks, an electrolyte stick and a ginger lozenge for people who eat smaller meals.
- **Is it vegetarian?** All four products are planned as vegetarian. The clear protein drink contains milk. The plant protein drink contains soy.
- **When and where can I buy it?** It is not on sale yet. People on the launch list will hear first.

---

## 12. Tracking

### 12.1 Add to every lead

`landing_path`, `referrer_host`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`

The sheet already saves the ID, date, time and language.

Store first-touch UTM values in `sessionStorage` on arrival, and send them with the form.

### 12.2 Events

| Event | When | Data allowed |
|---|---|---|
| `form_start` | First field focused | Language |
| `form_error` | Validation fails | Field name only |
| `generate_lead` | Server confirms the save | Language |
| `step2_complete` | Step 2 saved | None |
| `share_click` | Share button tapped | None |

### 12.3 Privacy rules

- **Never** send name, phone, email, role or any health answer to GA4, Meta or any ad platform.
- **Never** put personal details in a URL.
- Load analytics and pixels only after the visitor agrees.
- Do not build ad audiences from the "taking a GLP-1 medicine" answer.
- Update the privacy text in the same release.

### 12.4 UTM names

| Channel | Example |
|---|---|
| Meta ads | `?utm_source=meta&utm_medium=paid&utm_campaign=waitlist_jan&utm_content=protein_glass_v1` |
| Google ads | `?utm_source=google&utm_medium=cpc&utm_campaign=waitlist_jan` |
| Instagram bio | `?utm_source=instagram&utm_medium=organic&utm_campaign=bio` |
| Dietitian | `?utm_source=dietitian&utm_medium=referral&utm_campaign=partner01` |

---

## 13. Plan for 500+ enquiries

### 13.1 The numbers

Assume 15% of entries will be duplicates or wrong numbers. For **500 valid** enquiries you need about **588 submissions**.

| Source | Valid | Submissions needed |
|---|---|---|
| Ads | 350 | 412 |
| Organic | 150 | 176 |
| **Total** | **500** | **588** |

### 13.2 Ad budget scenarios

| Scenario | Cost per click | Page conversion | Cost per submission | Clicks | Ad spend |
|---|---|---|---|---|---|
| Cautious | ₹25 | 4% | ₹625 | 10,300 | about ₹2,57,000 |
| **Base** | ₹15 | 8% | ₹188 | 5,150 | **about ₹77,000** |
| Strong | ₹10 | 12% | ₹83 | 3,430 | about ₹34,000 |

Taxes are extra. The conversion rates are planning assumptions, because you have no data yet. Published figures for India vary widely: roughly ₹8 to ₹35 per click, and ₹150 to ₹800 per health and wellness lead. They come mostly from agencies, so treat them as rough.

**The page matters more than the budget.** At ₹15 a click, moving from 4% to 8% halves the cost of every enquiry.

### 13.3 Test before you scale

Spend **about ₹15,000 first**, for roughly 1,000 visits at ₹15 each.

| Page conversion after about 1,000 visits | Action |
|---|---|
| Under 4% | Stop. Fix the page or the message |
| 4% to 8% | Keep the spend steady. Test the headline and creative |
| Over 8% | Raise the budget by 20% to 30% every few days |

### 13.4 Ad rules that affect you

**Meta**
- Target ages 18 and over.
- Do not imply that you know someone's health. "On Mounjaro and struggling to eat?" is likely to be rejected. "Light protein for smaller meals" is safer.
- Accounts labelled health and wellness may be blocked from optimising for the Lead event. If so, optimise for landing page views, or use Meta's instant forms. One agency reports instant forms cost 30% to 50% less per lead but bring lower quality.

**Google**
- Do not use Ozempic, Wegovy, Mounjaro, semaglutide or tirzepatide in ads, keywords or the landing page. Google allows these terms only for the US, Canada and New Zealand. Your page names none of them today. Keep it that way.
- Keyword ideas: clear whey protein India, light protein drink, vegetarian protein drink, protein for small appetite, electrolyte sticks India, sugar-free electrolyte powder (only if the recipe is confirmed).

### 13.5 Three ad concepts

| Concept | Visual | Headline | Text |
|---|---|---|---|
| Light glass | Clear drink beside half a thali | Protein that is not a heavy shake | A light, clear protein drink is being made for Indian homes. Join the free launch list. |
| Half plate | Small bowl of dal, one roti | Good nutrition, even on small meals | Protein, hydration and a ginger lozenge, designed to sit beside home food. |
| You choose | Four products side by side | Help us choose what to launch first | Join the list and tell us which one you would try. |

Run all three with the same audience. After about 300 clicks each, stop the weakest.

### 13.6 Organic plan

| Channel | Submissions | Action |
|---|---|---|
| Founder and team network | 50 | Personal WhatsApp messages, not bulk forwards |
| Instagram | 45 | Three posts a week, stories with polls, link in bio |
| Dietitians and nutritionists | 35 | Contact 40, aim for 10 to share. Give each a tracked link |
| Communities | 25 | Contribute first, share only where the rules allow |
| Referrals | 15 | Success-screen share button |
| Search | 6 | Slow at first, grows later |
| **Total** | **176** | |

At 10% to 15% conversion, this needs about 1,200 to 1,800 organic visits.

Do not say "doctor recommended". FSSAI's 2018 advertising rules are reported to bar implied endorsement by medical professionals.

---

## 14. SEO and GEO

### 14.1 SEO checklist

- [ ] New title and description on every page
- [ ] Canonical tag on every page
- [ ] Open Graph and Twitter tags with a 1200 x 630 image
- [ ] `robots.txt` and `sitemap.xml` live
- [ ] `/hi` and `/gu` pages with `hreflang`
- [ ] Organization and WebSite schema
- [ ] One H1 that is also the largest text
- [ ] Search Console and Bing Webmaster Tools verified, sitemap submitted
- [ ] `/privacy` live and linked
- [ ] Descriptive alt text on product images

| Page | Title | Main search intent |
|---|---|---|
| `/` | Zunova \| Light protein and hydration for smaller meals | Brand, light protein drink |
| `/about` | About Zunova \| Girama Lifescience | Who makes Zunova |
| `/guides/clear-whey-vs-regular-whey` | Clear whey vs regular whey: what is the difference? | Learning |
| `/guides/protein-in-indian-vegetarian-foods` | Protein in common Indian vegetarian foods | Learning |
| `/guides/protein-ideas-for-small-meals` | Protein ideas for small Indian meals | Learning |

**About GLP-1 search terms.** They have demand, but linking them to a product page carries the risk described in B5. If you want this traffic, publish general guides written or reviewed by a named, qualified dietitian, with sources, no product pitch, and legal approval first. Do not reuse statistics from the Healthshala articles, as many have no source.

### 14.2 GEO checklist

AI tools quote clear, checkable facts. The page has few today.

- [ ] Add one plain definition: "Zunova is an Indian nutrition brand by Girama Lifescience Pvt. Ltd. ..."
- [ ] Add an `/about` page with legal name, city, founder and contact
- [ ] State product facts in text: format, protein source, allergens, vegetarian status, launch status
- [ ] Give each FAQ a direct answer in the first sentence
- [ ] Keep FAQ answers in the HTML (they already are)
- [ ] Use the same brand name and description on Instagram, LinkedIn and directories
- [ ] Do not block AI search crawlers in `robots.txt` unless you decide to
- [ ] Earn mentions on other sites, such as dietitian blogs and startup listings

**What not to spend time on**
- **FAQ schema for Google.** Google stopped showing FAQ rich results on 7 May 2026.
- **`llms.txt` for Google.** Google's guidance says no special AI file is needed.
- **Product schema with price or reviews.** You are not selling yet, so it would be false.

---

## 15. Cursor prompts

Paste one at a time.

### Prompt 0: ground rules

```text
Read ZUNOVA_WEBSITE_AUDIT_AND_IMPROVEMENT_PLAN.md. We will implement it in small steps.

Rules for every step:
- This is a Next.js App Router site with Tailwind. Components are in src/components, copy is in src/lib/copy.ts, phone validation is in src/lib/phone.ts.
- Make targeted edits. Do not rebuild working components or add dependencies unless I ask.
- Keep: brand colours, Red Hat fonts, phone validation, honeypot field, reduced-motion support, and the three languages (en, hi, gu).
- Any copy change must be made in en, hi and gu. List the hi and gu strings I should have checked by a native speaker.
- Never add health claims, statistics, testimonials, certifications or drug brand names.
- After each step, list the files changed and how to test the change at localhost:3000.

First, only inspect the project. Tell me the file structure, how /api/waitlist saves data, when it returns preview: true, and whether it handles duplicates and rate limits. Do not change anything yet.
```

### Prompt 1: quick fixes (same day)

```text
Make these small fixes only:

1. WaitlistApp.tsx, WaitlistForm: when validation returns a "research" error, open the <details> panel, then scroll to and focus the research consent checkbox. Give that checkbox id="research-ok". Today focus wrongly goes to "ok" and the error stays hidden in the closed panel.
2. SolutionsShowcase.tsx: replace the hard-coded style color "#A14C77" on the product "for" line with theme.accent.
3. All form checkboxes: add shrink-0 and set them to 22px square.
4. Field and Select: replace border-lilac with border-[#7F5876]. When aria-invalid is true use a 2px #A14C77 border.
5. Error messages: add role="alert".
6. CSS: change .sol-feature opacity from .55 to .8. Inside .bg-deep and .bg-teal, set the :focus-visible outline colour to #CBBCD2.
7. Do not render InstallBanner.
8. Hide MobileBar after a successful signup.

Test: choose an option under "Help us plan the range", leave the research box unticked, close the panel, fill in name, phone and consent, then submit. The panel must open and show the error.
```

### Prompt 1B: safe saving

```text
Make saving signups safe. Edit google-apps-script/Code.gs, src/app/api/waitlist/route.ts and README.md only. Keep existing columns, validation, the honeypot and the script lock.

Code.gs:
1. Add these helpers:
   function safeText_(v) {
     var t = String(v || "").replace(/[\u0000-\u001f]/g, " ").trim();
     return /^[=+\-@]/.test(t) ? "'" + t : t;
   }
   function digits_(v) { return String(v || "").replace(/\D/g, ""); }
   In appendRecord_, pass Name, WhatsApp, City and Email through safeText_.
2. Add "Duplicate" to the end of HEADERS. Before saving, compare digits_ of the new phone with digits_ of every value in the WhatsApp column. Save "yes" or "no". Always save the row. Do not tell the visitor that the number already exists.
3. Replace the notification email. Include only: "New Zunova signup", the ID, saved time, language, source, whether it is a duplicate, and a link to the spreadsheet. No name, phone, email, city, role, stage, diet or needs. Remove replyTo. Delete the helpers that become unused.
4. Skip the email if MailApp.getRemainingDailyQuota() is lower than the number of recipients. Send it after the lock is released. An email failure must never fail a save.
5. Change DEFAULT_NOTIFY_EMAIL to info@zunovacare.com only.

route.ts:
6. Add an in-memory rate limit: 30 requests per IP per 10 minutes, and 3 per phone number per hour. Return status 429 with error "rate". Keep the IP limit generous, because many Indian mobile users share one IP address. Remove expired entries so memory does not grow.
7. Add a 20 second timeout to the Apps Script request.

README.md:
8. Replace the real /exec URL with a placeholder. Search every other tracked file for the same URL and tell me where it appears. Do not print the URL.

Do not send any test signups yourself. When done, list the steps I must do by hand in Apps Script.
```

**You must then update Google by hand. Cursor cannot do this part.**

1. Open the Google Sheet, then **Extensions > Apps Script**.
2. Replace the code with the new `Code.gs` and save.
3. If a script property called `NOTIFY_EMAIL` exists, set it to `info@zunovacare.com`. It overrides the code.
4. Choose **Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy**. This keeps the same URL. "New deployment" would create a different one.
5. Submit one entry named "TEST". Check the row, the plus sign on the phone number, and the email.
6. Submit the same number again. The new row should say "yes" under Duplicate.

Do the Apps Script update **before** you publish the website change.

### Prompt 2: product images

```text
In PackScenes.tsx, the SCENES images show the wrong products (a "Pediatric Daily Synbiotic" tub, a synbiotic pouch and a bottle). I will supply four new files in /public/brand/range:
- clear-whey.webp
- plant-protein.webp
- hydration-stick.webp
- ginger-lozenge.webp

Update the scenes to use them with accurate alt text, for example "Zunova clear whey protein tub, concept design". Keep next/image, set correct sizes, and keep object-contain.

Until the files exist, show the Brandmark on a Mist background instead of the old photos. Remove every reference to protein.jpg, water.jpg, meal.jpg and homes.jpg, then delete those files.
```

**Image brief for Studio ODC:** four packs using the Concept 2B wordmark. Label text: product name, "Concept design" and nothing else. No "pediatric", "synbiotic", "probiotic", "recovery" or "metabolic". Transparent WebP, at least 1600 px on the long side, clean edges.

### Prompt 3: source tracking

```text
Add lead source tracking.

1. Create src/lib/attribution.ts. On first load, read utm_source, utm_medium, utm_campaign, utm_content and utm_term, plus the landing path and the referrer hostname. Save them in sessionStorage. Do not overwrite existing values in the same session. Wrap storage in try/catch. Limit each value to 100 characters.
2. Send these values with the /api/waitlist request.
3. In route.ts, validate them and pass them to Apps Script. The sheet already has ID, Date, Timestamp and Language, so do not duplicate those.
4. In Code.gs, add these to the END of HEADERS and to appendRecord_: "Landing path", "Referrer", "UTM source", "UTM medium", "UTM campaign", "UTM content", "UTM term". Pass each through safeText_.
5. Apps Script already returns the row ID as "id". Return it from route.ts to the browser as lead_id.
6. Remind me to publish a new version of the existing Apps Script deployment before I publish the site.

Then create src/lib/track.ts with a track(event, params) function that does nothing until analytics consent is granted. Fire form_start, form_error (field name only), generate_lead (only after the server confirms the save), step2_complete and share_click. Never pass name, phone, email, role, city or any health answer to it.

Add a small consent banner with equal-weight "Accept" and "Decline" buttons. Load GA4 and Meta Pixel only after Accept, using NEXT_PUBLIC_GA_ID and NEXT_PUBLIC_META_PIXEL_ID. If an ID is missing, load nothing.
```

### Prompt 4: two-step form

```text
Rebuild the WaitlistForm flow as two steps. Keep the current validation, honeypot, pending state and languages.

STEP 1: name, WhatsApp number, consent checkbox, submit. Remove city, email and the <details> panel. Phone input: type="tel", name="phone". Name input: name="name". Helper text under the phone field: "Launch updates only. No spam."

On success, replace the form with a "You are on the list" card containing STEP 2:
1. Which would you try first? Clear whey protein / Plant protein / Hydration stick / Ginger lozenge / Not sure
2. What do you use now? Regular protein powder / Electrolyte drinks / Home food only / Something else / Nothing
3. What feels fair for a month's supply of your first choice? Under ₹500 / ₹500 to ₹999 / ₹1,000 to ₹1,499 / ₹1,500 to ₹2,499 / ₹2,500 or more
4. Which describes you? (optional) the five existing role options
5. City (optional)

Use radio groups styled as pill chips, at least 44px tall, inside fieldset and legend. Show the research consent checkbox directly above the "Send answers" button. If it is unticked, show the error beside it. Add a "Skip" button.

Save step 2 through a new route, /api/waitlist/answers, using lead_id. It forwards action: "answers" to the same Apps Script URL. In Code.gs, doPost must handle that action separately: find the row by ID, update only the step 2 columns, reject unknown ids, accept only the listed option values, require research consent, and never return any lead data. Requests without an action must work exactly as they do now. Add the new columns "First choice", "Uses now" and "Fair price" to the END of HEADERS. Apply the same rate limit. Remind me to publish a new Apps Script version first.

After Send or Skip, show a thank-you message and a WhatsApp share button using the link in section 10.4.

The first step must be saved even if the visitor closes the page before step 2.
```

### Prompt 5: hero and copy

```text
Update the Hero and copy.

1. Make t.h1 the main <h1> with font-size clamp(2.125rem, 1.35rem + 3.3vw, 3.5rem), line-height 1.1. Use letter-spacing -0.02em for English only. For hi and gu use 0 and line-height 1.25.
2. Show t.tag as a small line, 14px, weight 600, Lilac, under the subhead on desktop only.
3. Below 1024px: header height 64px, hero top padding 20px, form directly after the subhead. Hide the hero button.
4. Move the medical disclaimer below the form.
5. Show proof1, proof2 and proof3 under the hero as a simple row with check icons. Stack them on mobile.
6. Replace the strings listed in sections 11.1 and 11.2.

Target at 375 x 812: the submit button is fully visible without scrolling, in English. Measure it and report the number.
```

### Prompt 6: SEO

```text
Add SEO basics using the Next.js Metadata API.

- metadataBase: https://zunovacare.com
- Title: Zunova | Light protein and hydration for smaller meals
- Description: Light protein drinks, an electrolyte stick and a ginger lozenge, being made for Indian homes where meals are smaller. Join the free launch list.
- Canonical: / (UTM and lang parameters must not change it)
- Open Graph and Twitter summary_large_image, with a 1200 x 630 image at /og.png. Create it with the Deep Teal background, white wordmark, and the text "Good nutrition, even on small meals". Locale en_IN.
- src/app/robots.ts: allow all, disallow /api/, include the sitemap URL.
- src/app/sitemap.ts: list only pages that exist.
- JSON-LD in the server-rendered HTML: Organization (name Zunova, legalName Girama Lifescience Pvt. Ltd., url, logo, email info@zunovacare.com, sameAs the Instagram URL) and WebSite.

Do not add Product, Review, AggregateRating or Offer schema. Do not invent an address, phone number or founding date.
Add src/app/favicon.ico from the existing brandmark icon.
```

### Prompt 7: Hindi and Gujarati pages

```text
Create real pages for Hindi and Gujarati.

- / is English, /hi is Hindi and /gu is Gujarati. Each must be server-rendered in its own language with the correct html lang, title, description, canonical and Open Graph locale.
- WaitlistApp should take an initialLang prop. The language switch becomes links to /, /hi and /gu that keep any query string.
- Add hreflang alternates for en-IN, hi-IN, gu-IN and x-default.
- Redirect /?lang=hi to /hi and /?lang=gu to /gu, keeping UTM parameters.
- Do not redirect automatically based on browser language.
- Set preload: false for Anek Devanagari and Anek Gujarati so English pages do not preload them. Preload each only on its own language page if that is simple to do.
- Add the new pages to the sitemap.
```

### Prompt 8: shorten the page

```text
Restructure the page to the order in section 9.

1. Replace SolutionsShowcase with four equal cards: 1 column on mobile, 2 from 640px, 4 from 1280px. Card: 28px radius, 20px padding on mobile and 28px on desktop, image area with a 4:3 ratio, H3, one line of text, allergen line. Remove the scroll-driven colour changes.
2. ProblemsBento: show only why1, why2, why4 and why7 as four plain cards. Show the full text, with no expand buttons.
3. Remove the Who section. Its options now live in form step 2.
4. Move Privacy to /privacy with its own metadata. Update every #privacy link. Open it in a new tab from the form so visitors do not lose their entries.
5. Update the privacy text to describe analytics, the Meta Pixel, source tracking and the step 2 answers. Mark it for my legal review.
6. Add a final call-to-action band before the footer.
7. Remove the pointer-tilt effect.
8. Keep all safety text about severe vomiting, dark urine, fainting and calling a doctor.

Target: total height at 375px wide is 8,000px or less. Report the measured height.
```

### Prompt 9: about block

```text
Add a "Who is behind Zunova" block after the promises, and an /about page. Use clearly marked placeholders for: founder name and photo, city, one-sentence reason for starting, and contact. Do not write these facts yourself. Do not publish the block while any placeholder remains.
```

---

## 16. Roadmap

| When | Work | Prompts | Gate to continue |
|---|---|---|---|
| **Day 1** | Test one real signup. Quick fixes. Safe saving. Take the old packs down. Book the legal review | 0, 1, 1B, 2 | Row appears in the sheet |
| **Days 2 to 4** | Tracking and two-step form | 3, 4 | A test lead shows the correct UTM source |
| **Days 4 to 7** | Hero, copy, SEO, privacy page, shorter page | 5, 6, 8 | Legal approval received |
| **Week 2** | Hindi and Gujarati pages, about block. Organic launch. Ad test of about ₹15,000 | 7, 9 | Conversion is 4% or more |
| **Weeks 3 to 6** | Scale the best ads. Interviews. One guide a week | n/a | 500 valid enquiries |

---

## 17. Final QA checklist

**Form**
- [ ] A real live entry reaches the sheet with the correct source
- [ ] Empty form shows clear errors and focuses the first one
- [ ] 10-digit, +91 and 0-prefixed numbers all work
- [ ] The same number twice is marked as a duplicate
- [ ] Step 1 is saved when step 2 is skipped or the tab is closed
- [ ] Failed network shows an error and keeps what was typed
- [ ] The preview message never appears in production

**Design**
- [ ] No sideways scroll at 360, 375, 390, 768, 1024, 1280, 1440 and 1920 px
- [ ] Submit button is visible on the first mobile screen
- [ ] No Orchid text on Deep Teal, Plum or Lilac
- [ ] All tap targets are at least 44 px tall
- [ ] Checked on one real iPhone and one low-cost Android phone
- [ ] Hindi and Gujarati text is not cut off

**Content and compliance**
- [ ] No image says pediatric, synbiotic, probiotic, recovery or metabolic
- [ ] No drug brand names anywhere, including alt text and metadata
- [ ] English, Hindi and Gujarati carry the same meaning
- [ ] The lawyer has approved the page, the ads and the privacy text
- [ ] Every promise on the page can be proved

**Technical**
- [ ] `/robots.txt`, `/sitemap.xml`, `/privacy`, `/hi`, `/gu` and `/favicon.ico` return 200
- [ ] A WhatsApp share shows the image, title and description
- [ ] Nothing loads from Google or Meta before consent
- [ ] No personal or health data appears in analytics requests or notification emails
- [ ] The Apps Script URL is not in any tracked file
- [ ] Lighthouse mobile run saved as a baseline
- [ ] Targets: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less

---

## 18. Sources

- FSSAI and Celevida GLP+: [Business Standard](https://www.business-standard.com/companies/news/fssai-issues-notices-to-dr-reddy-s-nestle-flipkart-over-misleading-ads-126100801573_1.html), [Bloomberg](https://www.bloomberg.com/news/articles/2026-10-08/india-fssai-acts-against-glp-1-supplement-for-misleading-claims), [Indian Television](https://indiantelevision.com/mam/fssai-issues-notices-over-celevida-glp-health-claims/)
- FSSAI and ORS: [SCC Online](https://www.scconline.com/blog/post/2025/10/17/fssai-bans-use-of-ors-in-food-product-labelling/)
- Endorsement rule (secondary source): [Socialee](https://ecommerce.socialee.in/insights/nutraceutical-ad-compliance-india/)
- Meta health policy: [Meta Transparency Center](https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness/)
- Meta Lead event limits in India (agency source): [Doctors Branding](https://doctorsbranding.online/blog/meta-health-ad-policy-india/)
- Google and GLP-1 drug terms: [AdBoost Health](https://www.adboost.health/advertising/glp-1-on-google/)
- India ad costs: [Digital Webmania](https://digitalwebmania.com/blog/meta-ads-cost-india-2026/), [Digital With Ankur](https://digitalwithankur.com/meta-ads-cost-in-india/), [SpikeROAS](https://spikeroas.com/blog/meta-ads-for-healthcare-in-india/)
- FAQ results and AI search guidance: [Elementera](https://www.elementera.com/blog/google-has-removed-faq-rich-results), [Search Engine Geeks](https://searchenginegeeks.com/blog/google-ai-optimisation-guide-what-it-means.html)
- Brand: Zunova Brand Concept v1.2, Concept 2B (your files)
