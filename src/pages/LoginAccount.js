import React, { useState } from "react";
import { Container, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const LoginAccount = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.email || !formData.password) {
      setError("Email dan password wajib diisi.");
      return;
    }

    try {
      const response = await fetch("/api/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      if (response.ok) {
        const user = await response.json();
        setSuccess("Login berhasil!");
        setTimeout(() => {
          navigate("/dashboard/userDashboard/" + user.email, { state: { user } });
        }, 500);
      } else {
        const errorData = await response.json();
        setError(errorData.message || "Email atau password salah.");
      }
    } catch (err) {
      setError("Terjadi kesalahan saat login.");
    }
  };

  return (
    <Container style={{ maxWidth: "400px", marginTop: "80px", padding: "30px", borderRadius: "12px", backdropFilter: "blur(10px)", backgroundColor: "rgba(255, 255, 255, 0.1)", color: "white" }}>
      <h2 className="text-center mb-4">Login</h2>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="email">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="Masukkan email" name="email" value={formData.email} onChange={handleChange} style={{ borderColor: "greenyellow" }} />
        </Form.Group>

        <Form.Group className="mb-3" controlId="password">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="Masukkan password" name="password" value={formData.password} onChange={handleChange} style={{ borderColor: "greenyellow" }} />
        </Form.Group>

        <Button variant="primary" type="submit" className="w-100" style={{ padding: "10px", borderRadius: "8px", backgroundColor: "#28a745", border: "none" }}>
          Masuk
        </Button>
      </Form>
    </Container>
  );
};

export default LoginAccount;
