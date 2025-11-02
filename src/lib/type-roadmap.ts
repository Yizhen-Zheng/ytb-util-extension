import RoadmapNode from "@/components/reactflow/RoadmapNode";
import RoadmapEdge from "@/components/reactflow/RoadmapEdge";

// TODO: add fields (project id, parent id) for fetching fromDB
type RoadItem = {
  id: string;
  title: string;
  done: boolean;
  collapsed: boolean;
  children: RoadItem[];
};

type RoadmapMetrics = {
  colWidth: number;
  rowHeight: number;
  pillHeight: number;
  paddingX: number;
  paddingY: number;
};

type RoadmapNodeData = {
  item: RoadItem;
  depth: number;
  hasChildren: boolean;
  isCollapsed: boolean;
  isDone: boolean;
  onToggleDone: () => void;
  onToggleCollapse: () => void;
  metrics: RoadmapMetrics;
};

type RoadmapEdgeData = {
  metrics: RoadmapMetrics;
};

type Placed = {
  id: string;
  depth: number; // 0..3
  y: number; // row index
  item: RoadItem;
  parentId: string | null;
};

const nodeTypes = { roadmapNode: RoadmapNode };
const edgeTypes = { roadmapEdge: RoadmapEdge };

export { nodeTypes, edgeTypes };

export type { RoadItem, RoadmapMetrics, RoadmapNodeData, RoadmapEdgeData, Placed };
