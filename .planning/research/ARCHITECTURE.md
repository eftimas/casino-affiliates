# Architecture Patterns: Static Casino Affiliate Website

**Domain:** Static casino affiliate marketing website
**Researched:** February 3, 2026
**Confidence:** MEDIUM

## Standard Architecture

### System Overview

```
┌──────────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER (Browser)                  │
├──────────────────────────────────────────────────────────────────┤
│  ┌────────────┐  ┌──────────────┐  ┌──────────┐  ┌────────────┐ │
│  │ Casino     │  │ Bonus        │  │ Review   │  │ Navigation │ │
│  │ List View  │  │ Comparison   │  │ Detail   │  │ & Search   │ │
│  └─────┬──────┘  └──────┬───────┘  └────┬─────┘  └──────┬─────┘ │
│        │                │               │              │         │
├────────┴────────────────┴───────────────┴──────────────┴─────────┤
│                   DATA BINDING LAYER (Vanilla JS)                │
├────────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────────┐  │
│  │ Template Rendering Engine (JSON → HTML)                    │  │
│  │ - Data transformations                                      │  │
│  │ - View composition                                          │  │
│  │ - Event binding (click tracking)                            │  │
│  └──────────────┬───────────────────────────────────────────────┘  │
│                 │                                                  │
├─────────────────┴──────────────────────────────────────────────────┤
│                    DATA LAYER (JSON Files)                         │
├────────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌───────────────┐  ┌──────────────┐             │
│  │ Casinos Data │  │ Bonuses Data  │  │ Reviews Data │             │
│  │ (casino.json)│  │ (bonus.json)  │  │ (review.json)│             │
│  └──────────────┘  └───────────────┘  └──────────────┘             │
│                                                                    │
├────────────────────────────────────────────────────────────────────┤
│                  STATIC ASSET LAYER (GitHub Pages)                │
├────────────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────────────┐ │
│  │ index.html | CSS | Images | Favicon | Sitemap | Robots.txt │ │
│  └──────────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| **Casino List View** | Display casinos with ratings, filter/sort UI | HTML template + vanilla JS rendering from JSON |
| **Bonus Detail View** | Show bonus terms, wagering, comparison to competitors | Template-based rendering with bonus data lookup |
| **Review Section** | Display star ratings, review categories (trust, games, support, etc.) | Structured review JSON with category-based rendering |
| **Affiliate Link Tracking** | Collect clicks and route through affiliate networks | Client-side click handlers with UTM parameter injection |
| **Navigation/Search** | Site structure, casino/bonus search filtering | Client-side search across JSON data in-memory |
| **Template Engine** | Render JSON data to HTML views | Vanilla JS or lightweight library (no build required) |
| **JSON Data Store** | Single source of truth for all content | Casino list, bonus offers, review scores, links |
| **Static Hosting** | Deploy to CDN, serve pre-rendered HTML | GitHub Pages automatic builds from repo |

## Recommended Project Structure

```
root/
├── index.html                 # Main entry point, core shell
├── css/
│   ├── styles.css            # Global styles
│   ├── casino-list.css       # Casino grid layout
│   ├── bonus-detail.css      # Bonus detail page styles
│   └── responsive.css        # Mobile optimization
├── js/
│   ├── app.js                # Application bootstrap and routing
│   ├── template-engine.js    # JSON → HTML template rendering
│   ├── data-loader.js        # Load and cache JSON files
│   ├── views/
│   │   ├── casino-list.js    # Casino list view component
│   │   ├── bonus-detail.js   # Bonus detail view component
│   │   └── review-detail.js  # Review/casino detail view
│   ├── services/
│   │   ├── search.js         # Client-side search across data
│   │   ├── filter.js         # Filter/sort logic
│   │   └── affiliate.js      # Affiliate link tracking
│   └── utils/
│       ├── format.js         # Number/date formatting
│       └── validators.js     # Data validation helpers
├── data/
│   ├── casinos.json          # Complete casino catalog
│   ├── bonuses.json          # Bonus offers indexed to casinos
│   ├── reviews.json          # Review scores and text
│   ├── schema.json           # Data structure validation
│   └── config.json           # Global site configuration
├── images/
│   ├── casino-logos/         # Casino brand logos
│   ├── badge-icons/          # Certification badges (SSL, etc.)
│   └── assets/               # UI icons, decorative images
├── public/
│   ├── sitemap.xml           # SEO sitemap
│   ├── robots.txt            # Search engine directives
│   └── .htaccess             # Caching headers (if applicable)
└── docs/
    ├── DATA_SCHEMA.md        # JSON schema documentation
    ├── CONTRIBUTING.md       # Update guidelines for solo operator
    └── ARCHITECTURE.md       # This document
