import type { RoadItem, RoadmapNodeData, RoadmapEdgeData } from "@/lib/type-roadmap";
import { type RoadmapNode } from "@/components/reactflow/RoadmapNode";
import { type RoadmapEdge } from "@/components/reactflow/RoadmapEdge";
import { X_OFFSET, Y_OFFSET } from "./default-value";
// helpers to calculate node/edge position
function buildGraph(root: RoadItem, items: RoadItem[]): { nodes: RoadmapNode[]; edges: RoadmapEdge[] } {
  const nodes: RoadmapNode[] = [];
  const edges: RoadmapEdge[] = [];
  const map = new Map<string, RoadItem>(items.map((n) => [n.id, n]));
  let y: number = 0;

  function dfs(n: RoadItem) {
    const node = makeNode(n, y);
    nodes.push(node);
    if (!n.childrenId) return;
    for (let i = 0; i < n.childrenId.length; i++) {
      y++;
      const childId = n.childrenId[i];
      const child = map.get(childId);
      if (child != undefined) {
        const edge = makeEdge(n.id, child.id);
        edges.push(edge);
        dfs(child);
      }
    }
  }
  dfs(root);
  return { nodes, edges };
}

function makeNode(item: RoadItem, y: number): RoadmapNode {
  const n: RoadmapNode = {
    id: item.id,
    type: "roadmapNode",
    position: { x: item.depth * X_OFFSET, y: y * Y_OFFSET },
    data: { item } as RoadmapNodeData,
  };
  return n;
}
function makeEdge(parentId: string, childId: string): RoadmapEdge {
  const e: RoadmapEdge = {
    id: `${parentId}-${childId}`,
    type: "roadmapEdge",
    source: parentId,
    target: childId,
    data: { color: "black" } as RoadmapEdgeData,
  };
  return e;
}
export { buildGraph };
