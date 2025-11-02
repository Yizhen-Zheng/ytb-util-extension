import { memo } from "react";
import { type EdgeProps, type Edge, getSmoothStepPath, BaseEdge } from "@xyflow/react";

import type { RoadmapEdgeData } from "@/lib/type-roadmap";

export type RoadmapEdge = Edge<RoadmapEdgeData>;

const RoadmapEdge = memo((props: EdgeProps<RoadmapEdge>) => {
  const { sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition } = props;
  const [edgePath] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });
  const { label, labelStyle, markerStart, markerEnd, interactionWidth } = props;

  return (
    <>
      <BaseEdge
        path={edgePath}
        label={label}
        labelStyle={labelStyle}
        markerEnd={markerEnd}
        markerStart={markerStart}
        interactionWidth={interactionWidth}
        style={{ stroke: "gray", strokeWidth: 1.5 }}
      />
      {/* <EdgeText x={labelX} y={labelY} label={"Fundation"} /> */}
    </>
  );
});

RoadmapEdge.displayName = "RoadmapEdge";

export default RoadmapEdge;
