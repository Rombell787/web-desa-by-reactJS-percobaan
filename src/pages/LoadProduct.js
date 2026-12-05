import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#aa00ff"];

const YourPieChartSection = ({ muatan }) => {

  const dataPieState = [
    { name: "Pertanian", value: muatan.pertanian },
    { name: "Perikanan", value: muatan.perikanan },
    { name: "Peternakan", value: muatan.peternakan },
    { name: "Perkebunan", value: muatan.perkebunan },
    { name: "Pertambangan", value: muatan.pertambangan },
  ];

  return (
    <Card className="shadow-sm p-3 h-100" style={glassCard}>
              <h5 className="fw-bold mb-3">Komposisi Produk Dimiliki</h5>
              <Row>
                <Col md={6}>
                  <div style={{ width: "100%", height: 250 }}>
                    <ResponsiveContainer>
                      <PieChart>
                        <Pie
                          data={dataPieState}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          outerRadius={90}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        >
                          {dataPieState.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => `${value} kg`} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </Col>
                <Col md={6}>
                  <div style={{ maxHeight: "200px", overflowY: "auto" }}>
                    <ul className="list-group mb-0">
                      {dataPieState.map((p, i) => (
                        <li key={i} className="list-group-item d-flex justify-content-between align-items-center" style={{ background: "rgba(255,255,255,0.05)", color: "white", border: "1px solid rgba(255,255,255,0.1)" }}>
                          <div><strong>{p.name}</strong><br /><small>Kategori: Pertanian</small></div>
                          <span className="badge bg-primary rounded-pill">{p.value} kg</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Col>
              </Row>
            </Card>
  );
};

export default YourPieChartSection;
