import { site } from "@/data/site";

const items: { label: string; value: string; href?: string }[] = [
  { label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
  {
    label: "WhatsApp",
    value: `+${site.contact.whatsapp}`,
    href: `https://wa.me/${site.contact.whatsapp}`,
  },
  {
    label: "Phone",
    value: site.contact.phone,
    // 01XXXXXXXXX -> +8801XXXXXXXXX
    href: `tel:+880${site.contact.phone.slice(1)}`,
  },
  { label: "LinkedIn", value: "arfan-ahmed-shohag", href: site.social.linkedin },
  { label: "Location", value: site.location },
];

export default function ContactInfo() {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="heading-card">Reach me directly</h2>
      <dl>
        {items.map(({ label, value, href }) => (
          <div key={label} className="flex flex-col gap-1 border-t border-border py-4">
            <dt className="text-[14px] text-accent">{label}</dt>
            <dd className="break-words text-[16px]">
              {href ? (
                <a href={href} className="transition-colors duration-200 hover:text-accent">
                  {value}
                </a>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
