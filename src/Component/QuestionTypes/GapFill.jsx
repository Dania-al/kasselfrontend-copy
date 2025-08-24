import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkAnswerEnglish } from "../../Features/Exam/CheckAnswerSlice";

function GapFill({ question }) {
  const dispatch = useDispatch();
  const { isCorrect, correctAnswer, loading, error } = useSelector(
    (state) => state.checkAnswer
  );
  const { examMode } = useSelector((state) => state.Exam);

  // Store the selected answer
  const [studentAnswer, setStudentAnswer] = useState("");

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
      console.log("first", isCorrect);
    } catch (error) {
      console.error("Error checking answer:", error);
    }
  };
  return (
    <div className="container ">
      <h5 className="mb-4">Q:{question.question_text}</h5>

      <textarea
        rows={5}
        className="w-100"
        onChange={(e) => setStudentAnswer(e.target.value)}
        value={studentAnswer}
        // disabled={answeredQuestions[currentQuestionIndex] || showAnswer}
      ></textarea>
            {examMode === "exam" && (
      <button
        onClick={handleCheckAnswerEnglish}
        className="btn show_video_btn"
        style={{ width: "auto" }}
      >
        Check Answer
      </button>
            )}
      {loading && <p>Checking...</p>}
      {!loading && isCorrect !== null && (
        <div>
          <p>
            Your answer is:{" "}
            <strong>{isCorrect ? "Correct ✅" : "Incorrect ❌"}</strong>
          </p>
          {!isCorrect && <p>Correct answer: {correctAnswer}</p>}
        </div>
      )}
      {error && <p>Error: {error}</p>}
    </div>
  );
}

export default GapFill;
