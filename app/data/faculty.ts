import type { BoardMember } from '~/types/boardMember'
import type { FacultySection } from '~/types/academics'

// Mock faculty and staff, keyed by "<level>/<unit>". All names are fictional.
// Shaped like the Timeline page's board sections so the same Strapi model can serve both.

// Neutral initials placeholder until real photos are uploaded
const photo = (name: string) =>
    `https://ui-avatars.com/api/?name=${encodeURIComponent(name.replace(/\b\w+\.\s*/g, ''))}&size=600&background=e5e7eb&color=6b7280`

let nextId = 1

const m = (name: string, position: string, department: string): BoardMember => {
    const id = nextId++
    return { id, documentId: `mock-${id}`, name, position, department, image: { id, url: photo(name) } }
}

const s = (label: string, members: BoardMember[]): FacultySection => ({ id: nextId++, label, members })

export const facultyByUnit: Record<string, FacultySection[]> = {
    // Elementary
    'elementary/primary': [
        s('Leadership', [
            m('Dr. Evelyn T. Marquez', 'Elementary Principal', 'Basic Education'),
            m('Ms. Jocelyn R. Abad', 'Primary Grades Coordinator', 'Grades 1–3'),
        ]),
        s('Advisers', [
            m('Ms. Lorna V. Santiago', 'Grade 1 Adviser', 'Grades 1–3'),
            m('Ms. Maricel D. Ignacio', 'Grade 2 Adviser', 'Grades 1–3'),
            m('Mr. Nestor P. Alcantara', 'Grade 3 Adviser', 'Grades 1–3'),
        ]),
        s('Staff', [m('Ms. Rhea C. Bernal', 'Guidance Counselor', 'Basic Education')]),
    ],
    'elementary/intermediate': [
        s('Leadership', [
            m('Dr. Evelyn T. Marquez', 'Elementary Principal', 'Basic Education'),
            m('Mr. Ariel G. Concepcion', 'Intermediate Grades Coordinator', 'Grades 4–6'),
        ]),
        s('Advisers', [
            m('Ms. Shiela M. Robles', 'Grade 4 Adviser', 'Grades 4–6'),
            m('Mr. Dennis F. Lacson', 'Grade 5 Adviser', 'Grades 4–6'),
            m('Ms. Imelda A. Cabrera', 'Grade 6 Adviser', 'Grades 4–6'),
        ]),
        s('Subject Teachers', [
            m('Ms. Janine B. Uy', 'Science Teacher', 'Grades 4–6'),
            m('Mr. Carlo E. Pineda', 'MAPEH Teacher', 'Grades 4–6'),
        ]),
    ],

    // Junior High
    'junior-high/regular-curriculum': [
        s('Leadership', [
            m('Dr. Benjamin S. Arceo', 'High School Principal', 'Junior High School'),
            m('Ms. Ruby L. Fajardo', 'Academic Coordinator', 'Regular Curriculum'),
        ]),
        s('Faculty', [
            m('Mr. Oliver T. Galang', 'English Teacher', 'Regular Curriculum'),
            m('Ms. Analyn P. Rosales', 'Mathematics Teacher', 'Regular Curriculum'),
            m('Mr. Ramil D. Cordero', 'Araling Panlipunan Teacher', 'Regular Curriculum'),
            m('Ms. Mylene J. Estrada', 'TLE Teacher', 'Regular Curriculum'),
        ]),
        s('Staff', [m('Ms. Vanessa R. Tolentino', 'Guidance Counselor', 'Junior High School')]),
    ],
    'junior-high/ste': [
        s('Leadership', [
            m('Dr. Benjamin S. Arceo', 'High School Principal', 'Junior High School'),
            m('Dr. Celeste M. Buenaventura', 'STE Program Coordinator', 'Science, Technology & Engineering'),
        ]),
        s('Faculty', [
            m('Mr. Gilbert A. Saldana', 'Research Teacher', 'Science, Technology & Engineering'),
            m('Ms. Kathleen F. Andres', 'Physics Teacher', 'Science, Technology & Engineering'),
            m('Mr. Jose Mari L. Cuevas', 'Robotics Coach', 'Science, Technology & Engineering'),
        ]),
    ],

    // Senior High
    'senior-high/stem': [
        s('Leadership', [
            m('Dr. Rolando P. Esguerra', 'Senior High School Principal', 'Senior High School'),
            m('Engr. Michelle A. Ventura', 'STEM Strand Coordinator', 'STEM'),
        ]),
        s('Faculty', [
            m('Mr. Bryan C. Yap', 'Calculus Teacher', 'STEM'),
            m('Ms. Faith D. Mercado', 'Chemistry Teacher', 'STEM'),
            m('Dr. Noel R. Pacheco', 'Biology Teacher', 'STEM'),
            m('Ms. Clarisse V. Ilagan', 'Research Adviser', 'STEM'),
        ]),
    ],
    'senior-high/abm': [
        s('Leadership', [
            m('Dr. Rolando P. Esguerra', 'Senior High School Principal', 'Senior High School'),
            m('Ms. Gemma T. Lorenzo, CPA', 'ABM Strand Coordinator', 'ABM'),
        ]),
        s('Faculty', [
            m('Mr. Harold B. Sison', 'Accounting Teacher', 'ABM'),
            m('Ms. Pauline G. Del Rosario', 'Business Math Teacher', 'ABM'),
            m('Mr. Ian M. Valencia', 'Entrepreneurship Teacher', 'ABM'),
        ]),
    ],
    'senior-high/humss': [
        s('Leadership', [
            m('Dr. Rolando P. Esguerra', 'Senior High School Principal', 'Senior High School'),
            m('Ms. Lovely J. Cabanero', 'HUMSS Strand Coordinator', 'HUMSS'),
        ]),
        s('Faculty', [
            m('Mr. Francis E. Lagman', 'Creative Writing Teacher', 'HUMSS'),
            m('Ms. Donna R. Panganiban', 'Politics & Governance Teacher', 'HUMSS'),
            m('Mr. Raffy S. Montero', 'Social Sciences Teacher', 'HUMSS'),
        ]),
    ],
    'senior-high/gas': [
        s('Leadership', [
            m('Dr. Rolando P. Esguerra', 'Senior High School Principal', 'Senior High School'),
            m('Mr. Elmer V. Bustamante', 'GAS Strand Coordinator', 'GAS'),
        ]),
        s('Faculty', [
            m('Ms. Joy A. Natividad', 'Economics Teacher', 'GAS'),
            m('Mr. Ryan P. Gatchalian', 'DRRR Teacher', 'GAS'),
        ]),
    ],
    'senior-high/tvl': [
        s('Leadership', [
            m('Dr. Rolando P. Esguerra', 'Senior High School Principal', 'Senior High School'),
            m('Mr. Alvin C. Macaraeg', 'TVL Track Coordinator', 'TVL'),
        ]),
        s('Faculty', [
            m('Mr. Dexter L. Samonte', 'ICT Trainer', 'TVL – ICT'),
            m('Ms. Cherry B. Lucero', 'Cookery Trainer', 'TVL – Home Economics'),
        ]),
        s('Staff', [m('Mr. Rodel F. Ancheta', 'Laboratory Custodian', 'TVL')]),
    ],

    // College
    'college/college-of-computer-science': [
        s('Leadership', [
            m('Dr. Ramon S. Villanueva', 'Dean', 'College of Computer Science'),
            m('Prof. Liza M. Dela Cruz', 'Program Chair', 'Computer Science'),
            m('Prof. Mark Anthony R. Bautista', 'Program Chair', 'Information Technology'),
        ]),
        s('Faculty', [
            m('Engr. Joanna P. Reyes', 'Assistant Professor', 'Computer Science'),
            m('Mr. Kevin T. Santos', 'Instructor', 'Information Technology'),
            m('Ms. Patricia A. Gomez', 'Instructor', 'Information Systems'),
            m('Dr. Arnel C. Mendoza', 'Associate Professor', 'Information Technology'),
        ]),
        s('Staff', [
            m('Ms. Grace L. Torres', 'College Secretary', 'Office of the Dean'),
            m('Mr. Jerome D. Aquino', 'Laboratory Technician', 'Computer Laboratories'),
        ]),
    ],
    'college/college-of-business-and-accountancy': [
        s('Leadership', [
            m('Dr. Maria Elena V. Castillo, CPA', 'Dean', 'College of Business & Accountancy'),
            m('Prof. Roberto F. Lim, CPA', 'Program Chair', 'Accountancy'),
            m('Prof. Angela N. Ramos', 'Program Chair', 'Business Administration'),
        ]),
        s('Faculty', [
            m('Ms. Christine J. Navarro, CPA', 'Assistant Professor', 'Accountancy'),
            m('Mr. Paolo G. Fernandez', 'Instructor', 'Business Administration'),
            m('Atty. Daniel R. Cruz', 'Lecturer', 'Business Law'),
        ]),
        s('Staff', [m('Ms. Rowena B. Pascual', 'College Secretary', 'Office of the Dean')]),
    ],
    'college/college-of-arts-and-sciences': [
        s('Leadership', [
            m('Dr. Teresa P. Salvador', 'Dean', 'College of Arts & Sciences'),
            m('Dr. Miguel A. Ocampo', 'Program Chair', 'Psychology'),
        ]),
        s('Faculty', [
            m('Prof. Andrea C. Velasco', 'Associate Professor', 'Communication'),
            m('Mr. Joshua E. Tan', 'Instructor', 'Psychology'),
            m('Dr. Rosario M. Dizon', 'Professor', 'General Education'),
        ]),
        s('Staff', [m('Ms. Hannah S. Morales', 'College Secretary', 'Office of the Dean')]),
    ],
    'college/college-of-education': [
        s('Leadership', [
            m('Dr. Lourdes G. Aguilar', 'Dean', 'College of Education'),
            m('Prof. Victor H. Manalo', 'Program Chair', 'Secondary Education'),
            m('Prof. Cecilia R. Garcia', 'Program Chair', 'Elementary Education'),
        ]),
        s('Faculty', [
            m('Ms. Kristine O. Valdez', 'Assistant Professor', 'English Education'),
            m('Mr. Ronaldo B. Javier', 'Instructor', 'Educational Technology'),
        ]),
        s('Staff', [m('Ms. Diana F. Soriano', 'Practice Teaching Coordinator', 'Office of the Dean')]),
    ],
    'college/college-of-engineering': [
        s('Leadership', [
            m('Engr. Dr. Fernando L. Rivera', 'Dean', 'College of Engineering'),
            m('Engr. Marites C. Domingo', 'Program Chair', 'Civil Engineering'),
            m('Engr. Allan J. Medina', 'Program Chair', 'Electrical Engineering'),
        ]),
        s('Faculty', [
            m('Engr. Bianca R. Cortez', 'Assistant Professor', 'Civil Engineering'),
            m('Engr. Samuel P. Robles', 'Instructor', 'Electrical Engineering'),
        ]),
        s('Staff', [m('Mr. Edwin T. Flores', 'Laboratory Technician', 'Materials Testing Laboratory')]),
    ],

    // TESDA
    'tesda/computer-systems-servicing': [
        s('Leadership', [
            m('Mr. Leonardo A. Briones', 'TESDA Programs Director', 'Technical-Vocational Education'),
            m('Mr. Joel R. Dimaculangan', 'Lead Trainer', 'Computer Systems Servicing'),
        ]),
        s('Trainers & Assessors', [
            m('Ms. Abigail S. Ferrer', 'Trainer', 'Computer Systems Servicing'),
            m('Mr. Ronnie T. Velez', 'Accredited Assessor', 'Computer Systems Servicing'),
        ]),
    ],
    'tesda/cookery': [
        s('Leadership', [
            m('Mr. Leonardo A. Briones', 'TESDA Programs Director', 'Technical-Vocational Education'),
            m('Chef Marlon D. Agustin', 'Lead Trainer', 'Cookery'),
        ]),
        s('Trainers & Assessors', [
            m('Ms. Lea C. Manzano', 'Trainer', 'Cookery'),
            m('Ms. Bernadette P. Ong', 'Accredited Assessor', 'Cookery'),
        ]),
    ],
    'tesda/bread-and-pastry-production': [
        s('Leadership', [
            m('Mr. Leonardo A. Briones', 'TESDA Programs Director', 'Technical-Vocational Education'),
            m('Ms. Sarah J. Villareal', 'Lead Trainer', 'Bread & Pastry Production'),
        ]),
        s('Trainers & Assessors', [m('Ms. Gina R. Padilla', 'Trainer', 'Bread & Pastry Production')]),
    ],
    'tesda/electrical-installation-and-maintenance': [
        s('Leadership', [
            m('Mr. Leonardo A. Briones', 'TESDA Programs Director', 'Technical-Vocational Education'),
            m('Engr. Rogelio M. Tamayo', 'Lead Trainer', 'Electrical Installation & Maintenance'),
        ]),
        s('Trainers & Assessors', [
            m('Mr. Eduardo C. Basa', 'Trainer', 'Electrical Installation & Maintenance'),
            m('Mr. Wilfredo S. Ramos', 'Accredited Assessor', 'Electrical Installation & Maintenance'),
        ]),
    ],
}
