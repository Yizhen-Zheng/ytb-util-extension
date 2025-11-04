import SidePanelContainer from "@/components/sidepanel/SidePanelContainer";
import SidePanelContent from "@/components/sidepanel/SidePanelContent";
import { GitCompare } from "lucide-react";
function App() {
  // some data fetching logic
  const title = "Figma Advanced Tutorial";
  return (
    <>
      <SidePanelContainer header={SidePanelHeader(title)}>
        <SidePanelContent />
      </SidePanelContainer>
    </>
  );
}

function SidePanelHeader(title: string) {
  return (
    <div className="flex flex-row items-center gap-2 pt-1 pb-1">
      <GitCompare className="text-gray-400 hover:text-brnad-primary  transition-all" size={24} />
      <h2 className="text-2xl text-gray-700 font-semibold ">{title}</h2>
    </div>
  );
}
export default App;
