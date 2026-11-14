
import type { BlockNode } from '~/types/blocks'
export interface LinkButton {
  id: number;
  text: string;
  href: string;
  is_external: boolean;
}

export interface SdgCommitment {
  id: number;
  title: string;
  body: BlockNode[];  
  media: SdgImage;
  primary_cta: LinkButton;
  secondary_cta: LinkButton;
}

export interface SdgImage {
  is_rotating: boolean;
  is_visible: boolean;
  image: ImageAsset; 
}

export interface ImageAsset {
  url: string;
  filename: string;
  alt?: string;
}