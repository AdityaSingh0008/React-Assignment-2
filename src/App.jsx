import "./App.css";

import Counter from "./components/Counter";
import Toggle from "./components/Toggle";
import InputDisplay from "./components/InputDisplay";
import ColorChanger from "./components/ColorChanger";
import CharacterCount from "./components/CharacterCount";
import UserForm from "./components/UserForm";

function App() {
  return (
    <div className="container">
      <h1 className="heading">
        React useState Examples
      </h1>

      <div className="card">
        <Counter />
      </div>

      <div className="card">
        <Toggle />
      </div>

      <div className="card">
        <InputDisplay />
      </div>

      <div className="card">
        <ColorChanger />
      </div>

      <div className="card">
        <CharacterCount />
      </div>

      <div className="card">
        <UserForm />
      </div>
    </div>
  );
}

export default App;