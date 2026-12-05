import React, { useState, useEffect } from "react";
import { Container, Form, Button, Alert, Card } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";

const EditProfil = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = location.state?.user || {};

  const [formData, setFormData] = useState({
    fullName: user.fullName || "",
    email: user.email || "",
    nomorKK: user.nomorKK || "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.fullName || !formData.email || !formData.nomorKK) {
      setError("Nama lengkap, email, dan nomor KK wajib diisi.");
      return;
    }

    if (formData.password && formData.password !== formData.confirmPassword) {
      setError("Password dan konfirmasi password tidak sama.");
      return;
    }

    try {
      const response = await fetch(`/api/user/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: user.id,
          fullName: formData.fullName,
          email: formData.email,
          nomorKK: formData.nomorKK,
          password: formData.password || undefined,
        }),
      });

      if (response.ok) {
        setSuccess("Profil berhasil diperbarui!");
        setTimeout(() => {
          navigate("/dashboard/userDashboard/" + user.email, { state: { user: { ...user, ...formData } } });
        }, 1000);
      } else {
        const errorData = await response.json();
        setError(errorData.message || "Gagal memperbarui profil.");
      }
    } catch (err) {
      setError("Terjadi kesalahan saat memperbarui profil.");
    }
  };

  return (
    <Container style={{ maxWidth: "600px", marginTop: "80px", padding: "30px", borderRadius: "12px", backdropFilter: "blur(10px)", backgroundColor: "rgba(255, 255, 255, 0.1)", color: "white" }}>
      <h2 className="text-center mb-4">Edit Profil</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="fullName">
          <Form.Label>Nama Lengkap</Form.Label>
          <Form.Control type="text" placeholder="Masukkan nama lengkap" name="fullName" value={formData.fullName} onChange={handleChange} style={{ borderColor: "greenyellow" }} />
        </Form.Group>

        <Form.Group className="mb-3" controlId="email">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="Masukkan email" name="email" value={formData.email} onChange={handleChange} style={{ borderColor: "greenyellow" }} />
        </Form.Group>

        <Form.Group className="mb-3" controlId="nomorKK">
          <Form.Label>Nomor KK</Form.Label>
          <Form.Control type="text" placeholder="Masukkan nomor KK" name="nomorKK" value={formData.nomorKK} onChange={handleChange} style={{ borderColor: "greenyellow" }} />
        </Form.Group>

        <Form.Group className="mb-3" controlId="password">
          <Form.Label>Password Baru (Opsional)</Form.Label>
          <Form.Control type="password" placeholder="Masukkan password baru" name="password" value={formData.password} onChange={handleChange} style={{ borderColor: "greenyellow" }} />
        </Form.Group>

        <Form.Group className="mb-3" controlId="confirmPassword">
          <Form.Label>Konfirmasi Password Baru</Form.Label>
          <Form.Control type="password" placeholder="Konfirmasi password baru" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} style={{ borderColor: "greenyellow" }} />
        </Form.Group>

        <Button variant="primary" type="submit" className="w-100" style={{ backgroundColor: "greenyellow", borderColor: "greenyellow" }}>
          Simpan Perubahan
        </Button>
      </Form>
    </Container>
  );
};

export default EditProfil;