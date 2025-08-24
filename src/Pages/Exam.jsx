import React, { useEffect, useState } from "react";
import spin from "../assets/spin.gif";
import { useDispatch, useSelector } from "react-redux";
import QuestionFactory from "../Component/QuestionTypes/QuestionFactory";
import { useLocation, useParams } from "react-router-dom";
import { Alert, Button } from "react-bootstrap";
import FinishEngSession from "../Pages/FinishExam";
import {
  fetchEnglishQuestions,
  finishAndGetScoreSession,
  // getHelp,
  nextQuestion,
  // setHelpData,
  // translateExplanation,
} from "../Features/Exam/ExamSlice";
import { getHelp, resetRecording, setHelpData, translateExplanation } from "../Features/Exam/CheckGrammarAiSlice";
import TextToSpeech from "../Component/TextToSpeech";
import UserHeader from "../Component/UserHeader";
import { useTranslation } from "react-i18next";

function Exam() {
  const { level_id, qType_id, exam_session_id } = useParams();
  const location = useLocation();
    const { i18n } = useTranslation();
    const lang = i18n.language;
  const params = new URLSearchParams(location.search);
  const topicsStr = params.get("topic_ids") || "";
  const topics = React.useMemo(
    () =>
      topicsStr
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    [topicsStr]
  );
  const dispatch = useDispatch();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [finish_session, setFinishSession] = useState(false);
  const {
    data: questions,
    // loading,
    error,
    message,
    // helpData,
  } = useSelector((state) => state.Exam);
  const { apiError, isCorrect } = useSelector((state) => state.checkAnswer);
  const { loading, helpData,
 } = useSelector((state) => state.checkGrammarAi);
  useEffect(() => {
    dispatch(fetchEnglishQuestions({ level_id, qType_id, topics }));
  }, [dispatch, level_id, qType_id, topicsStr]); // depend on topicsStr instead of topics

  const currentQuestion = questions?.[currentIndex];
  if (!currentQuestion) return <p>No Question Found</p>;
  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
    dispatch(
      nextQuestion({
        exam_session_id,
        question_id: currentQuestion.id,
        isCorrect,
      })
    );
    dispatch(resetRecording());
    dispatch(setHelpData());
  };
  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };
  const handleFinishSession = async () => {
    try {
      // First, save the current question as if user clicked "Next"
      if (currentQuestion && isCorrect !== null) {
        await dispatch(
          nextQuestion({
            exam_session_id,
            question_id: currentQuestion.id,
            isCorrect,
          })
        ).unwrap();
      }
      // Then, finish the exam
      await dispatch(finishAndGetScoreSession({ exam_session_id })).unwrap();
      setFinishSession(true);
      dispatch(setHelpData());

    } catch (error) {
      console.error("Error finishing session:", error);
    }
  };
  // if (loading) return <p>Loading...</p>;
  if (error || apiError)
    return (
      <Alert variant="danger" className="mt-3 text-center">
        Error: {error || apiError}
      </Alert>
    );
  if (message)
    return (
      <Alert variant="danger" className="mt-3">
        {message}
      </Alert>
    );
  const handleGetHelp = async () => {

    await dispatch(getHelp({ question: currentQuestion.question_text }));

  };
  const handleTranslateExplanation=async()=>{
    await dispatch(translateExplanation({explanation:helpData}))
  }
  return (
    <div className="mt-3 ">
      <UserHeader headerTitle={lang === 'ar' ? "الامتحان" : "Exam"} iconHeader={"📔"} />
      <div className="cont_exam">
        <div className="ai-training-card">
          {finish_session ? (
            <FinishEngSession />
          ) : (
            <>
              <div className="d-flex justify-content-center">
                <TextToSpeech question={currentQuestion.question_text} />

                <QuestionFactory
                  key={currentQuestion.id}
                  question={currentQuestion}
                />
              </div>
              <div className="mt-4 d-flex justify-content-between flex-wrap">
                <button
                  variant="secondary"
                  className="btn show_video_btn"
                  style={{
                    backgroundColor: "#f8c36e",
                  }}
                  onClick={handlePrevious}
                  disabled={currentIndex === 0}
                >
                  Previous
                </button>
                <span>
                  Question {currentIndex + 1} of {questions.length}
                </span>
                <div>
                  <button
                    variant="primary"
                    className="btn show_video_btn"
                    onClick={handleNext}
                    disabled={isCorrect === null}
                  >
                    Next
                  </button>
                  <button
                    variant="primary"
                    className="btn show_video_btn"
                    onClick={handleFinishSession}
                  >
                    Finish
                  </button>
                </div>
              </div>
              
        <Button
          variant="success"
          className="githelp_btn"
          onClick={handleGetHelp}
          disabled={loading.writing}
        >
          {loading.writing ? "Loading..." : "Get Help"}
        </Button>
            </>
          )}
        </div>

        {(loading.writing || helpData) && (
          <div className="ai-training-card mt-5">
            {loading.writing && (
              <span>
                <img src={spin} alt="spin loading" height="75px" width="75px" />
                Typing...
              </span>
            )}

            {!loading.writing && helpData && (
              <div>
                <pre className="gethelp">{helpData}</pre>
                <Button
                  variant="warning"
                  // className="githelp_btn"
                  onClick={handleTranslateExplanation}
                  disabled={loading.writing}
                >
                  {loading.writing ? "Loading..." : "Translate"}
                </Button>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

export default Exam;
