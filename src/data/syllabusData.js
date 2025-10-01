// src/data/syllabusData.js

export const syllabusData = [
  {
    id: 'ssc-cgl-2025',
    examName: 'SSC CGL 2025 Syllabus',
    department: 'Various Central Government Departments',
    organization: 'Staff Selection Commission (SSC)',
    year: '2025',
    examType: 'SSC',
    syllabusOverview: 'The SSC CGL syllabus covers four main sections: General Intelligence & Reasoning, General Awareness, Quantitative Aptitude, and English Comprehension. The exam is conducted in multiple tiers with different syllabus for each tier.',
    subjects: [
      'General Intelligence & Reasoning',
      'General Awareness',
      'Quantitative Aptitude',
      'English Comprehension'
    ],
    examPattern: {
      totalQuestions: '100',
      totalMarks: '200',
      duration: '60 minutes',
      negativeMarking: '0.50 marks for each wrong answer',
      sections: [
        { name: 'General Intelligence & Reasoning', questions: '25', marks: '50' },
        { name: 'General Awareness', questions: '25', marks: '50' },
        { name: 'Quantitative Aptitude', questions: '25', marks: '50' },
        { name: 'English Comprehension', questions: '25', marks: '50' }
      ]
    },
    importantNotes: [
      'Tier-I is qualifying in nature and marks are not counted for final merit',
      'Candidates must qualify in all four sections individually',
      'There is negative marking of 0.50 marks for each wrong answer',
      'Use of calculator is not permitted in any tier'
    ],
    downloadLink: 'https://ssc.nic.in/syllabus/cgl-2025.pdf',
    officialWebsite: 'https://ssc.nic.in',
    category: 'Government',
    lastUpdated: '15 Jan 2025'
  },
  {
    id: 'upsc-cse-2025',
    examName: 'UPSC Civil Services 2025 Syllabus',
    department: 'Indian Administrative Service, Indian Police Service',
    organization: 'Union Public Service Commission (UPSC)',
    year: '2025',
    examType: 'UPSC',
    syllabusOverview: 'The UPSC Civil Services syllabus is comprehensive covering Preliminary examination (General Studies Paper I & II), Main examination (9 papers including Essay, General Studies, and Optional subjects), and Personality Test.',
    subjects: [
      'General Studies Paper I',
      'General Studies Paper II (CSAT)',
      'Essay',
      'General Studies Paper I (Main)',
      'General Studies Paper II (Main)',
      'General Studies Paper III (Main)',
      'General Studies Paper IV (Main)',
      'Optional Subject Paper I',
      'Optional Subject Paper II'
    ],
    examPattern: {
      totalQuestions: 'Prelims: 200, Mains: Descriptive',
      totalMarks: 'Prelims: 400, Mains: 1750',
      duration: 'Prelims: 2 hours each paper, Mains: 3 hours each paper',
      negativeMarking: 'Prelims: 1/3 mark for wrong answers, Mains: No negative marking',
      sections: [
        { name: 'Preliminary Examination', questions: '200', marks: '400' },
        { name: 'Main Examination', questions: 'Descriptive', marks: '1750' },
        { name: 'Personality Test', questions: 'Interview', marks: '275' }
      ]
    },
    importantNotes: [
      'CSAT (Paper II) is qualifying in nature with minimum 33% required',
      'Optional subject choice is crucial for Main examination',
      'Current affairs knowledge is essential for all papers',
      'Answer writing practice is mandatory for Main examination'
    ],
    downloadLink: 'https://upsc.gov.in/syllabus/cse-2025.pdf',
    officialWebsite: 'https://upsc.gov.in',
    category: 'Government',
    lastUpdated: '10 Jan 2025'
  },
  {
    id: 'railway-ntpc-2025',
    examName: 'Railway NTPC 2025 Syllabus',
    department: 'Indian Railways',
    organization: 'Railway Recruitment Board (RRB)',
    year: '2025',
    examType: 'Railway',
    syllabusOverview: 'Railway NTPC syllabus includes Mathematics, General Intelligence & Reasoning, General Awareness, and General Science. The exam is conducted in multiple stages with Computer Based Tests.',
    subjects: [
      'Mathematics',
      'General Intelligence & Reasoning',
      'General Awareness',
      'General Science'
    ],
    examPattern: {
      totalQuestions: 'Stage I: 100, Stage II: 120',
      totalMarks: 'Stage I: 100, Stage II: 120',
      duration: 'Stage I: 90 minutes, Stage II: 90 minutes',
      negativeMarking: '1/3 mark deducted for wrong answers',
      sections: [
        { name: 'Mathematics', questions: '30', marks: '30' },
        { name: 'General Intelligence & Reasoning', questions: '30', marks: '30' },
        { name: 'General Awareness', questions: '40', marks: '40' }
      ]
    },
    importantNotes: [
      'Both stages are Computer Based Tests (CBT)',
      'Candidates must qualify both stages to proceed',
      'Railway-specific general awareness is important',
      'Time management is crucial due to negative marking'
    ],
    downloadLink: 'https://rrbcdg.gov.in/syllabus/ntpc-2025.pdf',
    officialWebsite: 'https://rrbcdg.gov.in',
    category: 'Government',
    lastUpdated: '08 Jan 2025'
  },
  {
    id: 'gate-2025',
    examName: 'GATE 2025 Syllabus',
    department: 'Engineering and Technology',
    organization: 'Indian Institute of Technology (IIT)',
    year: '2025',
    examType: 'Engineering',
    syllabusOverview: 'GATE syllabus varies by engineering discipline but includes Engineering Mathematics, General Aptitude, and core subject topics. The exam tests comprehensive understanding of undergraduate engineering concepts.',
    subjects: [
      'Engineering Mathematics',
      'General Aptitude',
      'Core Engineering Subjects (varies by paper)'
    ],
    examPattern: {
      totalQuestions: '65',
      totalMarks: '100',
      duration: '3 hours',
      negativeMarking: '1/3 mark for 1-mark questions, 2/3 mark for 2-mark questions',
      sections: [
        { name: 'Engineering Mathematics', questions: '13-15', marks: '15' },
        { name: 'General Aptitude', questions: '10', marks: '15' },
        { name: 'Core Subject', questions: '40-42', marks: '70' }
      ]
    },
    importantNotes: [
      'Virtual calculator will be provided during the exam',
      'Rough sheets will be provided at the examination center',
      'GATE score is valid for 3 years',
      'Different papers have different syllabus for core subjects'
    ],
    downloadLink: 'https://gate.iitr.ac.in/syllabus/2025.pdf',
    officialWebsite: 'https://gate.iitr.ac.in',
    category: 'Engineering',
    lastUpdated: '05 Jan 2025'
  },
  {
    id: 'neet-ug-2025',
    examName: 'NEET UG 2025 Syllabus',
    department: 'Medical and Dental Colleges',
    organization: 'National Testing Agency (NTA)',
    year: '2025',
    examType: 'Medical',
    syllabusOverview: 'NEET UG syllabus is based on NCERT curriculum for classes 11 and 12 covering Physics, Chemistry, and Biology (Botany & Zoology). The syllabus is designed to test fundamental concepts in medical sciences.',
    subjects: [
      'Physics',
      'Chemistry',
      'Biology (Botany)',
      'Biology (Zoology)'
    ],
    examPattern: {
      totalQuestions: '200 (180 to be attempted)',
      totalMarks: '720',
      duration: '3 hours 20 minutes',
      negativeMarking: '1 mark deducted for each incorrect answer',
      sections: [
        { name: 'Physics', questions: '50 (45 to attempt)', marks: '180' },
        { name: 'Chemistry', questions: '50 (45 to attempt)', marks: '180' },
        { name: 'Biology', questions: '100 (90 to attempt)', marks: '360' }
      ]
    },
    importantNotes: [
      'Syllabus is based on NCERT textbooks of Class 11 and 12',
      'Each section has internal choice - attempt any 45 out of 50 questions',
      'Biology section carries maximum weightage',
      'No use of calculator or any electronic device is permitted'
    ],
    downloadLink: 'https://neet.nta.nic.in/syllabus/2025.pdf',
    officialWebsite: 'https://neet.nta.nic.in',
    category: 'Medical',
    lastUpdated: '18 Dec 2024'
  },
  {
    id: 'ibps-po-2024',
    examName: 'IBPS PO 2024 Syllabus',
    department: 'Public Sector Banks',
    organization: 'Institute of Banking Personnel Selection (IBPS)',
    year: '2024',
    examType: 'Banking',
    syllabusOverview: 'IBPS PO syllabus covers English Language, Quantitative Aptitude, Reasoning Ability, General Awareness, and Computer Knowledge. The exam is conducted in three phases: Preliminary, Main, and Interview.',
    subjects: [
      'English Language',
      'Quantitative Aptitude',
      'Reasoning Ability',
      'General Awareness',
      'Computer Knowledge'
    ],
    examPattern: {
      totalQuestions: 'Prelims: 100, Mains: 155',
      totalMarks: 'Prelims: 100, Mains: 200',
      duration: 'Prelims: 1 hour, Mains: 3 hours',
      negativeMarking: '0.25 marks for each wrong answer',
      sections: [
        { name: 'English Language', questions: '30', marks: '30' },
        { name: 'Quantitative Aptitude', questions: '35', marks: '35' },
        { name: 'Reasoning Ability', questions: '35', marks: '35' }
      ]
    },
    importantNotes: [
      'Sectional timing is applicable in Main examination',
      'Computer knowledge is tested only in Main examination',
      'Current affairs of last 6 months are important',
      'Banking awareness is crucial for General Awareness section'
    ],
    downloadLink: 'https://ibps.in/syllabus/po-2024.pdf',
    officialWebsite: 'https://ibps.in',
    category: 'Banking',
    lastUpdated: '12 Jan 2025'
  }
];

export default syllabusData;
