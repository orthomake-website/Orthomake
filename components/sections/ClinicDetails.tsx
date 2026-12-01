import { Icon } from "@/components/ui/Icon";
import { EmailLink, PhoneLink } from "@/components/ui/PhoneLink";
import { site } from "@/lib/site";

/** Phone, email, address and (when known) hours, as a list of rows. */
export function ClinicDetails({ headingLevel = 2 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const rowHeading = "font-display text-lg font-bold text-brand";

  return (
    <ul className="flex flex-col gap-6">
      <li className="flex gap-4">
        <Icon name="phone" className="mt-1 size-7 text-brand" />
        <div>
          <H className={rowHeading}>Phone</H>
          <PhoneLink className="text-2xl text-ink underline" />
        </div>
      </li>
      <li className="flex gap-4">
        <Icon name="mail" className="mt-1 size-7 text-brand" />
        <div>
          <H className={rowHeading}>Email</H>
          <EmailLink className="text-ink underline" />
        </div>
      </li>
      <li className="flex gap-4">
        <Icon name="pin" className="mt-1 size-7 text-brand" />
        <div>
          <H className={rowHeading}>Address</H>
          <address className="not-italic">
            {site.address.street}
            <br />
            {site.address.city}, {site.address.province} {site.address.postalCode}
          </address>
          <a href={site.directionsUrl} className="font-bold text-brand underline">
            Get directions
          </a>
        </div>
      </li>
      {site.hours ? (
        <li className="flex gap-4">
          <Icon name="clock" className="mt-1 size-7 text-brand" />
          <div>
            <H className={rowHeading}>Hours</H>
            <dl>
              {site.hours.map((row) => (
                <div key={row.days} className="flex flex-wrap gap-x-2">
                  <dt className="font-bold">{row.days}:</dt>
                  <dd>{row.hours}</dd>
                </div>
              ))}
            </dl>
          </div>
        </li>
      ) : null}
    </ul>
  );
}
