import AnswerButton from "./AnswerButton";
import { VStack } from "@yamada-ui/react";
import "./Quiz.css";

function Quiz(props) {
  return (
    <div>
      <h2>この国旗はどこの国？</h2>

      <img
        className="flag-image"
        src={`http://flagcdn.com/w320/${props.question.code}.png`}
        alt="国旗"
      />

      <VStack gap="sm">
        {props.question.options.map((option, index) => (
          <AnswerButton
            key={index}
            option={option}
            onAnswer={props.onAnswer}
            answered={props.answered}
            selectedAnswer={props.selectedAnswer}
            result={props.result}
          />
        ))}
      </VStack>
    </div>
  );
}

export default Quiz;
