import React, { useEffect, useState } from "react";
import Navbar from "react-bootstrap/Navbar";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import InputGroup from "react-bootstrap/InputGroup";
import { FaSearch } from "react-icons/fa";
import "./NavbarAdmin.css";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

const NavbarAdmin = ({ search, setSearch }) => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getUsernameUserLogin = () => {
    try {
      const token = localStorage.getItem("token");
      const decoded = jwtDecode(token);
      setUsername(decoded.username);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsernameUserLogin();
  }, []);

  return (
    <Navbar className="navbar-admin px-4 d-flex justify-content-between">
      <Form className="w-50">
        <InputGroup>
          <InputGroup.Text className="search-icon">
            <FaSearch />
          </InputGroup.Text>

          <Form.Control
            placeholder="Search..........."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </InputGroup>
      </Form>

      <Button
        variant="danger"
        size="sm"
        className="logout-btn"
        onClick={handleLogout}
      >
        Logout
      </Button>
    </Navbar>
  );
};

export default NavbarAdmin;
