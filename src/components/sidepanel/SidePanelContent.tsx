import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import SidePanelNotes from "@/components/sidepanel/SidePanelNodes";
import { SidePanelRoadMap } from "@/components/sidepanel/SidePanelRoadMap";
import type { RoadItem } from "@/lib/type-roadmap";
// mockup data(
// TODO: change to 'How to learn Figma' for better demo(sounds stupid)
const roadmap: RoadItem = {
  id: "root",
  title: "Intro to React",
  done: false,
  collapsed: false,
  children: [
    {
      id: "a",
      title: "JSX & Components",
      done: true,
      collapsed: true,
      children: [
        { id: "a1", title: "Props vs State", done: true, collapsed: true, children: [] },
        { id: "a2", title: "Event Handling", done: true, collapsed: true, children: [] },
      ],
    },
    {
      id: "b",
      title: "Hooks",
      done: false,
      collapsed: false,
      children: [
        { id: "b1", title: "useState", done: true, collapsed: true, children: [] },
        { id: "b2", title: "useEffect", done: true, collapsed: true, children: [] },
        { id: "b3", title: "useContext", done: true, collapsed: true, children: [] },
      ],
    },
    { id: "c", title: "Routing (React Router)", done: false, collapsed: false, children: [] },
  ],
};
// nice, looks rich ^_

export default function SidePanelContent() {
  return (
    <Tabs className="w-full" defaultValue="tab1">
      <TabsList className="items-start flex gap-2 p-2 bg-white border-b border-gray-200">
        <TabsTrigger
          value="tab1"
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all
                   data-[state=active]:bg-gray-200  data-[state=active]:text-gray-900 
                    text-gray-600 hover:text-gray-900 hover:bg-gray-50"}`}
        >
          Road Map
        </TabsTrigger>
        <TabsTrigger
          value="tab2"
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all
                   data-[state=active]:bg-gray-200  data-[state=active]:text-gray-900 
                    text-gray-600 hover:text-gray-900 hover:bg-gray-50"}`}
        >
          Notes
        </TabsTrigger>
      </TabsList>

      <TabsContent value="tab1">
        <SidePanelRoadMap data={roadmap} />
      </TabsContent>
      <TabsContent value="tab2">
        <SidePanelNotes />
      </TabsContent>
    </Tabs>
  );
}
