import { Heart, Search, ShoppingBag } from "lucide-react";
import type { Metadata } from "next";
import { Logo } from "@/components/brand/logo";
import { Container, Section, SectionHeader, type SectionTone } from "@/components/layout";
import { Reveal, Stagger, StaggerItem, TextReveal } from "@/components/motion";
import { SignalOrbStage } from "@/components/three";
import {
  Badge,
  Button,
  Heading,
  Icon,
  IconButton,
  Price,
  Text,
  productBadgeMap,
  stockBadgeMap,
  type HeadingSize,
} from "@/components/ui";
import { breakpoints } from "@/config/breakpoints";
import { AddToCartButton } from "@/features/cart/add-to-cart-button";
import { WishlistButton } from "@/features/wishlist/wishlist-button";
import { cn } from "@/lib/utils";
import { getCategories, getFeaturedProducts, toSummary } from "@/services/catalog";
import type { ProductBadge, ProductSummary, StockStatus } from "@/types";
import { SpecBlock } from "./_components/spec-block";
import { Swatch, type SwatchProps } from "./_components/swatch";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const palette: { group: string; swatches: SwatchProps[] }[] = [
  {
    group: "Surfaces and ink",
    swatches: [
      { name: "Porcelain 100", hex: "#f3f4f6", token: "--nx-porcelain-100", role: "Light section surface" },
      { name: "Porcelain 200", hex: "#e8eaee", token: "--nx-porcelain-200", role: "Muted surface, product stage" },
      { name: "Steel 600", hex: "#4d5361", token: "--nx-steel-600", role: "Secondary text on light", dark: true },
      { name: "Graphite 800", hex: "#1d2027", token: "--nx-graphite-800", role: "Raised surface on dark", dark: true },
      { name: "Carbon 900", hex: "#15171c", token: "--nx-carbon-900", role: "Ink, dark section surface", dark: true },
    ],
  },
  {
    group: "Signal",
    swatches: [
      { name: "Ion 500", hex: "#3b55ff", token: "--nx-ion-500", role: "Primary action", dark: true },
      { name: "Ion 300", hex: "#8fa2ff", token: "--nx-ion-300", role: "Accent text on dark" },
      { name: "Flux 500", hex: "#7c4dff", token: "--nx-flux-500", role: "Secondary signal", dark: true },
      { name: "Flux 300", hex: "#c3a8ff", token: "--nx-flux-300", role: "Spectrum highlight" },
      { name: "Spectrum", hex: "Ion to flux, 120°", token: "--nx-spectrum", role: "Edge-light and limited badges only", dark: true },
    ],
  },
];

const typeScale: { size: HeadingSize | "lead" | "body" | "small" | "caption"; spec: string; sample: string }[] = [
  { size: "display-2xl", spec: "Sora 600 · 52–120px · 0.95", sample: "Hear more" },
  { size: "display-xl", spec: "Sora 600 · 44–88px · 1.0", sample: "Built to last" },
  { size: "display-lg", spec: "Sora 600 · 36–64px · 1.04", sample: "Seven years of updates" },
  { size: "display-md", spec: "Sora 600 · 30–48px · 1.1", sample: "Made for long listening" },
  { size: "title-lg", spec: "Sora 600 · 24–32px · 1.2", sample: "Adaptive noise cancelling" },
  { size: "title-md", spec: "Sora 600 · 20px · 1.3", sample: "Free two-day shipping" },
  { size: "title-sm", spec: "Instrument Sans 600 · 17px · 1.4", sample: "Aura Pro headphones" },
  { size: "lead", spec: "Instrument Sans 400 · 18–21px · 1.6", sample: "Aura Pro adjusts its noise cancelling forty times a second to match your surroundings." },
  { size: "body", spec: "Instrument Sans 400 · 16px · 1.65", sample: "Memory-foam cushions and a 290 g frame keep long listening sessions comfortable." },
  { size: "small", spec: "Instrument Sans 400 · 14px · 1.55", sample: "Ships in 1–2 business days." },
  { size: "caption", spec: "Instrument Sans 400 · 13px · 1.45", sample: "Prices include sales tax where applicable." },
];

