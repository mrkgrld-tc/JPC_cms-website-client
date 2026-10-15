export interface Cta {
  id: number;
  text: string;
  is_external: boolean | null;
  href: string;
}

export interface Thumbnail {
  url: string;
  alternativeText: string | null;
}

export interface CommunityProgram {
  id: number;
  title: string;
  description: string;
  primary_cta: Cta;
  thumbnail: Thumbnail;
}

export interface Community {
  title: string;
  description: string;
  list: CommunityProgram[];
}