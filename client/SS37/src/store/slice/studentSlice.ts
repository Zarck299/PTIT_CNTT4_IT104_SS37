import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";
import type { Student } from "../../utils/types";
export const getAllStudent = createAsyncThunk<Student[]>(
  "students/getAll",
  async () => {
    const res = await axios.get<Student[]>("http://localhost:8080/students");
    return res.data;
  }
);
export const addStudent = createAsyncThunk<Student, Student>(
  "students/add",
  async (new_student) => {
    const res = await axios.post<Student>(
      "http://localhost:8080/students",
      new_student
    );
    return res.data;
  }
);
export const updateStudent = createAsyncThunk<Student, Student>(
  "students/update",
  async (student) => {
    const res = await axios.put<Student>(
      `http://localhost:8080/students/${student.id}`,
      student
    );
    return res.data;
  }
);
export const deleteStudent = createAsyncThunk<string, string>(
  "students/delete",
  async (id) => {
    await axios.delete(`http://localhost:8080/students/${id}`);
    return id;
  }
);
interface StudentState {
  students: Student[];
  loading: boolean;
  error?: string | null;
}

const initialState: StudentState = {
  students: [],
  loading: false,
  error: null,
};

const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllStudent.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllStudent.fulfilled, (state, action: PayloadAction<Student[]>) => {
        state.loading = false;
        state.students = action.payload;
      })
      .addCase(getAllStudent.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Failed to fetch students";
      })
      .addCase(addStudent.fulfilled, (state, action: PayloadAction<Student>) => {
        state.students.push(action.payload);
      })
      .addCase(addStudent.rejected, (state, action) => {
        state.error = action.error.message ?? "Failed to add student";
      })
      .addCase(updateStudent.fulfilled, (state, action: PayloadAction<Student>) => {
        const idx = state.students.findIndex((s) => s.id === action.payload.id);
        if (idx !== -1) state.students[idx] = action.payload;
      })
      .addCase(updateStudent.rejected, (state, action) => {
        state.error = action.error.message ?? "Failed to update student";
      })
      .addCase(deleteStudent.fulfilled, (state, action: PayloadAction<string>) => {
        state.students = state.students.filter((s) => s.id !== action.payload);
      })
      .addCase(deleteStudent.rejected, (state, action) => {
        state.error = action.error.message ?? "Failed to delete student";
      });
  },
});

export default studentSlice.reducer;
