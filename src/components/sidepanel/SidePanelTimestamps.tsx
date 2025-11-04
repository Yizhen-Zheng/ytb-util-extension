import TimestampCard from "@/components/sidepanel/TimestampCard";
import { mockTimestamps } from "@/lib/default-value";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

// import { type TimestampItem } from "@/lib/type";

export default function SidePanelNotes() {
  const data = mockTimestamps;
  const currentTime = "3:23";
  const totalDuration = "96:59";
  // const videoName = "Figma Advanced Tutorial";
  return (
    <div className=" h-full w-full overflow-hidden flex flex-col justify-between">
      {/* list: the only scroll area */}
      <div className="flex flex-col items-center min-h-0 overflow-auto py-2">
        {data.length === 0 ? (
          <div className="px-4 py-6 text-center text-sm text-slate-500">
            No timestamps yet. Add your first timestamp to get started.
          </div>
        ) : (
          data.map((item) => <TimestampCard key={item.id} timestampData={item} />)
        )}
      </div>

      {/* footer: pinned at bottom */}
      <div className="shrink-0 flex items-center ">
        <span className="text-xs font-medium text-slate-500">
          <span className="text-slate-900">{currentTime}</span>
          <span className="mx-1 text-slate-300">/</span>
          <span>{totalDuration}</span>
        </span>
        <Button
          type="button"
          size="sm"
          className="rounded-full bg-slate-900 px-4 text-xs font-semibold text-white shadow-none hover:bg-slate-900/90"
        >
          <Play className="h-3.5 w-3.5" />
          Play All
        </Button>
      </div>
    </div>
  );
}
