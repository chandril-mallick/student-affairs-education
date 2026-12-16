export type Course = {
  id: string; title: string; klass: string;
  category: "Secondary" | "Class XI" | "Class XII" | "Competitive" | "Board";
  tags: string[]; description: string; outcomes: string[]; syllabus: string[];
  level: string; accent: string; fee: number;
};
const c = (id:string,title:string,klass:string,category:Course["category"],tags:string[],description:string,outcomes:string[],syllabus:string[],level:string,accent:string,fee:number):Course =>
  ({id,title,klass,category,tags,description,outcomes,syllabus,level,accent,fee});

export const courses: Course[] = [
  c("class-9-foundation","Class 9 Foundation — ICSE & CBSE","Class 9","Secondary",["Secondary","Board"],
    "A strong Class 9 base in Mathematics, Science and English for ICSE and CBSE — concepts taught clearly, regular assessments and doubt-clearing before board year.",
    ["Strong concepts from day one","Regular chapter assessments","Personal attention in small batches"],
    ["Mathematics","Physics · Chemistry · Biology","English Language & Literature","Chapter Tests & Doubt Sessions","Study Material & Revision"],
    "Secondary · Class 9 · ICSE · CBSE","#14337F",1000),
  c("class-10-board","Class 10 Board Preparation — ICSE & CBSE","Class 10","Secondary",["Secondary","Board"],
    "Class 10 board year with a system: chapter-wise teaching, previous-year questions, mock tests and answer-writing practice for ICSE and CBSE.",
    ["Board-pattern answer writing","Mock tests & revision plan","Doubt-clearing sessions"],
    ["Mathematics","Science — Physics · Chemistry · Biology","English","Previous-Year Questions","Mock Tests & Revision"],
    "Secondary · Class 10 · ICSE · CBSE","#C9A227",1000),
  c("class-11","Class 11 — ISC & CBSE","Class 11","Class XI",["Class XI","Board"],
    "The Class 11 jump, made manageable: Physics, Chemistry, Biology and Mathematics concepts built step by step for ISC and CBSE, with regular assessments.",
    ["Concept clarity from day one","Numerical & problem practice","Weekly doubt-solving"],
    ["Physics","Chemistry","Biology","Mathematics","Chapter Tests & Study Material"],
    "Intermediate · Class XI · ISC · CBSE","#0D9488",1200),
  c("class-12-board","Class 12 Board Preparation — ISC & CBSE","Class 12","Class XII",["Class XII","Board"],
    "Board year handled chapter by chapter: previous-year questions, model tests, revision cycles and board-pattern answers for ISC and CBSE.",
    ["Board-pattern answers","Previous-year question practice","Revision and mock tests"],
    ["Physics","Chemistry","Biology","Mathematics","PYQs · Mock Tests · Revision"],
    "Advanced · Class XII · ISC · CBSE","#14337F",1200),
  c("neet","NEET Preparation","Classes 11–12 + Dropper","Competitive",["Competitive","Class XI","Class XII"],
    "NEET-focused Physics, Chemistry and Biology with NCERT-based concepts, MCQ practice, regular mock tests and personal doubt-clearing.",
    ["NCERT concept mastery","MCQ speed & accuracy","Mock-test analysis"],
    ["Biology — NCERT Line by Line","Physics Numericals","Chemistry — Physical · Organic · Inorganic","MCQ Practice Sets","Mock Tests"],
    "Competitive · NEET","#0D9488",1500),
  c("jee","JEE Preparation","Classes 11–12 + Dropper","Competitive",["Competitive","Class XI","Class XII"],
    "JEE Physics, Chemistry and Mathematics with concept-first teaching, problem-solving practice, regular assessments and mock tests.",
    ["Problem-solving speed","Concept clarity","Mock-test practice"],
    ["Physics","Chemistry","Mathematics","Problem Practice Sets","Mock Tests & Analysis"],
    "Competitive · JEE Main & Advanced","#14337F",1500),
  c("clat-cuet","CLAT & CUET Preparation","Classes 11–12","Competitive",["Competitive","Class XI","Class XII"],
    "CLAT and CUET preparation with reasoning, English, general knowledge and subject support — practice tests and personal guidance.",
    ["Reasoning & English practice","GK / Current affairs support","Mock-test practice"],
    ["Legal & Logical Reasoning","English Comprehension","General Knowledge","Quantitative Techniques","Mock Tests"],
    "Competitive · CLAT · CUET","#C9A227",1000),
  c("nda","NDA Preparation","Classes 11–12","Competitive",["Competitive","Class XI","Class XII"],
    "NDA Mathematics and General Ability preparation with concept classes, practice sets and regular assessments.",
    ["Maths & GAT practice","Concept clarity","Test practice"],
    ["Mathematics","General Ability Test","English","General Science & GK","Practice Tests"],
    "Competitive · NDA","#14337F",1000),
  c("nata","NATA Preparation","Classes 11–12","Competitive",["Competitive","Class XI","Class XII"],
    "NATA preparation covering Mathematics, aptitude and drawing practice with guidance for architecture entrance.",
    ["Aptitude practice","Mathematics support","Drawing guidance"],
    ["Mathematics","Aptitude & Reasoning","Drawing Practice","Mock Tests"],
    "Competitive · NATA","#0D9488",1000),
  c("board-preparation","Board Examination Preparation — ICSE, ISC & CBSE","Classes 9–12","Board",["Board","Secondary","Class XI","Class XII"],
    "The final lap for ICSE, ISC and CBSE boards: answer-writing practice, previous-year questions, model tests and a personal revision plan.",
    ["Board-pattern answer writing","Model test practice","Personal revision plan"],
    ["Answer Writing Practice","Previous-Year Questions","Model Tests","Revision Planning","Doubt-Clearing Sessions"],
    "Board students · Classes 9–12","#C9A227",1200),
];

