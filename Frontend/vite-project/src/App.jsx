import axios from "axios";
import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import { useEffect, useState } from "react";
import Markdown from "react-markdown";
import Editor from "react-simple-code-editor";
import "./App.css";
function App() {
  const [code, setCode] = useState(`function sum(){
 return 2+3
 }`);

  const [review, setReview] = useState("");

  async function reviewCode() {
    const response = await axios.post("http://localhost:3000/ai/get-review", {
      code,
    });
    setReview(response.data);
  }

  useEffect(() => {
    Prism.highlightAll();
  }, []);

  return (
    <>
      <main>
        <div className="left">
          <div className="code">
            <Editor
              value={code}
              onValueChange={(code) => setCode(code)}
              highlight={(code) =>
                Prism.highlight(code, Prism.languages.javascript, "javascript")
              }
              padding={10}
              style={{
                fontFamily: "monospace",
                fontSize: 14,
                height: "100%",
                width: "100%",
              }}
            />
          </div>
          <div className="review-btn" onClick={reviewCode}>
            Review
          </div>
        </div>
        <div className="right">
          <Markdown>{review}</Markdown>
        </div>
      </main>
    </>
  );
}

export default App;
