import React, { useEffect, useState } from "react";
import { fetchStudents } from "./api";
import StudentList from "./components/StudentList";
import StudentDetail from "./components/StudentDetail";
import ThresholdConfig from "./components/ThresholdConfig";
import "./index.css";

function App() {
  const [students, setStudents] = useState([]);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("name"); // Mặc định sắp xếp theo tên
  const [sortOrder, setSortOrder] = useState("asc"); // Mặc định sắp xếp tăng dần
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStudents()
      .then((res) => {
        setStudents(res);
        setLoading(false);
      })
      .catch((err) => {
        setError("Không thể tải danh sách sinh viên");
        setLoading(false);
      });
  }, []);

  // Lọc sinh viên theo risk_level
  const filtered = students.filter((s) => {
    if (filter === "ALL") return true;
    return s.risk_level === filter;
  });
  
  // Sắp xếp sinh viên
  const sortedStudents = [...filtered].sort((a, b) => {
    let compareA, compareB;
    
    // Xác định giá trị để so sánh dựa trên trường sortBy
    if (sortBy === "name") {
      compareA = a.student_name;
      compareB = b.student_name;
    } else if (sortBy === "risk") {
      // Chuyển đổi risk_level thành giá trị số để so sánh
      const riskValues = { "LOW": 1, "MEDIUM": 2, "HIGH": 3, undefined: 0 };
      compareA = riskValues[a.risk_level] || 0;
      compareB = riskValues[b.risk_level] || 0;
    } else if (sortBy === "id") {
      compareA = a.student_id;
      compareB = b.student_id;
    }
    
    // So sánh và sắp xếp theo thứ tự đã chọn
    if (sortOrder === "asc") {
      return compareA > compareB ? 1 : -1;
    } else {
      return compareA < compareB ? 1 : -1;
    }
  });

  const getRiskColor = (risk) => {
    switch(risk) {
      case "LOW": return "#4CAF50";
      case "MEDIUM": return "#FF9800";
      case "HIGH": return "#F44336";
      default: return "#2196F3";
    }
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <h1>Hệ thống Quản lý Sinh viên</h1>
      </header>
      
      <div className="app-content">
        {/* Panel trái */}
        <div className="left-panel">
          <div className="panel-header">
            <h2>Danh sách sinh viên</h2>
            <div className="filter-container">
              <label>Lọc theo mức độ rủi ro: </label>
              <select 
                className="filter-select"
                value={filter} 
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="ALL">Tất cả</option>
                <option value="LOW">Thấp</option>
                <option value="MEDIUM">Trung bình</option>
                <option value="HIGH">Cao</option>
              </select>
            </div>
            
            <div className="sort-container">
              <div className="sort-row">
                <label>Sắp xếp theo: </label>
                <select 
                  className="sort-select"
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="name">Tên</option>
                  <option value="id">Mã sinh viên</option>
                  <option value="risk">Mức độ rủi ro</option>
                </select>
                
                <button 
                  className={`sort-order-btn ${sortOrder === 'asc' ? 'asc' : 'desc'}`}
                  onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                  title={sortOrder === 'asc' ? 'Sắp xếp tăng dần' : 'Sắp xếp giảm dần'}
                >
                  {sortOrder === 'asc' ? '↑' : '↓'}
                </button>
              </div>
            </div>
          </div>

          {loading && <div className="loading-spinner">Đang tải...</div>}
          {error && <div className="error-message">{error}</div>}
          {!loading && <StudentList 
            students={sortedStudents} 
            onSelect={setSelected} 
            selectedId={selected}
            getRiskColor={getRiskColor}
          />}
        </div>

        {/* Panel phải */}
        <div className="main-panel">
          {selected ? (
            <StudentDetail id={selected} />
          ) : (
            <div className="empty-state">
              <div className="empty-icon">👈</div>
              <p>Vui lòng chọn sinh viên từ danh sách để xem chi tiết</p>
            </div>
          )}
        </div>

        {/* Panel cấu hình */}
        <div className="right-panel">
          <div className="panel-header">
            <h2>Cấu hình</h2>
          </div>
          <ThresholdConfig />
        </div>
      </div>
      
      <footer className="app-footer">
        <p>© 2023 Hệ thống Quản lý Sinh viên</p>
      </footer>
    </div>
  );
}

export default App;