```

### Structure Rationale

- **`js/views/`:** Encapsulates view logic separately from data loading. Each view handles rendering and user interaction for one type of page (casino list, bonus detail, etc.). Makes it easy to add new view types without touching core logic.

- **`js/services/`:** Centralizes cross-cutting concerns (search, filtering, link tracking) that multiple views might use. Changes to affiliate tracking only need to happen in one place.

- **`data/`:** All JSON files in one location. Clear for solo operator to find and edit. Schema.json documents the structure so updates don't break rendering. config.json holds site-wide settings (name, description, affiliate program IDs).

- **No build tools required:** All JS is vanilla (no transpilation needed). CSS is plain (no preprocessor). HTML is static entry point. Content updates via JSON file edits trigger GitHub Pages rebuild automatically.

- **Public directory:** SEO artifacts generated statically. Robots.txt and sitemap.xml tell search engines what to index. These can be hand-maintained or generated if volume grows.

## Architectural Patterns

### Pattern 1: JSON-First Content Management

**What:** All casino, bonus, and review data lives in JSON files. Views read JSON and render to HTML. To update content, operator edits JSON and commits to GitHub.

**When to use:** Small to medium affiliate site (0-500 casinos). Changes are infrequent (weekly-monthly). Solo operator comfortable with JSON/text editing.

**Trade-offs:**
- Pro: No database, no backend server, no dynamic content generation. Entire site serves from CDN.
- Pro: Version control (Git) provides audit trail of all content changes.
- Con: Not suitable for user-generated content (reviews from visitors).
- Con: Search and filtering must happen client-side (works fine for <1000 items).

**Example:**
```javascript
// data/casinos.json
[
  {
    "id": "casino-1",
    "name": "Casino Name",
    "logo": "images/casino-logos/name.png",
    "url": "https://casino.com",
    "affiliateId": "aff123",
    "rating": 4.5,
    "reviews": 250,
    "tags": ["mobile-friendly", "fast-payout"],
    "bonus": {
      "id": "bonus-1",
      "amount": 100,
      "currency": "USD",
      "wagering": 35,
      "expiryDays": 30
    }
  }
]

// js/data-loader.js
async function loadCasinos() {
  const response = await fetch('./data/casinos.json');
  return await response.json();
}

// js/views/casino-list.js
async function renderCasinoList() {
  const casinos = await loadCasinos();
  const html = casinos.map(casino => `
    <div class="casino-card">
      <img src="${casino.logo}" alt="${casino.name}">
      <h3>${casino.name}</h3>
      <div class="rating">${casino.rating}/5.0</div>
      <a href="#/casino/${casino.id}" class="view-details">View Details</a>
      <a href="${buildAffiliateLink(casino)}" class="cta-button">Claim Bonus</a>
    </div>
  `).join('');
  document.getElementById('casino-list').innerHTML = html;
}
```

### Pattern 2: Client-Side Rendering with Vanilla JS

**What:** No static HTML pages generated per casino/bonus. Instead, single `index.html` loads JSON and uses JavaScript to render the requested view. Route changes (hash-based: `#/casino/123`) trigger data lookup and re-render.

**When to use:** Site is fundamentally small (likely <100KB of JSON data). Affiliate link structure is predictable. Need minimal JavaScript complexity.

**Trade-offs:**
- Pro: Simple to understand and modify. No build pipeline needed.
- Pro: Content updates (JSON changes) don't require re-hosting entire site.
- Con: Initial page load slower (JS must parse JSON and render). SEO impact if search engine doesn't execute JS (mitigation: pre-render critical pages or use dynamic rendering service).
- Con: Worst case for 100+ bonuses per casino: client-side filtering becomes noticeably slower.

