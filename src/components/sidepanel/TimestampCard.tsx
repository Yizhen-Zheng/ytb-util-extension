import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

export type TimestampItem = {
  id: string;
  title: string;
  time: string;
  dotColorClass: string;
  accentColorClass: string;
};

type TimestampCardProps = {
  items: TimestampItem[];
  currentTime?: string;
  totalDuration?: string;
  onPlayAll?: () => void;
  onSelect?: (item: TimestampItem) => void;
};

export default function TimestampCard({
  items,
  currentTime = "0:00",
  totalDuration = "0:00",
  onPlayAll,
  onSelect,
}: TimestampCardProps) {
  return (
    <Card className="overflow-hidden border-none bg-white/90 shadow-[0px_18px_40px_rgba(15,23,42,0.08)]">
      <CardContent className="flex flex-col gap-1 p-2">
        {items.length === 0 ? (
          <div className="rounded-lg bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
            No timestamps yet. Add your first timestamp to get started.
          </div>
        ) : (
          items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect?.(item)}
              className={cn(
                "flex items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-medium text-slate-800 transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-200",
                "hover:bg-slate-100/80 active:scale-[0.995]",
                item.accentColorClass
              )}
            >
              <span className="inline-flex items-center gap-3">
                <span
                  className={cn(
                    "h-2.5 w-2.5 rounded-full",
                    item.dotColorClass
                  )}
                />
                <span className="font-medium text-slate-800">{item.title}</span>
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {item.time}
              </span>
            </button>
          ))
        )}
      </CardContent>
      <CardFooter className="flex items-center justify-between bg-slate-50/80 px-4 py-3">
        <span className="text-xs font-medium text-slate-500">
          <span className="text-slate-900">{currentTime}</span>
          <span className="mx-1 text-slate-300">/</span>
          <span>{totalDuration}</span>
        </span>
        <Button
          type="button"
          size="sm"
          onClick={onPlayAll}
          className="rounded-full bg-slate-900 px-4 text-xs font-semibold text-white shadow-none hover:bg-slate-900/90"
        >
          <Play className="h-3.5 w-3.5" />
          Play All
        </Button>
      </CardFooter>
    </Card>
  );
}
