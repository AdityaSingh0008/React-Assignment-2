import { useState } from "react";

function InputDisplay() {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Input Display</h2>

      <input
        type="text"
        placeholder="Type here"
        onChange={(e) => setText(e.target.value)}
      />

      <p>{text}</p>
    </div>
  );
}

export default InputDisplay;