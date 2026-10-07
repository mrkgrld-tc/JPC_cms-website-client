export interface MediaAsset {
  id: number;
  url: string;
  alternativeText: string;
}

export interface QuotesChildren {
  bold?: boolean
  text: string
  type: string
}
export interface Quotes {
    type: string
    children: [QuotesChildren]
}

export interface TextQuotes {
  id: number
  text_quotes: [Quotes];
}

export interface Philosophy {
    id: number 
    headings: string
    subtitle: string    
    image: MediaAsset
    qoutes:  [TextQuotes];
}