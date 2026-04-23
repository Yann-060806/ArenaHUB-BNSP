import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaFutbol } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import "./Register.css";
import axios from "axios";

const Register = () => {
  const [nama, setNama] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://zaul.petik.or.id/api/auth/register", {
        nama,
        username,
        password,
      });
      navigate(-1);
    } catch (error) {
      console.log(error.response);
    }
  };

  return (
    <div className="register-page">
      <Container fluid>
        <Row className="min-vh-100">
          <Col
            md={6}
            className="d-flex justify-content-center align-items-center"
          >
            <Card className="register-card p-4">
              <h3 className="text-center mb-4 fw-bold text-success">Daftar</h3>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>Nama</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Masukkan nama"
                    onChange={(e) => setNama(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Username</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Masukkan username"
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Masukkan password"
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </Form.Group>

                <Button variant="success" className="w-100 mt-3" type="submit">
                  Daftar
                </Button>
              </Form>

              <p className="text-center mt-3 small">
                Sudah punya akun?{" "}
                <NavLink
                  to={"/login"}
                  style={{ color: "#166816ff", textDecoration: "none" }}
                >
                  Login
                </NavLink>
              </p>
            </Card>
          </Col>

          <Col
            md={6}
            className="d-none d-md-flex flex-column justify-content-center align-items-center register-right"
          >
            <div className="text-center text-white">
              <FaFutbol size={80} className="mb-3" />
              <h1 className="fw-bold">ArenaHub</h1>
              <p>Buat akun dan mulai booking sekarang ⚽</p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Register;
