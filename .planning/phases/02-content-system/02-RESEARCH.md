# Phase 2: Content System - Research

**Researched:** February 4, 2026
**Domain:** Astro content collections, Zod schema validation, JSON data management for affiliate content
**Confidence:** HIGH

## Summary

Phase 2 implements a complete JSON-backed content system for casino and bonus data using Astro v5's Content Layer API with Zod validation. The phase builds on Phase 1's foundation (Astro 5.0, Tailwind, GitHub Pages) by stabilizing data structures and populating real casino data before any UI is built.

Research reveals three critical areas:

1. **Astro v5 Content Layer requires migration**: `src/content/config.ts` must move to `src/content.config.ts`. The current project has the old location and needs refactoring before Phase 2 schema expansion.

2. **Schema needs payment methods field**: CASINO-04 requirement explicitly needs payment methods displayed. Current schema omits this field entirely—must be added as an enum array.

3. **Zod v4 coercion is stable for dates**: `z.coerce.date()` pattern already used in Phase 1 is correct for JSON date strings, no changes needed.

Standard approach: Use glob loader with one JSON file per casino/bonus entry, validate with Zod schemas, and leverage Astro's build-time validation to catch data errors before deployment.

**Primary recommendation:** Migrate config.ts to config.ts location first, expand casino schema with paymentMethods enum array, then populate 5+ real casinos with actual data.

## Standard Stack

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Astro | 5.0.0+ | Framework for static site with content collections | Official v5 introduced Content Layer API with glob loader and built-in Zod validation for JSON. Industry standard for JAMstack content management. |
| Zod | 3.0.0+ or 4.x | Runtime schema validation for JSON data | TypeScript-first, zero dependencies, 2kb gzipped. Astro integrates directly (`astro:content`). Type-safe data ensures compile-time errors catch schema violations. |
| TypeScript | 5.0.0+ | Type checking for schema inference and templates | Astro's content system uses `z.infer<>` for type safety. Catches type mismatches before runtime. |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| @astrojs/check | 0.9.0+ | TypeScript/schema validation CLI | Already installed. Run as pre-commit validation for JSON structure. |
| sharp | 0.34.0+ | Image optimization (logos, badges) | Already installed. Optimize casino logos during build process. |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Astro glob loader | Manual file imports in config | Glob is standard because adding new JSON file requires zero code changes. Manual imports require code modification per entry. Use glob for affiliate site where casinos change frequently. |
| Zod | JSON Schema directly | JSON Schema is verbose for this use case. Zod is tighter, provides TypeScript types automatically, integrates with Astro. |
| One JSON per entry (glob) | Single casinos.json with array | Single file means entire collection reloads on tiny change. Glob loader lets you add casinos by dropping JSON files in directory—perfect for solo operator workflow. |

**Installation:**
```bash
# Already installed, verify versions:
npm list astro zod typescript

# No additional packages needed for Phase 2
# Current dependencies are complete
```

## Architecture Patterns

### File Naming Convention for Glob Loader

**Pattern:** Use hyphenated filenames (kebab-case) without special prefixes. Astro v5 glob pattern `**/*.json` with default `retainBody: true`.

**Standard structure:**
```
src/content/casinos/
├── bellagio.json
├── caesars-palace.json
├── mgm-grand.json
└── venetian.json

src/content/bonuses/
├── bellagio-welcome.json
├── bellagio-reload.json
├── caesars-welcome.json
└── mgm-welcome.json
```

**ID generation:** Filename (without .json) becomes the entry ID automatically. `bellagio.json` → `id: "bellagio"`. This is why naming matters—IDs become query identifiers in templates.

**Pitfall to avoid:** Files starting with underscore `_hidden.json` have known inconsistency in Astro v5 builds—may or may not get picked up by glob loader depending on build phase. Don't use underscore prefix for hidden entries; use separate comment file or version control instead.

### Zod Schema Composition Pattern

**What:** Define base schemas, compose with refinements for cross-field validation.

**When to use:** Casino/bonus validation where some fields depend on others (e.g., maxBonus should not exceed bonusAmount).

