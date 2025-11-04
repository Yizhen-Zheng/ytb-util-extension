import { ClockPlus } from "lucide-react";
export default function AddTimestampBtn() {
  const addTimestamp = () => {
    chrome.runtime.sendMessage({ type: "ADD_TIMESTAMP" });
    console.log("Timestamp added");
  };
  return (
    <button className="btn btn-primary" onClick={addTimestamp}>
      <ClockPlus className="mr-2 h-4 w-4" />
      Add Timestamp
    </button>
  );
}
