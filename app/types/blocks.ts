export interface TextNode {
    type: 'text'
    text: string
    bold?: boolean
    italic?: boolean
    underline?: boolean
    strikethrough?: boolean
    code?: boolean
}

export interface LinkNode {
    type: 'link'
    url: string
    children: TextNode[]
}

export type InlineNode = TextNode | LinkNode

export interface ListItemNode {
    type: 'list-item'
    children: (InlineNode | ListNode)[]
}

export interface ListNode {
    type: 'list'
    format: 'ordered' | 'unordered'
    children: ListItemNode[]
}

export interface ParagraphNode { type: 'paragraph'; children: InlineNode[] }
export interface HeadingNode { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; children: InlineNode[] }
export interface QuoteNode { type: 'quote'; children: InlineNode[] }
export interface CodeNode { type: 'code'; language?: string; children: TextNode[] }

export interface ImageNode {
    type: 'image'
    image: {
        url: string
        alternativeText?: string | null
        caption?: string | null
        width?: number
        height?: number
    }
    children: TextNode[]
}

export type BlockNode =
    | ParagraphNode
    | HeadingNode
    | ListNode
    | QuoteNode
    | CodeNode
    | ImageNode