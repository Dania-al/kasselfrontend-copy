import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { checkAnswerEnglish } from "../../Features/Exam/CheckAnswerSlice";

const DragDrop = ({ question }) => {
  const dispatch = useDispatch();
  const { isCorrect, correctAnswer, loading, error } = useSelector(
    (state) => state.checkAnswer
  );
  const { examMode } = useSelector((state) => state.Exam);
  const [draggingAnswer, setDraggingAnswer] = useState(null);
  const [studentAnswer, setStudentAnswer] = useState([]);
  let answered;
  const handleDragStart = (event, answerId) => {
    event.dataTransfer.setData(
      "application/json",
      JSON.stringify({ answerId })
    );
  };
  const handleDrop = (eventOrData, dropZoneId, isMobile = false) => {
    if (answered) return;

    let answerId;

    if (isMobile) {
      if (!draggingAnswer) return;
      ({ answerId } = draggingAnswer);
      setDraggingAnswer(null);
    } else {
      eventOrData.preventDefault();
      try {
        const data = JSON.parse(
          eventOrData.dataTransfer.getData("application/json")
        );
        ({ answerId } = data);
      } catch (err) {
        console.error("Invalid JSON drag data", err);
        return;
      }
    }

    setStudentAnswer((prev) => {
      const existingZone = prev[question.id]?.find((z) => z.id === dropZoneId);
      return existingZone
        ? prev
        : {
            ...prev,
            [question.id]: [
              ...(prev[question.id] || []),
              { id: dropZoneId, choice_text_id: answerId },
            ],
          };
    });
  };
  const handleCheckAnswerEnglish = async () => {
    const answers = studentAnswer[question.id];
    if (studentAnswer.length === 0) {
      alert("Please select at least one answer.");
      return;
    }

    try {
      const res = await dispatch(
        checkAnswerEnglish({
          question_id: question.id,
          studentAnswer: answers, // this is an array now
        })
      ).unwrap();
    } catch (error) {
      console.error("Error checking answer:", error);
    }
  };
  //   console.log(answered)
  return (
    <div>
      <h5 className="mb-4">{question.question_text}</h5>

      {
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          {question.choices.map((_, index) => {
            const droppedItem = (studentAnswer[question.id] || []).find(
              (z) => z.id === `zone_${index}`
            );
            return (
              <div
                key={index}
                className="drop-zone"
                onDragOver={(event) => !answered && event.preventDefault()}
                onDrop={(event) =>
                  !answered && handleDrop(event, `zone_${index}`)
                }
                onTouchEnd={() =>
                  !answered && handleDrop(null, `zone_${index}`, true)
                }
                style={{
                  width: "170px",
                  height: "50px",
                  border: "2px dashed #018abe",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: droppedItem ? "#d4edda" : "#f8d7da",
                }}
              >
                {droppedItem
                  ? question.choices.find(
                      (answer) =>
                        answer.choice_text_id === droppedItem.choice_text_id
                    )?.choice_text || "اسحب هنا"
                  : "اسحب هنا"}
              </div>
            );
          })}
        </div>
      }

      <div className="cont_draggable_answer" style={{ marginTop: "20px" }}>
        {question.choices.map((option, index) => (
          <div
            key={index}
            draggable={!answered}
            onDragStart={(event) =>
              !answered && handleDragStart(event, option.choice_text_id)
            }
            onTouchStart={() =>
              !answered &&
              setDraggingAnswer({
                answerId: option.answer_id,
              })
            }
            className="Draggable_Answers"
          >
            {option.choice_text}
          </div>
        ))}
      </div>
      {examMode === "exam" && (
        <button
          onClick={handleCheckAnswerEnglish}
          className="btn show_video_btn mt-5"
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
};

export default DragDrop;
