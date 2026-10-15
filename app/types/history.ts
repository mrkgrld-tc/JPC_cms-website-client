import type { BlockNode } from '~/types/blocks'

export interface LinkButton {
  id: number;
  text: string;
  href: string;
  is_external: boolean;
}

export interface graphic {
  url: string;
  alternativeText: string;
}

export interface MediaAsset {
  id: number;
  graphic:graphic;
}

export interface History{
    id:number,
    Title: string,
    Description: BlockNode[],
    primary_cta: LinkButton,
    image: MediaAsset
}