// src/components/StudentDetail.js
import React, { useEffect, useState } from "react";
import { fetchStudentDetail, evaluateStudent } from "../api";
import RiskBadge from "./RiskBadge";

export default function StudentDetail({ id }) {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [evaluating, setEvaluating] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetchStudentDetail(id)
      .then(data => {
        setStudent(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching student details:", err);
        setLoading(false);
      });
  }, [id]);

  const handleEvaluate = async () => {
    try {
      setEvaluating(true);
      const result = await evaluateStudent(id);
      setStudent(result);
    } catch (err) {
      console.error("Error evaluating student:", err);
    } finally {
      setEvaluating(false);
    }
  };

  if (loading) return <div className="loading-spinner">Đang tải thông tin sinh viên...</div>;

  return (
    <div className="student-detail">
      <div className="detail-header">
        <h2>{student.student_name}</h2>
        {student.risk_level && (
          <div className="risk-badge">
            <RiskBadge level={student.risk_level} />
          </div>
        )}
      </div>
      
      <div className="detail-content">
        <div className="detail-section">
          <h3>Thông tin cơ bản</h3>
          <div className="detail-row">
            <span className="detail-label">Mã sinh viên:</span>
            <span className="detail-value">{student.student_id}</span>
          </div>
          {student.class_id && (
            <div className="detail-row">
              <span className="detail-label">Lớp:</span>
              <span className="detail-value">{student.class_id}</span>
            </div>
          )}
        </div>
        
        <div className="detail-section">
          <h3>Đánh giá rủi ro</h3>
          <div className="detail-row">
            <span className="detail-label">Trạng thái:</span>
            <span className="detail-value">
              {student.risk_level ? (
                <RiskBadge level={student.risk_level} />
              ) : (
                "Chưa đánh giá"
              )}
            </span>
          </div>
          
          <button 
            className="evaluate-button"
            onClick={handleEvaluate}
            disabled={evaluating}
          >
            {evaluating ? "Đang đánh giá..." : "Đánh giá rủi ro bỏ học"}
          </button>
        </div>
      </div>
    </div>
  );
}
