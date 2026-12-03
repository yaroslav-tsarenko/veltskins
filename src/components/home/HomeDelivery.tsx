import { STORE_POLICY } from "@/config/store-policy";
import { TimelineSteps } from "@/components/skin/PurchaseTimeline";
import { SectionHead } from "./SectionHead";

export const DELIVERY_STEPS = [
  { title: "Sign in through Steam", body: "Link the Steam account that should receive your skins. We read your public Steam ID and profile name, nothing else." },
  { title: "Add your trade URL", body: "Paste the trade URL from your Steam settings. We check that it belongs to the account you linked." },
  { title: "Pay at checkout", body: "Before you pay, checkout re-checks each item's price and availability and shows the final amount, the currency and the expected delivery time. Card payments are currently unavailable." },
  {
    title: "Accept the trade offer in Steam",
    body: `We send your skin as a ${STORE_POLICY.delivery.method} once your payment is confirmed, ${STORE_POLICY.delivery.usualTime}. Accept the offer in Steam to receive it.`,
  },
];

export function HomeDelivery() {
  return (
    <section aria-labelledby="delivery-title" data-section="how-delivery-works" className="bg-surface pb-18 pt-24">
      <div className="mx-auto max-w-wide px-gutter">
        <SectionHead
          id="delivery-title"
          title="How delivery works"
          lead="There is no parcel and no courier. The skin arrives as a trade offer in your Steam account."
          link={{ href: "/how-it-works", label: "Read how delivery works" }}
        />
        <TimelineSteps steps={DELIVERY_STEPS} className="mt-12" />
      </div>
    </section>
  );
}
