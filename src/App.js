import { useState } from "react";
import "./styl.css";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);

  const translate = async () => {
   const res = await fetch("https://backendtranslator.onrender.com/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });

    const data = await res.json();
    setResult(data);
  };

  return (
    <div className="page">
      <header className="header">
        <h1>منصة الترجمة الذكية</h1>
        <p>ترجمة فورية مدعومة بالذكاء الاصطناعي</p>
      </header>

      <div className="card">
        <textarea
          placeholder="اكتب النص هنا..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={translate}>ترجمة</button>

        {result && (
          <div className="results">
            <h3>النتائج:</h3>
            <p><strong>English:</strong> {result.english}</p>
            <p><strong>French:</strong> {result.french}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;