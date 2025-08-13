import "./App.css";
import { useState } from "react";

function App() {
  const [state, setState] = useState("Greeting Message")

  return (
    <div className="App">
      <div className="greeting-container">{state}</div>
      <div className="buttons">
        <button onClick={() => setState("สวัสดี!")}>สวัสดี!</button>
        <button onClick={() => setState("Hi!")}>Hi!</button>
        <button onClick={() => setState("你好!")}>你好!</button>
      </div>
    </div>
  );
}

export default App;
