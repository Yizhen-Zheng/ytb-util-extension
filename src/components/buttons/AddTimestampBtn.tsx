export default function AddTimestampBtn() {
  const addTimestamp = () => {
    chrome.runtime.sendMessage({ type: "ADD_TIMESTAMP" });
    console.log("Timestamp added");
  };
  return (
    <button className="btn btn-primary" onClick={addTimestamp}>
      Add Timestamp
    </button>
  );
}
