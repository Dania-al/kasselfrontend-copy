import { useRef, useEffect, useState } from "react";
import "../../Css/grammarChecker.css";
import { FaMicrophone, FaCircle } from "react-icons/fa";
import { BsSignStop } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import spinner from "../../assets/loading-unscreen.gif";
import {
  incrementTimer,
  sendVoiceToAI,
  setAudioData,
  startRecording,
  stopRecording,
  updateLoading,
} from "../../Features/Exam/CheckGrammarAiSlice";
import { setIsCorrect } from "../../Features/Exam/CheckAnswerSlice";
import { Alert } from "react-bootstrap";

const VoiceRecord = ({ question }) => {
  const dispatch = useDispatch();
  // const { isRecording, timer } = useSelector((state) => state.VoiceRecord);
  const { isRecording, timer, audioURL, audioResponseURL, loading, aiError } =
    useSelector((state) => state.checkGrammarAi);
  const [voiceData, setVoiceData] = useState(null);
  const timerRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  const formatTime = (seconds) => {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleStartRecording = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mediaRecorder = new MediaRecorder(stream);

    audioChunksRef.current = [];

    mediaRecorder.ondataavailable = (event) => {
      audioChunksRef.current.push(event.data);
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
      const url = URL.createObjectURL(blob);

      dispatch(
        setAudioData({
          audioURL: url,
          // audioBlob: blob,
        })
      );
    };
    mediaRecorderRef.current = mediaRecorder;
    mediaRecorder.start();
    dispatch(startRecording());
    timerRef.current = setInterval(() => dispatch(incrementTimer()), 1000);
  };
  const handleStopRecording = async () => {
    dispatch(stopRecording());
    clearInterval(timerRef.current);
    dispatch(updateLoading({ key: "audio", value: true }));

    mediaRecorderRef.current.onstop = async () => {
      const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
      dispatch(setAudioData({ audioURL: URL.createObjectURL(blob) }));

      if (!blob || !question) return;

      const res = await dispatch(
        sendVoiceToAI({ blob, question: question.question_text })
      );
      if (sendVoiceToAI.rejected.match(res)) {
        console.error(res.payload || res.error.message);
        return;
      }
      await dispatch(setIsCorrect(res.payload.isCorrect));
      await setVoiceData(res.payload.gptReply);
    };

    mediaRecorderRef.current?.stop();
  };
  if (aiError)
    return (
      <Alert variant="danger" className="mt-3 text-center">
        Error: {aiError}
      </Alert>
    );
  return (
    <div>
      {/* <button className="stop-recording-button" disabled>
                <img src={spinner} alt="spinner loading" height="70px" width="70px" />
              </button> */}
      <h5 className="mb-4">{question.question_text}</h5>

      <div className="audio-recording-container">
        <FaMicrophone
          className="start-recording-button"
          onClick={handleStartRecording}
          style={{
            cursor: isRecording ? "not-allowed" : "pointer",
            opacity: isRecording ? 0.5 : 1,
          }}
          aria-hidden="true"
        />
        <b className="text-danger">Record</b>
        {(isRecording || audioURL) && (
          <div className="recording-contorl-buttons-container">
            <div className="recording-elapsed-time">
              {isRecording && <FaCircle className="red-recording-dot" />}
              <p className="elapsed-time">{formatTime(timer)}</p>
            </div>

            {loading.audio ? (
              <button className="stop-recording-button" disabled>
                <img
                  src={spinner}
                  alt="spinner loading"
                  height="70px"
                  width="70px"
                />
              </button>
            ) : (
              <>
                <button
                  disabled={audioResponseURL}
                  onClick={handleStopRecording}
                  className="stop-recording-button"
                  style={{
                    cursor: !audioResponseURL ? "pointer" : "not-allowed",
                  }}
                >
                  <BsSignStop aria-hidden="true" size={35} />
                </button>
              </>
            )}
          </div>
        )}
      </div>

      <div style={{ padding: 20, margin: "auto" }}>
        {audioResponseURL && (
          <div style={{ marginTop: 20 }}>
            <h4>🔊 Response Playback</h4>
            <audio src={audioResponseURL} controls />
          </div>
        )}
        <p>{voiceData}</p>
      </div>
    </div>
  );
};

export default VoiceRecord;
