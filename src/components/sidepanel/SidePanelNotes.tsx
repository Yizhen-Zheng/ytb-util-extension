import TimestampCard, {
  type TimestampItem,
} from "@/components/sidepanel/TimestampCard";

const mockTimestamps: TimestampItem[] = [
  {
    id: "t-1",
    title: "Data Warehousing: An Enduring Concept for Analytical Insights",
    time: "0:39",
    dotColorClass: "bg-sky-400",
    accentColorClass: "bg-sky-50",
  },
  {
    id: "t-2",
    title: "Power BI Developers: The Bridge Between Business and Technology",
    time: "1:10",
    dotColorClass: "bg-violet-400",
    accentColorClass: "bg-violet-50",
  },
  {
    id: "t-3",
    title: "Inmon's Centralized Enterprise Data Warehouse Approach",
    time: "1:13",
    dotColorClass: "bg-amber-400",
    accentColorClass: "bg-amber-50",
  },
];

export default function SidePanelNotes() {
  return (
    <div className="flex h-full flex-col gap-3 bg-slate-100/40 p-4">
      <TimestampCard
        items={mockTimestamps}
        currentTime="3:23"
        totalDuration="96:59"
      />
    </div>
  );
}
