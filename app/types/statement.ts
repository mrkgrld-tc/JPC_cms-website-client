import type { BlockNode } from '~/types/blocks'

export interface RichTextChild {
  type: "text";
  text: string;
}

export interface RichTextBlock {
  type: "paragraph";
  children: RichTextChild[];
}

export interface ListStatement {
  id: number;
  title: string;
  description: BlockNode[];
}

export interface Statement {
  id: number;
  title: string;
  of_statement: ListStatement[];
}