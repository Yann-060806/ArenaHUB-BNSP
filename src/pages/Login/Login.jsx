import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import { FaFutbol } from "react-icons/fa";
import Swal from "sweetalert2";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [serverErrors, setServerErrors] = useState({});

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerErrors({});

    const errors = {};
    if (!email) errors.email = "Email wajib diisi";
    if (!password) errors.password = "Password wajib diisi";

    if (Object.keys(errors).length > 0) {
      setServerErrors(errors);
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "https://zaul.petik.or.id/api/auth/login",
        { email, password },
      );

      const token = response.data.token;
      const decoded = jwtDecode(token);

      localStorage.setItem("token", token);

      Swal.fire({
        icon: "success",
        title: "Login Berhasil",
        showConfirmButton: false,
        timer: 1500,
      });

      setTimeout(() => {
        if (decoded.role === "user") {
          navigate("/home", { replace: true });
        } else {
          navigate("/dashboard", { replace: true });
        }
      }, 1500);
    } catch (error) {
      const errorData = error.response?.data;
      const errorsArray = errorData?.data || errorData?.errors;
      const message = errorData?.message || "";

      if (Array.isArray(errorsArray)) {
        const formattedErrors = {};
        errorsArray.forEach((err) => {
          formattedErrors[err.field] = err.message;
        });
        setServerErrors(formattedErrors);
      } else if (message.toLowerCase().includes("email")) {
        setServerErrors({ email: message });
      } else if (message.toLowerCase().includes("password")) {
        setServerErrors({ password: message });
      } else {
        Swal.fire({
          icon: "error",
          title: "Login Gagal",
          text: message || "Terjadi kesalahan pada server",
          confirmButtonColor: "#198754",
        });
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
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Masukkan email"
                    value={email}
                    isInvalid={!!serverErrors.email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setServerErrors((prev) => ({ ...prev, email: null }));
                    }}
                  />
                  <Form.Control.Feedback type="invalid">
                    {serverErrors.email}
                  </Form.Control.Feedback>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Masukkan password"
                    value={password}
                    isInvalid={!!serverErrors.password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setServerErrors((prev) => ({ ...prev, password: null }));
                    }}
                  />
                  <Form.Control.Feedback type="invalid">
                    {serverErrors.password}
                  </Form.Control.Feedback>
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
