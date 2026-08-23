/* =========================================================
   TUITION LISTINGS — এখানে প্রতিদিন নতুন টিউশন যোগ/মুছুন করুন
   ---------------------------------------------------------
   প্রতিটি টিউশন একটি অবজেক্ট { }। নতুন টিউশন যোগ করতে নিচের
   মতো কপি করে তালিকার উপরে বসিয়ে দিন এবং তথ্য বদলে দিন।
   status এর মান হতে পারে: "new" (নতুন), "urgent" (জরুরি), "filled" (পূর্ণ হয়েছে)
   ========================================================= */

const TUITIONS = [
  {
    id: "RTN-118",
    status: "urgent",
    studentClass: "SSC (দশম শ্রেণি)",
    subjects: "পদার্থবিজ্ঞান, রসায়ন, উচ্চতর গণিত",
    area: "উপশহর, রাজশাহী",
    daysPerWeek: 4,
    duration: "১.৫ ঘণ্টা",
    preferredTutor: "RUET",
    gender: "যেকোনো",
    salary: "৬,০০০ – ৭,০০০ টাকা",
    postedDate: "2026-08-22",
    notes: "বোর্ড পরীক্ষা সামনে, দ্রুত টিউটর প্রয়োজন।"
  },
  {
    id: "RTN-117",
    status: "new",
    studentClass: "৮ম শ্রেণি",
    subjects: "ইংরেজি, সাধারণ গণিত",
    area: "সাহেববাজার, রাজশাহী",
    daysPerWeek: 3,
    duration: "১ ঘণ্টা",
    preferredTutor: "RU",
    gender: "নারী শিক্ষক অগ্রাধিকার",
    salary: "৩,৫০০ – ৪,৫০০ টাকা",
    postedDate: "2026-08-21",
    notes: "মেয়ে শিক্ষার্থী, বাসায় এসে পড়াতে হবে।"
  },
  {
    id: "RTN-116",
    status: "new",
    studentClass: "HSC ১ম বর্ষ (বিজ্ঞান)",
    subjects: "জীববিজ্ঞান, রসায়ন",
    area: "কাজলা, রাজশাহী",
    daysPerWeek: 3,
    duration: "২ ঘণ্টা",
    preferredTutor: "RMC",
    gender: "যেকোনো",
    salary: "৭,০০০ – ৮,৫০০ টাকা",
    postedDate: "2026-08-21",
    notes: "মেডিকেল ভর্তি প্রস্তুতির লক্ষ্যে পড়াতে হবে।"
  },
  {
    id: "RTN-115",
    status: "new",
    studentClass: "৫ম শ্রেণি (ইংরেজি ভার্সন)",
    subjects: "সকল বিষয় (Full Subject)",
    area: "বিনোদপুর, রাজশাহী",
    daysPerWeek: 5,
    duration: "১.৫ ঘণ্টা",
    preferredTutor: "RU",
    gender: "যেকোনো",
    salary: "৪,০০০ – ৫,০০০ টাকা",
    postedDate: "2026-08-20",
    notes: ""
  },
  {
    id: "RTN-114",
    status: "filled",
    studentClass: "৯ম শ্রেণি",
    subjects: "গণিত, বিজ্ঞান",
    area: "লক্ষ্মীপুর, রাজশাহী",
    daysPerWeek: 4,
    duration: "১.৫ ঘণ্টা",
    preferredTutor: "RUET",
    gender: "পুরুষ শিক্ষক অগ্রাধিকার",
    salary: "৫,০০০ – ৬,০০০ টাকা",
    postedDate: "2026-08-18",
    notes: "টিউটর নিশ্চিত করা হয়েছে।"
  },
  {
    id: "RTN-113",
    status: "new",
    studentClass: "HSC ২য় বর্ষ (ব্যবসায় শিক্ষা)",
    subjects: "হিসাববিজ্ঞান, ফিন্যান্স",
    area: "রাণীবাজার, রাজশাহী",
    daysPerWeek: 2,
    duration: "১.৫ ঘণ্টা",
    preferredTutor: "RU",
    gender: "যেকোনো",
    salary: "৫,০০০ টাকা",
    postedDate: "2026-08-17",
    notes: ""
  },
  {
    id: "RTN-112",
    status: "new",
    studentClass: "৬ষ্ঠ শ্রেণি",
    subjects: "গণিত, ইংরেজি",
    area: "শালবাগান, রাজশাহী",
    daysPerWeek: 3,
    duration: "১ ঘণ্টা",
    preferredTutor: "যেকোনো প্রতিষ্ঠান",
    gender: "যেকোনো",
    salary: "৩,০০০ – ৩,৫০০ টাকা",
    postedDate: "2026-08-16",
    notes: "নতুন শিক্ষার্থী, বেসিক ক্লিয়ার করাতে হবে।"
  },
  {
    id: "RTN-111",
    status: "new",
    studentClass: "SSC (নবম শ্রেণি)",
    subjects: "উচ্চতর গণিত, পদার্থবিজ্ঞান",
    area: "মেহেরচণ্ডী, রাজশাহী",
    daysPerWeek: 4,
    duration: "১.৫ ঘণ্টা",
    preferredTutor: "RUET",
    gender: "যেকোনো",
    salary: "৫,৫০০ – ৬,৫০০ টাকা",
    postedDate: "2026-08-15",
    notes: ""
  },
  {
    id: "RTN-110",
    status: "filled",
    studentClass: "প্লে-২য় শ্রেণি",
    subjects: "সকল বিষয় (হাতেখড়ি)",
    area: "ভদ্রা, রাজশাহী",
    daysPerWeek: 5,
    duration: "১ ঘণ্টা",
    preferredTutor: "RU",
    gender: "নারী শিক্ষক অগ্রাধিকার",
    salary: "৩,০০০ টাকা",
    postedDate: "2026-08-12",
    notes: "টিউটর নিশ্চিত করা হয়েছে।"
  }
];
