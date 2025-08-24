import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import api from "../../axiosInstances";
const API_URL = import.meta.env.VITE_API_URL;

export const startEnglishSession = createAsyncThunk(
  "session/startEnglishSession",
  async (_, thunkAPI) => {
    try {
      const res = await api.post(`/exam-session/start-english-session`, {
        withCredentials: true,
      });

      return res.data.exam_session_id;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message || "Failed to start session"
      );
    }
  }
);
export const fetchEnglishQuestions = createAsyncThunk(
  "questions/fetchEnglishQuestions",
  async ({ level_id, qType_id, topics }, thunkAPI) => {
    try {
      const res = await api.get(
        `${API_URL}/questions/get-Ques-ByLevel-QType-topic/${level_id}/${qType_id}`,
        { params: { topic_ids: topics.join(",") }, withCredentials: true }
      );
      //  const checkboxQuestions = res.data.filter(
      //   (q) => q.subType === "remember me"
      // );    console.log("ques",checkboxQuestions)
      // return checkboxQuestions;
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message || "Failed to fetch questions"
      );
    }
  }
);

export const nextQuestion = createAsyncThunk(
  "question/nextQuestion",
  async ({ exam_session_id, question_id, isCorrect }, thunkAPI) => {
    try {
      const resNextQues = await api.post(
        `${API_URL}/exam-session/create-eng-response`,
        { exam_session_id, question_id, isCorrect },
        { withCredentials: true }
      );

      return resNextQues.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message || "next Question failed"
      );
    }
  }
);
export const finishAndGetScoreSession = createAsyncThunk(
  "session/finishGetEnglishSession",
  async ({ exam_session_id }, thunkAPI) => {
    try {
      const res = await api.post(
        "/exam-session/finish-eng-session",
        { exam_session_id },
        { withCredentials: true }
      );
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message || "finish-eng-session failed"
      );
    }
  }
);

export const getFinalExamQues = createAsyncThunk(
  "final-exam/get-final-exam-ques",
  async (_, thunkAPI) => {
    try {
      const res = await api.get(`/questions/final-exam-ques`, {
        withCredentials: true,
      });
    const checkboxQuestions = res?.data?.questions?.filter(
  (q) => q.QuestionType?.qType === "Speaking"
);

console.log("ques", checkboxQuestions);
return checkboxQuestions;

      // return res.data.questions;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message || "Failed to get final exam question"
      );
    }
  }
);
const ExamSlice = createSlice({
  name: "Exam",
  initialState: {
    data: [],
    scoreData: null,
    loading: false,
    message: null,
    error: null,
    examMode: null,
  },
  reducers: {
    setExamMode: (state, action) => {
      state.examMode = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      //START ENGLISH SESSION
      .addCase(startEnglishSession.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(startEnglishSession.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload;
        state.error = null;
      })
      .addCase(startEnglishSession.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      //GET ENGLISH QUESTION
      .addCase(fetchEnglishQuestions.pending, (state) => {
        state.loading = true;
        state.message = null;
      })
      .addCase(fetchEnglishQuestions.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message || null;
        state.data = action.payload;
      })
      .addCase(fetchEnglishQuestions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })
      //SCORE OF SESSION
      .addCase(finishAndGetScoreSession.pending, (state) => {
        state.loading = true;
      })
      .addCase(finishAndGetScoreSession.fulfilled, (state, action) => {
        state.loading = false;
        state.scoreData = action.payload;
        state.error = null;
      })
      .addCase(finishAndGetScoreSession.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      //FINAL EXAM QUESTION
      .addCase(getFinalExamQues.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getFinalExamQues.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(getFinalExamQues.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export const { setExamMode } = ExamSlice.actions;
export default ExamSlice.reducer;
