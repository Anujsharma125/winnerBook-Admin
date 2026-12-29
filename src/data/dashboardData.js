import {
  BookOpen,
  ChartNoAxesColumnIncreasing,
  CircleHelp,
  ClipboardList,
  IndianRupee,
  PlayCircle,
  Plus,
  PlusCircle,
  Upload,
  Users
} from "lucide-react";
const DASHBOARD_STATS = [
  {
    id: "total-students",
    title: "Total Students",
    value: "12,540",
    growth: "+12.5%",
    icon: Users,
    tone: "blue"
  },
  {
    id: "total-courses",
    title: "Total Courses",
    value: "24",
    growth: "+4",
    icon: PlayCircle,
    tone: "green"
  },
  {
    id: "test-series",
    title: "Test Series",
    value: "56",
    growth: "+8",
    icon: ClipboardList,
    tone: "purple"
  },
  {
    id: "study-material",
    title: "Study Material",
    value: "180",
    growth: "+20",
    icon: BookOpen,
    tone: "blue"
  },
  {
    id: "total-revenue",
    title: "Total Revenue",
    value: "\u20B94,85,200",
    growth: "+18.4%",
    icon: IndianRupee,
    tone: "amber"
  }
];
const QUICK_ACTIONS = [
  {
    id: "create-course",
    title: "Create Course",
    icon: PlusCircle,
    tone: "blue"
  },
  {
    id: "add-test-series",
    title: "Add Test Series",
    icon: ClipboardList,
    tone: "purple"
  },
  {
    id: "upload-material",
    title: "Upload Material",
    icon: Upload,
    tone: "green"
  },
  {
    id: "add-question",
    title: "Add Question",
    icon: CircleHelp,
    tone: "lavender"
  },
  {
    id: "manage-students",
    title: "Manage Students",
    icon: Users,
    tone: "amber"
  },
  {
    id: "view-reports",
    title: "View Reports",
    icon: ChartNoAxesColumnIncreasing,
    tone: "blue"
  }
];
const RECENT_ACTIVITIES = [
  {
    id: "course-created",
    description: 'New course "SSC CGL Complete" created',
    time: "10 minutes ago",
    icon: Plus,
    tone: "green"
  },
  {
    id: "material-uploaded",
    description: 'Study material "Polity Notes (PDF)" uploaded',
    time: "25 minutes ago",
    icon: Upload,
    tone: "blue"
  },
  {
    id: "test-series-published",
    description: 'Test series "SSC CGL Mock Test 05" published',
    time: "1 hour ago",
    icon: ClipboardList,
    tone: "purple"
  },
  {
    id: "student-registered",
    description: 'New student "Rahul Verma" registered',
    time: "2 hours ago",
    icon: Users,
    tone: "blue"
  }
];
const TOP_TEST_SERIES = [
  {
    id: "ssc-cgl-mock",
    title: "SSC CGL Mock Test Series",
    thumbnailCode: "SSC",
    thumbnailTone: "blue",
    attempts: "8,420",
    avgScore: "72%",
    scoreTone: "green"
  },
  {
    id: "railway-ntpc",
    title: "Railway NTPC Test Series",
    thumbnailCode: "RRB",
    thumbnailTone: "amber",
    attempts: "5,210",
    avgScore: "68%",
    scoreTone: "green"
  },
  {
    id: "upsc-prelims",
    title: "UPSC Prelims Test Series",
    thumbnailCode: "UPSC",
    thumbnailTone: "navy",
    attempts: "2,980",
    avgScore: "61%",
    scoreTone: "amber"
  }
];
const ADMIN_COURSES = [
  {
    id: "course-ssc-cgl",
    name: "SSC CGL Complete Course",
    description: "Complete Tier 1 & Tier 2 preparation with full syllabus lectures, practice sets, and revision notes.",
    category: "SSC",
    lessons: 120,
    pdfs: 40,
    status: "Published",
    thumbnailCode: "SSC CGL",
    thumbnailTone: "amber"
  },
  {
    id: "course-railway-ntpc",
    name: "Railway NTPC Foundation",
    description: "Structured foundation batch covering CBT 1 & CBT 2 mathematics, reasoning, and general awareness.",
    category: "Railways",
    lessons: 80,
    pdfs: 25,
    status: "Published",
    thumbnailCode: "NTPC",
    thumbnailTone: "blue"
  },
  {
    id: "course-upsc-prelims",
    name: "UPSC Prelims 2026",
    description: "Comprehensive GS & CSAT prelims program with NCERT foundations and current affairs capsules.",
    category: "UPSC",
    lessons: 150,
    pdfs: 60,
    status: "Draft",
    thumbnailCode: "UPSC",
    thumbnailTone: "navy"
  }
];
const ADMIN_TEST_SERIES = [
  {
    id: "ts-ssc-cgl",
    name: "SSC CGL Mock Test Series",
    category: "SSC",
    description: "Full-length Tier 1 & Tier 2 mock tests with detailed solutions and All-India rank analytics.",
    tests: 20,
    attempts: 8420,
    status: "Published",
    thumbnailCode: "SSC CGL",
    thumbnailTone: "blue"
  },
  {
    id: "ts-railway-ntpc",
    name: "Railway NTPC Test Series",
    category: "Railway",
    description: "CBT 1 & CBT 2 exam-pattern mock tests covering mathematics, general intelligence, and GA.",
    tests: 10,
    attempts: 5210,
    status: "Published",
    thumbnailCode: "NTPC",
    thumbnailTone: "amber"
  },
  {
    id: "ts-upsc-prelims",
    name: "UPSC Prelims Test Series",
    category: "UPSC",
    description: "Comprehensive GS Paper I & CSAT prelims test series aligned with the latest UPSC pattern.",
    tests: 15,
    attempts: 2980,
    status: "Draft",
    thumbnailCode: "UPSC",
    thumbnailTone: "navy"
  }
];
const ADMIN_QUESTIONS = [
  {
    id: "q-1",
    question: "What is the capital of India?",
    subject: "Polity",
    type: "MCQ",
    difficulty: "Easy"
  },
  {
    id: "q-2",
    question: "Which article deals with ...?",
    subject: "Polity",
    type: "MCQ",
    difficulty: "Medium"
  },
  {
    id: "q-3",
    question: "Who discovered India?",
    subject: "History",
    type: "MCQ",
    difficulty: "Medium"
  },
  {
    id: "q-4",
    question: 'Who wrote "Discovery of India"?',
    subject: "History",
    type: "MCQ",
    difficulty: "Easy"
  }
];
export {
  ADMIN_COURSES,
  ADMIN_QUESTIONS,
  ADMIN_TEST_SERIES,
  DASHBOARD_STATS,
  QUICK_ACTIONS,
  RECENT_ACTIVITIES,
  TOP_TEST_SERIES
};
