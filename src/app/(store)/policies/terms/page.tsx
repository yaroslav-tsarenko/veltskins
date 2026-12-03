import Link from "next/link";
import { PolicyLayout, SellerBlock, policyMetadata, type PolicySection } from "@/components/layout/PolicyLayout/PolicyLayout";
import { POLICY_FACTS as F } from "@/lib/policy-facts";

export const generateMetadata = policyMetadata(
  "terms",
  `Trading terms for ${F.brand}: eligibility, pricing, card payment, ${F.deliveryMethod} delivery of ${F.game} items, cancellation rights, refunds and complaints.`,
);

const sections: PolicySection[] = [
  {
    id: "about",
    title: "These terms and who you deal with",
    body: (
      <>
        <p>
          Every purchase made through {F.domain} is governed by the terms set out below. The shop trades under the name {F.brand}; the
          company behind it is {F.company}, and that company is the seller named in your contract. Read “we”, “us” and “our” as{" "}
          {F.company} throughout, and “you” as the person whose name the order is placed in.
        </p>
        <SellerBlock />
        <p>
          Six further documents sit alongside this one and should be read with it: the{" "}
          <Link href="/policies/shipping">Delivery via Steam policy</Link>, the <Link href="/policies/returns">Refund policy</Link>, the{" "}
          <Link href="/policies/payment">Payment policy</Link>, the <Link href="/policies/warranty">Item guarantee</Link>, the{" "}
          <Link href="/policies/privacy">Privacy policy</Link> and the <Link href="/policies/cookies">Cookie policy</Link>. None of
          them, and nothing written here, takes away a right the law gives you as a consumer.
        </p>
      </>
    ),
  },
  {
    id: "who-can-order",
    title: "Who may hold an account and buy",
    body: (
      <>
        <p>
          The minimum age for registering and for ordering is {F.minAge}. Your date of birth is collected either at the point you
          register with an email address or, if Steam is how you signed in, before your first purchase goes through. Nobody below{" "}
          {F.minAge} is sold to.
        </p>
        <p>
          {F.company}, trading as {F.brand}, is the seller under your contract. We source the items listed in our catalogue from a
          digital item supplier and purchase the item from that supplier after we receive confirmation of your payment. {F.brand}{" "}
          handles your order, delivers the item from a Steam account controlled by {F.company} and deals with any delivery problems or
          refunds. The store is for private purchases. Customers cannot list, sell or exchange items with one another through{" "}
          {F.brand}.
        </p>
        <p>
          Receiving an item requires a Steam account in good standing. Whatever you give us at checkout — your name, email address,
          billing address, Steam account and trade URL — must be truthful and must belong to you.
        </p>
      </>
    ),
  },
  {
    id: "where-we-sell",
    title: "Countries we trade with",
    body: (
      <>
        <p>
          Orders are accepted from the {F.marketCountries}, and a billing address outside those countries cannot be entered at
          checkout.
        </p>
        <p>
          Registration and checkout are closed to {F.restrictedCountries}, and equally to {F.restrictedTerritories}. Nothing is sold,
          sent or invoiced there. Should an order turn out to be connected to any of them — by billing address, by the card used or by
          the Steam account it is going to — the order is cancelled and every penny paid is returned.
        </p>
      </>
    ),
  },
  {
    id: "products",
    title: "What is on sale",
    body: (
      <>
        <p>
          The catalogue is cosmetic: weapon finishes, which players call skins, together with knives and gloves for {F.game}. Nothing
          physical is shipped. Each item arrives in your Steam account, alters nothing but the appearance of a weapon and confers no
          advantage in play.
        </p>
        <p>
          One listing means one item. Alongside it we publish the market name Steam uses, the rarity, the exterior and the quality —
          normal, StatTrak&trade; or Souvenir. Where the item has an exterior, the float range permitted for that exterior on that
          finish is published with it. Float to the decimal, pattern index and any phase we have not stated belong to the specific item
          you are sent, and Steam will show them to you once it is yours. Photography is the standard Steam imagery.
        </p>
        <p>
          Everything we sell lives inside Steam, which is operated by Valve Corporation. There is no affiliation between {F.brand} and
          Valve, and Valve does not endorse us. Your account and the items held in it remain subject to Valve’s own rules,
          the Steam Subscriber Agreement included. Valve is free to alter how an item behaves, whether it can be traded at all, or
          whether it stays in the game.
        </p>
      </>
    ),
  },
  {
    id: "orders",
    title: "From basket to contract",
    body: (
      <>
        <p>
          Sign in, link the Steam account that will receive your items and enter its Steam trade URL. Select your items and provide the
          contact and billing details requested at checkout.
        </p>
        <p>
          We check the price and availability of each item again before payment. If an item becomes unavailable, checkout blocks
          payment for that item. You can remove it and review the revised order. If a price changes, we show the revised total before
          you decide whether to pay. We do not accept advance payment for unavailable items or place them on back order.
        </p>
        <p>
          When checkout is available, review the order, final amount, transaction currency and expected delivery timeframe before
          paying. Accept these terms and use the separate checkbox if you are proceeding with immediate delivery under section 9.
          Payment availability is shown at checkout. You cannot place a paid order while checkout is disabled.
        </p>
        <p>
          After payment is confirmed, we send you an order confirmation by email. Your contract with {F.company} is formed when we send
          that email. If an item becomes unavailable after payment, we notify you, cancel the affected item and refund the full amount
          paid for it. We do not substitute another item without your agreement. If we cannot accept an order for another reason, such
          as a restriction on your Steam account, an obvious pricing error or suspected fraud, we inform you and refund any amount
          already taken for the affected order or item.
        </p>
        <p>
          Each listing represents one item. You may buy one unit of each listing in the same order, up to {F.maxItemsPerOrder} items
          per order.
        </p>
      </>
    ),
  },
  {
    id: "prices",
    title: "Prices, currency and tax",
    body: (
      <>
        <p>
          Catalogue prices may be displayed in {F.currencies}. {F.baseCurrency} is our base pricing currency. If a purchase is available
          in another currency, the final checkout total reflects the conversion used for your order. Before payment, checkout shows the
          total, the transaction currency and any applicable tax or charge payable to us. Delivery is free. The final amount and
          transaction currency you approve are the amount and currency submitted for payment. Your card issuer may separately apply its
          own exchange rate or charge.
        </p>
        <p>
          {F.company} is currently not registered for UK VAT. The availability and tax treatment of a purchase depend on the billing
          country and the rules that apply to that transaction. Any tax we are required to collect is shown in the total before you
          pay.
        </p>
      </>
    ),
  },
  {
    id: "payment",
    title: "Paying",
    body: (
      <p>
        Checkout shows the payment methods available for your order. Card checkout is currently unavailable. When enabled, checkout will
        identify any third-party payment service used to collect your card details and show the final amount and currency before you
        authorise payment. Your card issuer may require additional authentication. Delivery processing begins after successful payment
        is confirmed. See the <Link href="/policies/payment">Payment Policy</Link>.
      </p>
    ),
  },
  {
    id: "delivery",
    title: "How the item reaches you",
    body: (
      <>
        <p>
          We normally send the Steam trade offer within a few minutes after payment is confirmed. The expected timeframe is shown before
          payment. The offer is sent to the trade URL linked to your order from a Steam account controlled by {F.company}. If you buy
          several items, you may receive a separate offer for each.
        </p>
        <p>
          Accept a valid offer before its stated expiry. Delivery is complete when you accept the offer and the item appears in your
          Steam inventory. Steam may apply restrictions, including Trade Protection after delivery. Our{" "}
          <Link href="/policies/shipping">Delivery Policy</Link> explains the delay, cancellation and refund process.
        </p>
      </>
    ),
  },
  {
    id: "cancel",
    title: "Cancellation and immediate delivery",
    body: (
      <>
        <p>
          Consumers generally have {F.withdrawalDays} days from conclusion of a distance contract to withdraw from a purchase of digital
          content. If you expressly request immediate supply and acknowledge the consequence for your withdrawal right, that right may
          end when supply begins, provided we have given you the required confirmation of your consent and acknowledgement. Payment
          confirmation and internal sourcing of the item do not start supply. A Steam trade offer must be valid and make the purchased
          item available for you to receive.
        </p>
        <p>
          For immediate delivery, checkout asks you to select a separate box that is unticked by default. The box requests supply
          before the withdrawal period ends and records your acknowledgement that you lose the statutory withdrawal right once supply
          begins, where the legal conditions are met. We record your selection and confirm it in the order email.
        </p>
        <p>
          You can cancel free of charge before we send the valid Steam trade offer. If delivery is delayed, you can also cancel the
          affected item before delivery is complete, as described in the <Link href="/policies/shipping">Delivery Policy</Link>.
          Contact {F.email} or use our <Link href="/contact">contact form</Link>, quoting your order number. You may also use any
          online withdrawal function made available to you. Your rights if an item is not delivered, is faulty or differs from its
          description still apply.
        </p>
      </>
    ),
  },
  {
    id: "refunds",
    title: "Circumstances in which we refund",
    body: (
      <>
        <p>
          We refund the full amount paid for the affected item if it becomes unavailable after payment, is not delivered within{" "}
          {F.deliveryDeadlineHours} hours after payment confirmation, or is cancelled in accordance with section 9. We also refund
          where delivery fails or an offer expires for a reason on our side, a Steam account restriction prevents delivery, or Steam
          reverses the delivery trade during Trade Protection. For items that are faulty or differ from the order, the remedies in our{" "}
          <Link href="/policies/returns">Refund Policy</Link> and your statutory rights apply.
        </p>
        <p>
          Refunds go to the original payment method in the original transaction currency, without a refund fee from us. See the{" "}
          <Link href="/policies/returns">Refund Policy</Link> for timing.
        </p>
      </>
    ),
  },
  {
    id: "chargebacks",
    title: "Card disputes",
    body: (
      <>
        <p>
          Come to us first when an order has gone wrong. We can almost always settle it more quickly than a card dispute can.
        </p>
        <p>
          Where you do raise a chargeback, we will put our side to your card issuer: the order record, the Steam trade offer, the
          request for immediate delivery as we recorded it, and our correspondence with you. A chargeback resolved in your favour will
          not be refunded a second time by us directly. Where a chargeback concerns items that did reach you, the account may be
          suspended for as long as the dispute is live. None of this restricts anything the card scheme rules or consumer law entitle
          you to.
        </p>
      </>
    ),
  },
  {
    id: "account",
    title: "Looking after your account",
    body: (
      <>
        <p>
          Your password, your Steam account and whatever happens under your login are yours to protect. If you suspect another person
          has been in it, tell us at once. Note that we will never ask you for a Steam password or a Steam Guard code.
        </p>
        <p>
          Accounts may be suspended or closed by us where our <Link href="/policies/acceptable-use">Acceptable use policy</Link> has
          been broken, where the details supplied are false, or where the account is tied to a restricted country or territory. Closure
          at your own request is available whenever you want it.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    title: "The extent of our responsibility",
    body: (
      <>
        <p>
          Break these terms and we answer for the loss or damage you suffer as a foreseeable consequence. Loss that nobody could have
          foreseen when the contract was made falls outside that.
        </p>
        <p>
          Nothing here is intended to exclude or limit our liability for death or personal injury arising from our negligence, for
          fraud, or for any breach of the legal rights you hold in relation to the goods.
        </p>
        <p>
          What we sell is sold for private enjoyment. We do not answer to you for lost profit, lost business or business interruption,
          nor for whatever Valve decides to change about {F.game} or about Steam.
        </p>
      </>
    ),
  },
  {
    id: "outside-control",
    title: "Delivery disruptions",
    body: (
      <p>
        If any issue makes us unable to meet the expected delivery timeframe shown before payment, we notify you by email without undue
        delay and explain your options under the <Link href="/policies/shipping">Delivery Policy</Link>. This applies regardless of the
        cause, including Steam outages or restrictions, supplier issues and problems with the receiving Steam account. The{" "}
        {F.deliveryDeadlineHours}-hour limit for completing delivery continues to run from payment confirmation.
      </p>
    ),
  },
  {
    id: "data",
    title: "Personal data",
    body: (
      <p>
        What we do with your personal data is described in the <Link href="/policies/privacy">Privacy policy</Link>.
      </p>
    ),
  },
  {
    id: "complaints",
    title: "Raising a complaint",
    body: (
      <p>
        Anything about an order that leaves you dissatisfied should go to {F.email}. Acknowledgement follows {F.complaintsAck}, and a
        considered reply within {F.complaintsDays} days. Our <Link href="/policies/complaints">Complaints policy</Link> explains the
        steps and where a complaint can be taken if we cannot settle it.
      </p>
    ),
  },
  {
    id: "law",
    title: "Law and jurisdiction",
    body: (
      <>
        <p>
          {F.governingLaw} govern these terms, and {F.courts} may hear a dispute arising from them.
        </p>
        <p>
          Customers resident in the United Kingdom or in an EU member state keep the protection of the mandatory consumer laws of the
          country where they live, and may bring proceedings in that country’s courts.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Revisions",
    body: (
      <p>
        These terms can be revised. Whichever version stood published at the moment you ordered is the version that governs that order.
        The date printed at the head of this page records the most recent revision.
      </p>
    ),
  },
];

export default async function TermsPage() {
  return <PolicyLayout slug="terms" sections={sections} />;
}
