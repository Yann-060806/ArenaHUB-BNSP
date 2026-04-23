import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Col, Container, Row } from "react-bootstrap";
import { FaFileAlt } from "react-icons/fa";
import Form from "react-bootstrap/Form";
import axiosInstance from "../../utils/axiosInstance";
import img from "../../assets/editUser.svg";

const EditUsers = () => {
  const navigate = useNavigate();
  const [nama, setNama] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const { id } = useParams();

  const getUsersById = async () => {
    try {
      const users = await axiosInstance.get(`/users/cari/${id}`);

      setNama(users.data.data.nama);
      setUsername(users.data.data.username);
      setPassword(users.data.data.password);
      setPreview(users.data.data.role);
    } catch (error) {
      console.log(error.response);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.patch(`/users/ubah/${id}`, {
        nama,
        username,
        password,
        role,
      });
      navigate(-1);
    } catch (error) {
      console.log(error.response);
    }
  };

  useEffect(() => {
    getUsersById();
  }, []);

  return (
    <div>
      <Container>
        <h3
          style={{
            color: "#116b19ff",
            fontFamily: "monserat",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "100px",
            fontSize: "40px",
          }}
        >
          Edit User
        </h3>
        <Row>
          <Col md={6}>
            <Form onSubmit={handleSubmit}>
              <Form.Group>
                <Form.Label>Nama</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukan nama..."
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Username</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukan username..."
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukan password..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Role</Form.Label>
                <Form.Select
                  onChange={(e) => setRole(e.target.value)}
                  value={role}
                >
                  <option value="" hidden>
                    Pilih role
                  </option>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </Form.Select>
              </Form.Group>

              <Button
                className="mt-3 me-2"
                variant="danger"
                onClick={() => navigate(-1)}
              >
                Batal
              </Button>
              <Button className="mt-3" variant="success" type="submit">
                <FaFileAlt /> Simpan
              </Button>
            </Form>
          </Col>
          <Col md={6}>
            <img src={img} alt="foto" height={500} width={600} />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default EditUsers;
