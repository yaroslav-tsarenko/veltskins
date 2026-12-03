import type { ReactNode } from "react";
import Link from "next/link";
import { PolicyLayout, SellerBlock, policyMetadata, policyTable, type PolicySection } from "@/components/layout/PolicyLayout/PolicyLayout";
import { POLICY_FACTS as F } from "@/lib/policy-facts";

export const generateMetadata = policyMetadata(
  "privacy",
  `The personal data ${F.brand} holds, the lawful basis for each use, the processors involved, retention periods and the rights available to you under UK and EU GDPR.`,
);

const purposes: { purpose: string; data: string; basis: string }[] = [
  { purpose: "Fulfilling the order and sending the item to Steam", data: "Your name, email address, telephone number where given, billing address, the lots ordered, your Steam ID and your trade URL together with the token inside it", basis: "Contract" },
  { purpose: "Authenticating you through Steam and tying that account to ours", data: "Your Steam ID, plus the display name, avatar and profile link that your Steam profile makes public", basis: "Contract" },
  { purpose: "Operating the account itself", data: "Your name, email address, telephone number, date of birth, postal address, a hash of your password, the orders you have placed and the lots you have saved", basis: "Contract" },
  { purpose: "Evidencing your instruction to deliver at once", data: "The timestamp of the tick and the exact wording placed in front of you", basis: "Legal obligation" },
  { purpose: `Satisfying ourselves that you are at least ${F.minAge}`, data: "Your date of birth", basis: "Contract and legitimate interests" },
  { purpose: "Replying to enquiries and handling complaints", data: "Your name, email address, the order number quoted, what you wrote and the originating IP address", basis: "Contract and legitimate interests" },
  { purpose: "Processing refunds, defending chargebacks and screening for fraud", data: "The order record, the payment outcome and its transaction reference, the IP address used", basis: "Legal obligation and legitimate interests" },
  { purpose: "Keeping sales out of restricted countries and territories", data: "The country and address you bill to", basis: "Legal obligation" },
  { purpose: "Maintaining books and tax records", data: "Records of orders and of refunds", basis: "Legal obligation" },
  { purpose: "Sending the newsletter, where you have asked for it", data: "Your email address", basis: "Consent" },
  { purpose: "Keeping the site up and secure", data: "IP address, browser and device type, the pages requested and error logs", basis: "Legitimate interests" },
];

const retention: { data: string; period: ReactNode }[] = [
  {
    data: "Orders, payments and refunds",
    period: `For the applicable accounting and tax record period, generally ${F.retention.orderRecordsYears} years for UK records. Where a different period applies to the transaction, we follow that period. We retain only the order and consent information necessary for these obligations or to deal with disputes or legal claims.`,
  },
  {
    data: "Customer accounts",
    period: `While the account is open and needed to provide the service. We treat an account as inactive after ${F.retention.inactiveAccountYears} years with neither a sign-in nor an order. When an account closes or is removed after inactivity, we delete or irreversibly anonymise its profile data in active systems, including login data, saved items and the linked Steam ID and trade URL, except for information that still needs to be retained for a specific purpose described below.`,
  },
  {
    data: "Correspondence and complaints",
    period: `Up to ${F.retention.supportMessagesMonths} months after the last correspondence or resolution of the complaint, unless a specific legal obligation or an unresolved dispute or claim requires longer retention.`,
  },
  { data: "Newsletter", period: "Until you unsubscribe. We may keep the minimum record necessary to honour your opt-out." },
  {
    data: "Routine server, access and application logs",
    period: "For the time necessary to diagnose errors, investigate service interruptions and maintain the website, based on the time reasonably required to detect and resolve those events. Routine logs are deleted or irreversibly anonymised when no longer needed for those purposes.",
  },
  {
    data: "Security and fraud-prevention logs",
    period: "For the time reasonably necessary to detect, investigate and resolve suspected security incidents, fraud or abuse. Where an incident is identified, relevant records may be retained until the investigation and any related legal or reporting obligations are resolved.",
  },
  {
    data: "Other technical data",
    period: (
      <>
        Identifiers, device and browser details, and diagnostic data are kept only while needed for the relevant security or
        operational purpose. Browser storage and its duration are addressed in our <Link href="/policies/cookies">Cookie Policy</Link>.
      </>
    ),
  },
  {
    data: "Backup copies",
    period: "Deleted data may remain in restricted backup copies until the backups are overwritten or expire under the applicable backup schedule. If a backup is restored, the applicable deletion or anonymisation rules are reapplied.",
  },
];

