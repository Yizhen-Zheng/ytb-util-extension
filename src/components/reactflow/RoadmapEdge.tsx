import { memo } from "react";
import { type EdgeProps, type Edge, getBezierPath, BaseEdge, EdgeText } from "@xyflow/react";

import type { RoadmapEdgeData } from "@/lib/type-roadmap";

// const ELBOW = 90;
// const CURVE = 40;

export type RoadmapEdge = Edge<RoadmapEdgeData>;

const RoadmapEdge = memo((props: EdgeProps<RoadmapEdge>) => {
  const { sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition } = props;
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });
  const { label, labelStyle, markerStart, markerEnd, interactionWidth } = props;

  // const mx = sourceX + ELBOW;
  // const nx = targetX - ELBOW;
  // const path = `M ${sourceX} ${sourceY} L ${mx} ${sourceY} C ${mx + CURVE} ${sourceY}, ${
  //   nx - CURVE
  // } ${targetY}, ${nx} ${targetY} L ${targetX} ${targetY}`;

  return (
    <>
      <BaseEdge
        path={edgePath}
        label={label}
        labelStyle={labelStyle}
        markerEnd={markerEnd}
        markerStart={markerStart}
        interactionWidth={interactionWidth}
      />
      <EdgeText x={labelX} y={labelY} label={"Fundation"} />
    </>
  );
});

RoadmapEdge.displayName = "RoadmapEdge";

export default RoadmapEdge;
