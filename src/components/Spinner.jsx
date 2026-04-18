import React from "react";
const Spinner = ({
  size = "30px",
  color = "grey",
  thickness = "4px",
  speed = "0.8s",
}) => {
  const spinnerStyle = {
    width: size,
    height: size,
    border: `${thickness} solid rgba(0, 0, 0, 0.1)`,
    borderTop: `${thickness} solid ${color}`,
    borderRadius: "50%",
    animation: `spin ${speed} linear infinite`,
  };

  return (
    <div className="spinner-container">
      {/* Dynamic Keyframes Injection */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          .spinner-container {
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 10px;
          }
        `}
      </style>
      <div style={spinnerStyle} />
    </div>
  );
};

export default Spinner;
