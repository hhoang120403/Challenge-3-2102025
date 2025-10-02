// src/components/StudentList.js
import React from "react";

export default function StudentList({ students, onSelect, selectedId, getRiskColor }) {
  return (
    <ul className="student-list">
      {students.map((student) => (
        <li 
          key={student.student_id}
          className={`student-item ${student.student_id === selectedId ? 'selected' : ''}`}
          onClick={() => onSelect(student.student_id)}
        >
          <span className="student-name">{student.student_name}</span>
          <div 
            className="risk-indicator" 
            style={{ backgroundColor: getRiskColor(student.risk_level) }}
            title={`Risk Level: ${student.risk_level}`}
          />
        </li>
      ))}
      {students.length === 0 && (
        <li className="student-item" style={{ justifyContent: 'center', color: '#888' }}>
          Không có sinh viên nào
        </li>
      )}
    </ul>
  );
}
