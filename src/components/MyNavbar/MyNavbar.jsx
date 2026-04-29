import { useEffect, useState } from "react";
import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { FaUserCircle, FaHome, FaFutbol } from "react-icons/fa";
import { IoMdFootball } from "react-icons/io";
import { NavLink, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import "./MyNavbar.css";

const MyNavbar = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getUserLogin = () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const decoded = jwtDecode(token);
      // Cek apakah menggunakan nama, name, atau username
      const name = decoded.nama || decoded.name || decoded.username;
      setUsername(name);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUserLogin();
  }, []);

  return (
    <Navbar expand="lg" className="navbar-custom px-3 shadow-sm sticky-top">
      <Container fluid>
        <Navbar.Brand className="fw-bold d-flex align-items-center gap-2 brand" as={NavLink} to="/home">
          <IoMdFootball size={28} className="text-success" />
          <span className="brand-text">ArenaHub</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" />

        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto ms-lg-4 gap-2">
            <Nav.Link as={NavLink} to="/home" className="nav-item-custom">
              <FaHome className="me-1 icon-nav" />
              Home
            </Nav.Link>

            <Nav.Link as={NavLink} to="/lapangan" className="nav-item-custom">
              <FaFutbol className="me-1 icon-nav" />
              Lapangan
            </Nav.Link>

            <Nav.Link as={NavLink} to="/booking/saya" className="nav-item-custom">
              <FaFutbol className="me-1 icon-nav" />
              Bookingan Saya
            </Nav.Link>

            <Nav.Link as={NavLink} to="/booking/history/user" className="nav-item-custom">
              <FaFutbol className="me-1 icon-nav" />
              Riwayat Booking
            </Nav.Link>
          </Nav>

          <div className="user-section d-flex align-items-center gap-3">
            <div className="user-info d-flex align-items-center gap-2">
              <FaUserCircle size={24} className="text-success" />
              <span className="user-name fw-semibold text-dark">
                {username || "User"}
              </span>
            </div>

            <Button
              variant="danger"
              size="sm"
              onClick={handleLogout}
              className="rounded-pill px-3 fw-bold logout-btn"
            >
              Logout
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default MyNavbar;
