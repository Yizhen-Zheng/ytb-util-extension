import { useState } from "react";

function AppSidebar() {
  const [text, setText] = useState("");

  const handleAskAI = () => {
    // Send a message to the background script
    chrome.runtime.sendMessage({ type: "ASK_AI", query: text }, (response) => {
      console.log("Response from background:", response.answer);
    });
  };

  return (
    <div className="fixed top-5 right-5 w-[350px] h-[600px] bg-white border border-[#ddd] rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.15)] z-2147483647 p-4 font-sans text-black">
      <h2 className="text-amber-400 text-xl font-semibold">My AI Panel</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="mt-4 w-full min-h-[100px] resize-none rounded-md border border-gray-300 p-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        placeholder="Ask something..."
      />
      <button
        onClick={handleAskAI}
        className="mt-3 inline-flex items-center justify-center rounded-md bg-blue-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
      >
        Send to AI
      </button>
    </div>
  );
}

export default AppSidebar;
