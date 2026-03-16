import { NavLink } from "react-router-dom";
import { FaHome, FaBell, FaNewspaper } from "react-icons/fa";
import { FaChartSimple } from "react-icons/fa6";

const Tabs = () => {
  return (
    <div className="tabs">
      <NavLink to="/home" className={({ isActive }) => `tab-btn ${isActive ? "active" : ""}`}>
        <FaHome /> Home
      </NavLink>

      <NavLink to="/alerts" className={({ isActive }) => `tab-btn ${isActive ? "active" : ""}`}>
        <FaBell /> Alerts
      </NavLink>

      <NavLink to="/trends" className={({ isActive }) => `tab-btn ${isActive ? "active" : ""}`}>
        <FaChartSimple /> Trends
      </NavLink>

      <NavLink to="/news" className={({ isActive }) => `tab-btn ${isActive ? "active" : ""}`}>
        <FaNewspaper /> News
      </NavLink>
    </div>
  );
};

export default Tabs;