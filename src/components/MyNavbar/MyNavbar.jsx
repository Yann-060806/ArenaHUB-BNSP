import { useEffect, useState } from "react";
import {
  Button,
  Container,
  Form,
  Nav,
  Navbar,
  InputGroup,
} from "react-bootstrap";
import { FaSearch, FaUserCircle } from "react-icons/fa";
import "./MyNavbar.css";
import { FaHome, FaInfoCircle, FaFutbol } from "react-icons/fa";
import { IoMdFootball } from "react-icons/io";
import { NavLink, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const MyNavbar = () => {
  const [username, setUsername] = useState();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getUserLogin = () => {
    try {
      const token = localStorage.getItem("token");
      const decoded = jwtDecode(token);
      setUsername(decoded.username);
    } catch (error) {
      console.log(error.response);
    }
  };

  useEffect(() => {
    getUserLogin();
  }, []);

  return (
    <Navbar className="px-3  shadow-sm">
      <Container fluid>
        <Navbar.Brand
          className="fw-bold d-flex align-items-center gap-2"
          style={{ color: "#198754" }}
        >
          <IoMdFootball size={30} color="#6b6868ff" /> ArenaHub
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" />

        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto ms-3">
            <Nav.Link as={NavLink} to={"/home"}>
              <FaHome style={{ marginRight: "5px" }} />
              Home
            </Nav.Link>

            <Nav.Link as={NavLink} to={"/lapangan"}>
              <FaFutbol style={{ marginRight: "5px" }} />
              Lapangan
            </Nav.Link>

            <Nav.Link as={NavLink} to={"/booking/saya"}>
              <FaFutbol style={{ marginRight: "5px" }} />
              Bookingan Saya
            </Nav.Link>

            <Nav.Link as={NavLink} to={"/booking/history/user"}>
              <FaFutbol style={{ marginRight: "5px" }} />
              Riwayat Booking
            </Nav.Link>
          </Nav>

          <div className="d-flex align-items-center gap-2">
            <FaUserCircle size={20} />

            <Button variant="light" size="sm">
              {username}
            </Button>

            <Button variant="danger" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default MyNavbar;
