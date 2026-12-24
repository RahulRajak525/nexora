"use client";

import { DeliveryPanel } from "@/features/delivery/delivery-panel";
import type { DeliveryInfo } from "@/types";
import { useProduct } from "./product-provider";

/** Delivery panel priced for the selected option and quantity. */
export function ProductDelivery({ info }: { info: DeliveryInfo }) {
  const { purchase, quantity } = useProduct();
  return <DeliveryPanel info={info} itemPrice={{ ...purchase.price, amount: purchase.price.amount * quantity }} />;
}
