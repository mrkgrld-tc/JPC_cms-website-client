import type { BlockNode } from '~/types/blocks'

export interface Thumbnail {
  url: string;
  alternativeText?: string | null;
}

export interface CommunityProgram {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  description: string;
  thumbnail: Thumbnail | null;
  content: BlockNode[] | null;
}