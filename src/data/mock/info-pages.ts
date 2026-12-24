import type { InfoPage } from "@/types";

/** Support and policy content. Placeholder copy for Phase 1; legal text needs review before launch. */
export const infoPages: InfoPage[] = [
  {
    slug: "shipping",
    section: "support",
    title: "Shipping",
    summary: "Free two-day shipping on orders over $99, and fast delivery on everything else.",
    sections: [
      { heading: "Delivery times", body: ["Orders placed before 3 pm ship the same business day. Standard delivery takes two business days in the contiguous United States."] },
      { heading: "Costs", body: ["Shipping is free on orders over $99. Below that, standard shipping costs $6.95."] },
      { heading: "Tracking", body: ["We email a tracking link as soon as your order leaves our warehouse."] },
    ],
  },
  {
    slug: "returns",
    section: "support",
    title: "Returns",
    summary: "Try anything at home for 30 days. If it is not right, send it back for free.",
    sections: [
      { heading: "30-day returns", body: ["Return any product within 30 days of delivery, in its original packaging, for a full refund."] },
      { heading: "How to return", body: ["Email us with your order number and we will send a prepaid label. Refunds reach your card within five business days of arrival."] },
    ],
  },
  {
    slug: "warranty",
    section: "support",
    title: "Warranty",
    summary: "Every product is covered for two years, with free repair or replacement.",
    sections: [
      { heading: "What is covered", body: ["Manufacturing defects and hardware faults for two years from delivery."] },
      { heading: "What is not covered", body: ["Accidental damage, liquid damage and normal wear such as cushion or strap replacement."] },
      { heading: "Making a claim", body: ["Contact support with your order number and a short description. Most claims are approved within two business days."] },
    ],
  },
  {
    slug: "contact",
    section: "support",
    title: "Contact us",
    summary: "Talk to people who know the products. We reply within one business day.",
    sections: [
      { heading: "Email", body: ["Write to support@nexora.example with your question and order number if you have one."] },
      { heading: "Hours", body: ["Monday to Sunday, 8 am to 8 pm Eastern Time."] },
    ],
  },
  {
    slug: "privacy",
    section: "legal",
    title: "Privacy policy",
    summary: "What we collect, why, and how you stay in control.",
    sections: [
      { heading: "What we collect", body: ["Your name, email, delivery address and order history when you buy from us. We do not store payment card details."] },
      { heading: "How we use it", body: ["To process orders, provide support, and send the newsletter if you subscribe. We never sell personal data."] },
      { heading: "Your choices", body: ["You can request a copy of your data or ask us to delete it at any time by contacting support."] },
    ],
  },
  {
    slug: "terms",
    section: "legal",
    title: "Terms of sale",
    summary: "The terms that apply when you order from NEXORA.",
    sections: [
      { heading: "Orders", body: ["An order is confirmed when we email you a confirmation. Prices include applicable taxes unless stated otherwise."] },
      { heading: "Availability", body: ["Pre-order dates are estimates. We will email you if a date changes, and you can cancel at any time before shipping."] },
    ],
  },
  {
    slug: "cookies",
    section: "legal",
    title: "Cookie policy",
    summary: "We use a small number of cookies to keep the store working.",
    sections: [
      { heading: "Essential storage", body: ["Your bag and wishlist are saved in your browser so they survive a refresh. Nothing is shared with third parties."] },
      { heading: "Analytics", body: ["The Phase 1 storefront does not use analytics or advertising cookies."] },
    ],
  },
];
