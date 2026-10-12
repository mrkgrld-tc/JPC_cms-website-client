export interface BoardMember {
    id: String;
    name: String;
    position: String | null;
    image?: { id: number; url: string } | null
}