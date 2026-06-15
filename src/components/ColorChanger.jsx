import { useState } from "react";

function ColorChanger() {
  const [color, setColor] = useState("black");

  return (
    <div>
      <h2 style={{ color }}>Color Changer</h2>

      <button onClick={() => setColor("red")}>Red</button>
      <button onClick={() => setColor("green")}>Green</button>
      <button onClick={() => setColor("blue")}>Blue</button>
    </div>
  );
}

export default ColorChanger;