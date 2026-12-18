import { useEffect, useState } from "react";
import Quiz from "./components/Quiz";
import Result from "./components/Result";

function App() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [result, setResult] = useState("");
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function fetchQuestions() {
    setLoading(true);
    setError("");

    fetch("/api/questions")
      .then((response) => {
        if (!response.ok) {
          throw new Error("問題の取得に失敗しました");
        }
        return response.json();
      })
      .then((data) => {
        setQuestions(data);
      })
      .catch((error) => {
        console.error("問題取得エラー:", error);
        setError("問題を取得できませんでした");
      })
      .finally(() => {
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchQuestions();
  }, []);

  function handleAnswer(answer) {
    if (answered) {
      return;
    }
    const correctAnswer = questions[currentIndex].correctAnswer;

    if (answer === correctAnswer) {
      setResult("正解！");
      setScore((prevScore) => prevScore + 1);
    } else {
      setResult("不正解！");
    }
    setAnswered(true);
  }

  function handleRestart() {
    fetchQuestions();
    setCurrentIndex(0);
    setScore(0);
    setAnswered(false);
    setResult("");
  }

  return (
    <div>
      <h1>世界の国旗クイズ</h1>

      {loading && <p>読み込み中...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <p>問題数：{questions.length}問</p>
      <p>現在のスコア：{score}点</p>

      {questions.length > 0 && (
        <>
          {currentIndex < questions.length ? (
            <>
              <Quiz
                question={questions[currentIndex]}
                onAnswer={handleAnswer}
                answered={answered}
              />
              <h2>{result}</h2>
              <button
                disabled={!answered}
                onClick={() => {
                  setCurrentIndex(currentIndex + 1);
                  setAnswered(false);
                  setResult("");
                }}
              >
                次の問題へ
              </button>
            </>
          ) : (
            <Result
              total={questions.length}
              score={score}
              onRestart={handleRestart}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;
