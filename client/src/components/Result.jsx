function Result(props) {
  return (
    <div>
      <h2>クイズ終了！</h2>

      <p>
        {props.total}問中 {props.score}問正解！
      </p>

      <button onClick={props.onRestart}>もう一度遊ぶ</button>
    </div>
  );
}

export default Result;
