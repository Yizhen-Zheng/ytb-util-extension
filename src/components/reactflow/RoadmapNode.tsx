import { Position, type NodeProps, type Node } from "@xyflow/react";
import { BaseNode, BaseNodeContent, BaseNodeHeader } from "@/components/reactflow/base-node";
import { BaseHandle } from "@/components/reactflow/base-handle";

export type RiadmapNode = Node<{ data: { label: string } }, "PlainNode">;
const RoadmapNode = (props: NodeProps) => {
  console.log("VideoNode props: ", props);
  return (
    <BaseNode className="">
      <BaseNodeContent className="p-0">
        <BaseHandle position={Position.Top} type="source" />
        <BaseHandle position={Position.Bottom} type="target" />
      </BaseNodeContent>

      <BaseNodeHeader className="p-3"></BaseNodeHeader>
    </BaseNode>
  );
};

export default RoadmapNode;
