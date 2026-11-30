import Link from "next/link";
import { decemberSales } from "../lib/decemberOffer";

const secondBottleOptions = [
  { name: "Available student-made white or red wine", additionalCost: "$0" },
  { name: "UC Davis Albariño", additionalCost: "$0" },
  { name: "UC Davis Sauvignon Blanc", additionalCost: "$10" },
  { name: "Another UC Davis Cabernet Sauvignon", additionalCost: "$85" },
];

export default function DecemberOffer() {
  return (
    <section
      id="december-offer"
      aria-labelledby="december-offer-title"
      className="scroll-mt-24 bg-bg py-16 text-primary-f md:py-24"
    >
      <div className="main-container">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10 lg:items-center">
          <div>
            <p className="mb-4 inline-flex items-center rounded-full bg-primary px-3 py-1 text-sm font-semibold text-white">
              December special offer
            </p>
            <h2
              id="december-offer-title"
              className="text-3xl md:text-4xl leading-tight text-primary text-balance"
            >
              Buy a Cabernet.
              <br />
              Get $40 toward another bottle.
            </h2>
            <p className="mt-5 text-lg">
              For every bottle of{" "}
              <strong>2020 or 2022 UC Davis Cabernet Sauvignon</strong> you
              purchase at $125, you’ll get $40 toward a second bottle in the
              same transaction.
            </p>
            <p className="mt-3 text-secondary-f">
              Take home a student-made wine or try both Cabernet vintages
              side by side.
            </p>
          </div>

          <div className="rounded-lg border border-primary/20 bg-white p-5 md:p-6">
            <h3 className="text-xl text-primary">Choose your second bottle</h3>
            <p className="mt-1 mb-4 text-sm text-secondary-f">
              With your $125 Cabernet purchase.
            </p>
            <table className="w-full text-left">
              <caption className="sr-only">
                Additional cost of a second bottle after the $40 credit
              </caption>
              <thead>
                <tr className="border-b border-primary/20 text-sm text-secondary-f">
                  <th scope="col" className="pb-3 pr-4 font-semibold">
                    Second bottle
                  </th>
                  <th scope="col" className="pb-3 text-right font-semibold">
                    Additional cost
                  </th>
                </tr>
              </thead>
              <tbody>
                {secondBottleOptions.map((option) => (
                  <tr
                    key={option.name}
                    className="border-b border-primary/10 last:border-0"
                  >
                    <th scope="row" className="py-3 pr-4 font-normal">
                      {option.name}
                    </th>
                    <td className="py-3 text-right text-lg font-semibold text-primary">
                      {option.additionalCost}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-sm text-secondary-f">
              $0 means no additional cost for your second bottle.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-primary/20 pt-8">
          <h3 className="text-xl text-primary">
            Shop in person during our December wine sales
          </h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {decemberSales.map((sale) => (
              <li key={sale.date} className="border-l-2 border-primary/30 pl-4">
                <time dateTime={sale.date} className="block font-semibold">
                  {sale.label}
                </time>
                <span className="text-secondary-f">{sale.hours}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p>
              <span className="block font-semibold">
                UC Davis Teaching and Research Winery
              </span>
              <span className="text-secondary-f">631 Hilgard Lane, Davis</span>
            </p>
            <Link
              href="/#selection"
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Browse the wines
            </Link>
          </div>
          <p className="mt-6 text-sm text-secondary-f">
            Available only during these four December 2026 sales. The $40
            credit must be used toward a second bottle in the same in-person
            transaction.
          </p>
        </div>
      </div>
    </section>
  );
}