**Example:**
```javascript
// app.js - Simple hash-based router
window.addEventListener('hashchange', handleRoute);

function handleRoute() {
  const hash = location.hash.slice(1);

  if (hash.startsWith('/casino/')) {
    const casinoId = hash.replace('/casino/', '');
    renderCasinoDetail(casinoId);
  } else if (hash.startsWith('/bonus/')) {
    const bonusId = hash.replace('/bonus/', '');
    renderBonusDetail(bonusId);
  } else {
    renderCasinoList(); // Default view
  }
}
```

### Pattern 3: Affiliate Link Injection

**What:** Affiliate links are injected at render time, constructed from casino data + UTM parameters + current referrer. Click tracking happens via redirect service or direct link.

**When to use:** Always for affiliate sites. Ensures consistent link format, easy to change affiliate program IDs globally.

**Trade-offs:**
- Pro: Centralized link management. Change affiliate ID in data and all links update.
- Pro: Can inject UTM parameters for tracking (source, medium, campaign).
- Con: Requires affiliate network to support URL parameters.

**Example:**
```javascript
// services/affiliate.js
function buildAffiliateLink(casino, source = 'direct') {
  const baseUrl = casino.affiliateUrl || `https://www.${casino.domain}`;
  const utm = new URLSearchParams({
    utm_source: 'casino-affiliate-site',
    utm_medium: 'review',
    utm_campaign: source,
    utm_content: casino.id
  });

  // Optional: use redirect service for tracking
  // return `https://tracker.example.com/redirect?url=${encodeURIComponent(baseUrl)}&${utm}`;

  return `${baseUrl}?${utm}`;
}

// Clicking "Claim Bonus" button
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('claim-bonus')) {
    const casinoId = e.target.dataset.casinoId;
    const casino = casinoData.find(c => c.id === casinoId);
    const affiliateLink = buildAffiliateLink(casino, 'bonus-card');

    // Track click (analytics library, server, etc.)
    trackClick(casinoId, 'bonus-claim');

    window.location.href = affiliateLink;
  }
});
```

## Data Flow

### Content Update Flow (Solo Operator)

```
Operator edits casino.json in GitHub
         ↓
git add data/casinos.json
git commit -m "Add new casino"
git push origin master
         ↓
GitHub Pages detects change
         ↓
Static hosting rebuilt
         ↓
Browser fetches updated casino.json
         ↓
JS renders new casino in list
```

### User Interaction Flow (Visitor)

```
Visitor clicks "View Details" on casino
         ↓
