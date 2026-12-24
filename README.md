# NEXORA storefront

Premium consumer electronics storefront. Phase 1 is a static, frontend-only build. Phase 2 adds a backend, authentication, inventory, orders and an admin dashboard without rebuilding the UI.

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · GSAP · Framer Motion · React Three Fiber · Lucide

```bash
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

The design system reference lives at `/design-system` (not indexed).

## Folder structure

```
src/
  app/                  Routes only. Pages compose components and call services.
    design-system/      Internal reference page for tokens and components.
  components/
    ui/                 Primitives: Button (6 variants), IconButton, AnimatedArrow, Badge, Heading, Text, Icon, Price
    navigation/         SiteHeader (server) + header client, desktop mega menus, mobile menu, active links
    overlay/            Sheet: the focus-trapped modal panel behind search, bag and mobile menu
    product/            ProductTile, PurchasePanel (functional; full card design comes later)
    layout/             Container, Section (tones), SectionHeader
    motion/             MotionProvider, Reveal, Stagger, TextReveal (GSAP SplitText)
    three/              SceneStage (lazy, in-view, reduced-motion aware) and scenes
    brand/              Logo
  config/               site.ts (brand, locale, currency), breakpoints.ts
  data/mock/            All demo content: products, categories, brands, navigation
  features/
    cart/               Bag store, AddToCartButton, CartDrawer, email order request
    wishlist/           Wishlist store and WishlistButton
    search/             Ranked client-side search and the SearchOverlay
  services/             Data access the UI calls. The only place that knows where data comes from.
  types/                Domain interfaces: Product, Category, Navigation, Money, ...
  lib/
    animation/          Motion tokens, Framer variants, the single GSAP entry point
    utils/              cn(), money formatting
    fonts.ts            Sora (display) and Instrument Sans (text)
  hooks/                useMediaQuery, useScrolled, useFocusTrap, useScrollLock, useMounted
  lib/store/            Dependency-free external store with localStorage persistence, UI overlay state
  styles/               tokens.css, theme.css, base.css, utilities.css
```

## Rules of the road

- **UI never imports from `src/data`.** Pages call `src/services/*`, which return typed, async results.
- **Components read semantic tokens only** (`bg-surface`, `text-fg`, `text-fg-muted`, `bg-accent`). Wrapping content in `<Section tone="dark">` re-themes everything inside.
- **Icons in data are keys**, not components (`icon: "audio"`). `components/ui/icon.tsx` maps keys to Lucide icons, and the build fails if a key is missing.
- **Money is stored in minor units** (`{ amount: 34900, currency: "USD" }`) and formatted with `formatMoney`.
- **Import GSAP from `@/lib/animation/gsap`**, never from `gsap` directly, so plugins register once.
- **3D goes through `SceneStage`**, which lazy-loads three.js only when the stage nears the viewport.
- **Bag and wishlist live in the browser in Phase 1.** Components call `cartActions` and `wishlistActions`; Phase 2 keeps those names and syncs them to an API. "Send order request" opens a prefilled email until checkout exists.
- **Overlays are exclusive.** Search, bag and mobile menu share `uiStore`, so opening one closes the others. Press `/` or Ctrl/Cmd+K to search.
- **Spend motion in one place per page.** `TextReveal` is for the single headline moment. `Reveal` and `Stagger` are for content that benefits from sequence.

## Design tokens

| Token family | Where | Notes |
| --- | --- | --- |
| Raw palette | `styles/tokens.css` (`--nx-*`) | Porcelain, steel, graphite, carbon, ion (blue), flux (violet) |
| Semantic colors | `styles/tokens.css` per `[data-tone]` | light, muted, dark |
| Type, radii, shadows, spacing, breakpoints, containers | `styles/theme.css` | Exposed as Tailwind utilities |
| Motion | `lib/animation/tokens.ts` and `--ease-*` in theme.css | Shared by GSAP, Framer and CSS |

The blue-to-violet spectrum is the brand signature. Use it only for the `edge-light` rim on dark media and for limited-edition badges.

## Phase 2 path

1. Implement `CatalogRepository` (`src/services/catalog/catalog.repository.ts`) against the API or database.
2. Point `repository` in `src/services/catalog/index.ts` at the new implementation.
3. Call `revalidateTag("products")` from admin mutations. Cache tags are already applied.
4. Back `features/cart` and `features/wishlist` actions with API calls, and replace `orderRequestHref` with checkout.
5. Swap `getSearchIndex` + client matching for a search endpoint that returns the same `SearchItem` shape.
6. Add `services/auth` and `services/orders` beside the catalog service with the same pattern.

Types in `src/types` are the contract between frontend and backend. Change them first, and let TypeScript show every affected component.
