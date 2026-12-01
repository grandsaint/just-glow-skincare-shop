import { useQuery } from "@tanstack/react-query";
import { settingsQuery } from "@/lib/queries";
import { DEFAULT_SETTINGS } from "@/lib/types";
import { cn } from "@/lib/utils";
import { FacebookIcon, GmailIcon, InstagramIcon, WhatsAppIcon } from "./icons";
import { whatsAppLink } from "@/lib/whatsapp";

export function SocialLinks({ className, variant = "soft" }: { className?: string; variant?: "soft" | "solid" }) {
  const { data } = useQuery(settingsQuery);
  const s = data ?? DEFAULT_SETTINGS;
  const links = [
    { label: "Instagram", href: s.instagram_url, Icon: InstagramIcon },
    { label: "Facebook", href: s.facebook_url, Icon: FacebookIcon },
    { label: "Gmail", href: `mailto:${s.business_email}`, Icon: GmailIcon },
    { label: "WhatsApp", href: whatsAppLink(s.whatsapp_number), Icon: WhatsAppIcon },
  ];
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={label}
          className={cn(
            "grid h-11 w-11 place-items-center rounded-full transition-all hover:-translate-y-0.5",
            variant === "soft"
              ? "bg-peach text-primary hover:bg-primary hover:text-primary-foreground"
              : "bg-primary text-primary-foreground shadow-soft hover:bg-primary-deep",
          )}
        >
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}
