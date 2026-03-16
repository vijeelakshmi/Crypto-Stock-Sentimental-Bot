const AlertItem = ({ icon, color, title, message, time }) => {
  const borderColorStyle = { borderLeftColor: color };
  return (
    <div className="alert-item" style={borderColorStyle}>
      <span className="alert-icon">{icon}</span>
      <div className="alert-content">
        <strong>{title}:</strong> {message}
        <div className="alert-time">{time}</div>
      </div>
    </div>
  );
};

export default AlertItem;