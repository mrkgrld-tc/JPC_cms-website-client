export interface Cta {
  id: number;
  text: string;
  is_external: boolean | null;
  href: string;
}

export interface MediaAsset {
  url: string;
  alternativeText: string | null;
}

export interface Location {
  id: number;
  map: MediaAsset;
  school_image: MediaAsset;
  title: string;
  description: string;
  primary_cta: Cta;
}