import { StatCard } from "../../../components/StatCard";
function AnalyticsStatCard({
  stat,
  className = ""
}) {
  return <StatCard stat={stat} className={className} />;
}
export {
  AnalyticsStatCard
};
