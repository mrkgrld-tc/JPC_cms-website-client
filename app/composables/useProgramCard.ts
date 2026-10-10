import type { Program } from '~/types/program'

export function useProgramCard() {
    const { mediaUrl } = useStrapiMedia()

    function toCard(program: Program) {
        return {
            img: mediaUrl(program.cover_image?.url)
                ?? `https://picsum.photos/468/468?random=${program.id}`,
            title: program.name,
            subtitle: program.degree_type ?? '',
            description: blocksToText(program.description),
            url: `/programs/${program.documentId}`,
        }
    }

    return { toCard }
}