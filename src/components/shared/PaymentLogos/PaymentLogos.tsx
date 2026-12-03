import Image from "next/image";
import { cn } from "@/lib/utils/cn";

const LOGOS = [
  { src: "/payments/visa.svg", alt: "Visa", ratio: 2501 / 1384, key: "visa" },
  { src: "/payments/mastercard.svg", alt: "Mastercard", ratio: 2501 / 1384, key: "mastercard" },
] as const;
// No PCI DSS badge: the store does not take card payments yet and has no compliance
// evidence (an AoC from the payment provider) to back the claim.

export interface PaymentLogosProps {
  height?: 20 | 24 | 28;
  className?: string;
}

export function PaymentLogos({ height = 28, className }: PaymentLogosProps) {
  const logos = LOGOS;
  return (
    <ul
      aria-label="Accepted payments"
      className={cn("m-0 flex list-none flex-wrap items-center gap-2 p-0", className)}
    >
      {logos.map((logo) => (
        <li key={logo.key} className="flex">
          <Image
            src={logo.src}
            alt={logo.alt}
            width={Math.round(height * logo.ratio)}
            height={height}
            unoptimized
            className="block w-auto"
            style={{ height }}
          />
        </li>
      ))}
    </ul>
  );
}
