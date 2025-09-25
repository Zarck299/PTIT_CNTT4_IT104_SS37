import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "./store/store";
import { getAllStudent, addStudent, updateStudent, deleteStudent } from "./store/slice/studentSlice";
import type { Student } from "./utils/types";
import StudentForm from "./features/students/StudentForm";
import "./App.css";

function App() {
  const dispatch = useDispatch<AppDispatch>();
  const students = useSelector((state: RootState) => state.students.students);
  const [loading, setLoading] = useState(true);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("A→Z");

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    dispatch(getAllStudent()).finally(() => setLoading(false));
  }, [dispatch]);

  const openAddForm = () => {
    setEditingStudent(null);
    setIsFormOpen(true);
  };

  const openEditForm = (student: Student) => {
    setEditingStudent(student);
    setIsFormOpen(true);
  };

  const handleSubmit = (data: Student) => {
    // Giả định StudentForm đã validate và chỉ truyền dữ liệu hợp lệ
    if (editingStudent) {
      dispatch(updateStudent(data)).then(() => {
        setIsFormOpen(false);
        nameInputRef.current?.focus(); // Focus vào input sau khi update
      });
    } else {
      dispatch(addStudent(data)).then(() => {
        setIsFormOpen(false);
        nameInputRef.current?.focus(); // Focus vào input sau khi add
      });
    }
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Bạn có chắc muốn xóa ${name}?`)) {
      dispatch(deleteStudent(id));
    }
  };

  const filteredAndSortedStudents = [...students]
    .filter((student) => student.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => (sortOrder === "A→Z" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)));

  return (
    <div className="max-w-2xl mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center">🎓 Student Manager</h1>

      <button className="mb-4 bg-blue-500 text-white px-4 py-2 rounded" onClick={openAddForm}>
        ADD STUDENT
      </button>

      <div className="flex mb-4 space-x-4">
        <input
          ref={nameInputRef} 
          type="text"
          placeholder="Tìm theo tên"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1 p-2 border rounded"
        />
        <select value="Tất cả" className="p-2 border rounded" disabled>
          <option>Tất cả</option>
        </select>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="p-2 border rounded"
        >
          <option>A→Z</option>
          <option>Z→A</option>
        </select>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={() => {
            setSearchTerm("");
            setSortOrder("A→Z");
          }}
        >
          CLEAR
        </button>
      </div>

      {loading ? (
        <p className="text-center py-4">Đang tải dữ liệu...</p>
      ) : (
        <div className="space-y-4">
          {filteredAndSortedStudents.map((student) => (
            <div key={student.id} className="p-4 bg-white rounded shadow flex justify-between items-center">
              <div>
                <h3 className="font-bold">{student.name}</h3>
                <p>Tuổi: {student.age}</p>
                <p>Lớp: {student.grade}</p>
              </div>
              <div className="space-x-2 flex">
                <button
                  className="text-blue-500"
                  onClick={() => openEditForm(student)}
                  title="Edit"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </button>
                <button
                  className="text-red-500"
                  onClick={() => handleDelete(student.id, student.name)}
                  title="Delete"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isFormOpen && (
        <StudentForm
          open={isFormOpen}
          initial={editingStudent ?? undefined}
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleSubmit}
          existingNames={students.map((s) => s.name)}
        />
      )}
    </div>
  );
}

export default App;