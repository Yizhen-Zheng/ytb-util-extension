import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function SidePanelContent() {
  return (
    <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">Road Map</TabsTrigger>
        <TabsTrigger value="tab2">Notes</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">Tab 1 Content</TabsContent>
      <TabsContent value="tab2">Tab 2 Content</TabsContent>
    </Tabs>
  );
}
