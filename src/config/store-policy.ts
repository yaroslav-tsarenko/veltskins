import { COMPANY } from "@/lib/company";

const POLICY_DATE = "2026-10-06";
// Publication date of the December 2026 amendments (terms, delivery, refunds, guarantee,
// payment and privacy). Pages that were not amended keep POLICY_DATE.
const AMENDMENT_DATE = "2026-12-03";

export const STORE_POLICY = {
  currency: "USD",
  supportedCurrencies: ["USD", "EUR", "GBP"],
  vatRegistered: COMPANY.vatRegistered,
  tax: {
    vatRatePercent: 20,
    pricesIncludeVat: true,
  },
  markets: {
    countries: ["United Kingdom", "European Union member states"],
  },
  delivery: {
    method: "Steam trade offer",
    game: "Counter-Strike 2",
    usualTime: "normally a matter of minutes after the payment clears",
    deadlineHours: 24,
    offerExpiryNote: "Every trade offer runs to an expiry time, printed both on the offer inside Steam and on your order page.",
    tradeProtectionDays: 7,
    tradeHoldMaxDays: 15,
    requirements: [
      "a Steam account in good standing, carrying neither a trade ban nor a trade cooldown",
      "the Steam Guard Mobile Authenticator enabled for 7 days or longer",
      "a Steam inventory set to public",
      "a current Steam trade URL stored against your account",
    ],
  },
  returns: {
    withdrawalDays: 14,
    refundDays: 14,
    refundMethod: "the original payment method",
  },
  guarantee: {
    summary: "Where an item you have paid for cannot be delivered, or where Steam reverses the trade while that item sits under Steam trade protection, the full price you paid for it comes back to you.",
  },
  limits: {
    maxQtyPerItem: 1,
    maxItemsPerOrder: 10,
  },
  minAge: 18,
  /** Most recent revision of any policy page. */
  policiesLastUpdated: AMENDMENT_DATE,
  /** Revision date shown on each policy page. */
  policyUpdated: {
    terms: AMENDMENT_DATE,
    privacy: AMENDMENT_DATE,
    cookies: POLICY_DATE,
    returns: AMENDMENT_DATE,
    shipping: AMENDMENT_DATE,
    payment: AMENDMENT_DATE,
    warranty: AMENDMENT_DATE,
    complaints: POLICY_DATE,
    "acceptable-use": POLICY_DATE,
  },
  waiver: {
    version: AMENDMENT_DATE,
    text: "I request immediate delivery before the end of the withdrawal period. I acknowledge that I will lose my statutory right to withdraw once supply of the digital item begins.",
  },
  support: {
    replyTime: "within 1 business day",
    channels: ["email", "contact form"],
  },
  payment: {
    methods: ["Visa", "Mastercard"],
    providerName: null as string | null,
    chargeCurrencies: ["USD", "EUR", "GBP"],
  },
  orders: {
    cancelBefore: "the Steam trade offer leaves us",
  },
  complaints: {
    acknowledgeTime: "within 1 business day",
    responseDays: 14,
  },
  processors: [
    { role: "Card payments", purpose: "Handles card payments on a hosted page of its own and carries out the 3-D Secure checks", name: null as string | null },
    { role: "Item delivery partner", purpose: "Obtains the item you bought and dispatches the Steam trade offer to your account from your Steam ID and trade URL", name: null as string | null },
    { role: "Steam (Valve Corporation)", purpose: "Authenticates you whenever you pick Steam sign-in, and conveys the trade offer into your account", name: "Valve Corporation" as string | null },
    { role: "Website hosting and database", purpose: "Keeps the shop running and holds the account and order records", name: null as string | null },
    { role: "Email delivery", purpose: "Dispatches the order, account and support email", name: null as string | null },
  ],
  retention: {
    orderRecordsYears: 6,
    supportMessagesMonths: 24,
    inactiveAccountYears: 3,
  },
} as const;