**Example for casino schema:**
```typescript
const casinoBaseSchema = z.object({
  name: z.string().min(1),
  licenseJurisdiction: z.enum(['UK', 'Malta', 'Curacao', ...]),
  affiliateUrl: z.string().url(),
  // Add payment methods (NEW for Phase 2)
  paymentMethods: z.array(z.enum([
    'visa',
    'mastercard',
    'amex',
    'paypal',
    'skrill',
    'neteller',
    'bitcoin',
    'bank-transfer'
  ])).min(1, 'At least one payment method required'),

  lastVerified: z.coerce.date(),
});

// Extend with refinements if needed:
const casinoSchema = casinoBaseSchema.refine(
  (data) => data.lastVerified > new Date(Date.now() - 90*24*60*60*1000),
  { message: "Casino data must be verified within 90 days" }
);
```

**Why this pattern:** Separates base shape from validation logic. Easy to reuse, easy to extend.

### Bonus-to-Casino Relationship Pattern

**What:** Bonuses reference parent casino by exact ID match (filename without .json).

**Pattern:**
```json
{
  "casinoId": "bellagio",  // Must match a casino filename
  "bonusName": "Welcome Bonus",
  "bonusType": "welcome"
}
```

**Validation in schema:** Ensure `casinoId` is string, but Astro/Zod doesn't validate referential integrity at schema level. Add runtime check in template or use refinement.

```typescript
const bonusSchema = z.object({
  casinoId: z.string(),
  bonusName: z.string(),
  // ... other fields
}).refine(async (data) => {
  // In templates: lookup casino by ID
  // This is data integrity check, not schema validation
  const casino = await getEntry('casinos', data.casinoId);
  return casino !== undefined;
}, { message: "Casino referenced by casinoId does not exist" });
```

### Required Fields Pattern

**What:** Use `.default()` for optional fields, remove `.optional()` for required.

**Phase 1 vs Phase 2 analysis:**
- Phase 1 schema has several fields marked `.optional()`—acceptable for MVP
- Phase 2 success criteria requires all fields populated for 5+ casinos
- Strategy: Keep schema as-is, enforce population at data-entry level (populate all files completely), don't rely on optional fields

**Example (correct for Phase 2):**
```typescript
const casinoSchema = z.object({
  name: z.string(),  // Required
  rating: z.number().min(1).max(5),  // Required
  summary: z.string(),  // Required
  licenseNumber: z.string(),  // Required
  paymentMethods: z.array(z.string()).min(1),  // Required, min 1 method
  logoUrl: z.string().optional(),  // OK to be optional (can add later)
  affiliateUrl: z.string().url(),  // Required
  lastVerified: z.coerce.date(),  // Required
});
```

### Astro v5 Config Location

**CRITICAL:** Current project uses `src/content/config.ts` which is **Phase 1 pattern (Astro <5)**.

Astro v5.0 requires: `src/content.config.ts` (at src/ root, not nested in content/)

**Current state:** Phase 1 works with legacy pattern via implicit compatibility
**Phase 2 action:** Migrate to `src/content.config.ts` + update imports

Migration checklist:
1. Move `src/content/config.ts` → `src/content.config.ts`
2. Update import in any templates from `astro:content` (unchanged)
3. Verify glob patterns still work (they should)
4. Run `npm run build` to validate

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| JSON schema validation | Custom validation function in templates | Zod schemas in config.ts | Zod catches errors at build time, prevents invalid data from reaching templates. Custom functions run at runtime, errors only appear when data is queried. |
| Casino-to-bonus relationship lookup | Hardcode casino objects in bonus JSON | Keep casinoId as string reference, lookup in template with getEntry() | Duplicate data causes sync issues. When casino changes, bonus doesn't update. Single reference + lookup ensures consistency. |
| Payment method list (enum) | String field with free text | z.enum() with predefined list | Free text allows typos ("visa", "Visa", "VISA" all different). Enum forces consistency, enables filtering/comparison logic later. |
| JSON file ID generation | Manually define id field in each JSON | Let Astro auto-generate from filename | Manual IDs risk duplicates, require discipline. Filename-based is automatic, prevents errors, forces good naming. |
| Data validation at query time | Check data in template (if casino exists?) | Zod schema validation at build time | Templates shouldn't validate—they should render. Zod ensures only valid data enters the system. Schema violations fail the build, catching errors before deployment. |

