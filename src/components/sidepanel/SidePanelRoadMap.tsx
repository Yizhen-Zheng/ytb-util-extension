import { useMemo, useState, Fragment } from "react";

export type RoadItem = {
  id: string;
  title: string;
  done?: boolean;
  collapsed?: boolean;
  children?: RoadItem[];
};

type Placed = {
  id: string;
  depth: number; // 0..3
  y: number; // row index
  item: RoadItem;
  parentId?: string;
};

// --------- layout: depth->x, row->y ----------
function placeTree(root: RoadItem, maxDepth = 3): Placed[] {
  const out: Placed[] = [];
  let row = 0;

  function walk(n: RoadItem, depth: number, parentId?: string) {
    if (depth > maxDepth) return;
    out.push({ id: n.id, depth, y: row++, item: n, parentId });

    if (!n.collapsed && n.children?.length) {
      for (const c of n.children) walk(c, depth + 1, n.id);
    }
  }
  walk(root, 0, undefined);
  return out;
}

// --------- visuals constants ----------
const COL_W = 230; // column width per depth
const ROW_H = 72; // row height
const PILL_H = 40; // node pill height
const PILL_RX = 9999; // fully rounded
// const PAD_X = 16; // pill horizontal padding

// path from parent to child (rightward elbow + curve)
function connectorPath(px: number, py: number, cx: number, cy: number) {
  // start at parent's right edge center, curve to child left edge center
  const mx = px + 90;
  const my = py;
  const nx = cx - 90;
  const ny = cy;
  const c1x = mx + 40;
  const c1y = my;
  const c2x = nx - 40;
  const c2y = ny;
  return `M ${px} ${py} L ${mx} ${my} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${nx} ${ny} L ${cx} ${cy}`;
}

export function SidePanelRoadMap({ data }: { data: RoadItem }) {
  const [tree, setTree] = useState<RoadItem>(data);

  const placed = useMemo(() => placeTree(tree), [tree]);
  const width = (Math.min(3, 3) + 1) * COL_W + 24;
  const height = Math.max(1, placed.length) * ROW_H + 24;

  // quick index for lookups
  const index = useMemo(() => {
    const m = new Map<string, Placed>();
    placed.forEach((p) => m.set(p.id, p));
    return m;
  }, [placed]);

  // compute connector segments
  const connectors = useMemo(() => {
    const segs: { d: string; key: string }[] = [];
    for (const p of placed) {
      if (!p.parentId) continue;
      const parent = index.get(p.parentId);
      if (!parent) continue;

      const px = 24 + parent.depth * COL_W + 180; // parent pill right edge x
      const py = 24 + parent.y * ROW_H + PILL_H / 2;

      const cx = 24 + p.depth * COL_W + 20; // child pill left edge x
      const cy = 24 + p.y * ROW_H + PILL_H / 2;

      segs.push({ d: connectorPath(px, py, cx, cy), key: `${parent.id}->${p.id}` });
    }
    return segs;
  }, [placed, index]);

  // toggles
  const toggleDone = (id: string) => {
    function mutate(n: RoadItem): RoadItem {
      if (n.id === id) return { ...n, done: !n.done };
      return n.children ? { ...n, children: n.children.map(mutate) } : n;
    }
    setTree((prev) => mutate(prev));
  };

  const toggleCollapse = (id: string) => {
    function mutate(n: RoadItem): RoadItem {
      if (n.id === id) return { ...n, collapsed: !n.collapsed };
      return n.children ? { ...n, children: n.children.map(mutate) } : n;
    }
    setTree((prev) => mutate(prev));
  };

  return (
    <div className="w-full overflow-auto">
      <svg width={width} height={height} className="block">
        {/* rails (optional, subtle columns) */}
        {[0, 1, 2, 3].map((depth) => (
          <rect
            key={depth}
            x={24 + depth * COL_W}
            y={0}
            width={COL_W}
            height={height}
            fill="none"
            stroke="currentColor"
            opacity={0.05}
          />
        ))}

        {/* connectors */}
        {connectors.map((s) => (
          <path key={s.key} d={s.d} fill="none" stroke="currentColor" strokeOpacity={0.25} strokeWidth={2} />
        ))}

        {/* nodes */}
        {placed.map((p) => {
          const x = 24 + p.depth * COL_W;
          const y = 24 + p.y * ROW_H;

          return (
            <Fragment key={p.id}>
              {/* pill */}
              <rect
                x={x + 8}
                y={y}
                width={COL_W - 16}
                height={PILL_H}
                rx={PILL_RX}
                ry={PILL_RX}
                fill="currentColor"
                opacity={0.06}
                stroke="currentColor"
                strokeOpacity={0.12}
              />

              {/* title */}
              <foreignObject x={x + 20} y={y} width={COL_W - 60} height={PILL_H}>
                <div className="h-full flex items-center gap-2 text-sm leading-none">
                  <button
                    className="shrink-0 w-5 h-5 rounded border border-black/20 grid place-items-center"
                    onClick={() => toggleDone(p.id)}
                    title={p.item.done ? "Mark as undone" : "Mark as done"}
                  >
                    {p.item.done ? "✓" : ""}
                  </button>
                  <div className="truncate">{p.item.title}</div>
                </div>
              </foreignObject>

              {/* collapse chevron (only if has children) */}
              {p.item.children?.length ? (
                <foreignObject x={x + COL_W - 34} y={y} width={24} height={PILL_H}>
                  <button
                    className="w-6 h-6 rounded hover:bg-black/5"
                    onClick={() => toggleCollapse(p.id)}
                    title={p.item.collapsed ? "Expand" : "Collapse"}
                  >
                    {p.item.collapsed ? "▸" : "▾"}
                  </button>
                </foreignObject>
              ) : null}
            </Fragment>
          );
        })}
      </svg>
    </div>
  );
}
