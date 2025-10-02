// src/api.js
const API_URL = "http://localhost:3000"; // backend bạn chạy

export const fetchStudents = async () => {
  const res = await fetch(`${API_URL}/students`);
  return res.json();
};

export const fetchStudentDetail = async (id) => {
  const res = await fetch(`${API_URL}/students/${id}`, { method: "POST" });
  return res.json();
};

export const evaluateStudent = async (id) => {
  const res = await fetch(`${API_URL}/students/${id}/evaluate`, { method: "POST" });
  return res.json();
};
