import React from "react";
import { Navbar, Container, Nav, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "./NavbarLanding.css";

const NavbarLanding = () => {
  const navigate = useNavigate();

  return (
    <Navbar expand="lg" className="navbar-landing fixed-top">
      <Container>
        <Navbar.Brand href="#top" className="brand">
          ⚽ ArenaHub
        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>
          <Nav className="ms-auto align-items-center gap-3">
            <Nav.Link href="#about">Tentang</Nav.Link>
            <Nav.Link href="#features">Fitur</Nav.Link>
            <Nav.Link href="#testimoni">Testimoni</Nav.Link>

            <Button
              className="btn-login"
              variant="outline-success"
              onClick={() => navigate("/login")}
            >
              Login
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavbarLanding;
