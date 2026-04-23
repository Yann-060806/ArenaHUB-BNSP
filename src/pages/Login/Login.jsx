import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaFutbol } from "react-icons/fa";
import "./Login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [errorUsername, setErrorUsername] = useState("");
  const [errorPassword, setErrorPassword] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrorUsername("");
    setErrorPassword("");
    setSuccessMsg("");
    setLoading(true);

    try {
      const response = await axios.post(
        "https://zaul.petik.or.id/api/auth/login",
        {
          username,
          password,
        },
      );

      const token = response.data.token;
      const decoded = jwtDecode(token);

      localStorage.setItem("token", token);

      setSuccessMsg("Login berhasil!");

      setTimeout(() => {
        if (decoded.role === "user") {
          navigate("/home", { replace: true });
        } else {
          navigate("/dashboard", { replace: true });
        }
      }, 1000);
    } catch (error) {
      console.log(error.response);

      const message = error.response?.data?.message || "";

      if (message.toLowerCase().includes("username")) {
        setErrorUsername(message);
      } else if (message.toLowerCase().includes("password")) {
        setErrorPassword(message);
      } else {
        setErrorPassword("Login gagal, cek kembali data");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) return;

    try {
      const decoded = jwtDecode(token);

      if (decoded.role === "user") {
        navigate("/home", { replace: true });
      } else {
        navigate("/dashboard", { replace: true });
      }
    } catch (err) {
      localStorage.removeItem("token");
    }
  }, []);

  return (
    <div className="login-page">
      <Container fluid>
        <Row className="min-vh-100">
          <Col
            md={6}
            className="d-none d-md-flex flex-column justify-content-center align-items-center login-left"
          >
            <div className="text-center text-white">
              <FaFutbol size={100} className="mb-3" />
              <h1 className="fw-bold">ArenaHub</h1>
              <p>Booking lapangan futsal jadi lebih mudah</p>
            </div>
          </Col>

          <Col
            md={6}
            className="d-flex justify-content-center align-items-center"
          >
            <Card className="login-card p-4">
              <h3 className="text-center mb-4 fw-bold text-success">Login</h3>

              <Form onSubmit={handleSubmit}>
                {successMsg && (
                  <div className="alert alert-success text-center py-2">
                    {successMsg}
                  </div>
                )}

                <Form.Group className="mb-3">
                  <Form.Label>Username</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Masukkan username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setErrorUsername("");
                    }}
                  />
                  {errorUsername && (
                    <span className="text-danger small">{errorUsername}</span>
                  )}
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Masukkan password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrorPassword("");
                    }}
                  />
                  {errorPassword && (
                    <span className="text-danger small">{errorPassword}</span>
                  )}
                </Form.Group>

                <Button
                  type="submit"
                  variant="success"
                  className="w-100 mt-3"
                  disabled={loading}
                >
                  {loading ? "Loading..." : "Login"}
                </Button>
              </Form>

              <p className="text-center mt-3 small">
                Belum punya akun?{" "}
                <NavLink
                  to={"/register"}
                  style={{ color: "#166816ff", textDecoration: "none" }}
                >
                  Daftar
                </NavLink>
              </p>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;
