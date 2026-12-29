import {
  ClipboardList,
  IndianRupee,
  ShoppingCart,
  Users
} from "lucide-react";
const ANALYTICS_DATE_OPTIONS = [
  "Last 7 Days",
  "Last 30 Days",
  "Last 90 Days",
  "This Year"
];
const ANALYTICS_SUMMARY_STATS = [
  {
    id: "analytics-revenue",
    title: "Total Revenue",
    value: "\u20B94,85,200",
    growth: "+18.4%",
    icon: IndianRupee,
    tone: "green"
  },
  {
    id: "analytics-students",
    title: "Total Students",
    value: "12,540",
    growth: "+12.5%",
    icon: Users,
    tone: "blue"
  },
  {
    id: "analytics-orders",
    title: "Total Orders",
    value: "3,240",
    growth: "+8.2%",
    icon: ShoppingCart,
    tone: "purple"
  },
  {
    id: "analytics-attempts",
    title: "Total Test Attempts",
    value: "18,650",
    growth: "+15.3%",
    icon: ClipboardList,
    tone: "amber"
  }
];
const MONTHLY_REVENUE_DATA = [
  { month: "Jan", value: 32e3 },
  { month: "Feb", value: 38e3 },
  { month: "Mar", value: 35e3 },
  { month: "Apr", value: 42e3 },
  { month: "May", value: 48e3 },
  { month: "Jun", value: 45e3 },
  { month: "Jul", value: 52e3 },
  { month: "Aug", value: 58e3 },
  { month: "Sep", value: 54e3 },
  { month: "Oct", value: 62e3 },
  { month: "Nov", value: 68e3 },
  { month: "Dec", value: 72e3 }
];
const MONTHLY_STUDENT_GROWTH_DATA = [
  { month: "Jan", value: 420 },
  { month: "Feb", value: 480 },
  { month: "Mar", value: 450 },
  { month: "Apr", value: 520 },
  { month: "May", value: 610 },
  { month: "Jun", value: 580 },
  { month: "Jul", value: 690 },
  { month: "Aug", value: 740 },
  { month: "Sep", value: 710 },
  { month: "Oct", value: 820 },
  { month: "Nov", value: 890 },
  { month: "Dec", value: 960 }
];
const TOP_PERFORMING_COURSES = [
  {
    id: "top-course-1",
    courseName: "SSC CGL Complete Course",
    enrollments: "1,240",
    revenue: "\u20B92,45,000",
    status: "Published"
  },
  {
    id: "top-course-2",
    courseName: "Railway NTPC Foundation",
    enrollments: "860",
    revenue: "\u20B91,65,000",
    status: "Published"
  },
  {
    id: "top-course-3",
    courseName: "UPSC Prelims 2026",
    enrollments: "540",
    revenue: "\u20B91,25,000",
    status: "Published"
  }
];
const ANALYTICS_BY_RANGE = {
  "Last 7 Days": {
    stats: [
      { ...ANALYTICS_SUMMARY_STATS[0], value: "\u20B91,18,400", growth: "+9.6%" },
      { ...ANALYTICS_SUMMARY_STATS[1], value: "12,540", growth: "+4.2%" },
      { ...ANALYTICS_SUMMARY_STATS[2], value: "785", growth: "+6.1%" },
      { ...ANALYTICS_SUMMARY_STATS[3], value: "4,920", growth: "+11.4%" }
    ],
    revenueSeries: MONTHLY_REVENUE_DATA.slice(-6),
    studentGrowthSeries: MONTHLY_STUDENT_GROWTH_DATA.slice(-6),
    topCourses: TOP_PERFORMING_COURSES
  },
  "Last 30 Days": {
    stats: ANALYTICS_SUMMARY_STATS,
    revenueSeries: MONTHLY_REVENUE_DATA,
    studentGrowthSeries: MONTHLY_STUDENT_GROWTH_DATA,
    topCourses: TOP_PERFORMING_COURSES
  },
  "Last 90 Days": {
    stats: [
      { ...ANALYTICS_SUMMARY_STATS[0], value: "\u20B912,40,800", growth: "+21.2%" },
      { ...ANALYTICS_SUMMARY_STATS[1], value: "12,540", growth: "+14.8%" },
      { ...ANALYTICS_SUMMARY_STATS[2], value: "8,410", growth: "+10.5%" },
      { ...ANALYTICS_SUMMARY_STATS[3], value: "49,200", growth: "+17.9%" }
    ],
    revenueSeries: MONTHLY_REVENUE_DATA.slice(-9),
    studentGrowthSeries: MONTHLY_STUDENT_GROWTH_DATA.slice(-9),
    topCourses: TOP_PERFORMING_COURSES
  },
  "This Year": {
    stats: [
      { ...ANALYTICS_SUMMARY_STATS[0], value: "\u20B96,06,000", growth: "+24.5%" },
      { ...ANALYTICS_SUMMARY_STATS[1], value: "12,540", growth: "+18.1%" },
      { ...ANALYTICS_SUMMARY_STATS[2], value: "11,860", growth: "+16.4%" },
      { ...ANALYTICS_SUMMARY_STATS[3], value: "74,300", growth: "+22.0%" }
    ],
    revenueSeries: MONTHLY_REVENUE_DATA,
    studentGrowthSeries: MONTHLY_STUDENT_GROWTH_DATA,
    topCourses: TOP_PERFORMING_COURSES
  }
};
export {
  ANALYTICS_BY_RANGE,
  ANALYTICS_DATE_OPTIONS,
  ANALYTICS_SUMMARY_STATS,
  MONTHLY_REVENUE_DATA,
  MONTHLY_STUDENT_GROWTH_DATA,
  TOP_PERFORMING_COURSES
};
