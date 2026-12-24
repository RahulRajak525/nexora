import type { ID, ImageAsset, Money } from "./common";

/** Flattened, client-safe record used by the search interface. */
export interface SearchItem {
  id: ID;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  brand: string;
  price: Money;
  image: ImageAsset;
  /** Lowercased text searched in addition to the fields above. */
  keywords: string;
}
