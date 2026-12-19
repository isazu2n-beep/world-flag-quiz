import { Button } from "@yamada-ui/react";
import "./Result.css";

function Result(props) {
  return (
    <div>
      <h2>クイズ終了！</h2>

      <p>
        {props.total}問中 {props.score}問正解！
      </p>

      <Button className="restart-button" onClick={props.onRestart}>
        もう一度遊ぶ
      </Button>
    </div>
  );
}

export default Result;
