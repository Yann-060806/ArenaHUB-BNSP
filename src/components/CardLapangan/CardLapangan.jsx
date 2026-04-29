import React, { useEffect, useState } from "react";
import { Row, Col, Card, Button } from "react-bootstrap";
import axios from "axios";
import axiosInstance from "../../utils/axiosInstance";
import { useNavigate } from "react-router-dom";
import { FaLocationDot } from "react-icons/fa6";
import "./CardLapangan.css";

const CardLapangan = ({ search = "", limit }) => {
  const [lapangan, setLapangan] = useState([]);

  const [provinces, setProvinces] = useState([]);
  const [regencies, setRegencies] = useState([]);
  const [districts, setDistricts] = useState([]);

  const navigate = useNavigate();

  const getLapangan = async () => {
    try {
      const res = await axiosInstance.get("/lapangan");
      setLapangan(res.data.data);
    } catch (error) {
      console.log("ERROR LAPANGAN:", error.response);
    }
  };

  useEffect(() => {
    const fetchNeededWilayah = async () => {
      if (lapangan.length === 0) return;

      const provIds = [...new Set(lapangan.map((l) => l.provinsi_id))].filter(
        Boolean,
      );
      const kabIds = [...new Set(lapangan.map((l) => l.kota_id))].filter(
        Boolean,
      );
      const kecIds = [...new Set(lapangan.map((l) => l.kecamatan_id))].filter(
        Boolean,
      );

      try {
        const provRes = await Promise.all(
          provIds.map((id) =>
            axios.get(
              `https://www.emsifa.com/api-wilayah-indonesia/api/province/${id}.json`,
            ),
          ),
        );
        setProvinces(provRes.map((r) => r.data));

        const kabRes = await Promise.all(
          kabIds.map((id) =>
            axios.get(
              `https://www.emsifa.com/api-wilayah-indonesia/api/regency/${id}.json`,
            ),
          ),
        );
        setRegencies(kabRes.map((r) => r.data));

        const kecRes = await Promise.all(
          kecIds.map((id) =>
            axios.get(
              `https://www.emsifa.com/api-wilayah-indonesia/api/district/${id}.json`,
            ),
          ),
        );
        setDistricts(kecRes.map((r) => r.data));
      } catch (err) {
        console.error("Gagal ambil wilayah:", err);
      }
    };

    fetchNeededWilayah();
  }, [lapangan]);

  useEffect(() => {
    getLapangan();
  }, []);

  const getName = (list, id) => {
    if (!list || list.length === 0) return "-";

    const found = list.find((item) => String(item.id) === String(id));

    return found ? found.name : "-";
  };

  const filteredLapangan = lapangan.filter((lap) =>
    lap.nama_lapangan?.toLowerCase().includes(search.toLowerCase()),
  );

  const dataTampil = limit
    ? filteredLapangan.slice(0, limit)
    : filteredLapangan;

  console.log("LAPANGAN:", lapangan);

  return (
    <Row className="mt-4">
      {dataTampil.length > 0 ? (
        dataTampil.map((lap) => (
          <Col lg={3} md={4} sm={6} key={lap.id} className="mb-4">
            <Card className="lapangan-card h-100">
              <Card.Img variant="top" src={lap.url} className="lapangan-img" />

              <Card.Body className="d-flex flex-column">
                <div className="location-text">
                  <FaLocationDot size={12} />
                  <span>
                    {provinces.length === 0 ||
                      regencies.length === 0 ||
                      districts.length === 0 ? (
                      "Loading lokasi..."
                    ) : (
                      <>
                        {getName(provinces, lap.provinsi_id)},{" "}
                        {getName(regencies, lap.kota_id)}
                      </>
                    )}
                  </span>
                </div>

                <Card.Title className="mt-1">{lap.nama_lapangan}</Card.Title>

                <div className="address-text">{lap.alamat}</div>

                <div className="harga">
                  Rp {Number(lap.harga).toLocaleString("id-ID")} / jam
                </div>

                <Button
                  variant="success"
                  onClick={() => navigate(`/booking/${lap.id}`)}
                >
                  Booking Sekarang
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))
      ) : (
        <p className="text-center mt-5">Lapangan tidak ditemukan</p>
      )}
    </Row>
  );
};

export default CardLapangan;
