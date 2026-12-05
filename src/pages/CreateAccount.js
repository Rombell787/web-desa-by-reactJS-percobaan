import React, { useState } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const CreateAccount = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    nomorKK: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.fullName || !formData.email || !formData.nomorKK || !formData.password || !formData.confirmPassword) {
      setError("Semua field wajib diisi.");
      return;
    }

    if (!formData.email.includes("@")) {
      setError("Email harus mengandung '@'.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Password dan konfirmasi password tidak sama.");
      return;
    }

    try {
      const response = await fetch("/api/user/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          email: formData.email,
          nomorKK: formData.nomorKK,
          password: formData.password,
        }),
      });

      if (response.ok) {
        setSuccess("Akun berhasil dibuat!");
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      } else {
        const errorData = await response.json();
        setError(errorData.message || "Gagal membuat akun.");
      }
    } catch (err) {
      setError("Terjadi kesalahan saat membuat akun.");
    }
  };

  return (
    <Container style={{ maxWidth: "500px", marginTop: "50px", padding: "30px", borderRadius: "12px", backdropFilter: "blur(10px)", backgroundColor: "rgba(255, 255, 255, 0.1)", color: "white" }}>
      <h2 className="text-center mb-4">Buat Akun</h2>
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
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Masukkan password" name="password" value={formData.password} onChange={handleChange} />
        </Form.Group>

        <Form.Group className="mb-3" controlId="confirmPassword">
          <Form.Label>Konfirmasi Password</Form.Label>
          <Form.Control type="password" placeholder="Masukkan ulang password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} style={{ borderColor: "greenyellow" }} />
        </Form.Group>

        <Button type="submit" className="w-100" style={{ padding: "10px", borderRadius: "8px", backgroundColor: "#28a745", border: "none" }}>
          Buat Akun
        </Button>
      </Form>
    </Container>
  );
};

export default CreateAccount;
