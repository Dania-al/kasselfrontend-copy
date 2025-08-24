import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../Features/Auth/authSlice";
import ExamReducer from "../Features/Exam/ExamSlice";
import CheckAnswerReducer from "../Features/Exam/CheckAnswerSlice";
import CheckGrammarAiReducer from "../Features/Exam/CheckGrammarAiSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    Exam: ExamReducer,
    checkAnswer: CheckAnswerReducer,
    checkGrammarAi: CheckGrammarAiReducer,
  },
});