Hash route change (#/casino/123)
         ↓
handleRoute() looks up casino from JSON
         ↓
renderCasinoDetail() builds HTML template
         ↓
Injects affiliate link with UTM params
         ↓
Renders review data (ratings, bonuses, terms)
         ↓
Visitor clicks "Claim Bonus"
         ↓
trackClick() fires analytics event
         ↓
Redirect to affiliate URL (external casino site)
```

### Search/Filter Flow (Client-Side)

```
Visitor types in search box
         ↓
onInput event triggers search.js
         ↓
search() filters casino.json in-memory
         ↓
Results re-rendered as user types
         ↓
Visitor can filter by rating, bonus amount, etc.
         ↓
Filter UI updates casinos displayed
```

## Recommended Project Build Order

For implementation phases, order components by dependency:

1. **Data Layer First** (Phase 1)
   - Define casinos.json schema
   - Define bonuses.json and reviews.json structures
   - Populate with initial data (10-20 casinos)

2. **Static Shell + Basic Styling** (Phase 2)
   - index.html entry point
   - CSS framework (grid, typography, responsive)
   - Basic page layout (header, footer, main area)

3. **Data Loading & Casino List View** (Phase 3)
   - data-loader.js (fetch JSON files)
   - template-engine.js (simple render function)
   - casino-list.js view (render casino grid)

4. **Casino Detail & Bonus Views** (Phase 4)
   - casino-detail.js view (single casino page)
   - bonus-detail.js view (single bonus page)
   - Review section rendering

5. **Search & Filtering** (Phase 5)
   - search.js (client-side text search)
   - filter.js (by rating, bonus amount, tags)
   - Sort options (by rating, most popular, newest)

6. **Affiliate Tracking & Analytics** (Phase 6)
   - affiliate.js (build links with UTM params)
   - Click event tracking
   - Optional: integration with analytics service

7. **SEO & Content Optimization** (Phase 7)
   - sitemap.xml generation
   - robots.txt
   - Open Graph meta tags
   - Schema markup for casino/bonus entities

8. **Polish & Performance** (Phase 8)
   - Image optimization
   - CSS/JS minification (if build step added)
   - Caching strategies
   - Mobile testing and refinement

## Scaling Considerations

| Scale | Architecture Approach |
|-------|------------------------|
| **0-100 visitors/month** | Single index.html with <20KB JSON. All data loads on first visit. Works perfectly fine. |
| **100-1000 visitors/month** | Organize JSON by casino category (luxury, budget, etc.). Lazy-load bonus data on demand. Still client-side rendering. |
| **1000-10K visitors/month** | Consider pre-rendering critical pages (casino list, top 20 casinos) as static HTML. Keep dynamic detail pages client-rendered. Could add caching headers. |
| **10K+ visitors/month** | Move to hybrid approach: pre-render most pages as static HTML during build, keep interactive features (search, filtering) as client-side JS. Evaluate if database needed for user-contributed reviews. |

### Scaling Priorities

1. **First bottleneck:** Initial page load (large JSON file). Fix: Split JSON into casino-list.json and full-casino-data.json. Load minimal data first, fetch full data on detail view click.

2. **Second bottleneck:** Client-side search performance (<500 casinos is fine, >2000 becomes sluggish). Fix: Implement search index or move to backend API.

3. **Third bottleneck:** Image size (casino logos, screenshots). Fix: Optimize images, use CDN with lazy loading.

## Anti-Patterns

### Anti-Pattern 1: Hardcoding Affiliate Links in HTML

**What people do:**
```html
<a href="https://casino-1.com/?aff=myid">Casino 1</a>
<a href="https://casino-2.com/?aff=myid">Casino 2</a>
<!-- 100 more hardcoded links -->
```

**Why it's wrong:** Adding a new casino requires hand-editing HTML. Changing affiliate program IDs means finding and replacing every link across every page. No consistency.

**Do this instead:** Store links in JSON, inject at render time via buildAffiliateLink().

### Anti-Pattern 2: Duplicating Data Across Files

**What people do:**
```
casinos.html - contains list of casino names and links
casino-1.html - contains casino name, bonus, review again
casino-2.html - contains casino name, bonus, review again
...
```

**Why it's wrong:** Update bonus terms for Casino 1 and you have to edit multiple pages. Data goes out of sync. Hard to maintain.

**Do this instead:** Single JSON source of truth. Render all views from same data. One edit updates everywhere.

### Anti-Pattern 3: Ignoring Mobile / Responsive Design

**What people do:** Build desktop-first, forget about mobile until launch. Links too small, text unreadable on phone.

**Why it's wrong:** 60%+ of casino review traffic is mobile. Bad mobile experience = lost affiliate revenue.

**Do this instead:** Build mobile-first. Use responsive CSS from day one. Test on actual devices.

### Anti-Pattern 4: No Data Validation

**What people do:** Manually edit JSON, save file with syntax error. Site breaks silently or fails to load casino data.

**Why it's wrong:** JSON schema validation errors are hard to debug. One typo breaks entire view.

**Do this instead:** Validate JSON schema on load. Log validation errors. Have schema.json document required fields. Use VS Code JSON schema extension during editing.

### Anti-Pattern 5: Ignoring SEO Signals

**What people do:** Build entire site in JavaScript with no server-side rendering. Search engines can't crawl content.

**Why it's wrong:** Casino affiliate ranking depends heavily on organic search. Low SEO = zero traffic.

**Do this instead:** Pre-render critical pages (casino list, top casinos). Use semantic HTML. Add schema.org markup for casino/bonus entities. Generate sitemap.xml.

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| **Casino Affiliate Networks** | Redirect link injection with UTM params | Click goes through your link → affiliate network → casino site. Network tracks conversion. |
| **Analytics (Google Analytics, Plausible)** | Pixel tracking on CTA buttons | Track which casinos get most clicks, which bonuses convert best. |
| **Image CDN (Cloudinary, Imgix)** | Reference logos via CDN URL | Optimize and serve casino logos efficiently without hosting large files. |
| **Email Newsletter Service** | Static link to signup form | Optional: collect emails for future promotions. |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| **Data Layer ↔ Views** | JSON fetch + JavaScript object | Views import loadCasinos(), get array of casino objects. No direct DOM manipulation in data layer. |
| **Search Service ↔ Casino List** | JavaScript filter() on array | Search.js receives query, returns filtered casino array. Casino list re-renders with filtered data. |
| **Affiliate Service ↔ All CTAs** | buildAffiliateLink(casino, source) | Every "Claim Bonus" button calls this function. Centralized link logic. |

## Data Organization Best Practices

### casinos.json Schema
```json
{
  "id": "unique-id",
  "name": "Casino Name",
  "domain": "casino.com",
  "logo": "images/casino-logos/casino.png",
  "rating": 4.5,
  "reviewCount": 250,
  "tags": ["mobile-friendly", "live-dealer", "crypto"],
  "licenses": ["malta", "curacao"],
  "paymentMethods": ["visa", "crypto", "paypal"],
  "affiliateId": "aff123",
  "affiliateUrl": "https://casino.com/join?aff=aff123",
  "bonus": {
    "id": "bonus-1",
    "type": "welcome",
    "amount": 100,
    "freeSpins": 50,
    "wagering": 35,
    "maxWinCap": 500,
    "expiryDays": 30,
    "excludedGames": ["live-poker", "sports"],
    "terms": "..."
  },
  "pros": ["Fast withdrawals", "24/7 support"],
  "cons": ["Limited payment methods"]
}
```

### reviews.json Schema
```json
{
  "casinoId": "unique-id",
  "overall": 4.5,
  "categories": {
    "trustSafety": 5.0,
    "gameSelection": 4.5,
    "bonusesPromotions": 4.0,
    "paymentMethods": 4.5,
    "userExperience": 4.0,
    "customerSupport": 4.5,
    "responsibleGambling": 5.0
  },
  "reviewText": "Full text review..."
}
```

## Performance Considerations

- **JSON size:** Keep total JSON <500KB initially. Lazy-load bonus details if needed.
- **CSS:** Keep base CSS <30KB. Use critical CSS inline in `<head>` for above-fold content.
- **Images:** Optimize all casino logos to <100KB total. Use WebP with fallback.
- **Caching:** Index.html should not cache (always fetch latest). JS/CSS should use long-term caching with hashing.

## Sources

- [JAMstack Architecture Overview](https://www.keencomputer.com/solutions/software-engineering/880-research-white-paper-the-future-of-web-architecture-jamstack-and-static-site-generators-as-the-foundation-of-agile-digital-transformation-2025-2026)
- [Modern JAMstack Best Practices at Scale](https://hasura.io/blog/best-practices-jamstack-projects-production-scale)
- [Casino Review Content Structure - Covers Casino](https://www.covers.com/casino/how-we-rate)
- [Casino Affiliate Tracking & Platforms](https://www.tracknow.io/blog/best-affiliate-software-for-igaming/57)
- [Affiliate Website Components - Squarespace](https://www.squarespace.com/blog/affiliate-website-examples)
- [Vanilla JavaScript Template Rendering with JSON](https://dev.to/mrhdias/creating-html-templates-for-binding-json-data-with-javascript-template-literals-3p9f)
- [Static Site Generator Patterns](https://jamstack.org/generators/)
- [GitHub Pages Content Management](https://www.jekyllpad.com/blog/github-pages-cms)

---
*Architecture research for: Static Casino Affiliate Website*
*Researched: February 3, 2026*
