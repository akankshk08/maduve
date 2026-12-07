/**
 * ─────────────────────────────────────────────────────────────
 *  ALL WEDDING DETAILS LIVE HERE.
 *  Edit this one file — every section of the invitation reads from it.
 *  The values below are SAMPLE values: replace every one of them.
 * ─────────────────────────────────────────────────────────────
 */
export const weddingDetails = {
  // The couple
  brideName: 'Sophia',
  groomName: 'Lorenzo',

  // Ceremony — date as YYYY-MM-DD, time as 24-hour HH:MM (venue local time)
  weddingDate: '2027-06-12',
  weddingTime: '16:00',
  ceremonyEndTime: '17:00',
  ceremonyVenue: 'Villa dei Cipressi',
  ceremonyAddress: 'Strada di Valle 1, 50022 Greve in Chianti, Tuscany, Italy',

  // Reception
  receptionDate: '2027-06-12',
  receptionTime: '19:30',
  receptionEndTime: '23:59',
  receptionVenue: 'The Garden Terrace, Villa dei Cipressi',
  receptionAddress: 'Strada di Valle 1, 50022 Greve in Chianti, Tuscany, Italy',

  // The venue's offset from UTC on the wedding day, e.g. "+02:00" for Italy in summer,
  // "+01:00" for UK summer time, "-04:00" for New York summer time.
  // This makes the countdown correct for guests in every time zone.
  utcOffset: '+02:00',

  // RSVP — WhatsApp number in international format (country code, no leading 0).
  rsvpNumber: '+39 000 000 0000',
  rsvpDeadline: '2027-05-01',
  maxGuestsPerReply: 4,

  // Optional: shown in the browser tab and link previews
  hashtag: '#SophiaAndLorenzo',
}

/**
 * Love story moments. The text is gentle placeholder copy —
 * replace it with your own words (keep each to 1–3 sentences).
 */
export const loveStory = [
  {
    numeral: 'I',
    title: 'The Beginning',
    text: 'Every great love begins with a single moment — a glance, a word, a feeling that something rare has just started. Share yours here.',
    image: 'couple-walking',
    alt: 'The couple walking hand in hand along a sunlit villa garden path',
    focus: '50% 40%',
  },
  {
    numeral: 'II',
    title: 'A Beautiful Journey',
    text: 'Seasons changed, laughter grew, and two paths slowly became one. Tell your guests about the places and moments that shaped you.',
    image: 'couple-villa',
    alt: 'An ivy-covered stone villa glowing with lanterns at sunset',
    focus: '88% 45%',
  },
  {
    numeral: 'III',
    title: 'Forever Begins',
    text: 'A promise made with an open heart, sealed with a ring. Now the next chapter begins — and we would love you to be there.',
    image: 'wedding-rings',
    alt: 'Two gold wedding rings resting on ivory silk beside white roses',
    focus: '62% 74%',
  },
]
