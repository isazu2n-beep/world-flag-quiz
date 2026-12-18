import { Button } from "@yamada-ui/react";

function AnsewerButton(props) {
  return (
    <Button
      disabled={props.answered}
      onClick={() => {
        props.onAnswer(props.option);
      }}
    >
      {props.option}
    </Button>
  );
}

export default AnsewerButton;
