import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");

  return (
    <div className="container">
      <h1>🎤 Nepali Voice to Text</h1>

      <input
        type="text"
        placeholder="Recognized text will appear here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button>
        🎤 Record
      </button>
    </div>
  );
}

export default App;