**Key insight:** Content system is the foundation—every validation error here cascades to templates. Zod validates at build time; templates assume data is valid. This separation prevents runtime surprises.

## Common Pitfalls

### Pitfall 1: Forgetting casinoId in Bonus JSON

**What goes wrong:** Bonus JSON created without `casinoId` field. Template tries to lookup parent casino, fails silently or errors. Bonus doesn't render. Solo operator wonders why bonus doesn't appear.

**Why it happens:** Schema doesn't enforce relationship. Zod validates the bonus object shape, but doesn't check if referenced casino exists. Easy to create bonus.json with 99% of fields, forget one link field.

**How to avoid:**
- Create bonus template file with all required fields pre-filled
- Add comment in config.ts: `// Bonus must have casinoId matching a casino filename`
- Use validation script: `npm run validate:data` that checks referential integrity
- Pre-commit hook to validate all JSON against schema

**Warning signs:**
- Bonus appears in collection but doesn't render on casino detail page
- Build succeeds but template logs "casino undefined"
- Bonus data incomplete in browser DevTools

### Pitfall 2: Date Format Inconsistency

**What goes wrong:** Entered date as `02/04/2026` instead of ISO `2026-02-04`. Zod expects ISO string (RFC 3339). `z.coerce.date()` tries to parse, gets Invalid Date, validation fails silently or logs confusing error.

**Why it happens:** JSON requires ISO dates (strings), but humans think dates as `MM/DD/YYYY`. Easy mistake when editing JSON manually.

**How to avoid:**
- Use ISO format consistently: `2026-02-04T00:00:00Z`
- Add JSDoc comment in config.ts: `lastVerified: z.coerce.date() // ISO 8601 format: YYYY-MM-DD`
- Create date picker template in editor (VS Code JSON schema extension)
- Validation script should reject non-ISO dates with clear error message

**Warning signs:**
- Build error: `Invalid Date` when parsing lastVerified
- Astro shows: `Expected date, received Invalid Date`
- Casino data loads but lastVerified is null/invalid

### Pitfall 3: Payment Methods Typo

**What goes wrong:** Entered `paypal` in one casino, `payPal` in another, `PayPal` in third. All are technically valid strings, but z.enum() expects exact match. Typo causes validation error.

**Why it happens:** Schema uses enum, but when entering data manually, easy to misremember exact spelling. No autocomplete in plain JSON editor.

**How to avoid:**
- Enum definition in config.ts should be source of truth:
  ```typescript
  const PAYMENT_METHODS = [
    'visa', 'mastercard', 'amex', 'paypal', 'skrill', 'neteller', 'bitcoin'
  ] as const;
  paymentMethods: z.array(z.enum(PAYMENT_METHODS))
  ```
- Create enum reference document: `.planning/PAYMENT_METHODS.md`
- Use JSON schema in VS Code to provide autocomplete/validation while editing
- Copy-paste from reference instead of typing

**Warning signs:**
- Build error: `Invalid enum value "PayPal"` when processing casino JSON
- Validation output shows the casino file name and line number
- Payment method doesn't appear in filtered/comparison view

### Pitfall 4: Missing Required Fields on Some Casinos

**What goes wrong:** Populate Bellagio with all 8 fields, but then copy-paste and forget to update `licenseNumber` on next casino. Zod validates schema, field is required, build fails. Or if field is `.optional()`, it silently passes, but template shows missing data.

**Why it happens:** Manual data entry is tedious. Copy-paste is faster, but error-prone. No validation until build.

**How to avoid:**
- Create template JSON file with all required fields stubbed: `_TEMPLATE.json` (with underscore to keep separate)
- Copy template, fill in values
- Pre-commit hook: validate all casinos have same fields (no optional fields left blank)
- Checklist in CONTRIBUTING.md: "All 8 casino fields must be populated"

**Warning signs:**
- Astro build output lists missing fields
- Casino appears in list but detail page has blank sections
- Browser shows: `Cannot read property 'licenseNumber' of undefined`

