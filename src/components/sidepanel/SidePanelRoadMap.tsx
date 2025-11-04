import { useMemo } from "react";
import { ReactFlow, ReactFlowProvider, Background } from "@xyflow/react";
// import {useReactFlow, useNodesState, useEdgesState } from "@xyflow/react";
import { roadmap } from "@/lib/default-value";
import { nodeTypes, edgeTypes } from "@/lib/type-roadmap";
import { buildGraph } from "@/lib/rf-ui-utils";
import "@xyflow/react/dist/style.css";

// --------- layout: depth->x, row->y ----------

function SidePanelRoadMap() {
  const data = roadmap;

  const graph = useMemo(() => buildGraph(data[0], data), []);

  return (
    <ReactFlow nodes={graph.nodes} edges={graph.edges} nodeTypes={nodeTypes} edgeTypes={edgeTypes}>
      <Background className="w-full h-full" />
    </ReactFlow>
  );
}
export default function RFApp() {
  return (
    <div className="w-full h-full overflow-hidden">
      <ReactFlowProvider>
        <SidePanelRoadMap />
      </ReactFlowProvider>
    </div>
  );
}
