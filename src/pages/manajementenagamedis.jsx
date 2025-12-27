import React, { useState, useEffect } from "react";
import axios from "axios";
import "./css/manajementenagamedis.css";

const UserTenagaMedis = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMedis, setSelectedMedis] = useState(null);
  const [dataMedis, setDataMedis] = useState([]);

  // GET DATA DARI BACKEND
  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/admin/tenagamedis/")   // <-- benar
      .then((res) => {
        if (res.data.status === "success") {
          const formatted = res.data.data.map((item) => ({
            id: item.id_konsultasi,
            nama_dokter: item.nama_dokter,
            gambar: item.gambar,
            nomor_wa: item.nomor_wa,
          }));
          setDataMedis(formatted);
        }
      })
      .catch((err) => console.log("Error:", err));
  }, []);

  const filteredMedis = dataMedis.filter((m) =>
    m.nama_dokter.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // DELETE DATA
  const handleDelete = (id) => {
    if (window.confirm("Yakin ingin menghapus data?")) {
      axios
        .delete(`http://127.0.0.1:5000/admin/tenagamedis/${id}`)  // <-- benar
        .then(() => {
          setDataMedis(dataMedis.filter((m) => m.id !== id));
        })
        .catch((err) => console.log(err));
    }
  };

  return (
    <div className="user-container">
      <h1 className="page-title">Manajemen Tenaga Medis</h1>

      {/* Search */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Cari nama dokter..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button className="search-button">Cari</button>
      </div>

      {/* TABEL BARU */}
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Nama Dokter</th>
              <th>Foto</th>
              <th>Nomor WA</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filteredMedis.length > 0 ? (
              filteredMedis.map((m) => (
                <tr key={m.id}>
                  <td>{m.nama_dokter}</td>
                  <td>
                    {m.gambar ? (
                      <img
                        src={`http://127.0.0.1:5000/uploads/${m.gambar}`}
                        alt="foto"
                        style={{ width: "60px", borderRadius: "8px" }}
                      />
                    ) : (
                      "Tidak ada foto"
                    )}
                  </td>
                  <td>{m.nomor_wa}</td>
                  <td>
                    <button className="btn lihat" onClick={() => setSelectedMedis(m)}>Lihat</button>
                    <button className="btn edit">Edit</button>
                    <button className="btn hapus" onClick={() => handleDelete(m.id)}>Hapus</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", color: "#777" }}>
                  Tidak ada data tenaga medis.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL DETAIL */}
      {selectedMedis && (
        <div className="modal-overlay" onClick={() => setSelectedMedis(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Detail Tenaga Medis</h2>

            <p><strong>Nama Dokter:</strong> {selectedMedis.nama_dokter}</p>
            <p><strong>Nomor WA:</strong> {selectedMedis.nomor_wa}</p>

            {selectedMedis.gambar && (
              <img
                src={`http://127.0.0.1:5000/uploads/${selectedMedis.gambar}`}
                alt="Foto Dokter"
                style={{ width: "150px", marginTop: "10px", borderRadius: "10px" }}
              />
            )}

            <button className="btn-tutup" onClick={() => setSelectedMedis(null)}>
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserTenagaMedis;