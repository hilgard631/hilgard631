import Link from "next/link";
import MapEmbed from "./components/mapEmbed";
import { decemberSales } from "./lib/decemberOffer";

const SplashPurchase: React.FC = () => {
  return (
    <section id="purchase" className="main-container">
      <h2 className="pt-24 pb-4 text-3xl text-primary">
        Purchasing Info - Local Pickup Only
      </h2>

      <div className="flex flex-col gap-5">
        <div className="w-full md:w-3/4 pb-1">
          <p className="pb-8 text-xl">
            All our wines are available exclusively for local pickup at the UC
            Davis Teaching and Research Winery (631 Hilgard Ln, Davis CA). No
            shipping, no deliveries. We are unable to offer tastings of the
            wines.
          </p>
          <p className="pb-4 text-xl">
            If purchasing 6 or more bottles, pickup outside of regular sales
            hours may be arranged{" "}
            <strong>during normal business hours, Monday–Friday.</strong>{" "}
            We are unable to accommodate pickups after business hours, on
            weekends, or on university holidays. Alternate pickup times are{" "}
            <strong>
              not guaranteed and will be scheduled based on staff availability
            </strong>
            . Please complete the{" "}
            <Link
              className="underline text-primary"
              href="https://docs.google.com/forms/d/1_xbRfVVhoxrf1WhNJ2NGPMpRd4FnJlNKz2uYTGnDK9A/viewform?edit_requested=true"
            >
              contact form
            </Link>{" "}
            to request an alternate pickup time.
          </p>
          <p className="pb-4 text-xl">
            Wines can only be purchased using a valid credit or debit card with
            a Visa, Mastercard, AMEX or Discover symbol (physical or tap to
            pay). We do not accept other forms of payment.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4">
          <div>
            <h2 className="text-lg font-bold mb-1">December</h2>
            <ul className="list-inside space-y-1">
              {decemberSales.map((sale) => (
                <li key={sale.date}>
                  <time dateTime={sale.date}>{sale.label}</time>, {sale.hours}
                </li>
              ))}
            </ul>
            <p className="mt-4 border-l-2 border-primary pl-3 text-sm">
              <strong className="text-primary">December special:</strong> Buy
              a 2020 or 2022 UC Davis Cabernet Sauvignon ($125) and get $40
              toward a second bottle in the same transaction.{" "}
              <Link
                className="underline text-primary hover:text-primary-light"
                href="/#december-offer"
              >
                View offer
              </Link>
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold mb-1">January</h2>
            <ul className="list-inside space-y-1">
              <li>Thursday, January 14, 12 PM-2 PM</li>
              <li>Friday, January 29, 12 PM-2 PM</li>
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-bold mb-1">February</h2>
            <ul className="list-inside space-y-1">
              <li>Thursday, February 11, 12 PM-2 PM</li>
              <li>Friday, February 26, 12 PM-2 PM</li>
            </ul>
          </div>
        </div>
        <MapEmbed />
      </div>
    </section>
  );
};

export default SplashPurchase;
