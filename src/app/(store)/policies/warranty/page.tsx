import Link from "next/link";
import { PolicyLayout, policyMetadata, type PolicySection } from "@/components/layout/PolicyLayout/PolicyLayout";
import { POLICY_FACTS as F } from "@/lib/policy-facts";

export const generateMetadata = policyMetadata(
  "warranty",
  `The ${F.brand} guarantee: a full refund for an item that becomes unavailable, is not delivered within 24 hours, fails on our side, is reversed by Steam or does not match its listing.`,
);

const sections: PolicySection[] = [
  {
    id: "guarantee",
    title: "What the guarantee covers",
    body: (
      <>
        <p>
          We refund the full amount paid for an item if it becomes unavailable after payment or does not reach your Steam inventory
          within {F.deliveryDeadlineHours} hours after payment confirmation. We also refund an item if delivery fails for a reason on
          our side, Steam reverses the delivery trade during Trade Protection and removes the item from your inventory, or the item
          does not match the listed market name, exterior or quality.
        </p>
        <p>
          If the original delivery timeframe is missed, we notify you and you can cancel the affected item before delivery is complete.
          A repeat attempt may be offered if appropriate and if you agree. It does not delay a refund you are entitled to or extend the{" "}
          {F.deliveryDeadlineHours}-hour delivery limit. Your statutory rights continue to apply.
        </p>
      </>
    ),
  },
  {
    id: "what-it-is-not",
    title: "Where it ends",
    body: (
      <>
        <ul>
          <li>A lot blocked by the receiving Steam account — invalid trade URL, private inventory, trade ban or cooldown, Steam Guard restrictions — is refunded rather than re-sent.</li>
          <li>The precise float, pattern or look of a lot, so long as it falls inside the float range and description we published.</li>
          <li>Anything Valve changes about {F.game} or Steam once the lot has been delivered.</li>
          <li>A lot you trade away, sell, or lose hold of after delivery, a compromised Steam account included.</li>
        </ul>
        <p>
          Your statutory rights as a consumer in the UK or the EU survive all of this untouched. Digital content must be as described
          and of satisfactory quality; what is written here sits on top of those rights rather than in place of them.
        </p>
      </>
    ),
  },
  {
    id: "claim",
    title: "Making a claim",
    body: (
      <>
        <ol>
          <li>Email {F.email}, or use the <Link href="/contact">contact form</Link>, naming the order number and the lot in question.</li>
          <li>For a reversed trade, give us the date the lot left your inventory; a screenshot of your Steam inventory history is useful.</li>
          <li>We examine the trade record and come back {F.replyTime}.</li>
        </ol>
        <p>
          We issue an eligible refund to the original payment method under the <Link href="/policies/returns">Refund Policy</Link>. If
          you agree to a repeat attempt, the <Link href="/policies/shipping">Delivery Policy</Link> applies.
        </p>
      </>
    ),
  },
  {
    id: "automatic",
    title: "Automatic refunds",
    body: (
      <p>
        If an item becomes unavailable after payment or is undelivered {F.deliveryDeadlineHours} hours after payment confirmation, we
        cancel and refund the affected item automatically. We also process refunds when we confirm an eligible Steam trade reversal. We
        email you when we issue the refund.
      </p>
    ),
  },
];

export default async function WarrantyPage() {
  return <PolicyLayout slug="warranty" sections={sections} />;
}
