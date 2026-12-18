import AnswerButton from "./AnswerButton";

function Quiz(props) {
  return (
    <div>
      <h2>この国旗はどこの国？</h2>

      <img
        src={`http://flagcdn.com/w320/${props.question.code}.png`}
        alt="国旗"
        width="200"
      />

      {props.question.options.map((option, index) => (
        <AnswerButton
          key={index}
          option={option}
          onAnswer={props.onAnswer}
          answered={props.answered}
        />
      ))}
    </div>
  );
}

export default Quiz;
