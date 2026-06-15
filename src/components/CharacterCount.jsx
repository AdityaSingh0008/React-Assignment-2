import { useState } from "react";

function CharacterCount() {
  const [text, setText] = useState("");

  return (
    <div>
      <h2>Character Count</h2>

      <textarea
        onChange={(e) => setText(e.target.value)}
      ></textarea>

      <p>Characters: {text.length}</p>
    </div>
  );
}

export default CharacterCount;