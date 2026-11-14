import type { BlockNode } from "./blocks";
import type { NewsItem } from "./news";

export interface Cta {
  id: number;
  text: string;
  is_external: boolean | null;
  href: string;
}

export interface StudentPortal {
  id: number
  title: string
  description: string
  primary_cta: Cta
}

// Campus Life, JPC in Community, Student Welfare, Health & Services
export interface StudentSection {
  id: number
  title: string
  description: BlockNode[] | null
  image: { id: number; url: string } | null
  cta: Cta | null
}

// A Google Form opened in a new tab
export interface StudentFormLink {
  id: number
  title: string
  description: string | null
  href: string
}

// A heading with its forms, e.g. "Apply for Admission" or "Scholarships and guidance"
export interface StudentFormGroup {
  id: number
  heading: string
  description: string | null
  forms: StudentFormLink[]
}

// The "student-page" single type, as returned by Strapi
export interface StudentPage {
  id: number
  student_portal: StudentPortal | null
  sections: StudentSection[]
  form_groups: StudentFormGroup[]
  featured_announcements: NewsItem[]
  announcements: NewsItem[]
}
