import Link from "next/link";
import { PolicyLayout, policyMetadata, type PolicySection } from "@/components/layout/PolicyLayout/PolicyLayout";
import { POLICY_FACTS as F } from "@/lib/policy-facts";

export const generateMetadata = policyMetadata(
  "payment",
  `Payments at ${F.brand}: current card checkout availability, prices in ${F.currencies}, currency conversion, tax, payment confirmation and refunds.`,
);

const sections: PolicySection[] = [
  {
    id: "methods",
    title: "Payment availability",
    body: (
      <p>
        Card payments are currently unavailable. The catalogue can be browsed, but you cannot place a paid order while checkout is
        disabled. Once payments are enabled, checkout will show the available payment methods, the final amount and the transaction
        currency before you pay.
      </p>
    ),
  },
  {
    id: "security",
    title: "Card details and authentication",
    body: (
      <p>
        When card checkout is enabled, the checkout process will show where card details are entered and identify any third-party
        payment service that collects them. Your card issuer may require an authentication step to authorise the transaction. Please do
        not send card details, security codes or authentication codes by email or through our contact form.
      </p>
    ),
  },
  {
    id: "currencies",
    title: "Currency and conversion",
    body: (
      <p>
        Catalogue prices may be displayed in {F.currencies}. {F.baseCurrency} is the base pricing currency. The currencies available
        for payment are shown at checkout. Before you authorise payment, we show the final amount and the transaction currency. Those
        are the amount and currency submitted for payment. If we convert a catalogue price into another checkout currency, the rate used
        and any charge payable to us for the conversion are shown before payment. If an optional currency conversion is offered at
        payment, its rate, any fee or markup, and both currency amounts must be shown before you make your choice. Your card issuer may
        separately convert the charge or apply its own fee under your card terms.
      </p>
    ),
  },
  {
    id: "tax",
    title: "Tax",
    body: F.vatRegistered ? (
      <p>VAT at the rate applicable to your order is already in the price, and your invoice itemises the VAT.</p>
    ) : (
      <p>
        There is no VAT registration behind {F.company}. No VAT is charged, and none appears at checkout, on your confirmation or on
        your invoice.
      </p>
    ),
  },
  {
    id: "when-charged",
    title: "Payment confirmation",
    body: (
      <p>
        When payments are enabled, we begin processing an order after successful payment is confirmed and then send the order
        confirmation by email. If your card shows a pending or completed charge and you have not received an order confirmation,
        contact {F.email} before trying again.
      </p>
    ),
  },
  {
    id: "refunds",
    title: "Refunds",
    body: (
      <p>
        Refunds are issued to the original payment method in the original transaction currency, without a refund fee from us, as
        explained in the <Link href="/policies/returns">Refund Policy</Link>.
      </p>
    ),
  },
  {
    id: "statement",
    title: "Unrecognised transactions",
    body: (
      <p>
        If you see a transaction you do not recognise, contact your card issuer promptly. You may also email {F.email} with the date,
        amount and any order reference so we can help identify it.
      </p>
    ),
  },
  {
    id: "disputes",
    title: "Disputes",
    body: (
      <p>
        Bring a problem to us before you bring it to your card issuer; we are usually quicker. Our handling of chargebacks appears in the{" "}
        <Link href="/policies/terms#chargebacks">Terms and conditions</Link>.
      </p>
    ),
  },
];

export default async function PaymentPage() {
  return <PolicyLayout slug="payment" sections={sections} />;
}
