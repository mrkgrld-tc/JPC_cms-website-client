export interface BoardMember {
    id: number;
    documentId: string
    name: String;
    position: String | null;
    department: String | null;
    image?: { id: number; url: string } | null
}