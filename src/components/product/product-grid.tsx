import { cn } from "@/lib/utils";
import type { ProductSummary } from "@/types";
import { ProductCard } from "./product-card";

export interface ProductGridProps {
  products: ProductSummary[];
  /** Category id to display name, for each card's context line. */
  categoryNames?: Record<string, string>;
  /** How many leading cards load eagerly. */
  priorityCount?: number;
  /** Maximum columns on wide screens. */
  columns?: 3 | 4;
  className?: string;
}

const columnClasses = {
  3: "xs:grid-cols-2 lg:grid-cols-3",
  4: "xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
} as const;

const sizesFor = {
  3: "(min-width: 1024px) 30vw, (min-width: 480px) 46vw, 92vw",
  4: "(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 480px) 46vw, 92vw",
} as const;

/** Responsive product grid with consistent square imagery and generous gaps. */
export function ProductGrid({ products, categoryNames, priorityCount = 0, columns = 4, className }: ProductGridProps) {
  return (
    <ul className={cn("grid grid-cols-1 gap-x-5 gap-y-7", columnClasses[columns], className)}>
      {products.map((p, i) => (
        <li key={p.id}>
          <ProductCard
            product={p}
            eyebrow={categoryNames?.[p.categoryId]}
            priority={i < priorityCount}
            sizes={sizesFor[columns]}
          />
        </li>
      ))}
    </ul>
  );
}
