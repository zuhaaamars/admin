import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "./css/usertenagamedis.css";

const UserTenagaMedis = () => {
  const [dataTenagaMedis, setDataTenagaMedis] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // ==========================
  // GET DATA DARI BACKEND API
  // ==========================
  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/admin/tenagamedis")
      .then((res) => {
        if (res.data && res.data.data) {
          setDataTenagaMedis(res.data.data);
        }
      })
      .catch((err) => {
        console.error("Gagal mengambil data:", err);
      });
  }, []);

  // ==========================
  // FILTER / PENCARIAN
  // ==========================
  const filteredData = dataTenagaMedis.filter(
    (p) =>
      p.nama_dokter.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.nomor_wa.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ==========================
  // HAPUS DATA
  // ==========================
  const handleDelete = (id) => {
    if (!window.confirm("Yakin ingin menghapus user tenaga medis ini?")) return;

    axios
      .delete(`http://127.0.0.1:5000/admin/tenagamedis/${id}`)
      .then(() => {
        setDataTenagaMedis(dataTenagaMedis.filter((p) => p.id_konsultasi !== id));
      })
      .catch((err) => console.error("Gagal menghapus data:", err));
  };

  return (
    <div className="user-container">
      <h1 className="page-title">Manajemen User Tenaga Medis</h1>

      <div className="table-container">
        <div className="table-header">
          <h2>Data Tenaga Medis</h2>
          <input
            type="text"
            placeholder="Cari berdasarkan nama dokter"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Dokter</th>
              <th>Nomor WA</th>
              <th>Foto</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((p, index) => (
                <tr key={p.id_konsultasi}>
                  <td>{index + 1}</td>
                  <td>{p.nama_dokter}</td>
                  <td>{p.nomor_wa}</td>
                  <td>
                    {p.gambar ? (
                      <img
                        src={p.gambar}
                        alt="dokter"
                        style={{ width: "50px", borderRadius: "8px" }}
                      />
                    ) : (
                      "Tidak ada foto"
                    )}
                  </td>
                  <td>
                    <button className="btn lihat">Lihat</button>
                    <button
                      className="btn hapus"
                      onClick={() => handleDelete(p.id_konsultasi)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  Tidak ada data ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="next-button-container">
          <Link to="/userpasien" className="back-button">
            Kembali ke Pasien
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserTenagaMedis;
