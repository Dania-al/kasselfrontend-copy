import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setIsCorrect } from "../../Features/Exam/CheckAnswerSlice";
import { checkGrammarAI } from "../../Features/Exam/CheckGrammarAiSlice";
import { Alert } from "react-bootstrap";
const Comprehension = ({ question, qType_id }) => {
  const textRef = useRef(null);
  const dispatch = useDispatch();
  const { loading,aiError } = useSelector((state) => state.checkGrammarAi);
  const { examMode } = useSelector((state) => state.Exam);
  const [grammarResult, setGrammarResult] = useState(null);

  const handleCheckGrammar = async () => {
    const userText = textRef.current?.innerText?.trim();
    if (!userText) return alert("Please write something.");
    try {
      const res = await dispatch(
        checkGrammarAI({
          question: question.question_text,
          answer: userText,
        })
      );
     await dispatch(setIsCorrect(res.payload.isCorrect));
      if (res.payload) {
        const html = highlightIssues(userText, res.payload);
        textRef.current.innerHTML = html;
        setGrammarResult(res.payload);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const highlightIssues = (userText, response) => {
    const { corrected_sentence, issues } = response || {};
    let highlightedText = userText;

    if (issues && issues.length > 0) {
      issues.forEach(({ word_or_phrase }) => {
        const regex = new RegExp(`\\b${word_or_phrase}\\b`, "gi");
        highlightedText = highlightedText.replace(
          regex,
          (match) =>
            `<span style="border-bottom: 3px solid red; font-weight: bold;">${match}</span>`
        );
      });
    }

    let html = `<div>${highlightedText}</div>`;
    if (corrected_sentence) {
      html += `<hr style="margin:10px 0"/><div><strong>✅ Corrected Version:</strong><br/>${corrected_sentence}</div>`;
    }

    return html;
  };
  if (aiError)
    return (
      <Alert variant="danger" className="mt-3 text-center">
        Error: {aiError}
      </Alert>
    );
  return (
    <div className="container">
      <h5 className="mt-5">{question.topic}</h5>

      <h3>Comprehension Paragraph</h3>
      <p>{question?.ComprehensionParagraph?.paragraph}</p>
      <h5>
        <b>Q:</b>
        {question.question_text}
      </h5>
      <div
        ref={textRef}
        contentEditable
        style={{
          border: "1px solid gray",
          padding: "10px",
          borderRadius: "5px",
          minHeight: "150px",
          whiteSpace: "pre-wrap",
          outline: "none",
          marginBottom: 20,
        }}
        dir="ltr"
        spellCheck={false}
      />
      {examMode === "exam" && (

      <button className="btn btn-primary" onClick={handleCheckGrammar}>
        {loading.writing ? "Sending..." : "✅Check Answer"}
      </button>
      )}
      {grammarResult?.issues?.length > 0 && (
        <div className="container grammar-box mt-4" dir="ltr">
          <h4 style={{ color: "#ffb347", marginTop: "20px" }}>
            😱 Uh-oh! Here's what we fixed:
          </h4>
          <div className="row">
            {grammarResult.issues.map((issue, index) => (
              <div
                className="col-lg-6 col-md-6 col-sm-12 grammar-issue"
                key={index}
              >
                <p>
                  <strong>🚫 Phrase:</strong>{" "}
                  <span style={{ color: "red" }}>{issue.word_or_phrase}</span>
                </p>
                <p>
                  <strong>💡 Suggestion:</strong>{" "}
                  <span style={{ color: "green" }}>{issue.suggestion}</span>
                </p>
                <p>
                  <strong>🧠 Why?</strong> {issue.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Comprehension;
