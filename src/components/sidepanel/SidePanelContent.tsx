import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import SidePanelNotes from "@/components/sidepanel/SidePanelNodes";
import { SidePanelRoadMap } from "@/components/sidepanel/SidePanelRoadMap";
import type { RoadItem } from "@/components/sidepanel/SidePanelRoadMap";
const roadmap: RoadItem = {
  id: "root",
  title: "Intro to React",
  children: [
    {
      id: "a",
      title: "JSX & Components",
      done: true,
      children: [
        { id: "a1", title: "Props vs State", done: true },
        { id: "a2", title: "Event Handling" },
      ],
    },
    {
      id: "b",
      title: "Hooks",
      children: [
        { id: "b1", title: "useState" },
        { id: "b2", title: "useEffect" },
      ],
    },
    { id: "c", title: "Routing (React Router)" },
  ],
};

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
