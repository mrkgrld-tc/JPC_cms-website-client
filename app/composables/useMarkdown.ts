import { marked } from 'marked'

export function useMarkdown(source: Ref<string | null | undefined>) {
    const html = computed(() => {
        const text = source.value ?? ''
        return marked.parse(text, { async: false }) as string
    })

    return { html }
}