import type { BlockNode } from '~/types/blocks'

export interface Cta {
  id: number;
  text: string;
  is_external: boolean | null;
  href: string;
}

export interface Graphic {
  url: string;
  alternativeText: string | null;
}

export interface MessageImage {
  graphic: Graphic;
}

export interface Message {
  message: string;
  author: string;
  role: string;
  image: MessageImage;
  full_message: BlockNode[] | null;
}