/**
 * Compliance Configuration
 * Single source of truth for all compliance-related text, helplines, and legal page URLs.
 * All compliance components must import from this file - never hardcode compliance text.
 */

/**
 * Helpline information for problem gambling support organizations.
 * Used in Footer, GamblingWarning, and ResponsibleGambling components.
 */
export const HELPLINES = {
  US: {
    name: "National Council on Problem Gambling",
    number: "1-800-522-4700",
    url: "https://www.ncpgambling.org/"
  },
  UK: {
    name: "BeGambleAware",
    number: "0808 8020 133",
    url: "https://www.begambleaware.org/"
  }
} as const;

/**
 * Affiliate disclosure text required by FTC guidelines.
 * Displayed on every page via AffiliateDisclosure component in BaseLayout.
 */
export const AFFILIATE_DISCLOSURE = {
  label: "Affiliate Disclosure",
  text: "This website contains affiliate links. If you click a link and make a purchase or sign up, we may earn a commission at no additional cost to you. Our reviews and recommendations are based on independent research and are not influenced by affiliate compensation."
} as const;

/**
 * Internal URLs for legal and compliance pages.
 * Used in Footer links and cross-references throughout the site.
 */
export const LEGAL_PAGES = {
  termsUrl: "/terms-of-use",
  privacyUrl: "/privacy-policy",
  responsibleGamblingUrl: "/responsible-gambling"
} as const;

/**
 * Age restriction labels for different jurisdictions.
 * Used by GamblingWarning component to display appropriate age requirements.
 */
export const AGE_RESTRICTIONS = {
  default: "18+",
  us_strict: "21+"
} as const;