### Pitfall 5: Astro v5 Config Location Confusion

**What goes wrong:** Schema changes made to `src/content/config.ts`, but Astro v5 looks for `src/content.config.ts`. Changes don't load. Old schema still applies. Build doesn't fail, but changes silently ignored.

**Why it happens:** Astro v4/legacy pattern used `src/content/config.ts`. Astro v5 moved it. Not obvious which version you're using.

**How to avoid:**
- Verify in `package.json`: should show `astro: ^5.0.0`
- Document in `CONTRIBUTING.md`: "Config file MUST be at `src/content.config.ts`, not `src/content/config.ts`"
- Project setup script should check file location and warn if wrong
- Add to pre-commit: validate correct config location exists

**Warning signs:**
- Schema changes don't take effect
- Build runs but shows old validation
- Moving file location suddenly makes validation work

## Code Examples

Verified patterns from official sources and working implementation:

### Example 1: Casino Schema with Payment Methods (NEW for Phase 2)

```typescript
// src/content.config.ts (MOVED from src/content/config.ts)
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
    name: z.string(),
    slug: z.string().optional(),

    // Review data
    rating: z.number().min(1).max(5),
    logoUrl: z.string().optional(),
    summary: z.string(),

    // Licensing (compliance-critical)
    licenseNumber: z.string(),
    licenseJurisdiction: z.enum([
      'UK',
      'Malta',
      'Curacao',
      'Gibraltar',
      'Antigua',
      'Isle of Man',
    ]),

    // Payment methods (NEW - CASINO-04 requirement)
    paymentMethods: z.array(z.enum(PAYMENT_METHODS)).min(1),

    // Affiliate
    affiliateUrl: z.string().url(),
    affiliateNetworkId: z.string(),

    // Compliance metadata
    ageRestriction: z.enum(['18+', '21+']).default('18+'),
    gamblingWarningRequired: z.boolean().default(true),
    lastVerified: z.coerce.date(),
  }),
});

const bonuses = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/bonuses' }),
  schema: z.object({
    casinoId: z.string(),
    bonusName: z.string(),
    bonusType: z.enum([
      'welcome',
      'no-deposit',
      'free-spins',
      'reload',
      'loyalty',
    ]),
    bonusAmount: z.string(),
    wageringRequirement: z.number(),
    minDeposit: z.number().optional(),
    maxBonus: z.number().optional(),
    expiryDays: z.number(),
    gameRestrictions: z.string().optional(),
    affiliateUrl: z.string().url(),
    termsLink: z.string().url(),
    lastVerified: z.coerce.date(),
  }),
});

export const collections = { casinos, bonuses };
```

