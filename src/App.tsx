import SidepanelContainer from "@/components/sidepanel/SidepanelContainer";
import SidePanelContent from "@/components/sidepanel/SidePanelContent";
function App() {
  // some data fetching logic
  const title = "Figma Advanced Tutorial";
  return (
    <>
      <SidepanelContainer title={title}>
        <SidePanelContent />
      </SidepanelContainer>
    </>
  );
}

export default App;
