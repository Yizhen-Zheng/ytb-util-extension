import TimestampCard, { type TimestampItem } from "@/components/sidepanel/TimestampCard";
import { mockTimestamps } from "@/lib/default-value";

export default function SidePanelNotes() {
  return (
    <div className="flex w-full h-full flex-col gap-3 bg-slate-100/40 p-4">
      <TimestampCard items={mockTimestamps} currentTime="3:23" totalDuration="96:59" />
    </div>
  );
}
