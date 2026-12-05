import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const CreateDesa = ({ onCreate, handleClose, user }) => {
  const navigate = useNavigate();
  const [desa, setDesa] = useState({
    id: "",
    name: "",
    kodepos: "",
    alamat: "",
  });

  // Generate ID acak sederhana
  useEffect(() => {
    setDesa((prev) => ({ ...prev, id: crypto.randomUUID() }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDesa({ ...desa, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newDesa = {
      id: desa.id,
      name: desa.name,
      kodepos: desa.kodepos,
      alamat: desa.alamat,
      pembuat: user?.name ?? "Unknown", // aman meski user null
      anggota: [{ id: user?.id ?? "0", name: user?.name ?? "Guest" }], // user pembuat otomatis anggota
    };

    onCreate(newDesa);        // Kirim data ke parent
    handleClose();             // Tutup Offcanvas

    navigate(`/dashboard/desaDashboard/${desa.id}`, { state: { desa: newDesa } });
  };

  return (
    <div
      className="p-4 mx-auto mt-5"
      style={{
        backdropFilter: "blur(10px)",
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        borderRadius: "15px",
        boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
        color: "#fff",
        maxWidth: "400px",
      }}
    >
      <h2 className="text-2xl font-bold mb-6 text-center">Create Desa</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label>ID Desa</label>
          <input
            type="text"
            name="id"
            value={desa.id}
            readOnly
            style={{ width: "100%", padding: "10px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.3)", backgroundColor: "rgba(255,255,255,0.1)", color: "#fff" }}
          />
        </div>

        <div>
          <label>Nama Desa</label>
          <input
            type="text"
            name="name"
            value={desa.name}
            onChange={handleChange}
            placeholder="Masukkan nama desa"
            style={{ width: "100%", padding: "10px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.3)", backgroundColor: "rgba(255,255,255,0.1)", color: "#fff" }}
            required
          />
        </div>

        <div>
          <label>Kode Pos</label>
          <input
            type="text"
            name="kodepos"
            value={desa.kodepos}
            onChange={handleChange}
            placeholder="Masukkan kode pos"
            style={{ width: "100%", padding: "10px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.3)", backgroundColor: "rgba(255,255,255,0.1)", color: "#fff" }}
            required
          />
        </div>

        <div>
          <label>Alamat Lengkap</label>
          <textarea
            name="alamat"
            value={desa.alamat}
            onChange={handleChange}
            placeholder="Masukkan alamat lengkap"
            rows={3}
            style={{ width: "100%", padding: "10px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.3)", backgroundColor: "rgba(255,255,255,0.1)", color: "#fff", resize: "none" }}
            required
          />
        </div>

        <button type="submit" style={{ width: "100%", padding: "10px", borderRadius: "10px", border: "none", backgroundColor: "#4f46e5", color: "#fff", fontWeight: "600", cursor: "pointer" }}>
          Buat Desa
        </button>
      </form>
    </div>
  );
};

export default CreateDesa;
