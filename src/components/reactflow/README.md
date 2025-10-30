since this project (the plugin ) needs to provide user a road map of videos to watch, in a clear and beautiful ui approaches to represent a learning roadmap. i want to inplement with a git-like hierarchical tree visual(up to 3 nested layers) in the SidePanelRoadMap component.

look at @SidePanelRoadMap.tsx , figure out how it works, make a plan to restructure with reactflow. note that you can use mcp (contect7, playwright) to verify if not sure. if needed, use custom nodes and edges

# Current Observations

src/components/sidepanel/SidePanelRoadMap.tsx:1 flattens the RoadItem tree via placeTree, storing each node’s depth (0–3), row index, and parent reference so the view can map columns to depth and rows to vertical spacing.

The component renders an SVG: faded column “rails,” elbow connectors from connectorPath, and pill-like node rectangles; pill contents include a done checkbox and optional collapse toggle.

Toggling done/collapse mutates the canonical tree in component state and re-runs placeTree; collapsed branches are skipped during traversal, so hidden children never get placed or drawn.

The SVG canvas width is (maxDepth + 1) _ COL_W + 24, height is rows _ ROW_H + 24, wrapped by a scrollable div so wider/longer roadmaps remain navigable without manual zoom/pan controls.

# React Flow Modeling

Each visible RoadItem becomes a React Flow node with type: "roadmapNode" and data containing the original item, depth, index hooks for the toggles, and display helpers (e.g., hasChildren, isCollapsed).

Positions are deterministic: reuse the placeTree logic to yield { x: depth _ COL_W, y: row _ ROW_H }; omit descendants of collapsed parents when generating nodes so React Flow only manages what the user should see.

Parent-child relationships become edges (type: "roadmapEdge"). Use stable ids like ${parentId}__${childId} and include depth/row hints in data so the edge renderer can style elbows consistently with the current look.

Keep the tree state in SidePanelRoadMap and project nodes/edges through useMemo. Button handlers in the node component call back into the parent via functions passed through data, preserving existing toggle behavior.

# Refactor Plan

Wrap the roadmap section with ReactFlowProvider and replace the SVG markup in SidePanelRoadMap with <ReactFlow />, carrying forward layout constants (COL_W, ROW_H, etc.) and disabling user-added nodes/edges, zoom, or drag if the view should stay static.

Extract a helper (e.g., buildRoadmapGraph(tree, maxDepth)) that returns { nodes, edges }, skipping collapsed children; memoize the result from the current tree state so React Flow re-renders only when data changes.

Implement src/components/reactflow/RoadmapNode.tsx to mirror the pill UI: render the checkbox, title, and collapse chevron; wire onClick handlers to callbacks in data; expose BaseHandles on left/right (or top/bottom) so edges attach cleanly; surface done/collapsed state through classes.

Create src/components/reactflow/RoadmapEdge.tsx that reproduces connectorPath geometry—either by hand-building the SVG path or extending BaseEdge with calculated control points; apply the same subtle stroke styles used today.

Register the custom node/edge types in SidePanelRoadMap (const nodeTypes = { roadmapNode: RoadmapNode }, const edgeTypes = { roadmapEdge: RoadmapEdge }) and pass them to <ReactFlow /> alongside interaction props (fitView, panOnDrag={false}, etc.).

Reintroduce the column “rails” using React Flow background options: render four translucent rectangles via a custom background component or overlay div, ensuring alignment with COL_W and padding so the graph still fits within panel bounds.

Polish behaviors: trigger fitView({ padding: 0.16 }) on tree updates to keep the roadmap centered, verify onNodesChange/onEdgesChange are no-ops (read-only graph), and document how to extend the layout if deeper trees or richer metadata are needed.
