import { configureStore } from "@reduxjs/toolkit";
import { noteReducer } from "./note/note";

export const store = configureStore({
  reducer: {
    NOTE: noteReducer
  },
});
