import React, { useState } from "react";

export default function ThresholdConfig() {
  const [thresholds, setThresholds] = useState({
    attendThreshold: 0.75,
    completionThreshold: 0.5,
    contactThreshold: 2,
  });

  const handleChange = (e) => {
    setThresholds({ ...thresholds, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    alert("Đã lưu cấu hình thành công!");
    // TODO: gọi API PUT để cập nhật ngưỡng trên backend
  };

  return (
    <div className="threshold-config">
      <div className="config-section">
        <h3>Cấu hình ngưỡng đánh giá</h3>
        <p className="config-description">
          Điều chỉnh các ngưỡng để thay đổi cách hệ thống đánh giá rủi ro bỏ học của sinh viên.
        </p>
        
        <div className="config-form">
          <div className="config-item">
            <label className="config-label">Tỷ lệ tham gia:</label>
            <div className="config-input-container">
              <input
                type="number"
                step="0.05"
                min="0"
                max="1"
                name="attendThreshold"
                value={thresholds.attendThreshold}
                onChange={handleChange}
                className="config-input"
              />
              <span className="config-unit">%</span>
            </div>
          </div>
          
          <div className="config-item">
            <label className="config-label">Tỷ lệ hoàn thành:</label>
            <div className="config-input-container">
              <input
                type="number"
                step="0.05"
                min="0"
                max="1"
                name="completionThreshold"
                value={thresholds.completionThreshold}
                onChange={handleChange}
                className="config-input"
              />
              <span className="config-unit">%</span>
            </div>
          </div>
          
          <div className="config-item">
            <label className="config-label">Số lần liên hệ tối thiểu:</label>
            <div className="config-input-container">
              <input
                type="number"
                step="1"
                min="0"
                name="contactThreshold"
                value={thresholds.contactThreshold}
                onChange={handleChange}
                className="config-input"
              />
              <span className="config-unit">lần</span>
            </div>
          </div>
          
          <button 
            className="save-button"
            onClick={handleSave}
          >
            Lưu cấu hình
          </button>
        </div>
      </div>
    </div>
  );
}
