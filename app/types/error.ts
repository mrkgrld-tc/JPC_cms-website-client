interface StrapiMedia {
  id: number
  url: string
  alternativeText?: string | null
}

interface ErrorButton {
  id: number
  text: string | null
  is_external: boolean | null
  href: string | null
}

export interface ErrorItem {
  id: number
  code: string
  title: string
  button_is_visible: boolean | null
  button: ErrorButton | null
  illustration: StrapiMedia | null
}

interface Links {
  id: number
  facebook?: string
  youtube?: string
  messenger?: string
}

export interface MaintenancePageData {
  id: number
  background: StrapiMedia | null
  error: ErrorItem[]
  links: Links | null
}