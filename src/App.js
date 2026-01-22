import React, { useState } from "react";

import CalculateSum from "./CalculateSum";

function App() {
  console.log("increment is running..");
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
  };
  return (
    <>
      Count is :{count}
      <button onClick={handleClick}>Increment</button>
      <CalculateSum />
    </>
  );
}

export default App;
