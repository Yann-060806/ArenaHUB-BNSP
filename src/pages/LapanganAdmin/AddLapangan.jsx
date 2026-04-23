import React, { useEffect, useState } from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { FaFileAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import img from "../../assets/addLapangan.svg";

const AddLapangan = () => {
  const [namaLapangan, setNamaLapangan] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [harga, setHarga] = useState(0);
  const [foto, setFoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {}, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post(
        "/lapangan/tambah",
        {
          nama_lapangan: namaLapangan,
          lokasi,
          harga,
          foto,
        },
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      navigate(-1);
    } catch (error) {
      console.log(error.response);
    }
  };

  const handleChangeImg = (e) => {
    const file = e.target.files[0];
    setFoto(file);
    setPreview(URL.createObjectURL(file));
  };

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
          Tambah Lapangan
        </h3>
        <Row>
          <Col md={6}>
            <img src={img} alt="foto" height={500} width={600} />
          </Col>
          <Col md={6}>
            <Form onSubmit={handleSubmit}>
              <Form.Group>
                <Form.Label>Nama Lapangan</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukan nama lapangan..."
                  onChange={(e) => setNamaLapangan(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Lokasi</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukan lokasi..."
                  onChange={(e) => setLokasi(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Harga</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Masukan harga per jam..."
                  onChange={(e) => setHarga(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Foto</Form.Label>
                <Form.Control
                  type="file"
                  placeholder="Masukan foto..."
                  onChange={handleChangeImg}
                />
                {preview && (
                  <img src={preview} alt="image-preview" width={220} />
                )}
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
        </Row>
      </Container>
    </div>
  );
};

export default AddLapangan;
