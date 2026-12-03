import Link from "next/link";
import { PolicyLayout, policyMetadata, type PolicySection } from "@/components/layout/PolicyLayout/PolicyLayout";
import { POLICY_FACTS as F } from "@/lib/policy-facts";

export const generateMetadata = policyMetadata(
  "shipping",
  `Delivery at ${F.brand}: every ${F.game} lot arrives as a ${F.deliveryMethod} ${F.deliveryUsual}, with Steam trade protection and trade holds explained.`,
);

const sections: PolicySection[] = [
  {
    id: "how",
    title: "Availability and delivery",
    body: (
      <>
        <p>
          We check availability before payment. If a selected item is unavailable, you cannot pay for it. If availability changes in
          your basket, we tell you and let you review the remaining items before proceeding. We do not take advance payments or back
          orders for unavailable items.
        </p>
        <p>
          Once payment is confirmed, {F.company} purchases the item from its supplier and sends a Steam trade offer from a Steam account
          it controls. The offer is addressed to the Steam account linked to your order and sent to the trade URL you provided. Items
          normally go out within a few minutes after payment confirmation. We show the expected delivery timeframe before payment.
          Separate items may arrive in separate offers. Digital delivery is free.
        </p>
      </>
    ),
  },
  {
    id: "requirements",
    title: "What has to be in place first",
    body: (
      <>
        <ul>
          {F.buyerRequirements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Your trade URL is stored from <Link href="/account/steam">Steam account</Link>. Steam itself keeps it under Inventory, then
          Trade Offers, then “Who can send me Trade Offers?”. We verify that the URL you give belongs to the Steam account
          you linked.
        </p>
      </>
    ),
  },
  {
    id: "accepting",
    title: "Accepting the offer",
    body: (
      <>
        <p>
          In the Steam app, or at steamcommunity.com, open Inventory and then Trade Offers. Check two things before accepting: that the
          lot named on your order is what the offer contains, and that nothing of yours is being asked for. Steam may then want the
          Steam Guard Mobile Authenticator to confirm it.
        </p>
        <p>
          {F.offerExpiryNote} Each lot’s progress is visible on your order page — payment confirmed, processing, trade offer sent,
          delivered, or refunded.
        </p>
        <p>
          A Steam password, a Steam Guard code and an API key are things we will never request, and we will never ask you to send
          anything to us.
        </p>
      </>
    ),
  },
  {
    id: "protection",
    title: "Steam restrictions and Trade Protection",
    body: (
      <p>
        Steam controls whether an account can send or accept a trade and may impose trading restrictions or holds. If a restriction
        prevents or delays your delivery, section 5 applies. After a successful {F.game} trade, Steam’s {F.tradeProtectionDays}-day
        Trade Protection period may restrict what you can do with the item and allow the trade to be reversed. An item that is already
        in your inventory is delivered even while Trade Protection applies. If Steam reverses the delivery trade during that period and
        removes the item from your inventory, we refund the price paid for the affected item.
      </p>
    ),
  },
  {
    id: "failed",
    title: "Delays, cancellation and failed delivery",
    body: (
      <>
        <p>
          If we learn that we cannot meet the delivery timeframe shown before you paid, we email you without undue delay. The email
          identifies the affected item, gives a revised delivery estimate and explains how to cancel for a full refund. If a reliable
          estimate is unavailable, we explain that, offer cancellation immediately and update you when we can give a revised estimate.
          This process applies to every delivery delay, whatever its cause.
        </p>
        <p>
          You may wait within the {F.deliveryDeadlineHours}-hour delivery limit or cancel the affected item before delivery is
          complete. To cancel, reply to the delay email or write to {F.email} with your order number. If you cancel, we stop processing
          the affected item and refund its full price. If an item becomes unavailable after payment, we cancel it and issue a full
          refund.
        </p>
        <p>
          If delivery is still incomplete {F.deliveryDeadlineHours} hours after payment confirmation, we cancel and refund the affected
          item automatically, without waiting for a request or restarting the clock. This applies when an offer has been sent but the
          item has not reached your inventory. We confirm cancellation and refund by email. Other items in the same order may still be
          delivered. See the <Link href="/policies/returns">Refund Policy</Link> for refund timing.
        </p>
      </>
    ),
  },
  {
    id: "where",
    title: "Where we deliver",
    body: (
      <p>
        Our customers are in the {F.marketCountries}. We sell neither to {F.restrictedCountries} nor to {F.restrictedTerritories}.
      </p>
    ),
  },
  {
    id: "ownership",
    title: "When delivery is complete",
    body: (
      <p>
        Delivery is complete when you have accepted the Steam trade offer and the purchased item appears in your Steam inventory. Your
        order page shows whether an offer has been sent or the item has been delivered.
      </p>
    ),
  },
];

export default async function ShippingPage() {
  return <PolicyLayout slug="shipping" sections={sections} />;
}
