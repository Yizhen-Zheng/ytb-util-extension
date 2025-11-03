import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import SidePanelNotes from "@/components/sidepanel/SidePanelNotes";
import RFApp from "@/components/sidepanel/SidePanelRoadMap";
import { Button } from "@/components/ui/button";

export default function SidePanelContent() {
  const buttonStyle = `px-4 py-2 text-sm font-medium  rounded-2xl transition-all
            data-[state=active]:bg-gray-200  data-[state=active]:text-gray-900 
            text-gray-600 hover:text-gray-900 hover:bg-gray-50"}`;
  const spanStyle = "text-gray-800 hover:text-gray-900 ";
  return (
    <div className="w-full h-full">
      <Tabs asChild defaultValue="tab1">
        <div className="w-full h-full">
          <TabsList asChild>
            <div className="items-start justify-center flex flex-row gap-2 p-2 m-2 min-h-2 w-full">
              <TabsTrigger asChild value="tab1">
                <Button className={buttonStyle}>
                  <span className={spanStyle}>Road Map</span>
                </Button>
              </TabsTrigger>
              <TabsTrigger asChild value="tab2">
                <Button className={buttonStyle}>
                  <span className={spanStyle}>Notes</span>
                </Button>
              </TabsTrigger>
            </div>
          </TabsList>

          <TabsContent asChild value="tab1">
            <RFApp />
          </TabsContent>
          <TabsContent asChild value="tab2">
            <SidePanelNotes />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
