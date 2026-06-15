import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>Counter Example</h2>

      <h1 style={{ color: "#667eea" }}>
        {count}
      </h1>

      <button onClick={() => setCount(count + 1)}>
        ➕ Increment
      </button>

      <button onClick={() => setCount(count - 1)}>
        ➖ Decrement
      </button>
    </>
  );
}

export default Counter;