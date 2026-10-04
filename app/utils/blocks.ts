import type { BlockNode } from '~/types/blocks'

function nodeText(node: any): string {
    if (node.type === 'text') return node.text
    return (node.children ?? []).map(nodeText).join('')
}

export function blocksToText(blocks: BlockNode[] | null | undefined) {
    return (blocks ?? [])
        .filter(b => b.type !== 'image')
        .map(nodeText)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim()
}