import React, { useState } from "react";
import volume from '../assets/volume.png'
import voice from '../assets/voice.gif'
function TextToSpeech({ question }) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [error, setError] = useState("");
  const handleSpeak = () => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(question);
      utterance.lang = "en-US";
      utterance.rate = 1; // speed
      utterance.pitch = 1;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setError("Sorry, your browser does not support text to speech!");
    }
  };
  return (
    <div>
      {" "}
      {/* <button
        onClick={handleSpeak}
        className="bg-blue-500 text-white px-4 py-2 mt-2 rounded"
      >
        Speak
      </button> */}
      {isSpeaking ? (
        <img
          src={voice}
          alt="speaker animation"
          title="speaker animation"
          className="voice_img "
        />
      ) : (
        <img
          src={volume}
          alt="speaker animation"
          title="speaker animation"
          className="voice_img"
        onClick={handleSpeak}
        />
      )}
      {error && <p className="text-danger">{error}</p>}
    </div>
  );
}

export default TextToSpeech;
