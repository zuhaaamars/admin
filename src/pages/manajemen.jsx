import React, { useState, useEffect } from "react";
import axios from "axios";
import "./css/manajemen.css";

const Manajemendata = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPasien, setSelectedPasien] = useState(null);

  const [dataPasien, setDataPasien] = useState([]);

  // ======================================
  // 🔥 FETCH DATA DARI BACKEND FLASK
  // ======================================
  useEffect(() => {
    axios
      .get("http://localhost:5000/admin/users") // SESUAIKAN DENGAN ROUTE FLASK
      .then((response) => {
        console.log("DATA DATABASE:", response.data);

        const converted = response.data.map((u) => ({
          id: u.id,
          nama: u.nama,
          email: u.email,
          password: u.password,
          foto: u.foto || null,
        }));

        setDataPasien(converted);
      })
      .catch((err) => console.error("Gagal mengambil data:", err));
  }, []);

  const filteredPasien = dataPasien.filter((p) =>
    p.nama.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm("Yakin ingin menghapus user ini?")) {
      setDataPasien(dataPasien.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="user-container">
      <h1 className="page-title">Manajemen Data User</h1>

      {/* Pencarian */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Cari nama user..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button className="search-button">Cari</button>
      </div>

      {/* TABLE */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nama</th>
              <th>Email</th>
              <th>Password</th>
              <th>Foto</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {filteredPasien.length > 0 ? (
              filteredPasien.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.nama}</td>
                  <td>{p.email}</td>
                  <td>{p.password}</td>

                  <td>
                    {p.foto ? (
                      <img
                        src={`http://localhost:5000/uploads/${p.foto}`}
                        alt="foto user"
                        style={{ width: "45px", height: "45px", borderRadius: "50%" }}
                      />
                    ) : (
                      <span style={{ color: "#777" }}>Tidak Ada</span>
                    )}
                  </td>

                  <td>
                    <button
                      className="btn lihat"
                      onClick={() => setSelectedPasien(p)}
                    >
                      Lihat
                    </button>

                    <button
                      className="btn hapus"
                      onClick={() => handleDelete(p.id)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: "center", color: "#777" }}>
                  Tidak ada user ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>

      </div>

      {/* MODAL DETAIL */}
      {selectedPasien && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Detail User</h2>

            <p><strong>ID:</strong> {selectedPasien.id}</p>
            <p><strong>Nama:</strong> {selectedPasien.nama}</p>
            <p><strong>Email:</strong> {selectedPasien.email}</p>
            <p><strong>Password:</strong> {selectedPasien.password}</p>

            <p>
              <strong>Foto:</strong><br />
              {selectedPasien.foto ? (
                <img
                  src={`http://localhost:5000/uploads/${selectedPasien.foto}`}
                  alt="foto"
                  style={{ width: "120px", borderRadius: "10px" }}
                />
              ) : (
                "Tidak ada foto"
              )}
            </p>

            <div className="modal-buttons">
              <button
                className="btn batal"
                onClick={() => setSelectedPasien(null)}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Manajemendata;
