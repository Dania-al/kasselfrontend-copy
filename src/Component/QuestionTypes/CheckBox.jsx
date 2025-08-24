import Form from "react-bootstrap/Form";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { checkAnswerEnglish } from "../../Features/Exam/CheckAnswerSlice";

const CheckBox = ({ question }) => {
  const dispatch = useDispatch();
  const { isCorrect, correctAnswer, loading, error } = useSelector(
    (state) => state.checkAnswer
  );
  const { examMode } = useSelector((state) => state.Exam);
  const [studentAnswer, setStudentAnswer] = useState([]);

  const handleCheckboxChange = (value) => {
    setStudentAnswer(
      (prev) =>
        prev.includes(value)
          ? prev.filter((v) => v !== value) // remove if already selected
          : [...prev, value] // add if not selected
    );
  };

  const handleCheckAnswerEnglish = async () => {
    if (studentAnswer.length === 0) {
      alert("Please select at least one answer.");
      return;
    }

    try {
      const res = await dispatch(
        checkAnswerEnglish({
          question_id: question.id,
          studentAnswer, // this is an array now
        })
      ).unwrap();
    } catch (error) {
      console.error("Error checking answer:", error);
    }
  };

  return (
    <div className="container">
      <h5 className="mb-4">Q: {question.question_text}</h5>

      {question?.QuestionOptions?.map((choice) => {
        const isSelected = studentAnswer.includes(choice.option_text_id);
        const isRightAnswer = correctAnswer?.includes(choice.option_text_id);

        let borderClass = "";

        if (isCorrect !== null) {
          if (isSelected && isRightAnswer) {
            // User selected a correct answer → green
            borderClass = "correct";
          } else if (isSelected && !isRightAnswer) {
            // User selected a wrong answer → red
            borderClass = "incorrect";
          } else if (!isSelected && isRightAnswer) {
            // Correct answer not selected → show green outline
            borderClass = "correct";
          }
          // else: unselected wrong answer → no highlight
        }

        return (
          <div key={choice.id} className={`d-flex option ${borderClass}`}>
            <Form.Check
              type="checkbox"
              className="ms-2"
              value={choice.option_text_id}
              onChange={() => handleCheckboxChange(choice.option_text_id)}
              checked={isSelected}
              disabled={isCorrect !== null} // optional: disable after check
            />
            <span className="answer-id">
              {choice.option_text_id}. {choice.option_text}
            </span>
          </div>
        );
      })}
      {examMode === "exam" && (
        <button
          onClick={handleCheckAnswerEnglish}
          className="btn show_video_btn"
          style={{ width: "auto" }}
          // disabled={isCorrect !== null}
        >
          Check Answer
        </button>
      )}
    </div>
  );
};

export default CheckBox;
