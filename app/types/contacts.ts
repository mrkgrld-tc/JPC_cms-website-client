export interface Contact {
    id?: number
    Name: string
    Position: string
    Detail: string
}
 
export interface ContactPageData {
    id: number
    documentId: string
    contacts: Contact[]
}