export const SITE_URL = "https://uniintel.org";
export const SITE_NAME = "Uniintel";
export const CONTACT_EMAIL = "tushar@uniintel.org";
export const LINKEDIN_URL = "https://www.linkedin.com/in/tushar-khandelwal/";

// TODO(Tushar): fill these in once the Google link exists. See README.md,
// "Lead form, booking link and analytics". Empty string means "off".
//
// FORM_ENDPOINT: the Google Form `formResponse` URL, e.g.
//   https://docs.google.com/forms/d/e/<FORM_ID>/formResponse
// When set, the on-page form POSTs there and shows a thank-you state.
// When empty, the form falls back to opening the visitor's email app (mailto).
export const FORM_ENDPOINT: string = "";

// BOOKING_URL: a Google Calendar appointment page (or any booking link).
// When set, a "Book a call" button appears under the form and in the
// thank-you state. When empty, the button is hidden.
export const BOOKING_URL: string = "";

// Google Form field mapping: copy each question's `entry.NNNNNNNNNN` name
// from the form's pre-filled link. Fields left empty are sent under their
// own name (fullName, workEmail, ...), which suits non-Google endpoints.
export const FORM_ENTRIES: Record<string, string> = {
  fullName: "",
  workEmail: "",
  clinic: "",
  role: "",
  numberOfSites: "",
  workflowInterest: "",
  note: "",
  source_page: "",
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_term: "",
  utm_content: "",
  referrer: "",
};

// TODO(Tushar): Cloudflare Web Analytics token (dash.cloudflare.com ->
// Analytics & Logs -> Web Analytics). Empty means the beacon is not rendered.
export const CF_ANALYTICS_TOKEN: string = "";

// TODO(Tushar): the `content` value of the Google Search Console HTML-tag
// verification meta tag. Empty means no tag is rendered.
export const GOOGLE_SITE_VERIFICATION: string = "";

// TODO(Tushar): the `content` value of the Bing Webmaster Tools `msvalidate.01`
// meta tag (ChatGPT search draws on Bing). Empty means no tag is rendered.
export const BING_SITE_VERIFICATION: string = "";

// TODO(Tushar): GA4 measurement ID (looks like G-XXXXXXXXXX). Empty means
// Google Analytics is not loaded and tracked events are no-ops.
export const GA4_MEASUREMENT_ID: string = "";

// TODO(Tushar): path of the founder photo in /public (for example
// "/tushar.jpg"). Empty means the About page shows an initials placeholder.
export const FOUNDER_PHOTO: string = "";
