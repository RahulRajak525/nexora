import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { SocialIcon } from "@/components/brand/social-icons";
import { siteConfig } from "@/config/site";
import { NewsletterForm } from "@/features/newsletter/newsletter-form";
import { getCategories } from "@/services/catalog";
import { getNavigation } from "@/services/navigation";
import type { NavGroup } from "@/types";
import { Container } from "./container";

function LinkColumn({ group }: { group: NavGroup }) {
  return (
    <nav aria-label={group.label} className="flex flex-col gap-4">
      <h2 className="text-small font-semibold text-fg">{group.label}</h2>
      <ul className="flex flex-col gap-2.5">
        {group.links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="pb-0.5 text-small text-fg-muted transition-colors hover:text-fg underline-grow">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Site footer: brand, newsletter, shop and support links, policies, social. */
export async function SiteFooter() {
  const [navigation, categories] = await Promise.all([getNavigation(), getCategories()]);
  const shop: NavGroup = {
    label: "Shop",
    links: categories.map((c) => ({ label: c.name, href: `/products?category=${c.slug}` })),
  };
  const policies: NavGroup = { label: "Policies", links: navigation.legal };

  return (
    <footer data-tone="dark" data-header-tone="dark" className="relative overflow-hidden bg-carbon-950">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ion-400/40 to-transparent" />
      <Container className="flex flex-col gap-stack-lg py-section-sm">
        <div className="grid gap-stack-lg lg:grid-cols-[minmax(0,1.2fr)_minmax(0,2fr)] lg:gap-16">
          <div className="flex flex-col items-start gap-6">
            <Logo />
            <p className="max-w-[24rem] text-small text-fg-muted">{siteConfig.description}</p>
            <div className="flex w-full max-w-[26rem] flex-col gap-3">
              <h2 className="text-small font-semibold">Get launches and offers by email</h2>
              <NewsletterForm compact />
            </div>
            <ul className="flex gap-2" aria-label="Social media">
              {navigation.social.map((s) => (
                <li key={s.platform}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-10 place-items-center rounded-full border border-border text-fg-muted transition-[color,border-color,background-color] hover:border-border-strong hover:bg-fg/[0.06] hover:text-fg"
                  >
                    <SocialIcon platform={s.platform} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            <LinkColumn group={shop} />
            {navigation.footer.map((g) => (
              <LinkColumn key={g.label} group={g} />
            ))}
            <LinkColumn group={policies} />
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-border pt-6 text-caption text-fg-subtle md:flex-row md:items-center md:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.legalName}. Prices, ratings and reviews on this demo storefront are sample data.
          </p>
          <a href="#main" className="group/button inline-flex items-center gap-2 self-start text-fg-muted transition-colors hover:text-fg md:self-auto">
            Back to top
            <ArrowUp aria-hidden className="size-3.5 transition-transform group-hover/button:-translate-y-0.5" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
