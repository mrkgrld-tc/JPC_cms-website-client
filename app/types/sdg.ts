
import type { BlockNode } from '~/types/blocks'

export interface SdgCommitment {
  title: string;
  body: BlockNode[];  
  media: SdgImage;
}

export interface SdgImage {
  is_rotating: boolean;
  image: ImageAsset; 
}

export interface ImageAsset {
  url: string;
  filename: string;
  alt?: string;
}