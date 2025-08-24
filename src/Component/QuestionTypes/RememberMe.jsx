import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkAnswerEnglish } from "../../Features/Exam/CheckAnswerSlice";

function RememberMe({ question }) {
  const dispatch = useDispatch();
  const { isCorrect, correctAnswer, loading, error } = useSelector(
    (state) => state.checkAnswer
  );
  const { examMode } = useSelector((state) => state.Exam);
  const [studentAnswer, setStudentAnswer] = useState("");
  const [showQuestion, setShowQuestion] = useState(true);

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
  useEffect(() => {
    setTimeout(() => {
      setShowQuestion(false);
    }, 5000);
  }, []);
  return (
    <div>
      <div className="container ">
        {showQuestion ? (
          <h5 className="mb-4">Q:{question.question_text}</h5>
        ) : (
          <h5 className="mb-4">Remember the word and write it in the box</h5>
        )}
        <textarea
          rows={5}
          className="w-100"
          onChange={(e) => setStudentAnswer(e.target.value)}
          value={studentAnswer}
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
    </div>
  );
}

export default RememberMe;
