import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { Row, Col } from "react-bootstrap";

const COLORS = ["#0af451ff", "#00C49F", "#FFBB28", "#FFA500", "#FF4500"];

const KomposisiProduk = () => {
  const [produk, setProduk] = useState([]);

  useEffect(() => {
    fetchProduk();
  }, []);

  const fetchProduk = async () => {
    try {
      const response = await fetch("/api/produk");
      if (response.ok) {
        const data = await response.json();
        setProduk(data);
      }
    } catch (err) {
      console.error("Failed to fetch produk for komposisi");
    }
  };

  const dataPieState = Object.values(
    produk.reduce((acc, item) => {
      if (!acc[item.barang]) acc[item.barang] = { barang: item.barang, kategori: item.kategori, netto: 0 };
      acc[item.barang].netto += Number(item.jumlah);
      return acc;
    }, {})
  );

  return (
    <Row>
      <Col md={6}>
        <div style={{ width: "100%", height: 250 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={dataPieState}
                dataKey="netto"
                nameKey="barang"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {dataPieState.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(netto) => `${netto} kg`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </Col>
      <Col md={6}>
        <div style={{ maxHeight: "200px", overflowY: "auto" }}>
          <ul className="list-group mb-0">
            {dataPieState.map((p, i) => (
              <li
                key={i}
                className="list-group-item d-flex justify-content-between align-items-center"
                style={{ background: "rgba(255,255,255,0.05)", color: "white", border: "1px solid rgba(255,255,255,0.1)" }}
              >
                <div>
                  <strong>{p.barang}</strong>
                  <br />
                  <small>Kategori: {p.kategori}</small>
                </div>
                <span className="badge bg-primary rounded-pill">{p.netto} kg</span>
              </li>
            ))}
          </ul>
        </div>
      </Col>
    </Row>
  );
};

export default KomposisiProduk;