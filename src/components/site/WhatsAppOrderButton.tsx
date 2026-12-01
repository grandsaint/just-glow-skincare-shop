import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { settingsQuery } from "@/lib/queries";
import { DEFAULT_SETTINGS, type Product } from "@/lib/types";
import { buildSingleProductMessage, whatsAppLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";

export function WhatsAppOrderButton({ product, quantity, size = "sm", className }: { product: Product; quantity: number; size?: "sm" | "lg"; className?: string }) {
  const { data } = useQuery(settingsQuery);
  const shop = data ?? DEFAULT_SETTINGS;
  const href = whatsAppLink(shop.whatsapp_number, buildSingleProductMessage({ name: product.name, price: product.price, quantity }));
  return (
    <Button asChild variant="whatsapp" size={size} className={className}>
      <a href={href} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> Order via WhatsApp</a>
    </Button>
  );
}