export const filters = ["All Courses","Secondary","Class XI","Class XII","Competitive","Board Preparation"] as const;

export const faqs = [
  { q:"Which classes do you teach?", a:"Classes 9–12 for ICSE, ISC and CBSE boards, plus competitive preparation for NEET, JEE, CLAT, CUET, NDA and NATA." },
  { q:"Which boards do you cover?", a:"ICSE, ISC and CBSE. Teaching follows your school board's syllabus and examination pattern." },
  { q:"Which competitive exams do you prepare for?", a:"NEET, JEE, CLAT, CUET, NDA and NATA, with small batches, regular assessments, study materials and mock tests." },
  { q:"What are the centre timings?", a:"Monday to Saturday, 7:30 AM–9:30 PM; Sunday closed. Exact batch timings for your class are confirmed on enquiry — call or WhatsApp 062902 68157." },
  { q:"What is the course fee?", a:"Indicative fees shown on this website are preview figures for the demo checkout. The final fee is confirmed personally by the centre before admission." },
  { q:"How can I enrol?", a:"Tap Enroll Now on your course to preview the demo checkout (no real charge and nothing is stored). Final admission and fee are confirmed by the centre; you can also enquire on WhatsApp at 062902 68157." },
  { q:"Where is the centre located?", a:"Aditi Apartment, Swimming Pool Madhyamgram, near Basunagar, Basunagar, Madhyamgram, Kolkata, West Bengal 700129." },
  { q:"Are online classes available?", a:"Online classes are listed on the centre's Google profile. Confirm availability for your batch on enquiry." },
  { q:"How is Student Affairs Education rated?", a:"Student Affairs Education is rated 5.0 on Google with 119 reviews. Students praise supportive teachers, doubt-clearing, study materials and personal attention." },
];

export const gallery = [
  { src:"/images/real-classroom.jpg?v=20261216-real", label:"Real classroom at Student Affairs", category:"Students" },
  { src:"/images/real-signboard.jpg?v=20261216-real", label:"Student Affairs Education, Basunagar", category:"Events" },
  { src:"/images/real-certificates.jpg?v=20261216-real", label:"Certificates & achievements wall", category:"Achievements" },
  { src:"/images/real-interior.jpg?v=20261216-real", label:"Inside the centre", category:"Students" },
  { src:"/images/gallery-board-revision.jpg", label:"Board revision & mock tests", category:"Events" },
];

// Result 2025 achievers from the centre's own results poster (shared
// 16 Dec 2026). Each photo cropped individually from the poster circles;
// names/marks exactly as printed. Competitive row repeats five students
// with their entrance achievement, plus Soumi Dutta.
export type Achiever = { name: string; marks: string; photo: string; tag?: string };
const a = (name: string, marks: string, slug: string, tag?: string): Achiever =>
  ({ name, marks, photo: `/images/achievers/${slug}.jpg?v=20261216-result`, tag });

