export interface Principle {
  id: number;
  icon: string | null;
  description: string;
}

export interface Inspiration {
  title: string;
  description: string;
  Principles: Principle[];
}