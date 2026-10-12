import type { BlockNode } from '~/types/blocks'
export interface MediaAsset {
  id: number;
  url: string;
  alternativeText: string;
} 
 
 

export interface Philosophy {
    id: number 
    headings: string
    subtitle: string    
    image: MediaAsset
    quote:  BlockNode[];
}