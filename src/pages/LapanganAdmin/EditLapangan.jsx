import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Col, Container, Row } from "react-bootstrap";
import { FaFileAlt } from "react-icons/fa";
import Form from "react-bootstrap/Form";
import axiosInstance from "../../utils/axiosInstance";
import img from "../../assets/editLapangan.svg";

const EditLapangan = () => {
  const navigate = useNavigate();
  const [namaLapangan, setNamaLapangan] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [harga, setHarga] = useState(0);
  const [foto, setFoto] = useState(null);
  const [preview, setPreview] = useState(null);

  const { id } = useParams();

  const getLapanganById = async () => {
    try {
      const lapangan = await axiosInstance.get(`/lapangan/cari/${id}`);

      setNamaLapangan(lapangan.data.data.nama_lapangan);
      setLokasi(lapangan.data.data.lokasi);
      setHarga(lapangan.data.data.harga);
      setPreview(lapangan.data.data.url);
    } catch (error) {
      console.log(error.response);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.patch(
        `/lapangan/ubah/${id}`,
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

  const handleChangeImage = (e) => {
    const file = e.target.files[0];
    setFoto(file);
    setPreview(URL.createObjectURL(file));
  };

  useEffect(() => {
    getLapanganById();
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
          Edit Lapangan
        </h3>
        <Row>
          <Col md={6}>
            <Form onSubmit={handleSubmit}>
              <Form.Group>
                <Form.Label>Nama Lapangan</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukan nama lapangan..."
                  value={namaLapangan}
                  onChange={(e) => setNamaLapangan(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Lokasi</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Masukan lokasi..."
                  value={lokasi}
                  onChange={(e) => setLokasi(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Harga</Form.Label>
                <Form.Control
                  type="number"
                  placeholder="Masukan harga per jam..."
                  value={harga}
                  onChange={(e) => setHarga(e.target.value)}
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Foto</Form.Label>
                <Form.Control
                  type="file"
                  id="foto"
                  accept="image/*"
                  placeholder="Masukan foto..."
                  onChange={handleChangeImage}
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
          <Col md={6}>
            <img src={img} alt="foto" width={650} />
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default EditLapangan;
