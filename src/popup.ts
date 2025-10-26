declare global {
  const chrome: any;
}
document.addEventListener("DOMContentLoaded", () => {
  const getButton = document.getElementById("get-button")!;
  const resultDiv = document.getElementById("result")!;
  getButton.addEventListener("click", async () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs: any) => {
      const tabId = tabs[0].id;
      // Execute the content script
      chrome.scripting.executeScript({
        target: { tabId: tabId },
        files: ["main.js"],
      });
    });
  });
  // Listen for messages from content script
  chrome.runtime.onMessage.addListener((message: any) => {
    if (message.action === "sendData") {
      resultDiv.textContent = `Extracted Data: ${message.data}`;
    }
  });
});
