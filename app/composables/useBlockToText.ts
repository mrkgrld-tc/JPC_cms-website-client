import type { BlockNode, InlineNode, ListItemNode } from '~/types/blocks'

type AnyNode = BlockNode | InlineNode | ListItemNode

function nodeText(node: AnyNode): string {
    switch (node.type) {
        case 'text':
            return node.text
        case 'image':
            return ''
        case 'list':
            return node.children.map(nodeText).join(' ')
        default:
            return (node.children as AnyNode[]).map(nodeText).join('')
    }
}

// Flattens Strapi rich text (Blocks) into plain text so it can be line-clamped.
export function blocksToText(content: BlockNode[] | string | null | undefined): string {
    if (!content) return ''
    if (typeof content === 'string') return content

    return content
        .map(nodeText)
        .filter(Boolean)
        .join(' ')
        .trim()
}