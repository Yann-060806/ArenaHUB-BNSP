import React from "react";
import { useNavigate } from "react-router-dom";
import "./NotFound.css";

const NotFound = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  return (
    <div className="nf-wrapper">
      <div className="nf-bg-circle nf-circle-1" />
      <div className="nf-bg-circle nf-circle-2" />
      <div className="nf-bg-circle nf-circle-3" />

      <div className="nf-card">
        <div className="nf-ball-wrap">
          <span className="nf-ball">⚽</span>
        </div>

        <span className="nf-badge">Error 404</span>

        <h1 className="nf-code">404</h1>
        <h3 className="nf-title">Halaman Nyasar</h3>

        <div className="nf-divider" />

        <p className="nf-text">
          Sepertinya kamu masuk ke area yang tidak ada lapangannya.
          <br />
          Coba kembali ke halaman utama.
        </p>

        <div className="nf-actions">
          <button
            className="nf-btn-primary"
            onClick={() => navigate(token ? "/home" : "/")}
          >
            ← Kembali
          </button>
          <button
            className="nf-btn-secondary"
            onClick={() => navigate("/lapangan")}
          >
            Lihat Lapangan
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