const radii = [
  { name: "xs", px: 6, use: "Tags, keyboard hints" },
  { name: "sm", px: 10, use: "Inputs, small controls" },
  { name: "md", px: 14, use: "Menus, popovers" },
  { name: "lg", px: 20, use: "Product cards" },
  { name: "xl", px: 28, use: "Feature panels" },
  { name: "2xl", px: 40, use: "Hero media, 3D stages" },
];

const shadows = ["xs", "sm", "md", "lg", "xl", "glow"] as const;

const containers = [
  { name: "prose", px: 640, use: "Long-form copy" },
  { name: "narrow", px: 832, use: "Focused content, headers" },
  { name: "site", px: 1280, use: "Default page width" },
  { name: "wide", px: 1536, use: "Immersive layouts" },
];

const tones: { tone: SectionTone; use: string }[] = [
  { tone: "light", use: "Default. Catalog, listings, reading." },
  { tone: "muted", use: "Separates adjacent light sections. Product stages." },
  { tone: "dark", use: "Launches, flagship stories, 3D moments." },
];

function ComponentSet({ product }: { product: ProductSummary }) {
  return (
    <div className="flex flex-col gap-8">
      <SpecBlock title="Variants">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" arrow>
            Primary
          </Button>
          <Button variant="accent">Accent</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="text" href="#tokens" arrow>
            Minimal text
          </Button>
        </div>
      </SpecBlock>
      <SpecBlock title="Pill CTA">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="cta" size="sm" href="/products">
            Explore products
          </Button>
          <Button variant="cta" href="/products">
            Explore products
          </Button>
          <Button variant="secondary" shape="pill" arrow="up-right" href="/about">
            Outlined pill
          </Button>
        </div>
      </SpecBlock>
      <SpecBlock title="Sizes and states">
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button loading>Saving</Button>
          <Button disabled>Disabled</Button>
        </div>
      </SpecBlock>
      <SpecBlock title="Add to bag">
        <div className="flex max-w-sm items-center gap-3">
          <AddToCartButton product={product} fullWidth />
          <WishlistButton product={product} variant="outline" />
        </div>
      </SpecBlock>
      <SpecBlock title="Icon buttons">
        <div className="flex flex-wrap items-center gap-2">
          <IconButton aria-label="Search" icon={<Search />} variant="ghost" />
          <IconButton aria-label="Saved" icon={<Heart />} variant="outline" pressed />
          <IconButton aria-label="Bag, 3 items" icon={<ShoppingBag />} variant="soft" count={3} />
          <IconButton aria-label="Open bag" icon={<ShoppingBag />} variant="solid" />
          <IconButton aria-label="Disabled" icon={<Heart />} variant="outline" disabled />
        </div>
      </SpecBlock>
      <SpecBlock title="Badges">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {(Object.keys(productBadgeMap) as ProductBadge[]).map((key) => (
              <Badge key={key} variant={productBadgeMap[key].variant}>
                {productBadgeMap[key].label}
              </Badge>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(Object.keys(stockBadgeMap) as StockStatus[]).map((key) => (
              <Badge key={key} variant={stockBadgeMap[key].variant} dot={key === "low_stock" ? "pulse" : true}>
                {stockBadgeMap[key].label}
              </Badge>
            ))}
          </div>
        </div>
      </SpecBlock>
    </div>
  );
}

export default async function DesignSystemPage() {
  const [categories, featured] = await Promise.all([getCategories(), getFeaturedProducts(4)]);

  return (
    <div>
      {/* Introduction */}
      <Section tone="dark" spacing="lg" className="overflow-hidden">
        <div className="grid items-center gap-stack-lg lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col items-start gap-stack-md">
            <Logo />
            <TextReveal as="h1" className="font-display text-display-xl font-semibold text-balance">
              A design system for precise, quiet technology.
            </TextReveal>
            <Text size="lead" tone="muted" measure>
              Tokens, type and components for the NEXORA storefront. Every component reads semantic
              tokens, so it adapts to light, muted and dark sections without extra classes.
            </Text>
            <div className="flex flex-wrap gap-3">
              <Button href="#components" variant="accent" size="lg">
                Browse components
              </Button>
              <Button href="#tokens" variant="secondary" size="lg">
                See tokens
              </Button>
            </div>
          </div>
          <SignalOrbStage className="edge-light aspect-square w-full rounded-2xl bg-surface-sunken" />
        </div>
      </Section>

      {/* Color */}
      <Section id="tokens" tone="light">
        <div className="flex flex-col gap-stack-lg">
          <SectionHeader
            title="Color"
            description="Porcelain and carbon carry the page. Ion blue marks what you can act on. The spectrum is reserved for the edge-light rim and limited editions."
          />
          {palette.map((group) => (
            <SpecBlock key={group.group} title={group.group}>
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
                {group.swatches.map((s) => (
                  <Swatch key={s.name} {...s} />
                ))}
              </div>
            </SpecBlock>
          ))}
        </div>
      </Section>

      {/* Typography */}
      <Section tone="muted">
        <div className="flex flex-col gap-stack-lg">
          <SectionHeader
            title="Typography"
            description="Sora sets headlines with a precise, slightly wide geometry. Instrument Sans handles reading, interface text and specs, with tabular figures for prices."
          />
          <dl className="flex flex-col">
            {typeScale.map(({ size, spec, sample }) => {
              const isHeading = size.startsWith("display") || size.startsWith("title");
              return (
                <div
                  key={size}
                  className="grid gap-2 border-t border-border py-6 md:grid-cols-[12rem_1fr] md:gap-8"
                >
                  <dt className="flex flex-col">
                    <span className="text-small font-medium text-fg">{size}</span>
                    <span className="text-caption text-fg-subtle">{spec}</span>
                  </dt>
                  <dd className="min-w-0">
                    {isHeading ? (
                      <Heading as="p" size={size as HeadingSize}>
                        {sample}
                      </Heading>
                    ) : (
                      <Text size={size as "lead" | "body" | "small" | "caption"} measure>
                        {sample}
                      </Text>
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </Section>

      {/* Components in both tones */}
      <section id="components" className="grid lg:grid-cols-2">
        <Section as="div" tone="light" container={null} className="px-gutter">
          <div className="flex flex-col gap-stack-md">
            <SectionHeader title="Components on light" titleSize="title-lg" />
            <ComponentSet product={toSummary(featured[0])} />
          </div>
        </Section>
        <Section as="div" tone="dark" container={null} className="px-gutter">
          <div className="flex flex-col gap-stack-md">
            <SectionHeader title="Components on dark" titleSize="title-lg" />
            <ComponentSet product={toSummary(featured[0])} />
          </div>
        </Section>
      </section>

      {/* Surfaces */}
      <Section tone="light">
        <div className="flex flex-col gap-stack-lg">
          <SectionHeader
            title="Shape and depth"
            description="Radius grows with the size and importance of a surface. Shadows are tinted with ink and layered, so cards lift without a grey halo."
          />
          <SpecBlock title="Radius">
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
              {radii.map((r) => (
                <div key={r.name} className="flex flex-col gap-3">
                  <div
                    className="aspect-square border border-border-strong bg-surface-raised"
                    style={{ borderRadius: `var(--radius-${r.name})` }}
                  />
                  <div className="flex flex-col">
                    <span className="text-small font-medium">
                      {r.name} · {r.px}px
                    </span>
                    <span className="text-caption text-fg-muted">{r.use}</span>
                  </div>
                </div>
              ))}
            </div>
          </SpecBlock>
          <SpecBlock title="Elevation" note="Glow is reserved for the accent button and focused 3D stages.">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
              {shadows.map((s) => (
                <div
                  key={s}
                  className="flex aspect-square items-end rounded-lg bg-surface-raised p-4 text-small font-medium"
                  style={{ boxShadow: `var(--shadow-${s})` }}
                >
                  {s}
                </div>
              ))}
            </div>
          </SpecBlock>
        </div>
      </Section>

      {/* Tones */}
      <Section tone="muted">
        <div className="flex flex-col gap-stack-lg">
          <SectionHeader
            title="Section tones"
            description="Set tone on a Section and everything inside follows. The same markup renders in all three."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {tones.map(({ tone, use }) => (
              <div
                key={tone}
                data-tone={tone}
                className="flex flex-col gap-5 rounded-xl border border-border p-7 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <Heading as="h3" size="title-md" className="capitalize">
                    {tone}
                  </Heading>
                  <Badge variant="accent">Tone</Badge>
                </div>
                <Text size="small" tone="muted">
                  {use}
                </Text>
                <Price
                  price={{ amount: 34900, currency: "USD" }}
                  compareAtPrice={{ amount: 39900, currency: "USD" }}
                  showSavings
                />
                <div className="flex gap-2">
                  <Button size="sm" variant="accent">
                    Buy now
                  </Button>
                  <Button size="sm" variant="secondary">
                    Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Data layer + motion */}
      <Section tone="light">
        <div className="flex flex-col gap-stack-lg">
          <SectionHeader
            title="Catalog data"
            description="Rendered from the catalog service, which reads mock data today and an API in Phase 2. Cards enter with the Stagger utility."
            actions={
              <Button variant="text" href="#layout" arrow>
                Layout tokens
              </Button>
            }
          />
          <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {categories.map((c) => (
              <StaggerItem
                key={c.id}
                className="flex flex-col gap-6 rounded-lg border border-border bg-surface-raised p-5"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                  <Icon name={c.icon} className="size-5" />
                </span>
                <div className="flex flex-col gap-1">
                  <Heading as="h3" size="title-sm">
                    {c.name}
                  </Heading>
                  <Text size="caption" tone="muted">
                    {c.description}
                  </Text>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <article
                key={p.id}
                className="flex flex-col gap-3 rounded-lg bg-surface-sunken p-5"
              >
                <div className="flex flex-wrap gap-1.5">
                  {p.badges.map((b) => (
                    <Badge key={b} variant={productBadgeMap[b].variant}>
                      {productBadgeMap[b].label}
                    </Badge>
                  ))}
                  <Badge variant={stockBadgeMap[p.stock.status].variant} dot>
                    {stockBadgeMap[p.stock.status].label}
                  </Badge>
                </div>
                <Heading as="h3" size="title-md">
                  {p.name}
                </Heading>
                <Text size="small" tone="muted">
                  {p.tagline}
                </Text>
                <Price price={p.price} compareAtPrice={p.compareAtPrice} className="mt-auto" />
              </article>
            ))}
          </Reveal>
        </div>
      </Section>

      {/* Layout */}
      <Section id="layout" tone="dark">
        <div className="flex flex-col gap-stack-lg">
          <SectionHeader
            title="Layout"
            description="Mobile-first breakpoints, four container widths, and fluid gutters and section spacing that scale with the viewport."
          />
          <div className="grid gap-stack-md lg:grid-cols-2">
            <SpecBlock title="Breakpoints">
              <ul className="flex flex-col">
                {Object.entries(breakpoints).map(([name, px]) => (
                  <li
                    key={name}
                    className="flex justify-between border-t border-border py-3 text-small tabular-nums"
                  >
                    <span className="font-medium">{name}</span>
                    <span className="text-fg-muted">{px}px and up</span>
                  </li>
                ))}
              </ul>
            </SpecBlock>
            <SpecBlock title="Containers">
              <ul className="flex flex-col">
                {containers.map((c) => (
                  <li
                    key={c.name}
                    className="flex justify-between gap-4 border-t border-border py-3 text-small tabular-nums"
                  >
                    <span className="font-medium">{c.name}</span>
                    <span className="text-fg-muted">
                      {c.px}px · {c.use}
                    </span>
                  </li>
                ))}
              </ul>
            </SpecBlock>
          </div>
        </div>
      </Section>

      <Container className={cn("py-section-sm")}>
        <Text size="caption" tone="subtle">
          Internal reference page. Not indexed by search engines.
        </Text>
      </Container>
    </div>
  );
}