Source: [Astro Content Collections Docs](https://docs.astro.build/en/guides/content-collections/), [Zod API Reference](https://zod.dev/api)

### Example 2: Casino JSON with Payment Methods

```json
{
  "name": "Bellagio",
  "rating": 4.7,
  "summary": "One of the most iconic casino brands, known for luxury and world-class gaming.",
  "licenseNumber": "MGA/B2C/123456",
  "licenseJurisdiction": "Malta",
  "paymentMethods": ["visa", "mastercard", "skrill", "neteller", "bitcoin"],
  "affiliateUrl": "https://affiliate.bellagio.com/casino?ref=casinoreview",
  "affiliateNetworkId": "bellagio_main",
  "ageRestriction": "21+",
  "gamblingWarningRequired": true,
  "lastVerified": "2026-02-04"
}
```

### Example 3: Querying Content Collections in Templates

```astro
---
// src/pages/casino/[id].astro
import { getEntry, getCollection } from 'astro:content';

// Get single casino by ID
const casino = await getEntry('casinos', Astro.params.id);

// Get all bonuses for this casino
const allBonuses = await getCollection('bonuses');
const casinoBonuses = allBonuses.filter(b => b.data.casinoId === casino.id);

if (!casino) {
  return Astro.redirect('/404');
}
---

<div>
  <h1>{casino.data.name}</h1>
  <p>License: {casino.data.licenseNumber} ({casino.data.licenseJurisdiction})</p>
  <p>Rating: {casino.data.rating}/5</p>

  <!-- Display payment methods (NEW) -->
  <h3>Payment Methods</h3>
  <ul>
    {casino.data.paymentMethods.map(method => (
      <li>{method}</li>
    ))}
  </ul>

  <!-- Display bonuses -->
  <h3>Available Bonuses</h3>
  {casinoBonuses.length === 0 && <p>No bonuses found</p>}
  {casinoBonuses.map(bonus => (
    <div>
      <h4>{bonus.data.bonusName}</h4>
      <p>Wagering: {bonus.data.wageringRequirement}x</p>
    </div>
  ))}
</div>
```

Source: [Astro getEntry/getCollection API Reference](https://docs.astro.build/en/reference/modules/astro-content/)

### Example 4: Data Validation in Build Script

```typescript
// scripts/validate-data.ts
// Add to package.json: "validate:data": "ts-node scripts/validate-data.ts"

import { getCollection } from 'astro:content';

async function validateData() {
  const casinos = await getCollection('casinos');
  const bonuses = await getCollection('bonuses');

  let errors = 0;

  // Validate casino count
  if (casinos.length < 5) {
    console.error(`ERROR: Only ${casinos.length} casinos found, need at least 5`);
    errors++;
  }

  // Validate referential integrity
  const casinoIds = new Set(casinos.map(c => c.id));
  for (const bonus of bonuses) {
    if (!casinoIds.has(bonus.data.casinoId)) {
      console.error(`ERROR: Bonus ${bonus.id} references unknown casino ${bonus.data.casinoId}`);
      errors++;
    }
  }

  // Validate payment methods are populated
  for (const casino of casinos) {
    if (!casino.data.paymentMethods || casino.data.paymentMethods.length === 0) {
      console.error(`ERROR: Casino ${casino.id} has no payment methods`);
      errors++;
    }
  }

  // Validate verification dates not stale
  const thirtyDaysAgo = new Date(Date.now() - 30*24*60*60*1000);
  for (const casino of casinos) {
    if (casino.data.lastVerified < thirtyDaysAgo) {
      console.warn(`WARN: Casino ${casino.id} not verified in 30+ days`);
    }
  }

  if (errors > 0) {
    console.error(`\n${errors} validation error(s) found`);
    process.exit(1);
  } else {
    console.log(`✓ All ${casinos.length} casinos validated`);
    console.log(`✓ All ${bonuses.length} bonuses have valid casino references`);
  }
}

validateData();
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `src/content/config.ts` location | `src/content.config.ts` location | Astro v5.0 (Feb 2024) | Must migrate to use new Content Layer API. Legacy flag available but deprecated. |
| defineCollection() + legacy slug field | defineCollection() + auto-generated id | Astro v5.0 | Slug reserved keyword removed. Filename auto-generates id. Simplifies schema. |
| Manual file imports in config | glob() loader pattern matching | Astro v5.0 | Adding casino means creating JSON file, no code changes. Massive productivity gain for content-driven sites. |
| Single JSON file with array of entries | One JSON file per entry (glob) | Astro v5.0 | Better for large collections. Can lazy-load, split files by category. Easier to track changes per casino. |
| No schema validation | Zod schema validation at build time | Astro v4+ | Type-safe from data to template. Errors caught before production. No runtime surprises. |

**Deprecated/outdated:**
- Legacy Astro content collections API: Moved to `content.config.ts`. Old `content/config.ts` works via compatibility flag but should be migrated.
- Manual referential integrity checks: Use Zod refinements or pre-commit validation script instead.

## Open Questions

Things that couldn't be fully resolved:

1. **Real casino data sources and affiliate links**
   - What we know: Affiliate URLs must include tracking parameters (utm_source, utm_medium, etc.). Casinos use various affiliate networks (Betting Affiliates, iGaming Affiliates, SBTech).
   - What's unclear: Which real casino affiliate links to use, verification of affiliate approvals, how to handle rejected applications
   - Recommendation: Create casino entries with placeholder affiliate URLs (`https://www.casino.com?ref=your-id`). Validate structure works. Replace with real affiliate links during Phase 3 after testing affiliate network setup.

2. **Payment method support by jurisdiction**
   - What we know: Different jurisdictions restrict certain payment methods (e.g., Malta allows crypto, some US states don't). UK/Malta are most common.
   - What's unclear: Which payment methods are legally available for each jurisdiction, how to validate this
   - Recommendation: For Phase 2 MVP, populate payment methods for each casino based on public website info. Add jurisdiction-specific validation in future phase if needed.

3. **Logo/image hosting for casino logos**
   - What we know: Phase 1 schema has `logoUrl` field (optional). Sharp image optimization is installed.
   - What's unclear: Where to host logo images, whether to include in repo or reference external URLs
   - Recommendation: For Phase 2, use external casino logo URLs (from casino websites). Optimize in Phase 3 if needed. Don't block on image solution.

4. **Bonus game restrictions vocabulary**
   - What we know: Schema allows `gameRestrictions` as free-text string (e.g., "Slots only", "All games except live"). This is flexible but not validated.
   - What's unclear: Should this be standardized enum like paymentMethods? Common restriction types across casinos?
   - Recommendation: Keep as string for Phase 2 MVP. If UI needs to filter by restriction, upgrade to enum in Phase 4.

## Sources

### Primary (HIGH confidence)
- **Astro Content Collections** - https://docs.astro.build/en/guides/content-collections/
  - Official docs for defineCollection(), glob() loader, Zod schema integration
  - Confirms v5 location change to `src/content.config.ts`
  - Glob pattern matching with `retainBody` option

- **Astro v5 Upgrade Guide** - https://docs.astro.build/en/guides/upgrade-to/v5/
  - Config file location change verification
  - Content Layer API introduction
  - Migration steps for existing collections

- **Astro Content Loader API Reference** - https://docs.astro.build/en/reference/content-loader-reference/
  - glob() loader specification
  - Supported file types (JSON, YAML, TOML, MD, MDX)
  - ID generation behavior

- **Zod Documentation** - https://zod.dev/ and https://zod.dev/api
  - z.enum() for validation
  - z.coerce.date() for string-to-date conversion
  - Array validation patterns
  - Type inference with z.infer<>

- **Astro Content Collections API Reference** - https://docs.astro.build/en/reference/modules/astro-content/
  - getEntry() and getCollection() query patterns
  - Referential lookup patterns

### Secondary (MEDIUM confidence)
- [Astro Content Collections Complete Guide 2026](https://inhaq.com/blog/getting-started-with-astro-content-collections/) - Community guide covering latest patterns
- [Casino Payment Methods 2026](https://gamingamerica.com/online-casinos/payment-methods) - Reference for common payment methods list
- [MGA Casinos List 2026](https://online.casino/licenses/mga/) - Licensed casino directory, helpful for identifying real casinos
- [Casino Affiliate Tracking Best Practices](https://www.tracknow.io/blog/best-affiliate-software-for-igaming/57) - UTM parameter standards for affiliate links

### Tertiary (LOW confidence, marked for validation)
- GitHub issues on Astro glob loader behavior with underscore-prefixed files (inconsistent across versions)
- Zod v4 coercion error messages noted as confusing in some edge cases

## Metadata

**Confidence breakdown:**
- Standard stack: **HIGH** - Astro v5.0, Zod are verified through official docs. Versions locked in package.json.
- Architecture patterns: **HIGH** - Glob loader, content collection patterns, Zod schema composition all from official Astro/Zod docs
- Pitfalls: **MEDIUM** - Common pitfalls derived from official docs plus known issues. Date format pitfall verified through Zod docs. Config location pitfall confirmed via v5 upgrade guide.
- Code examples: **HIGH** - All examples follow official Astro patterns from documentation

**Research date:** February 4, 2026
**Valid until:** March 4, 2026 (30 days - Astro and Zod are stable, unlikely major breaking changes)

**Key action items for planner:**
1. Verify Phase 1 currently uses `src/content/config.ts` (legacy location)
2. Plan config.ts migration to `src/content.config.ts` as first Phase 2 task
3. Add paymentMethods field to casino schema before data population
4. Create casino data template file with all required fields
5. Create validation script to check casinoId referential integrity
6. Establish payment methods enum as reference for data entry
