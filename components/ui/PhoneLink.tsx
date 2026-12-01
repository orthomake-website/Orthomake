import { site } from "@/lib/site";

/** The clinic's phone number as a tappable link. */
export function PhoneLink({ className = "" }: { className?: string }) {
  return (
    <a href={site.phone.href} className={`font-bold whitespace-nowrap ${className}`}>
      {site.phone.display}
    </a>
  );
}

export function EmailLink({ className = "" }: { className?: string }) {
  return (
    <a href={`mailto:${site.email}`} className={`break-words ${className}`}>
      {site.email}
    </a>
  );
}