// NEET (UG) 2026 topper from the centre's congratulations poster
// (shared 16 Dec 2026): Priyodeep Saha, All India Rank 3057,
// 633/720, percentile 99.8425917, General category.
export const neetTopper = {
  name: "Priyodeep Saha",
  exam: "NEET (UG) 2026",
  rank: "3057",
  marks: "633/720",
  percentile: "99.8425917",
  category: "General",
  photo: "/images/achievers/priyodeep-saha-portrait.jpg?v=20261216-topper",
};

export const achieverRows: { title: string; items: Achiever[] }[] = [
  { title: "Result 2025 · Class 10", items: [
    a("Tanjit Chakladaar", "94.40%", "tanjit-chakladaar"),
    a("Arrnim Bhattacharya", "90.20%", "arrnim-bhattacharya"),
    a("Shruti Biswas", "90.20%", "shruti-biswas"),
    a("Akcchit Shaw", "89.8%", "akcchit-shaw"),
    a("Sondipan RC", "88.6%", "sondipan-rc"),
    a("Debomita Routh", "86.40%", "debomita-routh"),
    a("Abhiraaj Sinharoy", "86.00%", "abhiraaj-sinharoy"),
    a("Deepjyoti Paul", "81.80%", "deepjyoti-paul"),
    a("Rudrakshi Mondal", "81.80%", "rudrakshi-mondal"),
    a("Abhik Malakar", "80.00%", "abhik-malakar"),
  ]},
  { title: "Result 2025 · Class 12", items: [
    a("Soumalya Khasnobish", "92.25%", "soumalya-khasnobish"),
    a("Sohini Rudra", "91.5%", "sohini-rudra"),
    a("Ramita Mondal", "90.5%", "ramita-mondal"),
    a("Ayantika Saha", "90%", "ayantika-saha"),
    a("Sayani Halder", "88.5%", "sayani-halder"),
    a("Deepan Mukherjee", "86%", "deepan-mukherjee"),
    a("Sayan Paul", "82.50%", "sayan-paul"),
    a("Saswati Dutta", "76.6%", "saswati-dutta"),
    a("Jibangsa Goswami", "76%", "jibangsa-goswami"),
  ]},
  { title: "Result 2025 · Competitive", items: [
    a("Priyodeep Saha", "AIR 3057", "priyodeep-saha", "NEET (UG) · 2026"),
    a("Sayani Halder", "JEE + CUET Rank Holder", "sayani-halder"),
    a("Soumi Dutta", "CLAT–LLB", "soumi-dutta"),
    a("Soumalya Khasnobish", "JEE Rank Holder · Biotech", "soumalya-khasnobish"),
    a("Sayan Paul", "WBJEE 2025 · CSE", "sayan-paul"),
    a("Ramita Mondal", "CUET 2025", "ramita-mondal"),
    a("Ayantika Saha", "CUCET 2025", "ayantika-saha"),
  ]},
];

// Real named reviews from the Google Business Profile (5.0, 119 reviews),
// collected 16 Dec 2026. Short excerpts; verify full reviews on Google Maps.
export const googleReviews = [
  { name:"Joker95", when:"a month ago", text:"Best coaching in Madhyamgram, New Barrackpore & Barasat region. Specially Saturday special classes by Tilotpal sir, Chinmay sir… I got admission in Haldia (CSE). Best NEET–JEE institute." },
  { name:"Bina Aich", when:"2 months ago", text:"The faculties are very helpful and the owner is genuinely brother-like for students. Recommended for Boards, JEE, NEET and other competitive exams." },
  { name:"Ananya Sarkar", when:"6 months ago", text:"A homely environment — the teachers gave guidance and renewed hope when I felt discouraged." },
  { name:"Adarsh Kumar", when:"2 months ago", text:"Wonderful institute for Class 11/12… well structured coaching centre for NEET, JEE… Teachers are friendly & well behaved." },
  { name:"BOBY GUPTA", when:"9 months ago", text:"Teachers are supportive and knowledgeable, and explain topics simply and clearly." },
  { name:"Sousaha.123", when:"4 months ago", text:"Helpful guidance and a positive environment — doubts are cleared smoothly." },
  { name:"Kuheli Debnath", when:"11 months ago", text:"More than just a place for tuition; it feels like a second home." },
] as const;
