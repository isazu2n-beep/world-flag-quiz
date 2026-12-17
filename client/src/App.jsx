import { useEffect, useState } from "react";

function App() {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    fetch("/api/questions")
      .then((response) => response.json())
      .then((data) => {
        setQuestions(data);
      })
      .catch((error) => {
        console.error("問題取得エラー:", error);
      });
  }, []);

  return (
    <div>
      <h1>世界の国旗クイズ</h1>

      <p>取得した問題数：{questions.length}問</p>

      {questions.map((question, index) => (
        <div key={index}>
          <h2>第{index + 1}問</h2>

          <img
            src={`https://flagcdn.com/w320/${question.code}.png`}
            alt="国旗"
            width="200"
          />

          {question.options.map((option, i) => (
            <p key={i}>{option}</p>
          ))}
        </div>
      ))}
    </div>
  );
}

export default App;
