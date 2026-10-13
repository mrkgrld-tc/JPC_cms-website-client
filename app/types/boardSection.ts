import type { BoardMember } from './boardMember'

export interface BoardSection {
    id: number
    documentId: string
    label: string
    order: number
    board_members: BoardMember[]
}