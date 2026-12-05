import React, { useState } from "react";
import { Card, Container, Row, Col, Form, Button, Alert, Navbar } from "react-bootstrap";
import { motion } from "framer-motion";

import { useNavigate } from "react-router-dom";

import "../style/landingpage.css"


// Dummy database desa
const desaList = [
    { id: 1, name: "Desa Merapi" },
    { id: 2, name: "Desa Banyuwangi" },
    { id: 3, name: "Desa Ciburial" },
];

const Trending = () => {

    const [search, setSearch] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        setError("");

        const desa = desaList.find(
            (d) => d.name.toLowerCase() === search.toLowerCase()
        );

        if (desa) {
            navigate(`/dashboard/${desa.id}`);
        } else {
            setError("Desa tidak ditemukan. Silakan buat desa baru!");
        }
    };
    
    return (
        <div className="scroll-box">
            <Container>
                <div className="mb-4">
                    <Navbar.Brand className="text-light my-4 ">TRENDING</Navbar.Brand>
                </div>

                {/* Search Form */}
                <Form onSubmit={handleSearch} className="mb-4">
                    <Form.Group controlId="searchDesa">
                        <Form.Label className="text-white">Cari Desa</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Masukkan nama desa"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </Form.Group>
                    <Button type="submit" className="mt-2 btn-search btn-dark">
                        Cari
                    </Button>
                </Form>
                {error && <Alert variant="danger">{error}</Alert>}

                {/* Trending Desa Cards */}
                <Row>
                    {desaList.map((desa) => (
                        <Col md={4} key={desa.id} className="mb-4">
                            <Card>
                                <Card.Body>
                                    <Card.Title>{desa.name}</Card.Title>
                                    <Card.Text>
                                        Deskripsi singkat tentang {desa.name}.
                                    </Card.Text>
                                    <div className='introButton  mt-2'>
                                        <motion.button className="motionButton"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            transition={{ type: "spring", stiffness: 300 }}
                                            onClick={() => navigate("/dashboard/" + desa.id)}
                                        >
                                            Masuk
                                        </motion.button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </div>
    );
};

export default Trending;
