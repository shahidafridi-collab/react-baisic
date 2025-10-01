// src/data/resultsData.js
import { RRBResults } from './RRBResults';
import { SscResults } from './SscResults';

export const resultsData = [

  // Merge ALL Results from Results.js
  ...SscResults,
  ...RRBResults,

  {
    id: 'upsc-cse-2025-result',
    examName: 'UPSC ESIC Nursing Officer Final Result 2025',
    department: 'Employees State Insurance Corporation (ESIC)',
    organization: 'Union Public Service Commission (UPSC)',
    resultDate: '16 July 2025',
    year: '2024',

    resultDetails: "The Union Public Service Commission has announced the final result of ESIC Nursing Officer Examination 2025. A total of 1,893 candidates have been recommended for appointment to various ESIC healthcare facilities. The result is based on the performance in Written Examination and Interview.",
    downloadLink: 'https://upsc.gov.in/sites/default/files/RT-WR-1930-NursingOfcr-ESIC-engl-120824.pdf',
    officialWebsite: 'https://upsc.gov.in',
    category: 'Government',
    status: 'Published',
    totalPosts: '1930',

    importantDates: {
      notificationDate: '07 March 2024',
      applicationStart: '07 March 2024',
      lastDateApply: '27 March 2024',
      examDate: ' 07 July 2024',
      resultDate: '16 July 2025'
    },
    Salary: [
      {
        postName: "UPSC UPSC ESIC Nursing Officer Salary 2025",
        level: "7",
        initialPay: "	₹44,900/ month"
      }


    ],
  },

  {
    id: 'ssc-HPR-2024-result',
    examName: 'UPSSSC Homoeopathic Pharmacist Result 2025',
    department: 'Various Central Government Departments',
    organization: 'Uttar Pradesh Subordinate Service Selection Commission (UPSSSC).',
    year: '2025',
    resultDate: '02 September 2025',
    resultDetails: 'UPSSSC has declared the Homoeopathic Pharmacist Result 2025 on 02 September 2025 for the exam held on 02 February 2025 for 397 posts. Candidates can download their scorecards using Roll/Application Number and Date of Birth from the official website.',

    downloadLink: 'https://upsssc.gov.in/Online_App/Results.aspx?ID=131&Result_Type=M&Exam_Code=5&Advt_Code=546&Dept_Code=514&Post_Code=1&OnlyIntview=No',
    officialWebsite: 'https://upsssc.gov.in/',
    category: 'Government',
    status: 'Published',
    totalPosts: '397',

    importantDates: {
      notificationDate: '  20 June 2024',
      applicationStart: '20 June 2024',
      lastDateApply: '19 July 2024',
      ExamCityDate: '23 January 2025',
      AdmitCardDate: '30 January 2025',
      ExamDate: '02 February 2025',
      ResultDate: '02 September 2025',


    },

    Salary: [
      {
        postName: "UPSSSC Homoeopathic Pharmacist ",
        level: "5",
        initialPay: "	₹29,200/- Per Month"
      }

    ],
    cutoff: [

      { category: "General (UR)", range: "09.25" },
      { category: "OBC", range: "09.25" },
      { category: "SC", range: "09.25" },
      { category: "ST", range: "09.25" },
      { category: "EWS", range: "09.25" }
    ]
  },
  {
    id: 'UPSSSC-PET-2024-result',
    examName: 'UPSSSC PET Result 2024',
    department: 'Various Central Government Departments',
    organization: 'Uttar Pradesh Subordinate Service Selection Commission (UPSSSC).',
    year: '2024',
    resultDate: '29 January 2024',
    resultDetails: 'UPSSSC conducted the PET Exam 2024 on 28 & 29 October 2024 for various posts, with applications accepted from 1–30 August 2024. The UPSSSC PET Result and Score Card 2024 was declared on 29 January 2024, available on the official website.',

    downloadLink: 'https://upsssc.gov.in/Online_App/Results.aspx?ID=131&Result_Type=M&Exam_Code=5&Advt_Code=546&Dept_Code=514&Post_Code=1&OnlyIntview=No',
    officialWebsite: 'https://upsssc.gov.in/',
    category: 'Government',
    status: 'Published',
    totalPosts: '397',

    importantDates: {
      notificationDate: '1 August 2024',
      applicationStart: '1 August 2024',
      lastDateApply: '30 August 2024',

      AdmitCardDateReleased: '19 October 2024',
      ExamDate: '	28 October and 29 October 2023',
      ResultDate: '29 January 2024',


    },

    cutoff: [

      { category: "General (UR)", range: "	60 – 65 Marks(Expected )" },
      { category: "OBC", range: "59 – 62 Marks(Expected )" },
      { category: "SC", range: "52 – 60 Marks(Expected )" },
      { category: "ST", range: "48– 53 Marks(Expected )" },
      { category: "EWS", range: "56 – 60 Marks(Expected )" }
    ]
  },

  {
    id: 'NBL-Clerk',
    examName: 'Nainital Bank Clerk Result',
    department: 'Nainital Bank Limited',
    organization: 'Nainital Bank Limited',
    year: '2025',
    resultDate: ' 01 February 2025',
    resultDetails: 'The Uttar Pradesh Subordinate Services Selection Commission (UPSSSC) held the PET 2024 examination on 28 and 29 October 2024 for multiple posts. The online application process was open from 1 August to 30 August 2024. The UPSSSC PET 2024 Result and Scorecard was released on 29 January 2025 and can be accessed through the commission’s official website.',

    downloadLink: 'https://www.nainitalbank.co.in/english/a9sXKh9VQMMm.aspx',
    officialWebsite: 'https://www.nainitalbank.co.in/english/home.aspx',
    category: 'Government',
    status: 'Published',
    totalPosts: '25',

    importantDates: {
      applicationStart: '04 December 2024',
      lastDateApply: '22 December 2024',

      AdmitCardDateReleased: ' 04 January 2025',
      ExamDate: '12 January 2025',
      ResultDate: '01 February 2025',


    },


    salaryDetails: [

      { allowance: "Pay Scale", amount: "₹24,050 to ₹64,480/-" }
    ],

    Salary: [
      {
        postName: "Nainital Bank Clerk",
        level: "",
        initialPay: "24,050"
      },
    ],

  },

  {
    id: 'RCet-2025',
    examName: 'Rajasthan CET 12th Level Result 2025 OUT, Score Card Download',
    // department: 'Various Central Government Departments',
    organization: 'Rajasthan Staff Selection Board',
    year: '2025',
    resultDate: '17 February 2025',
    resultDetails: 'The Rajasthan Subordinate and Ministerial Services Selection Board (RSMSSB) successfully conducted the Common Eligibility Test (CET) for 12th Level posts from 22 to 24 October 2024. The online application process for this exam was held between 2 September and 1 October 2024. The Rajasthan CET 12th Level Result 2025 is expected to be released in February 2025 on the official website. Candidates who appeared in the exam can check and download their scorecard and cut-off marks by entering their Application Number and Date of Birth on the portal. A direct link to access the result will also be made available for easy download',

    downloadLink: 'https://rssb.rajasthan.gov.in/storage/result_item/1739794897.pdf',
    officialWebsite: 'https://recruitment.rajasthan.gov.in/',
    category: 'Government',
    status: 'Published',
    totalPosts: '***',

    importantDates: {
      applicationStart: '02 September 2024',
      lastDateApply: '01 October 2024',

      AdmitCardDateReleased: '14 October 2024',
      ExamDate: '	22, 23 and 24 October 2024',
      ResultDate: '17 February 2025',


    },

    cutoff: [

      { category: "General (UR)", range: "	190 - 198 Marks(Expected )" },
      { category: "EWS", range: "178 - 185 Marks(Expected )" },
      { category: "OBC", range: "180 - 185 Marks(Expected )" },
      { category: "SC", range: "165 - 172 Marks(Expected )" },
      { category: "ST", range: "153 - 160 Marks(Expected )" }

    ]
  },

  {
    id: 'bsedc-2025-result',
    examName: 'BELTRON DEO Result 2025 Declared: Check Cut-Off Marks & Download Scorecard at bsedc.bihar.gov.in',
    department: 'BSEDC',
    // organization: '',
    year: '2025',
    resultDate: '02 September 2025',
    resultDetails: 'The BELTRON DEO Recruitment 2025 offers vacancies for Data Entry Operator posts under the Bihar State Electronics Development Corporation Limited (BSEDC). Candidates with computer proficiency, good typing speed, and at least a 12th pass/graduate qualification are eligible to apply. Selected candidates will handle data entry, digital records, and office support tasks while receiving a fixed salary as per government norms.',

    downloadLink: 'https://cdn3.digialm.com/EForms/configuredHtml/1631/84962/login.html',
    officialWebsite: 'https://www.bsedc.bihar.gov.in/en/',
    category: 'Government',
    status: 'Published',
    totalPosts: 'NA',

    importantDates: {
      notificationDate: ' February 2024 ',
      applicationStart: '20 February 2024',
      lastDateApply: '15 March 2024',
      // ExamCityDate: '23 January 2025',
      AdmitCardDate: 'September 2024',
      ExamDate: '14 September 2024',
      ResultDate: '17 April 2025 (Tentative)'

    },

    Salary: [
      {
        postName: " GD Constable in CAPFs",
        // level: "5",
        initialPay: "25,500 to 81,100"
      }

    ],
    cutoff: [

      { category: "General (UR)", range: "70 to 75" },
      { category: "EWS", range: "65 - 70" },
      { category: "OBC", range: "65 - 70" },
      { category: "SC", range: "55 - 60" },
      { category: "ST", range: "50 - 56" }

    ]
  },

  {
    id: 'rvnul-2025',
    examName: 'RVUNL JE Result 2025 Declared – Check and Download Scorecard Here',
    department: '',
    organization: '',
    year: '2025',
    resultDate: '',
    resultDetails: '',

    downloadLink: '',
    officialWebsite: '',
    category: 'Government',
    status: 'Published',
    totalPosts: '',

    importantDates: {
      notificationDate: '',
      applicationStart: '',
      lastDateApply: '',
      ExamCityDate: '',
      AdmitCardDate: '',
      ExamDate: '',
      ResultDate: '',
    },

    Salary: [
      {
        postName: "",
        level: "",
        initialPay: ""
      }

    ],
    vacancy: [
      { postName: "RVUNL Junior Engineer Vacancy 2025", total: "228", eligibility: "Bachelor’s Degree in Engineering (Electrical/Mechanical/Civil/IT/Other relevant branch) from a recognized university." },
      { postName: "RVUNL Junior Engineer Vacancy 2025", total: "XXXX", eligibility: "Same as above" },
      { postName: "RVUNL Junior Engineer Vacancy 2025", total: "XXXX", eligibility: "Same as above" },
      { postName: "RVUNL Junior Engineer Vacancy 2025", total: "XXXX", eligibility: "Same as above" },
      { postName: "RVUNL Junior Engineer Vacancy 2025", total: "XXXX", eligibility: "Same as above" },
      { postName: "Total", total: "XXXX", eligibility: "Refer official notification for complete details." }
    ],
    // vacancy: [
    //   { postName: "RVUNL Junior Engineer Vacancy 2025", category: "Gen", total: "XXXX", eligibility: "Bachelor’s Degree in Engineering (Electrical/Mechanical/Civil/IT/Other relevant branch) from a recognized university." },
    //   { postName: "RVUNL Junior Engineer Vacancy 2025", category: "EWS", total: "XXXX", eligibility: "Same as above" },
    //   { postName: "RVUNL Junior Engineer Vacancy 2025", category: "OBC", total: "XXXX", eligibility: "Same as above" },
    //   { postName: "RVUNL Junior Engineer Vacancy 2025", category: "SC", total: "XXXX", eligibility: "Same as above" },
    //   { postName: "RVUNL Junior Engineer Vacancy 2025", category: "ST", total: "XXXX", eligibility: "Same as above" },
    //   { postName: "Total", category: "-", total: "XXXX", eligibility: "Refer official notification for complete details." }
    // ],


    cutoff: [

      { category: "General (UR)", range: "09.25" },
      { category: "OBC", range: "09.25" },
      { category: "SC", range: "09.25" },
      { category: "ST", range: "09.25" },
      { category: "EWS", range: "09.25" }
    ]
  },


];

export default resultsData;
