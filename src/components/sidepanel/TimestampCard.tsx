// import { Card } from "@/components/ui/card";
// import { cn } from "@/lib/utils";
import type { TimestampItem } from "@/lib/type";
import { Dot } from "lucide-react";
// import { Button } from "@/components/ui/button";

type TimestampCardProps = {
  timestampData: TimestampItem;
};

export default function TimestampCard({ timestampData }: TimestampCardProps) {
  const onSelect = () => {
    console.log("Selected timestamp:", timestampData);
  };
  return (
    <div className={`w-full h-16 flex items-center justify-center overflow-hidden`}>
      <button
        type="button"
        onClick={onSelect}
        className={`
          w-7/8 h-7/8 flex flex-row items-center justify-between px-4 py-1 rounded-2xl 
          text-left text-lg font-medium text-slate-800 
          transition transform duration-300
          hover:bg-brand-secondary
          focus-visible:ring-2 focus-visible:ring-slate-100
          cursor-pointer
  `}
      >
        <span className="inline-flex items-center gap-3">
          <Dot className={`h-2.5 w-2.5 rounded-full text-slate-600`} />
          <span className="font-medium text-slate-800">{timestampData.title}</span>
        </span>
        <span className="text-xs font-semibold text-slate-500">{timestampData.time}</span>
      </button>
    </div>
  );
}