const sections: PolicySection[] = [
  {
    id: "controller",
    title: "The controller",
    body: (
      <>
        <p>
          Personal data covered by this policy is controlled by {F.company}, trading as {F.brand}. For customers in the United Kingdom
          that control is exercised under the UK GDPR together with the Data Protection Act 2018; for customers in the European Union it
          is exercised under the EU General Data Protection Regulation.
        </p>
        <SellerBlock />
        <p>Questions about your data, and requests to exercise a right over it, go to {F.email}.</p>
      </>
    ),
  },
  {
    id: "collect",
    title: "The data we hold",
    body: (
      <>
        <ul>
          <li><strong>Registration:</strong> forename and surname, email address, telephone number, date of birth, street, city, postcode, country, and your password, which is retained purely as a one-way hash.</li>
          <li><strong>Steam identity:</strong> your SteamID64, with the display name, avatar and profile link published on your Steam profile. Signing in through Steam means Steam vouches for your Steam ID to us; your Steam password is never visible to us.</li>
          <li><strong>Trade URL:</strong> the Steam trade URL stored against your account, which carries your Steam account number and a trade token. Its only use is sending you trade offers for lots you have bought.</li>
          <li><strong>Purchases.</strong> When purchases are available, we process the items ordered, billing address, contact details, immediate-delivery preference and its confirmation, delivery status and any information required to reconcile payments and refunds. We describe the payment information received from any payment provider when that service is introduced.</li>
          <li><strong>Correspondence:</strong> whatever you write to us by email or through the contact form, any order number in it, and in the case of the form the IP address it came from.</li>
          <li><strong>Saved lots:</strong> the lots you have kept against your account.</li>
          <li><strong>Newsletter:</strong> an email address, where you asked to receive it.</li>
          <li><strong>Technical:</strong> IP address, browser and device type and the pages requested, as written to our server logs. Anything held in your browser is covered by the <Link href="/policies/cookies">Cookie policy</Link>.</li>
        </ul>
      </>
    ),
  },
  {
    id: "use",
    title: "Each use and the basis for it",
    body: (
      <div className="overflow-x-auto">
        <table className={policyTable}>
          <thead>
            <tr>
              <th scope="col">Purpose</th>
              <th scope="col">Data</th>
              <th scope="col">Lawful basis</th>
            </tr>
          </thead>
          <tbody>
            {purposes.map((row) => (
              <tr key={row.purpose}>
                <td className="font-medium text-ink">{row.purpose}</td>
                <td className="text-ink-muted">{row.data}</td>
                <td>{row.basis}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  },
  {
    id: "card-data",
    title: "Payment information",
    body: (
      <p>
        Card payments are currently unavailable on {F.brand}. Please do not send us card details or security codes by email or through
        a contact form. Before card payments are enabled, we will update this policy to identify the relevant payment provider and
        explain what payment information it collects and what information it sends to us.
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Who receives personal data",
    body: (
      <>
        <ul>
          <li>
            <strong>Valve Corporation (Steam).</strong> Valve operates Steam. It handles Steam authentication and trade offers, and
            processes data for its own Steam services under the{" "}
            <a href="https://store.steampowered.com/privacy_agreement/" target="_blank" rel="noopener noreferrer">
              Valve Privacy Policy
            </a>
            .
          </li>
          <li>
            <strong>Hosting and database providers.</strong> These providers operate the website infrastructure and, as applicable,
            store account records and support the operation and security of the site.
          </li>
          <li>
            <strong>Email delivery providers.</strong> These providers send account, service and support messages and, when orders are
            available, order and refund communications.
          </li>
          <li>
            <strong>Payment gateway, hosted payment page operator and acquiring bank.</strong> When payment processing is enabled, the
            relevant providers will receive the data required to process payments, refunds, authentication and disputes, depending on
            their roles. We will identify the relevant entities and explain their roles before this processing begins.
          </li>
          <li>
            <strong>Digital item supplier.</strong> {F.company} sources items from a supplier and sends the Steam trade offer from a
            Steam account it controls. If supplier fulfilment involves sharing personal data, we identify the relevant recipient and
            explain what it receives and why before that sharing takes place.
          </li>
          <li>
            <strong>Other recipients.</strong> Where required or permitted by law, we may disclose relevant data to public authorities,
            professional advisers or parties involved in handling a payment dispute or legal claim.
          </li>
        </ul>
        <p>
          Providers that process personal data on our instructions are subject to applicable data protection requirements. Some
          recipients, such as Valve for its own Steam services, process data for their own purposes under their own privacy notices.
        </p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "International transfers",
    body: (
      <>
        <p>
          Steam is operated by Valve Corporation in the United States. If you sign in through Steam or receive an item by Steam trade
          offer, Valve may process related information outside the UK or EEA. Its privacy policy explains how Valve handles that
          information.
        </p>
        <p>
          Where a transfer by us is subject to UK GDPR or EU GDPR transfer restrictions, we use an applicable adequacy decision or
          another lawful safeguard appropriate to the transfer. Depending on the destination and parties involved, this may include the
          EU Standard Contractual Clauses and a UK transfer agreement or addendum. Contact {F.email} for details of the safeguards that
          apply to your data.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep personal data",
    body: (
      <>
        <div className="overflow-x-auto">
          <table className={policyTable}>
            <thead>
              <tr>
                <th scope="col">Data</th>
                <th scope="col">Retention period or criteria</th>
              </tr>
            </thead>
            <tbody>
              {retention.map((row) => (
                <tr key={row.data}>
                  <td className="font-medium text-ink">{row.data}</td>
                  <td className="text-ink-muted">{row.period}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          When we retain data after account closure to meet a legal obligation, handle an active dispute, investigate a security
          incident or establish or defend a legal claim, we restrict it to that purpose. We delete or irreversibly anonymise it when that
          purpose ends. To request account closure or exercise your data rights, write to {F.email}.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    title: "What you can require of us",
    body: (
      <>
        <p>The law entitles you to:</p>
        <ul>
          <li>a copy of the personal data we hold on you;</li>
          <li>correction of anything inaccurate in it;</li>
          <li>erasure where the need for it has passed or no lawful basis supports keeping it;</li>
          <li>a restriction on how we use it, or an objection to our using it at all, legitimate interests included;</li>
          <li>the data you supplied, handed back in a portable format;</li>
          <li>withdrawal of a consent at any moment — unsubscribing from the newsletter or revisiting your cookie settings, for example.</li>
        </ul>
        <p>
          Write to {F.email} to exercise any of them. Our answer comes inside one month. Expect to be asked to prove who you are before
          we act.
        </p>
        <p>
          A supervisory authority is also open to you: the Information Commissioner’s Office (ico.org.uk) in the United Kingdom,
          or in the European Union the data protection authority for the country you live or work in. We would rather you let us try to
          put the matter right first.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Safeguards",
    body: (
      <p>
        Nothing is served over anything but HTTPS. Passwords exist only as one-way hashes. Customer records are reachable solely by the
        people whose job is filling orders and answering messages. Card payments are currently unavailable on {F.brand}. We never ask
        for your Steam password, Steam Guard code or Steam API key.
      </p>
    ),
  },
  {
    id: "automated",
    title: "Automated decision-making",
    body: (
      <p>
        {F.brand} does not make decisions based solely on automated processing that produce legal or similarly significant effects for
        you. We will explain any relevant payment screening when card checkout is enabled. You can contact {F.email} if you have a
        question about a decision affecting your account or order.
      </p>
    ),
  },
  {
    id: "age",
    title: "Minimum age",
    body: (
      <p>
        This is an adults’ shop. Data is not knowingly gathered from anyone below {F.minAge}. Should you have reason to think an
        account belongs to someone under {F.minAge}, write to {F.email} and we will remove it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Revisions",
    body: <p>Whenever our handling of personal data changes, this policy is revised to match. The date at the head of the page identifies the current version.</p>,
  },
];

export default async function PrivacyPage() {
  return <PolicyLayout slug="privacy" sections={sections} />;
}
