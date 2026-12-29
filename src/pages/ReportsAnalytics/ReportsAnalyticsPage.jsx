import { useState } from "react";
import { ANALYTICS_BY_RANGE } from "../../data/analyticsData";
import { AnalyticsDateFilter } from "./components/AnalyticsDateFilter";
import { AnalyticsStatCard } from "./components/AnalyticsStatCard";
import { RevenueChart } from "./components/RevenueChart";
import { StudentGrowthChart } from "./components/StudentGrowthChart";
import { TopPerformingCourses } from "./components/TopPerformingCourses";
function ReportsAnalyticsPage() {
  const [selectedRange, setSelectedRange] = useState("Last 30 Days");
  const snapshot = ANALYTICS_BY_RANGE[selectedRange];
  return <main
    className="flex-1 px-5 py-6 sm:px-7"
    aria-label="Reports and analytics"
  >
      <AnalyticsDateFilter
    selectedRange={selectedRange}
    onRangeChange={setSelectedRange}
  />

      {
    /* Four Summary Cards */
  }
      <section aria-label="Analytics summary" className="mb-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {snapshot.stats.map((stat) => <AnalyticsStatCard key={stat.id} stat={stat} />)}
        </div>
      </section>

      {
    /* Revenue & Student Growth Charts */
  }
      <div className="mb-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <RevenueChart data={snapshot.revenueSeries} />
        <StudentGrowthChart data={snapshot.studentGrowthSeries} />
      </div>

      {
    /* Top Performing Courses Table */
  }
      <TopPerformingCourses courses={snapshot.topCourses} />
    </main>;
}
export {
  ReportsAnalyticsPage
};
