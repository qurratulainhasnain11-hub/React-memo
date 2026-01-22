import React from "react";

const CalculateSum = React.memo(() => {
  const Sum = () => {
    console.log("calculating sum....");
    let sum = 0;
    for (let i = 1; i <= 100000000; i++) {
      sum += i;
    }
    return sum;
  };

  return <div>The sum is: {Sum()}</div>;
});

export default CalculateSum;
