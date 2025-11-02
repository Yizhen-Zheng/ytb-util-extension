import { useCallback, useEffect, useMemo, useState } from "react";
import { ReactFlow, ReactFlowProvider, useReactFlow, type Edge, type Node } from "@xyflow/react";

import type { Placed, RoadItem, RoadmapEdgeData, RoadmapMetrics, RoadmapNodeData } from "@/lib/type-roadmap";
import { nodeTypes, edgeTypes } from "@/lib/type-roadmap";
import { DEFAULT_ROADMAP_METRICS } from "@/lib/default-value";

// --------- layout: depth->x, row->y ----------
function placeTree(root: RoadItem, maxDepth = 3): Placed[] {
  const out: Placed[] = [];
  let row = 0;

  function walk(n: RoadItem, depth: number, parentId: string | null) {
    if (depth > maxDepth) return;
    out.push({ id: n.id, depth, y: row++, item: n, parentId });

    if (!n.collapsed && n.children.length > 0) {
      for (const c of n.children) walk(c, depth + 1, n.id);
    }
  }
  walk(root, 0, null);
  return out;
}

const METRICS = DEFAULT_ROADMAP_METRICS;

function buildRoadmapGraph(
  placements: Placed[],
  metrics: RoadmapMetrics,
  onToggleDone: (id: string) => void,
  onToggleCollapse: (id: string) => void
) {
  const nodes: Node<RoadmapNodeData>[] = [];
  const edges: Edge<RoadmapEdgeData>[] = [];
  let maxDepth = 0;

  for (const placed of placements) {
    const x = metrics.paddingX + placed.depth * metrics.colWidth;
    const y = metrics.paddingY + placed.y * metrics.rowHeight;

    nodes.push({
      id: placed.id,
      type: "roadmapNode",
      position: { x, y },
      selectable: false,
      draggable: false,
      data: {
        item: placed.item,
        depth: placed.depth,
        hasChildren: Boolean(placed.item.children?.length),
        isCollapsed: Boolean(placed.item.collapsed),
        isDone: Boolean(placed.item.done),
        onToggleDone: () => onToggleDone(placed.id),
        onToggleCollapse: () => onToggleCollapse(placed.id),
        metrics,
      },
    });

    if (placed.parentId) {
      edges.push({
        id: `${placed.parentId}__${placed.id}`,
        type: "roadmapEdge",
        source: placed.parentId,
        target: placed.id,
        selectable: false,
        data: { metrics },
      });
    }

    if (placed.depth > maxDepth) maxDepth = placed.depth;
  }

  return {
    nodes,
    edges,
    maxDepth,
    rowCount: placements.length,
  };
}

export function SidePanelRoadMap({ data }: { data: RoadItem }) {
  const [tree, setTree] = useState<RoadItem>(data);

  // toggles
  const toggleDone = useCallback((id: string) => {
    function mutate(n: RoadItem): RoadItem {
      if (n.id === id) return { ...n, done: !n.done };
      return n.children ? { ...n, children: n.children.map(mutate) } : n;
    }
    setTree((prev) => mutate(prev));
  }, []);

  const toggleCollapse = useCallback((id: string) => {
    function mutate(n: RoadItem): RoadItem {
      if (n.id === id) return { ...n, collapsed: !n.collapsed };
      return n.children ? { ...n, children: n.children.map(mutate) } : n;
    }
    setTree((prev) => mutate(prev));
  }, []);

  const placements = useMemo(() => placeTree(tree), [tree]);
  const graph = useMemo(
    () => buildRoadmapGraph(placements, METRICS, toggleDone, toggleCollapse),
    [placements, toggleCollapse, toggleDone]
  );

  const width = (graph.maxDepth + 1) * METRICS.colWidth + METRICS.paddingX * 2;
  const height = Math.max(1, graph.rowCount) * METRICS.rowHeight + METRICS.paddingY * 2;

  return (
    <div className="w-full overflow-auto">
      <div className="relative" style={{ width, height }}>
        <ReactFlowProvider>
          <RoadmapFlowCanvas edges={graph.edges} nodes={graph.nodes} />
        </ReactFlowProvider>
      </div>
    </div>
  );
}

type RoadmapFlowCanvasProps = {
  nodes: Node[];
  edges: Edge[];
};

function RoadmapFlowCanvas({ nodes, edges }: RoadmapFlowCanvasProps) {
  const { fitView } = useReactFlow();

  useEffect(() => {
    if (!nodes.length) return;
    const id = requestAnimationFrame(() => {
      fitView({ padding: 0.16, includeHiddenNodes: true });
    });
    return () => cancelAnimationFrame(id);
  }, [fitView, nodes]);

  return <ReactFlow nodes={nodes} edges={edges} nodeTypes={nodeTypes} edgeTypes={edgeTypes} />;
}
