// declare const chrome: any;

// Listens for messages from the React App
chrome.runtime.onMessage.addListener(
  (message: any, sender: chrome.runtime.MessageSender, sendResponse: (response: any) => void) => {
    if (message.type === "ASK_AI") {
      console.log("Received query:", message.query);
      console.log("Received sender:", sender);
      // TODO: Make your actual API call here (e.g., fetch to OpenAI)
      // For now, just send a dummy response

      // Simulating an async API call
      setTimeout(() => {
        sendResponse({ answer: `You asked about "${message.query}". I am a friendly AI.` });
      }, 500);

      // IMPORTANT: Return true to indicate you will send a response asynchronously
      return true;
    }
  }
);

console.log("Background service worker started.");
