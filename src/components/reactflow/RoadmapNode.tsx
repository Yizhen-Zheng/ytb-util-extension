import { memo } from "react";
import { Position, type NodeProps, type Node } from "@xyflow/react";
import { ChevronDown } from "lucide-react";
import { BaseHandle } from "@/components/reactflow/base-handle";
import { cn } from "@/lib/utils";
import type { RoadmapNodeData } from "@/lib/type-roadmap";

export type RoadmapNode = Node<RoadmapNodeData>;

const RoadmapNode = memo((props: NodeProps<RoadmapNode>) => {
  console.log("RoadmapNode props: ", props);
  const { data } = props;
  console.log("RoadmapNode data: ", data);
  const { item, isDone, isCollapsed, hasChildren, onToggleDone, onToggleCollapse, metrics } = data;

  const pillWidth = metrics.colWidth - 16;
  const verticalOffset = (metrics.rowHeight - metrics.pillHeight) / 2;

  return (
    <div className="relative flex items-center" style={{ width: metrics.colWidth, height: metrics.rowHeight }}>
      <BaseHandle
        className="-translate-x-1/2"
        position={Position.Left}
        type="target"
        style={{ top: verticalOffset + metrics.pillHeight / 2 }}
      />
      <BaseHandle
        className="translate-x-1/2"
        position={Position.Right}
        type="source"
        style={{ top: verticalOffset + metrics.pillHeight / 2 }}
      />

      <div
        className={cn(
          "flex items-center gap-2 rounded-full border px-3 text-sm text-foreground",
          "bg-foreground/5 border-foreground/20"
        )}
        style={{
          width: pillWidth,
          height: metrics.pillHeight,
          marginLeft: 8,
        }}
      >
        <button
          aria-pressed={isDone}
          className={cn(
            "grid h-5 w-5 shrink-0 place-items-center rounded border text-xs transition",
            isDone ? "border-primary bg-primary text-primary-foreground" : "border-foreground/20 text-foreground"
          )}
          onClick={onToggleDone}
          title={isDone ? "Mark as undone" : "Mark as done"}
          type="button"
        >
          {isDone ? "✓" : ""}
        </button>

        <span className="truncate" title={item.title}>
          {item.title}
        </span>

        {hasChildren ? (
          <button
            aria-expanded={!isCollapsed}
            className="ml-auto grid h-6 w-6 place-items-center rounded transition hover:bg-foreground/5"
            onClick={onToggleCollapse}
            title={isCollapsed ? "Expand" : "Collapse"}
            type="button"
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${isCollapsed ? "rotate-180" : ""}`} />
          </button>
        ) : null}
      </div>
    </div>
  );
});

RoadmapNode.displayName = "RoadmapNode";

export default RoadmapNode;
