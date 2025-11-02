import { memo } from "react";
import { Position, type NodeProps, type Node } from "@xyflow/react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { BaseHandle } from "@/components/reactflow/base-handle";
import { BaseNode, BaseNodeContent } from "@/components/reactflow/base-node";
import { cn } from "@/lib/utils";
import type { RoadmapNodeData } from "@/lib/type-roadmap";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export type RoadmapNode = Node<RoadmapNodeData>;

const RoadmapNode = memo((props: NodeProps<RoadmapNode>) => {
  const { data } = props;
  const { item } = data;
  const onToggleDone = () => {
    console.log("onToggleDone");
  };
  const onToggleCollapse = () => {
    console.log("onToggleCollapse");
  };
  // const verticalOffset = (metrics.rowHeight - metrics.pillHeight) / 2;

  return (
    <BaseNode className="relative flex   border border-amber-700 bg-white">
      <BaseNodeContent className={cn("flex items-center gap-2 ")}>
        <BaseHandle position={Position.Left} type="target" />
        <BaseHandle position={Position.Right} type="source" />
        <span className="truncate" title={item.title}>
          {item.title}
        </span>
        <Checkbox id="isDone" checked={item.done} onCheckedChange={onToggleDone} />
        <Label htmlFor="isDone">Done</Label>

        <button
          aria-expanded={!item.collapsed}
          className="ml-auto grid h-6 w-6 place-items-center rounded transition hover:bg-foreground/5"
          onClick={onToggleCollapse}
          title={item.collapsed ? "Expand" : "Collapse"}
          type="button"
        >
          {item.collapsed ? (
            <ChevronRight className={`h-4 w-4 transition-transform `} />
          ) : (
            <ChevronDown className={`h-4 w-4 transition-transform `} />
          )}
        </button>
      </BaseNodeContent>
    </BaseNode>
  );
});

RoadmapNode.displayName = "RoadmapNode";

export default RoadmapNode;
