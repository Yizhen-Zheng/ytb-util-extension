import { useState } from "react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import { ChevronDown } from "lucide-react";

function AppSidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [text, setText] = useState("");

  const handleAskAI = () => {
    // Send a message to the background script
    chrome.runtime.sendMessage({ type: "ASK_AI", query: text }, (response) => {
      console.log("Response from background:", response.answer);
    });
  };
  // TODO: 1, rounded, 2, drag bottom border to change height
  return (
    <Collapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="fixed top-5 right-5 z-2147483647 w-[350px] font-sans text-black"
    >
      <div className="overflow-hidden rounded-lg border border-[#ddd] bg-white  ">
        <CollapsibleTrigger asChild>
          <button
            type="button"
            className="flex w-full items-center justify-between bg-gray-50 px-4 py-2 text-sm font-semibold text-black transition-opacity hover:opacity-90 focus:outline-none rounded-t-2xl "
          >
            <span>My AI Panel</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent className="overflow-hidden border-t border-gray-400 p-4 data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down transition-all duration-300">
          <div className="flex flex-col gap-3 ">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="min-h-[120px] w-full resize-none rounded-md border border-gray-300 p-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="Ask something..."
            />
            <button
              type="button"
              onClick={handleAskAI}
              className="inline-flex w-full items-center justify-center rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
            >
              Send to AI
            </button>
          </div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
}

export default AppSidebar;
