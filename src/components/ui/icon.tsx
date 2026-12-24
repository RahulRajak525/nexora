import {
  Camera,
  Cable,
  Gamepad2,
  Headphones,
  Award,
  Heart,
  House,
  Info,
  LayoutGrid,
  Lock,
  Gem,
  TrendingUp,
  Laptop,
  LifeBuoy,
  Monitor,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Speaker,
  Star,
  Tag,
  Truck,
  Tv,
  User,
  Watch,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import type { IconKey } from "@/types";

/**
 * Resolves data icon keys to Lucide components. `satisfies` fails the
 * build if a key in IconKey has no icon, so data and UI cannot drift.
 */
export const iconRegistry = {
  audio: Headphones,
  smartphone: Smartphone,
  laptop: Laptop,
  wearable: Watch,
  "smart-home": House,
  gaming: Gamepad2,
  camera: Camera,
  accessories: Cable,
  monitor: Monitor,
  search: Search,
  account: User,
  wishlist: Heart,
  cart: ShoppingBag,
  shipping: Truck,
  warranty: ShieldCheck,
  returns: RotateCcw,
  support: LifeBuoy,
  new: Sparkles,
  deals: Tag,
  grid: LayoutGrid,
  star: Star,
  brand: Award,
  info: Info,
  tv: Tv,
  speaker: Speaker,
  quality: Gem,
  secure: Lock,
  trending: TrendingUp,
} satisfies Record<IconKey, LucideIcon>;

export interface IconProps extends LucideProps {
  name: IconKey;
}

/** Default stroke is lighter than Lucide's 2 to match the refined type. */
export function Icon({ name, strokeWidth = 1.6, ...rest }: IconProps) {
  const Component = iconRegistry[name];
  return <Component aria-hidden strokeWidth={strokeWidth} {...rest} />;
}
