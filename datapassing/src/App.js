import React from "react";
import Child from "./Child";

function App() {
  const message = "Hello Child! This data is from Parent";

  return (
    <div style={{ padding: "20px" }}>
      <h1>Parent Component</h1>
      <Child data={message} />
    </div>
  );
}

export default App;

