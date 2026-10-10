export interface MediaAsset {
  id: number;
  url: string;
  alternativeText: string;
}

export interface LinkButton {
  id: number;
  text: string;
  href: string;
  is_external: boolean;
}

export interface Hero {
    id: number
    documentId: string
    title: string
    badge:string
    subtitle: string   
    cutout:  MediaAsset
    background: MediaAsset
    primary_cta: LinkButton;
    secondary_cta: LinkButton;
}