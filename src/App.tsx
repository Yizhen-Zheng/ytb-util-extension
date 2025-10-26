import React, { useState } from "react";

// This is your floating panel.
// Style it with CSS/Tailwind as you like.
// It will be scoped to the Shadow DOM.
const panelStyles: React.CSSProperties = {
  position: "fixed",
  top: "20px",
  right: "20px",
  width: "350px",
  height: "600px",
  backgroundColor: "white",
  border: "1px solid #ddd",
  borderRadius: "8px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
  zIndex: 2147483647, // Max z-index
  padding: "16px",
  fontFamily: "sans-serif",
  color: "black",
};

function App() {
  const [text, setText] = useState("");

  const handleAskAI = () => {
    // Send a message to the background script
    chrome.runtime.sendMessage({ type: "ASK_AI", query: text }, (response) => {
      console.log("Response from background:", response.answer);
    });
  };

  return (
    <div style={panelStyles}>
      <h2>My AI Panel</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: "100%", minHeight: "100px" }}
        placeholder="Ask something..."
      />
      <button onClick={handleAskAI} style={{ marginTop: "8px" }}>
        Send to AI
      </button>
    </div>
  );
}

export default App;
