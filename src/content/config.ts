import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const PAYMENT_METHODS = [
  'visa',
  'mastercard',
  'amex',
  'paypal',
  'skrill',
  'neteller',
  'ecopayz',
  'bitcoin',
  'ethereum',
  'bank-transfer',
  'apple-pay',
  'google-pay',
  'paysafecard',
] as const;

const casinos = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/casinos' }),
  schema: z.object({
    // Identity
    name: z.string(), // Display name: "Bellagio"
    slug: z.string().optional(), // URL-friendly slug. If omitted, Astro uses the filename.

    // Review data
    rating: z.number().min(1).max(5), // Star rating out of 5
    logoUrl: z.string().optional(), // Path to logo image (Phase 2 will populate)
    summary: z.string(), // One-sentence casino summary

    // Licensing (compliance-critical)
    licenseNumber: z.string(), // e.g. "MGA/B2C/123456"
    licenseJurisdiction: z.enum([
      'UK',
      'Malta',
      'Curacao',
      'Gibraltar',
      'Antigua',
      'Isle of Man',
    ]),

    // Payment methods
    paymentMethods: z.array(z.enum(PAYMENT_METHODS)).min(1),

    // Affiliate
    affiliateUrl: z.string().url(), // Full affiliate URL with tracking params
    affiliateNetworkId: z.string(), // Internal ID for the affiliate network

    // Compliance metadata (required -- schema validation enforces these)
    ageRestriction: z.enum(['18+', '21+']).default('18+'),
    gamblingWarningRequired: z.boolean().default(true),
    lastVerified: z.coerce.date(), // Use z.coerce.date() so ISO date strings in JSON parse correctly
  }),
});

const bonuses = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/bonuses' }),
  schema: z.object({
    // Link to parent casino (must match a casino JSON filename without .json)
    casinoId: z.string(),

    // Bonus identity
    bonusName: z.string(), // e.g. "Welcome Bonus"
    bonusType: z.enum([
      'welcome',
      'no-deposit',
      'free-spins',
      'reload',
      'loyalty',
    ]),

    // Bonus details
    bonusAmount: z.string(), // e.g. "100%" or "$500" -- string because format varies
    wageringRequirement: z.number(), // e.g. 35 (means 35x)
    minDeposit: z.number().optional(), // Minimum deposit amount
    maxBonus: z.number().optional(), // Maximum bonus payout cap
    expiryDays: z.number(), // Days before bonus expires
    gameRestrictions: z.string().optional(), // e.g. "Slots only" or "All games except live"

    // Affiliate
    affiliateUrl: z.string().url(), // Bonus-specific affiliate URL (may differ from casino-level)
    termsLink: z.string().url(), // Link to bonus-specific T&Cs

    // Compliance
    lastVerified: z.coerce.date(),
  }),
});

export const collections = { casinos, bonuses };
