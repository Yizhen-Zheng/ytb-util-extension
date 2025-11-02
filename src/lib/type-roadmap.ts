import RoadmapNode from "@/components/reactflow/RoadmapNode";
import RoadmapEdge from "@/components/reactflow/RoadmapEdge";

// TODO: add fields (project id, parent id) for fetching fromDB
type RoadItem = {
  id: string;
  title: string;
  done: boolean;
  collapsed: boolean;
  // assuming when fetched from backend, the children are already sorted by relativity or whatever
  childrenId: RoadItem["id"][];
  depth: 0 | 1 | 2 | 3;
};

type RoadmapMetrics = {
  colWidth: number;
  rowHeight: number;
  pillHeight: number;
  paddingX: number;
  paddingY: number;
};
// 0 is for root
// a tree always has a root(for query convenience)
// layers are sorted (so when displaying, they are in order like "a", "b", "c")
type RoadmapNodeData = {
  item: RoadItem;
};

type RoadmapEdgeData = {
  color: "black" | "blue" | "red";
};

const nodeTypes = { roadmapNode: RoadmapNode };
const edgeTypes = { roadmapEdge: RoadmapEdge };

export { nodeTypes, edgeTypes };

export type { RoadItem, RoadmapMetrics, RoadmapNodeData, RoadmapEdgeData };
