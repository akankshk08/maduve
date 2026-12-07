# A Cinematic Wedding Invitation

A mobile-first digital wedding invitation that opens like real stationery: the guest taps a sealed
envelope, the wax seal breaks, the flap lifts, the card slides out — and the invitation unfolds as a
short wedding film: the couple, their story, the ceremony, the celebration, a live countdown and RSVP.

Built with React + Vite, GSAP (ScrollTrigger) and self-hosted fonts. It is a fully static site:
no server, no database, no cookies, no tracking.

## 1. Edit your details (one file)

Open **`src/config/wedding.js`** and replace every sample value:

| Field                                                                                      | Example             | Notes                                                                                                                                           |
| ------------------------------------------------------------------------------------------ | ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `brideName`, `groomName`                                                                   | `Sophia`, `Lorenzo` |                                                                                                                                                 |
| `weddingDate`                                                                              | `2027-06-12`        | Always `YYYY-MM-DD`                                                                                                                             |
| `weddingTime`, `ceremonyEndTime`                                                           | `16:00`             | 24-hour `HH:MM`, venue local time                                                                                                               |
| `ceremonyVenue`, `ceremonyAddress`                                                         |                     | Address is used for the Google Maps button                                                                                                      |
| `receptionDate`, `receptionTime`, `receptionEndTime`, `receptionVenue`, `receptionAddress` |                     | If the address equals the ceremony address, the reception shows no second map button                                                            |
| `utcOffset`                                                                                | `+02:00`            | The venue's offset from UTC **on the wedding day** (Italy in summer = `+02:00`). Makes the countdown and calendar correct for guests everywhere |
| `rsvpNumber`                                                                               | `+39 333 123 4567`  | WhatsApp number that receives RSVPs, with country code                                                                                          |
| `rsvpDeadline`, `maxGuestsPerReply`, `hashtag`                                             |                     |                                                                                                                                                 |

The three **love story** texts are gentle placeholders in the same file (`loveStory`) — replace them with your own words.

Also update the names in **`index.html`** (`<title>`, description and link-preview text).

## 2. Run it on your computer

```bash
npm ci
```

```bash
npm run dev
```

Open the address it prints (usually http://localhost:5173). Before publishing:

```bash
npm run lint && npm test && npm run build
```

## 3. Publish

Works on **Vercel** or **Netlify** with no extra setup (security headers are in `vercel.json` / `public/_headers`).

1. Push this repository to GitHub and import it in Vercel or Netlify (build command `npm run build`, output folder `dist`).
2. Add one environment variable: `SITE_URL` = your final address, e.g. `https://sophia-and-lorenzo.vercel.app`
   (no trailing slash). This gives WhatsApp the full address of the preview image.
3. Redeploy, then paste the link into a WhatsApp chat with yourself to check the preview.

## Replacing photos

Photos are in `public/assets/`. Each has a full-size file and a smaller copy for phones
(`-640.webp` for portrait photos, `-960.webp` for the landscape villa photo; the envelope has only one size). If you swap a photo,
keep the same file name and replace both sizes. The envelope scene slices
`wedding-envelope.webp` precisely (`src/components/EnvelopeOpening/geometry.js`), so that one
should not be replaced without re-measuring.

| Photo                     | Where it appears                                                      |
| ------------------------- | --------------------------------------------------------------------- |
| `wedding-envelope.webp`   | Scene 1 — the envelope that opens                                     |
| `couple-villa.webp`       | Scene 3 hero; a villa detail in "A Beautiful Journey"                 |
| `couple-walking.webp`     | Love story — "The Beginning"                                          |
| `wedding-rings.webp`      | Love story — "Forever Begins"                                         |
| `ceremony-aisle.webp`     | Ceremony (arched frame)                                               |
| `reception-evening.webp`  | Celebration                                                           |
| `wedding-stationery.webp` | Final RSVP section (also the style reference for the invitation card) |

## How RSVP works

Guests fill in a short form (name, attending, number of guests, a note). Pressing **Send via WhatsApp**
opens WhatsApp with the reply already written to your `rsvpNumber`; the guest reviews it and presses send.
Nothing is stored on any server. "Add to calendar" offers Google Calendar or an `.ics` file (Apple / Outlook).

## Accessibility & motion

Guests whose phones are set to _reduce motion_ get calm fades instead of the cinematic effects. No music autoplays.
