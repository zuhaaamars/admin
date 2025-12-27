import React, { useState, useEffect } from "react";
import axios from "axios";
import "./css/manajemenfaskes.css";

// API YANG BENAR
const API_URL = "http://localhost:5000/admin/faskes";
const UPLOADS_URL = "http://localhost:5000/uploads/";

const ManajemenFaskes = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFaskes, setSelectedFaskes] = useState(null);
  const [dataFaskes, setDataFaskes] = useState([]);

  // ===== TAMBAH FASKES (STATE BARU) =====
  const [showTambah, setShowTambah] = useState(false);
  const [namaRs, setNamaRs] = useState("");
  const [mapsUrl, setMapsUrl] = useState("");
  const [gambar, setGambar] = useState(null);

  // ========================
  // GET DATA FASKES
  // ========================
  const fetchFaskes = async () => {
    try {
      const res = await axios.get(`${API_URL}/`);
      setDataFaskes(res.data.data);
    } catch (err) {
      console.error("Gagal fetch faskes:", err);
    }
  };

  useEffect(() => {
    fetchFaskes();
  }, []);

  // ========================
  // DELETE DATA
  // ========================
  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus data ini?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchFaskes();
      alert("Data berhasil dihapus!");
    } catch (err) {
      console.error("Gagal hapus:", err);
      alert("Gagal menghapus data");
    }
  };

  // ========================
  // TAMBAH DATA
  // ========================
  const handleTambah = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("nama_rs", namaRs);
    formData.append("maps_url", mapsUrl);
    formData.append("gambar", gambar);

    try {
      await axios.post(`${API_URL}/`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Faskes berhasil ditambahkan");
      setShowTambah(false);
      setNamaRs("");
      setMapsUrl("");
      setGambar(null);
      fetchFaskes();
    } catch (err) {
      console.error("Gagal tambah:", err);
      alert("Gagal menambah faskes");
    }
  };

  const filteredFaskes = dataFaskes.filter((f) =>
    f.nama_rs.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="faskes-container">
      <h1 className="page-title">Manajemen Fasilitas Kesehatan</h1>

      {/* Search */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Cari nama rumah sakit..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button className="search-button">Cari</button>
      </div>

      {/* Table */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama RS</th>
              <th>Gambar</th>
              <th>Maps URL</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredFaskes.length > 0 ? (
              filteredFaskes.map((f, index) => (
                <tr key={f.id_rujukan}>
                  <td>{index + 1}</td>
                  <td>{f.nama_rs}</td>
                  <td>
                    <img
                      src={UPLOADS_URL + f.gambar}
                      alt="rs"
                      style={{ width: "80px", borderRadius: "8px" }}
                    />
                  </td>
                  <td>
                    <a href={f.maps_url} target="_blank" rel="noreferrer">
                      Buka Maps
                    </a>
                  </td>
                  <td>
                    <button
                      className="btn lihat"
                      onClick={() => setSelectedFaskes(f)}
                    >
                      Lihat
                    </button>
                    <button
                      className="btn hapus"
                      onClick={() => handleDelete(f.id_rujukan)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", color: "#777" }}>
                  Tidak ada data ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* BUTTON TAMBAH (DI BAWAH TABEL) */}
      <div style={{ marginTop: "20px", textAlign: "right" }}>
        <button className="btn tambah" onClick={() => setShowTambah(true)}>
          + Tambah Faskes
        </button>
      </div>

      {/* MODAL DETAIL */}
      {selectedFaskes && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Detail Fasilitas Kesehatan</h2>

            <p>
              <strong>Nama Rumah Sakit:</strong> {selectedFaskes.nama_rs}
            </p>

            <p>
              <strong>Maps URL:</strong>{" "}
              <a
                href={selectedFaskes.maps_url}
                target="_blank"
                rel="noreferrer"
              >
                Buka Google Maps
              </a>
            </p>

            <img
              src={UPLOADS_URL + selectedFaskes.gambar}
              alt="detail"
              style={{ width: "200px", borderRadius: "12px" }}
            />

            <button
              className="btn batal"
              onClick={() => setSelectedFaskes(null)}
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* MODAL TAMBAH */}
      {showTambah && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Tambah Fasilitas Kesehatan</h2>

            <form onSubmit={handleTambah}>
              <input
                type="text"
                placeholder="Nama Rumah Sakit"
                value={namaRs}
                onChange={(e) => setNamaRs(e.target.value)}
                required
              />

              <input
                type="text"
                placeholder="Google Maps URL"
                value={mapsUrl}
                onChange={(e) => setMapsUrl(e.target.value)}
                required
              />

              <input
                type="file"
                onChange={(e) => setGambar(e.target.files[0])}
                required
              />

              <div style={{ marginTop: "15px", textAlign: "right" }}>
                <button type="submit" className="btn simpan">
                  Simpan
                </button>
                <button
                  type="button"
                  className="btn batal"
                  onClick={() => setShowTambah(false)}
                >
                  Batal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManajemenFaskes;
