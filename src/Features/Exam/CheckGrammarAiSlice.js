// src/features/aiTraining/aiTrainingThunks.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../axiosInstances";

const API_URL = import.meta.env.VITE_API_URL;

export const checkGrammarAI = createAsyncThunk(
  "aiTraining/checkGrammarAI",
  async ({ question, answer }, thunkAPI) => {
    try {
      const res = await api.post(
        `${API_URL}/ai-check-answer/check-grammar-ai`,
        {
          question,
          answer,
        },
        { withCredentials: true }
      );
      const raw = res.data.data.replace(/```json\n|```/g, "");
      return JSON.parse(raw);
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err?.response?.data?.message || "Grammar check failed"
      );
    }
  }
);
export const sendVoiceToAI = createAsyncThunk(
  "voiceRecord/sendVoiceToAI",
  async ({ blob, question }, thunkAPI) => {
    try {
      const formData = new FormData();
      formData.append("audio", blob, "voice.webm");
      formData.append("question", question);

      const response = await api.post(
        `${API_URL}/ai-check-answer/send-voice-to-ai`,
        formData,
        { withCredentials: true },
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      // Convert base64 back to Blob
      const audioBlob = new Blob(
        [Uint8Array.from(atob(response.data.audio), (c) => c.charCodeAt(0))],
        { type: "audio/mpeg" }
      );
      const audioURL = URL.createObjectURL(audioBlob);
      const isCorrect = response.data.isCorrect;
      const gptReply = response.data.gptReply;

      return { audioURL, isCorrect, gptReply };
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message || "Failed to send voice."
      );
    }
  }
);
export const getHelp=createAsyncThunk("question/gethelp",async({question},thunkAPI)=>{
  try {
    const res=await api.post(`/ai-check-answer/get-help-ai`,{question},{withCredentials:true});
    return res.data.data
  } catch (error) {
    return thunkAPI.rejectWithValue(error?.response?.data?.message || "Failed to get help for question explanation")
  }
})
export const translateExplanation=createAsyncThunk("question/translate-explanation",async({explanation},thunkAPI)=>{
  try {
    const res=await api.post(`/ai-check-answer/translate-explanation`,{explanation},{withCredentials:true});
    return res.data.data
  } catch (error) {
    return thunkAPI.rejectWithValue(error?.response?.data?.message || "Failed to get help for question explanation")
  }
})
// src/features/aiTraining/aiTrainingSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  message: "",
  loading: {
    audio: false,
    writing: false,
  },
  isRecording: false,
  timer: 0,
  audioURL: "",
  // audioBlob: null,
  audioResponseURL: "",
  aiError: null,
    helpData:null,

};

const CheckGrammarAi = createSlice({
  name: "checkGrammarAi",
  initialState,
  reducers: {
    startRecording: (state) => {
      state.isRecording = true;
      state.timer = 0;
    },
    stopRecording: (state) => {
      state.isRecording = false;
    },
    incrementTimer: (state) => {
      state.timer += 1;
    },
    updateLoading: (state, action) => {
      const { key, value } = action.payload;
      state.loading[key] = value;
    },
    setAudioData: (state, action) => {
      const { audioURL, audioResponseURL } = action.payload;
      state.audioURL = audioURL;
      // state.audioBlob = audioBlob;
      state.audioResponseURL = audioResponseURL;
    },
    resetRecording: (state) => {
      state.audioURL = null;
      state.audioResponseURL = null;
    },
       setHelpData:(state,action)=>{
      state.helpData=null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendVoiceToAI.pending, (state) => {
        state.loading.audio = true;
        state.aiError = null;
      })
      .addCase(sendVoiceToAI.fulfilled, (state, action) => {
        state.audioResponseURL = action.payload.audioURL; // move this line here from voiceRecordSlice
        state.loading.audio = false;
        state.aiError = null;
      })
      .addCase(sendVoiceToAI.rejected, (state, action) => {
        state.loading.audio = false;
        state.aiError = action.payload;
      })
      .addCase(checkGrammarAI.pending, (state) => {
        state.loading.writing = true;
        state.aiError = null;
      })
      .addCase(checkGrammarAI.fulfilled, (state, action) => {
        state.correctedGrammar = action.payload;
        state.isCorrect = action.payload.isCorrect;
        state.loading.writing = false;
        state.aiError = null;
      })
      .addCase(checkGrammarAI.rejected, (state, action) => {
        state.loading.writing = false;
        state.aiError = action.payload;
      })
       // // HELP AI
      .addCase(getHelp.pending,(state)=>{
        state.loading.writing=true;
        state.aiError=null;
      })
      .addCase(getHelp.fulfilled,(state,action)=>{
        state.loading.writing=false;
        state.helpData=action.payload;
      })
      .addCase(getHelp.rejected,(state,action)=>{
        state.loading.writing=false;
        state.aiError=action.payload;
      })
       // TRANSLATE EXPLANATION
      .addCase(translateExplanation.pending,(state)=>{
        state.loading.writing=true;
        state.aiError=null;
      })
      .addCase(translateExplanation.fulfilled,(state,action)=>{
        state.loading.writing=false;
        state.helpData=action.payload;
      })
      .addCase(translateExplanation.rejected,(state,action)=>{
        state.loading.writing=false;
        state.aiError=action.payload;
      })
  },
});
// export const getAllAiTrainingQ=(state)=>state.AiTraining
export const {
  startRecording,
  stopRecording,
  incrementTimer,
  setAudioData,
  updateLoading,
  resetRecording,
  setHelpData
} = CheckGrammarAi.actions;

export default CheckGrammarAi.reducer;
