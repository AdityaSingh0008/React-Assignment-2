import { useState } from "react";

function Toggle() {
  const [status, setStatus] = useState(false);

  return (
    <div>
      <h2>Toggle</h2>

      <p>{status ? "ON" : "OFF"}</p>

      <button onClick={() => setStatus(!status)}>
        Toggle
      </button>
    </div>
  );
}

export default Toggle;