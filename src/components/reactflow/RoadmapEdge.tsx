import { BaseEdge, EdgeText, getBezierPath, type EdgeProps, type Edge } from "@xyflow/react";

export type RoadmapEdge = Edge<{ data: { label: string } }, "PlainEdge">;
const RoadmapEdge = (props: EdgeProps) => {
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
};

export default RoadmapEdge;
