import JokeLogin from "./components/JokeLogin";
import { useEffect, useState } from "react";
import Quiz from "./components/Quiz";
import Result from "./components/Result";
import { Button } from "@yamada-ui/react";
import "./App.css";
import FlagBackground from "./components/FlagBackground";

function App() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [result, setResult] = useState("");
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedAnswer, setselectedAnswer] = useState("");
  const [showQuiz, setShowQuiz] = useState(false);

  function fetchQuestions() {
    setLoading(true);
    setError("");

    fetch(
      "https://4ip3afkbv3.execute-api.ap-southeast-2.amazonaws.com/api/questions",
    )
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
    if (showQuiz) {
      fetchQuestions();
    }
  }, [showQuiz]);

  function handleAnswer(answer) {
    if (answered) {
      return;
    }

    setselectedAnswer(answer);

    const correctAnswer = questions[currentIndex].correctAnswer;

    if (answer === correctAnswer) {
      setResult("正解");
      setScore((prevScore) => prevScore + 1);
    } else {
      setResult("不正解");
    }
    setAnswered(true);
  }

  function handleRestart() {
    fetchQuestions();
    setCurrentIndex(0);
    setScore(0);
    setAnswered(false);
    setResult("");
    setselectedAnswer("");
  }

  if (!showQuiz) {
    return (
      <>
        <FlagBackground />
        <JokeLogin
          onStartQuiz={() => {
            setShowQuiz(true);
          }}
        />
      </>
    );
  }

  return (
    <div className="quiz-page">
      <FlagBackground />

      <div className="quiz-content">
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
                  selectedAnswer={selectedAnswer}
                  result={result}
                />

                <Button
                  className="next-button"
                  disabled={!answered}
                  onClick={() => {
                    setCurrentIndex(currentIndex + 1);
                    setAnswered(false);
                    setResult("");
                    setselectedAnswer("");
                  }}
                >
                  次の問題へ
                </Button>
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
    </div>
  );
}

export default App;
