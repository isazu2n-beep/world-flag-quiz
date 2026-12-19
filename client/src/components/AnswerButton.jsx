import { Button } from "@yamada-ui/react";
import "./AnswerButton.css";

function AnsewerButton(props) {
  const isSelected = props.selectedAnswer === props.option;

  return (
    <Button
      className={
        isSelected
          ? props.result === "正解"
            ? "answer-correct"
            : "answer-incorrect"
          : ""
      }
      size="lg"
      variant="outline"
      colorScheme="cyan"
      disabled={props.answered}
      onClick={() => {
        props.onAnswer(props.option);
      }}
    >
      <span className="answer-text">{props.option}</span>

      {isSelected && (
        <span className="answer-mark">
          {props.result === "正解" ? "⭕️" : "✖️"}
        </span>
      )}
    </Button>
  );
}

export default AnsewerButton;
