import { memo } from "react";
import { Position, type NodeProps, type Node } from "@xyflow/react";
import { ChevronDown, ChevronRight, Dot } from "lucide-react";
import { BaseHandle } from "@/components/reactflow/base-handle";
import { BaseNode, BaseNodeContent, BaseNodeHeader } from "@/components/reactflow/base-node";
import { cn } from "@/lib/utils";
import type { RoadmapNodeData } from "@/lib/type-roadmap";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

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
  // TODO: right click popup
  return (
    <BaseNode className="relative flex  border border-gray-700 bg-gray-50">
      <BaseHandle position={Position.Left} type="target" />
      <BaseHandle position={Position.Left} type="source" />
      <BaseNodeHeader>
        <Dot />
        <span className="text-lg">{item.title}</span>
      </BaseNodeHeader>
      <BaseNodeContent className={cn("flex items-center gap-4 ")}>
        <div className="flex gap-4 items-center">
          <Checkbox id="isDone" checked={item.done} onCheckedChange={onToggleDone} />
          <Label htmlFor="isDone">Finished</Label>
        </div>

        <Button className="ml-auto rounded transition cursor-pointer " onClick={onToggleCollapse}>
          {item.collapsed ? (
            <ChevronRight className={`h-4 w-4 transition-transform `} />
          ) : (
            <ChevronDown className={`h-4 w-4 transition-transform `} />
          )}
        </Button>
      </BaseNodeContent>
    </BaseNode>
  );
});

RoadmapNode.displayName = "RoadmapNode";

export default RoadmapNode;
