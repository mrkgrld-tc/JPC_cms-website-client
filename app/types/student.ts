import type { NewsItem } from "./news";

export interface Cta {
  id: number;
  text: string;
  is_external: boolean | null;
  href: string;
}
 
export interface StudentPortal {
  id: number
  title: string
  description: string
  primary_cta: Cta 
}

export interface Student {
  id: number
  title: string
  description: string
  primary_cta: Cta
  announcements: NewsItem | null
}