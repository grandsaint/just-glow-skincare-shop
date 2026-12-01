export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image_url: string | null;
  sort_order: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category_id: string | null;
  price: number;
  short_description: string;
  description: string;
  image_url: string | null;
  featured: boolean;
  active: boolean;
  created_at: string;
}

export interface SiteSettings {
  whatsapp_number: string;
  business_email: string;
  phone: string;
  instagram_url: string;
  facebook_url: string;
  tiktok_url: string;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  whatsapp_number: "2349150406703",
  business_email: "aishatjumai2@gmail.com",
  phone: "+234 915 040 6703",
  instagram_url: "https://www.instagram.com/mamaglowsalesacademy_skincare?lqvp=cGsyMnF5bmJ1eW1m",
  facebook_url: "https://www.facebook.com/share/1AGb7xcJhD/",
  tiktok_url: "https://tiktok.com/",
};

export const PLACEHOLDER_IMAGE = "/images/collections/body-care.jpg";
