const LIVE_CLASS_COURSES = [
  "SSC CGL Complete Course",
  "Railway NTPC Foundation",
  "UPSC Prelims 2026"
];
const LIVE_CLASS_INSTRUCTORS = [
  "Rahul Sharma",
  "Priya Singh",
  "Amit Verma",
  "Neha Sharma"
];
const INITIAL_LIVE_CLASSES = [
  {
    id: "lc-live-1",
    title: "SSC CGL Mathematics \u2013 Percentage",
    course: "SSC CGL Complete Course",
    instructor: "Rahul Sharma",
    date: "02 Dec 2026",
    isoDate: "2026-12-02",
    startTime: "10:00 AM",
    time24: "10:00",
    durationMinutes: 60,
    studentsJoined: 124,
    status: "LIVE",
    description: "Interactive live problem-solving session covering shortcut tricks and Tier 2 percentage PYQs.",
    meetingLink: "https://meet.winnerbook.local/ssc-cgl-percentage"
  },
  {
    id: "lc-live-2",
    title: "UPSC Polity \u2013 Fundamental Rights",
    course: "UPSC Prelims 2026",
    instructor: "Priya Singh",
    date: "02 Dec 2026",
    isoDate: "2026-12-02",
    startTime: "11:00 AM",
    time24: "11:00",
    durationMinutes: 90,
    studentsJoined: 86,
    status: "LIVE",
    description: "Detailed constitutional analysis of Articles 12\u201335 with landmark Supreme Court judgments.",
    meetingLink: "https://meet.winnerbook.local/upsc-polity-fr"
  }
];
const INITIAL_UPCOMING_CLASSES = [
  {
    id: "lc-up-1",
    title: "English Grammar \u2013 SSC CGL",
    course: "SSC CGL Complete Course",
    instructor: "Rahul Sharma",
    date: "05 Dec 2026",
    isoDate: "2026-12-05",
    startTime: "02:00 PM",
    time24: "14:00",
    durationMinutes: 60,
    studentsJoined: 0,
    status: "Scheduled",
    description: "Error spotting, sentence improvement, and active-passive voice rules for SSC CGL.",
    meetingLink: "https://meet.winnerbook.local/ssc-english-grammar"
  },
  {
    id: "lc-up-2",
    title: "Indian History \u2013 Modern India",
    course: "UPSC Prelims 2026",
    instructor: "Priya Singh",
    date: "06 Dec 2026",
    isoDate: "2026-12-06",
    startTime: "11:00 AM",
    time24: "11:00",
    durationMinutes: 90,
    studentsJoined: 0,
    status: "Scheduled",
    description: "National movement chronology from 1885 to 1947 with prelims elimination strategies.",
    meetingLink: "https://meet.winnerbook.local/upsc-modern-india"
  },
  {
    id: "lc-up-3",
    title: "Railway Reasoning \u2013 Practice Session",
    course: "Railway NTPC Foundation",
    instructor: "Amit Verma",
    date: "07 Dec 2026",
    isoDate: "2026-12-07",
    startTime: "04:00 PM",
    time24: "16:00",
    durationMinutes: 60,
    studentsJoined: 0,
    status: "Scheduled",
    description: "High-speed syllogism, coding-decoding, and seating arrangement drills for RRB NTPC."
  },
  {
    id: "lc-up-4",
    title: "General Science \u2013 Physics",
    course: "Railway NTPC Foundation",
    instructor: "Neha Sharma",
    date: "08 Dec 2026",
    isoDate: "2026-12-08",
    startTime: "03:00 PM",
    time24: "15:00",
    durationMinutes: 60,
    studentsJoined: 0,
    status: "Scheduled",
    description: "Core mechanics, optics, and electricity concepts with previous railway exam questions."
  }
];
const INITIAL_COMPLETED_CLASSES = [
  {
    id: "lc-done-1",
    title: "Quantitative Aptitude \u2013 Number System",
    course: "SSC CGL Complete Course",
    instructor: "Rahul Sharma",
    date: "29 Nov 2026",
    isoDate: "2026-11-29",
    startTime: "10:00 AM",
    time24: "10:00",
    durationMinutes: 60,
    studentsJoined: 142,
    status: "Completed",
    description: "Divisibility rules, remainder theorem, and unit digit shortcuts."
  },
  {
    id: "lc-done-2",
    title: "Indian Economy \u2013 Budget & Banking",
    course: "UPSC Prelims 2026",
    instructor: "Priya Singh",
    date: "27 Nov 2026",
    isoDate: "2026-11-27",
    startTime: "11:00 AM",
    time24: "11:00",
    durationMinutes: 90,
    studentsJoined: 118,
    status: "Completed",
    description: "Fiscal policy, RBI monetary tools, and key highlights from the Union Budget."
  },
  {
    id: "lc-done-3",
    title: "Static GK \u2013 Important Awards & Honors",
    course: "Railway NTPC Foundation",
    instructor: "Amit Verma",
    date: "25 Nov 2026",
    isoDate: "2026-11-25",
    startTime: "04:00 PM",
    time24: "16:00",
    durationMinutes: 60,
    studentsJoined: 96,
    status: "Completed",
    description: "National and international awards roundup tailored for Railway CBT exams."
  }
];
export {
  INITIAL_COMPLETED_CLASSES,
  INITIAL_LIVE_CLASSES,
  INITIAL_UPCOMING_CLASSES,
  LIVE_CLASS_COURSES,
  LIVE_CLASS_INSTRUCTORS
};
