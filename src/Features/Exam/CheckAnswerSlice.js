import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../axiosInstances";
import axios from "axios";
import { nextQuestion } from "./ExamSlice";
// import { checkGrammarAI, resetRecording } from "./CheckGrammarAiSlice";
const API_URL = import.meta.env.VITE_API_URL;

export const checkAnswerEnglish = createAsyncThunk(
  "EnglishLevel/check-answer",
  async ({ question_id, studentAnswer }, thunkAPI) => {
    try {
      const res = await axios.post(
        `${API_URL}/questions/check-answer`,
        { question_id, studentAnswer },
        { withCredentials: true}
      );
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Error");
    }
  }
);

const checkAnswerSlice = createSlice({
  name: "checkAnswer",
  initialState: {
    isCorrect: null,
    correctAnswer: null,
    loading: false,
    apiError: null,
  },
  reducers: {
    resetAnswer: (state) => {
      state.isCorrect = null;
      state.correctAnswer = null;
      state.apiError = null;
    },
    setCorrectAnswer: (state, action) => {
      state.correctAnswer = action.payload;
    },
    setIsCorrect:(state,action)=>{
      state.isCorrect=action.payload
    },
 
  },
  extraReducers: (builder) => {
    builder
      .addCase(checkAnswerEnglish.pending, (state) => {
        state.loading = true;
        state.apiError = null;
      })
      .addCase(checkAnswerEnglish.fulfilled, (state, action) => {
        state.loading = false;
        state.isCorrect = action.payload.isCorrect; // result (true/false)
        state.correctAnswer = action.payload.correct_answer;
      })
      .addCase(checkAnswerEnglish.rejected, (state, action) => {
        state.loading = false;
        state.apiError = action.payload || "Something went wrong";
      })
      .addCase(nextQuestion.pending, (state) => {
        state.loading = true;
        state.apiError = null;
        state.helpData=null
      })
      .addCase(nextQuestion.fulfilled, (state) => {
        state.loading = false;
        state.isCorrect = null;
        state.correctAnswer = null;
        state.apiError = null;
      })
      .addCase(nextQuestion.rejected, (state, action) => {
        state.loading = false;
        state.apiError =action.payload || action.error.message ;
      });
  },
});

export const { resetAnswer, setCorrectAnswer,setIsCorrect} =
  checkAnswerSlice.actions;

export default checkAnswerSlice.reducer;
