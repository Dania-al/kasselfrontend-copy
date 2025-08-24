import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import "../../Css/grammarChecker.css";
import { checkAnswerEnglish } from "../../Features/Exam/CheckAnswerSlice";
const MultipleChoice = ({ question }) => {
  const dispatch = useDispatch();
  const { isCorrect, correctAnswer, loading, error } = useSelector(
    (state) => state.checkAnswer
  );
  const { examMode } = useSelector((state) => state.Exam);
  // Store the selected answer
  const [studentAnswer, setStudentAnswer] = useState("");

  const handleCheckAnswerEnglish = async () => {
    if (!studentAnswer) {
      alert("Please select an answer first.");
      return;
    }
    try {
      const res = await dispatch(
        checkAnswerEnglish({ question_id: question.id, studentAnswer })
      ).unwrap();
    } catch (error) {
      console.error("Error checking answer:", error);
    }
  };
  return (
    <div className={`container`}>
      <h5 className=" mb-4">{question.question_text}</h5>
      {question?.QuestionOptions.map((choice) => {
        const isSelected = studentAnswer === choice.option_text_id;
        const isRightAnswer = correctAnswer === choice.option_text_id;
        // Decide border color
        let borderClass = "";
        if (isCorrect !== null) {
          if (isSelected && isCorrect) {
            borderClass = "correct"; // green
          } else if (isSelected && !isCorrect) {
            borderClass = "incorrect"; // red
          } else if (isRightAnswer) {
            borderClass = "correct"; // show correct answer in green
          }
        }

        return (
          <div className={`d-flex option ${borderClass}`}>
            <label key={choice.id}>
              <input
                type="radio"
                name={`q-${question.id}`}
                value={choice.option_text_id}
                onChange={(e) => setStudentAnswer(e.target.value)}
                disabled={isCorrect !== null}
              />
              {choice.option_text_id}. {choice.option_text}
            </label>
            <br />
          </div>
        );
      })}
      {examMode === "exam" && (
        <button
          onClick={handleCheckAnswerEnglish}
          className="btn show_video_btn"
          style={{ width: "auto" }}
        >
          Check Answer
        </button>
      )}
    </div>
  );
};

export default MultipleChoice;
