import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import SidePanelNotes from "@/components/sidepanel/SidePanelNotes";
import RFApp from "@/components/sidepanel/SidePanelRoadMap";
import { Button } from "@/components/ui/button";

export default function SidePanelContent() {
  return (
    <div className="w-full h-full">
      <Tabs className="w-full h-full" defaultValue="tab1">
        <TabsList className="items-start flex gap-2 p-2 bg-white border-b border-gray-200">
          <TabsTrigger asChild value="tab1">
            <Button
              className={`px-4 py-2 text-sm font-medium  rounded-xl transition-all
            data-[state=active]:bg-gray-200  data-[state=active]:text-gray-900 
            text-gray-600 hover:text-gray-900 hover:bg-gray-50"}`}
            >
              Road Map
            </Button>
          </TabsTrigger>
          <TabsTrigger asChild value="tab2">
            <Button
              className={`px-4 py-2 text-sm font-medium rounded-xl transition-all
            data-[state=active]:bg-gray-200  data-[state=active]:text-gray-900 
            text-gray-600 hover:text-gray-900 hover:bg-gray-50"}`}
            >
              Notes
            </Button>
          </TabsTrigger>
        </TabsList>

        <TabsContent className="w-full h-full " value="tab1">
          <RFApp />
        </TabsContent>
        <TabsContent className="w-full h-full" value="tab2">
          <SidePanelNotes />
        </TabsContent>
      </Tabs>
    </div>
  );
}
