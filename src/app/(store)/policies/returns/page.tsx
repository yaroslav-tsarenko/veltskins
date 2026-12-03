import Link from "next/link";
import { PolicyLayout, policyMetadata, type PolicySection } from "@/components/layout/PolicyLayout/PolicyLayout";
import { POLICY_FACTS as F } from "@/lib/policy-facts";

export const generateMetadata = policyMetadata(
  "returns",
  `The grounds on which ${F.brand} refunds a ${F.game} lot — unavailability, non-delivery within 24 hours, a reversed Steam trade or cancellation — and refunds to ${F.refundMethod} within ${F.refundDays} days.`,
);

const sections: PolicySection[] = [
  {
    id: "summary",
    title: "Refunds and cancellations",
    body: (
      <p>
        We refund the full amount paid for any item that becomes unavailable after payment or is still undelivered{" "}
        {F.deliveryDeadlineHours} hours after payment confirmation. You can cancel before we send a valid Steam trade offer. If we miss
        the expected delivery timeframe, you can also cancel a delayed item any time before it reaches your inventory. Refunds are made
        to your original payment method in the original currency, without a fee from us.
      </p>
    ),
  },
  {
    id: "withdrawal",
    title: "Statutory withdrawal and immediate delivery",
    body: (
      <>
        <p>
          Consumers generally have {F.withdrawalDays} days from conclusion of a distance contract to withdraw from a purchase of digital
          content. For immediate delivery, checkout uses a separate box that is unticked by default. You are asked to expressly request
          supply before the withdrawal period ends and to acknowledge that you lose your statutory withdrawal right once supply begins,
          where the legal conditions are met. We record your selection and confirm the consent and acknowledgement in your order email.
        </p>
        <p>
          We treat supply as beginning only when a valid Steam trade offer makes the purchased item available for you to receive,
          subject to your rights under applicable law. You may cancel before the valid offer is sent. If the original delivery timeframe
          is missed, you may also cancel before the item is delivered, as set out in the{" "}
          <Link href="/policies/shipping">Delivery Policy</Link>. To cancel or exercise any applicable right of withdrawal, email{" "}
          {F.email}, use the <Link href="/contact">contact form</Link> or use any online withdrawal function made available to you.
          Give us your order number if you have it.
        </p>
      </>
    ),
  },
  {
    id: "when-we-refund",
    title: "When we refund",
    body: (
      <>
        <p>We refund the full amount paid for the affected item in any of the following circumstances:</p>
        <ul>
          <li>The item becomes unavailable after payment or remains undelivered {F.deliveryDeadlineHours} hours after payment confirmation.</li>
          <li>Delivery fails, including where a receiving Steam account restriction prevents delivery or the offer fails or expires for a reason on our side.</li>
          <li>Steam reverses the delivery trade during Trade Protection and removes the item from your inventory.</li>
          <li>You cancel before we send a valid Steam trade offer or exercise your right to cancel a delayed item before delivery is complete.</li>
          <li>
            The delivered item differs from your order, for example in market name, exterior or quality. Any additional statutory
            remedies for faulty or misdescribed digital content also apply.
          </li>
        </ul>
        <p>
          For a delay, we email you as soon as reasonably possible with a revised delivery estimate, if available, and instructions to
          cancel for a full refund. If the item is undelivered at the end of {F.deliveryDeadlineHours} hours, the refund is automatic.
        </p>
      </>
    ),
  },
  {
    id: "not-refundable",
    title: "Change-of-mind returns after delivery",
    body: (
      <p>
        After delivery, we do not offer change-of-mind returns where the statutory withdrawal right has validly ended. This includes
        finding a lower price elsewhere or preferring a different float or pattern when the item matches the published description.
        Your statutory rights for non-delivery, faulty or misdescribed content and any remedies under the{" "}
        <Link href="/policies/warranty">Item Guarantee</Link> still apply.
      </p>
    ),
  },
  {
    id: "how-refunds",
    title: "How refunds are made",
    body: (
      <p>
        We send refunds without undue delay and within {F.refundDays} calendar days of the relevant cancellation, notice of withdrawal
        or other event that gives rise to a refund, or sooner if required by law. Refunds are made to the original payment method in
        the original transaction currency, without a deduction or refund fee from us. For a multi-item order, we refund each affected
        item in full. Your bank or payment provider may take additional time to show the credit. We confirm by email when we issue the
        refund.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Chasing a refund",
    body: (
      <p>
        Email {F.email}, or use the <Link href="/contact">contact form</Link> with the order number. We answer {F.replyTime}. An answer
        you are unhappy with can go further, by way of our <Link href="/policies/complaints">Complaints policy</Link>.
      </p>
    ),
  },
];

export default async function ReturnsPage() {
  return <PolicyLayout slug="returns" sections={sections} />;
}
