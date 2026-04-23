import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import "./MySidebar.css";
import { IoStatsChartSharp } from "react-icons/io5";
import { TbSoccerField } from "react-icons/tb";
import {
  FaClipboardList,
  FaUser,
  FaHistory,
  FaChevronLeft,
} from "react-icons/fa";
import { IoFootball } from "react-icons/io5";

const MySidebar = ({ collapsed, onToggle }) => {
  return (
    <div className={`sidebar-wrapper ${collapsed ? "collapsed" : ""}`}>
      <button className="sidebar-toggle" onClick={onToggle}>
        <FaChevronLeft />
      </button>

      <div className="sidebar-logo">
        <div className="logo-icon">
          <IoFootball className="text-light" style={{ fontSize: "30px" }} />
        </div>
        <div>
          <h5 className="logo-text mb-0">ArenaHub</h5>
          <small className="logo-sub">Futsal Booking</small>
        </div>
      </div>

      <div className="sidebar-section-label">Menu</div>

      <Nav className="sidebar-nav flex-column">
        <Nav.Link as={NavLink} to="/dashboard" end>
          <span className="nav-icon">
            <IoStatsChartSharp />
          </span>
          <span className="nav-label">Dashboard</span>
        </Nav.Link>

        <Nav.Link as={NavLink} to="/dashboard/booking">
          <span className="nav-icon">
            <FaClipboardList />
          </span>
          <span className="nav-label">Bookingan</span>
        </Nav.Link>

        <Nav.Link as={NavLink} to="/dashboard/lapangan">
          <span className="nav-icon">
            <TbSoccerField />
          </span>
          <span className="nav-label">Lapangan</span>
        </Nav.Link>

        <Nav.Link as={NavLink} to="/dashboard/users">
          <span className="nav-icon">
            <FaUser />
          </span>
          <span className="nav-label">Users</span>
        </Nav.Link>

        <Nav.Link as={NavLink} to="/dashboard/history/admin">
          <span className="nav-icon">
            <FaHistory />
          </span>
          <span className="nav-label">History</span>
        </Nav.Link>
      </Nav>
    </div>
  );
};

export default MySidebar;
