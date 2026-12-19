import { useState } from "react";
import { Button } from "@yamada-ui/react";
import "./JokeLogin.css";

function JokeLogin(props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [completed, setCompleted] = useState(false);

  function checkPassword() {
    const failedRules = [];

    // ① 8文字以上
    if (password.length < 8) {
      failedRules.push("8文字以上にしてください");
    }

    // ② 大文字を含む
    if (!/[A-Z]/.test(password)) {
      failedRules.push("英語の大文字を含めてください");
    }

    // ③ 数字を含む
    if (!/[0-9]/.test(password)) {
      failedRules.push("数字を含めてください");
    }

    // ④ 記号を含む
    if (!/[!@#$%^&*]/.test(password)) {
      failedRules.push("記号を含めてください");
    }

    // ⑤ aとAは禁止
    if (password.includes("a") || password.includes("A")) {
      failedRules.push("個人的に『a』と『A』が嫌いなので使わないでください");
    }

    // ⑥ 文字数が偶数は禁止
    if (password.length % 2 === 0) {
      failedRules.push(
        "文字数が偶数なのは美しくありません。奇数にしてください",
      );
    }

    // ⑦ 最後は「!」で終わる
    if (!password.endsWith("!")) {
      failedRules.push("やる気が感じられません。最後に『!』を付けてください");
    }

    return failedRules;
  }

  function handleRegister() {
    const failedRules = checkPassword();

    if (failedRules.length > 0) {
      const randomIndex = Math.floor(Math.random() * failedRules.length);
      setMessage(failedRules[randomIndex]);
    } else {
      setCompleted(true);
    }
  }

  if (completed) {
    return (
      <div className="joke-login">
        <h1>お疲れ様でした！</h1>
        <h2>実は...</h2>
        <p>認証機能はまだ追加できていません！</p>
        <p>なので、そのまま進んでください！</p>
        <Button onClick={props.onStartQuiz} size="lg" colorScheme="cyan">
          クイズページへ
        </Button>
      </div>
    );
  }

  return (
    <div className="joke-login">
      <h1>
        <button
          type="button"
          className="joke-title-button"
          onClick={props.onStartQuiz}
        >
          世界の国旗クイズ
        </button>
      </h1>
      <h2>アカウント登録</h2>
      <p>クイズを始めるには登録が必要です。</p>
      <div className="login-form">
        <label>ユーザー名</label>
        <input
          type="text"
          value={username}
          onChange={(event) => {
            setUsername(event.target.value);
          }}
        />
        <label>パスワード</label>
        <input
          type="text"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
          }}
          autoComplete="off"
        />
        {message && <p className="joke-message">{message}</p>}
        <Button onClick={handleRegister}>登録</Button>
      </div>
    </div>
  );
}
export default JokeLogin;
