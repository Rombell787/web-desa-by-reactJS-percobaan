import { useState } from "react";
import { Card, Button } from "react-bootstrap";

const LoadPack = () => {
  const [form, setForm] = useState({
    barang: "",
    jumlah: "",
    kategori: "pertanian",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    if (!form.barang || !form.jumlah) {
      alert("Nama barang dan jumlah harus diisi!");
      return;
    }

    // --- PERBAIKAN 1: Ambil Timestamp Saat Ini ---
    const timestampSaatIni = new Date().toISOString(); 
    
    // Validasi sederhana untuk jumlah
    const jumlahBarang = Number(form.jumlah);
    if (isNaN(jumlahBarang) || jumlahBarang <= 0) {
        alert("Jumlah harus berupa angka positif!");
        return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/produk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          barang: form.barang,
          kategori: form.kategori,
          jumlah: jumlahBarang, // Pastikan dikirim sebagai angka
          // --- PERBAIKAN 2: Tambahkan kolom timestamp ke payload ---
          // Ganti 'tanggal_masuk' dengan nama kolom yang sebenarnya di DB Anda
          tanggal: timestampSaatIni, 
        }),
      });
      
      if (response.ok) {
        alert("Produk berhasil ditambahkan!");
        setForm({ barang: "", jumlah: "", kategori: "pertanian", tanggal: "" });
        // Refresh lumbung if needed
      } else {
        // PERBAIKAN 3: Baca pesan error dari response jika ada
        const errorData = await response.json();
        alert(`Gagal menambahkan produk. Server Error: ${errorData.message || response.statusText}`);
      }
    } catch (err) {
      alert("Terjadi kesalahan koneksi saat mengirim data.");
      console.error("Fetch Error:", err);
    }
  };

  const glassCard = {
    background: "rgba(255, 255, 255, 0.1)",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    borderRadius: "20px",
    color: "white",
  };

  return (
    <div style={{ maxWidth: "600px" }}>
      <Card className="shadow-sm p-4" style={glassCard}>
        <h5 style={{ color: "white" }}>Tambah Barang Masuk</h5>

        <input
          className="form-control mb-2"
          name="barang"
          value={form.barang}
          placeholder="Nama Barang"
          onChange={handleChange}
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: 'white', border: 'none' }}
        />

        <input
          className="form-control mb-2"
          name="jumlah"
          type="number"
          value={form.jumlah}
          placeholder="Jumlah (kg)"
          onChange={handleChange}
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: 'white', border: 'none' }}
        />

        <select
          className="form-select mb-2"
          name="kategori"
          value={form.kategori}
          onChange={handleChange}
          // Tambahkan style untuk elemen select agar terlihat serasi dengan glass card
          style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)', color: 'white', border: 'none' }}
        >
          <option value="pertanian">Pertanian</option>
          <option value="perikanan">Perikanan</option>
          <option value="peternakan">Peternakan</option>
          <option value="perkebunan">Perkebunan</option>
          <option value="pertambangan">Pertambangan</option>
        </select>

        <Button onClick={submit} variant="success">Simpan</Button>
      </Card>
    </div>
  );
};

export default LoadPack;