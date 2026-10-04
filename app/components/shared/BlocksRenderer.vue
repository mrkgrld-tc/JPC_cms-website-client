<script lang="ts">
import { defineComponent, h, type PropType, type VNode } from 'vue'
import type {
    BlockNode, InlineNode, ListNode, ListItemNode, TextNode,
} from '~/types/blocks'

const HEADING_CLASSES: Record<number, string> = {
    1: 'text-3xl font-bold mt-8 mb-4',
    2: 'text-2xl font-semibold mt-8 mb-3',
    3: 'text-xl font-semibold mt-6 mb-2',
    4: 'text-lg font-semibold mt-4 mb-2',
    5: 'text-base font-semibold mt-4 mb-2',
    6: 'text-sm font-semibold mt-4 mb-2',
}

export default defineComponent({
    name: 'BlocksRenderer',
    props: {
        blocks: {
            type: Array as PropType<BlockNode[] | null | undefined>,
            default: () => [],
        },
    },
    setup(props) {
        const { mediaUrl } = useStrapiMedia()

        function renderText(node: TextNode): VNode | string {
            let el: VNode | string = node.text
            if (node.code) el = h('code', { class: 'rounded bg-elevated px-1 py-0.5 text-sm' }, [el])
            if (node.bold) el = h('strong', [el])
            if (node.italic) el = h('em', [el])
            if (node.underline) el = h('u', [el])
            if (node.strikethrough) el = h('s', [el])
            return el
        }

        function renderInline(node: InlineNode): VNode | string {
            if (node.type === 'link') {
                const external = /^https?:\/\//.test(node.url)
                return h(
                    'a',
                    {
                        href: node.url,
                        class: 'text-primary underline',
                        ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
                    },
                    node.children.map(renderText),
                )
            }
            return renderText(node)
        }

        function renderList(list: ListNode): VNode {
            const ordered = list.format === 'ordered'
            return h(
                ordered ? 'ol' : 'ul',
                { class: `${ordered ? 'list-decimal' : 'list-disc'} pl-6 my-4 space-y-1` },
                list.children.map((item: ListItemNode) =>
                    h(
                        'li',
                        item.children.map(child =>
                            child.type === 'list' ? renderList(child) : renderInline(child),
                        ),
                    ),
                ),
            )
        }

        function isEmpty(block: BlockNode) {
            return block.type === 'paragraph'
                && block.children.every(c => c.type === 'text' && !c.text.trim())
        }

        function renderBlock(block: BlockNode): VNode | null {
            if (isEmpty(block)) return null

            switch (block.type) {
                case 'paragraph':
                    return h('p', { class: 'my-4 whitespace-pre-line' }, block.children.map(renderInline))

                case 'heading':
                    return h(`h${block.level}`, { class: HEADING_CLASSES[block.level] }, block.children.map(renderInline))

                case 'list':
                    return renderList(block)

                case 'quote':
                    return h(
                        'blockquote',
                        { class: 'my-6 border-l-4 border-default pl-4 italic text-muted' },
                        block.children.map(renderInline),
                    )

                case 'code':
                    return h('pre', { class: 'my-4 overflow-x-auto rounded-lg bg-elevated p-4 text-sm' }, [
                        h('code', block.children.map(c => c.text).join('')),
                    ])

                case 'image': {
                    const { url, alternativeText, caption } = block.image
                    return h('figure', { class: 'my-6' }, [
                        h('img', {
                            src: mediaUrl(url) ?? url,
                            alt: alternativeText ?? '',
                            loading: 'lazy',
                            class: 'max-w-full h-auto rounded-lg',
                        }),
                        caption
                            ? h('figcaption', { class: 'mt-2 text-sm text-muted' }, caption)
                            : null,
                    ])
                }

                default:
                    return null
            }
        }

        return () => h('div', (props.blocks ?? []).map(renderBlock))
    },
})
</script>