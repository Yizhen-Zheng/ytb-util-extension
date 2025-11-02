import type { RoadmapMetrics } from "./type-roadmap";
import type { RoadItem } from "./type-roadmap";
// layout constants
const DEFAULT_ROADMAP_METRICS: RoadmapMetrics = {
  colWidth: 230,
  rowHeight: 72,
  pillHeight: 40,
  paddingX: 24,
  paddingY: 24,
};

const X_OFFSET = 100;
const Y_OFFSET = 100;

// --------------- mockup data ----------------

const roadmap: RoadItem[] = [
  {
    id: "root",
    title: "Intro to Figma & UI Design",
    done: false,
    collapsed: false,
    childrenId: ["a", "b", "c"],
    depth: 0,
  },
  {
    id: "a",
    title: "Getting Started with Figma",
    done: true,
    collapsed: false,
    childrenId: ["a1", "a2"],
    depth: 1,
  },
  { id: "a1", title: "Figma Interface Basics", done: true, collapsed: true, childrenId: [], depth: 2 },
  { id: "a2", title: "Frames, Layers, and Groups", done: true, collapsed: true, childrenId: [], depth: 2 },
  {
    id: "b",
    title: "Core UI Design Skills",
    done: false,
    collapsed: false,
    childrenId: ["b1", "b2", "b3"],
    depth: 1,
  },
  { id: "b1", title: "Typography & Color Systems", done: true, collapsed: true, childrenId: [], depth: 2 },
  { id: "b2", title: "Auto Layout & Constraints", done: true, collapsed: true, childrenId: [], depth: 2 },
  { id: "b3", title: "Components & Variants", done: true, collapsed: true, childrenId: [], depth: 2 },
  {
    id: "c",
    title: "Prototyping & Collaboration",
    done: false,
    collapsed: false,
    childrenId: ["c1", "c2"],
    depth: 1,
  },
  { id: "c1", title: "Interactive Prototypes", done: false, collapsed: true, childrenId: [], depth: 2 },
  { id: "c2", title: "Design Systems & Handoff", done: false, collapsed: true, childrenId: [], depth: 2 },
];

export { DEFAULT_ROADMAP_METRICS, roadmap, X_OFFSET, Y_OFFSET };
