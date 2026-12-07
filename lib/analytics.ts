export type Attribution = {
  source_page: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  referrer: string;
};

const STORAGE_KEY = "uniintel_attribution";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
] as const;

const AI_REFERRER_HOSTS = [
  "chatgpt.com",
  "chat.openai.com",
  "perplexity.ai",
  "claude.ai",
  "gemini.google.com",
  "copilot.microsoft.com",
];

const emptyAttribution: Attribution = {
  source_page: "",
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_term: "",
  utm_content: "",
  referrer: "",
};

export function isAiReferrer(referrer: string): boolean {
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "");
    return AI_REFERRER_HOSTS.some(
      (ai) => host === ai || host.endsWith(`.${ai}`),
    );
  } catch {
    return false;
  }
}

/** First touch of the session wins: later internal navigation keeps the original source. */
export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return emptyAttribution;

  try {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (stored) return { ...emptyAttribution, ...JSON.parse(stored) };

    const params = new URLSearchParams(window.location.search);
    const attribution: Attribution = {
      ...emptyAttribution,
      source_page: window.location.pathname,
      referrer: document.referrer,
    };
    UTM_KEYS.forEach((key) => {
      attribution[key] = params.get(key) ?? "";
    });
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
    return attribution;
  } catch {
    return emptyAttribution;
  }
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  name:
    | "form_submit"
    | "generate_lead"
    | "cta_click_book_call"
    | "calculator_complete"
    | "checklist_download",
  params: Record<string, string | number | boolean> = {},
): void {
  if (typeof window === "undefined" || !window.gtag) return;
  const { referrer } = captureAttribution();
  window.gtag("event", name, {
    ...params,
    ...(isAiReferrer(referrer) ? { ai_referral: true } : {}),
  });
}
