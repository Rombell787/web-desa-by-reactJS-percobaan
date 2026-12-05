import { useState, useEffect } from "react";
import { ProgressBar } from "react-bootstrap";

const COLORS = {
  pertanian: "#4CAF50",
  perikanan: "#2196F3",
  peternakan: "#FF9800",
  perkebunan: "#9C27B0",
  pertambangan: "#795548",
};

const MAX_KG = 1000;

const MuatanBar = () => {
  const [muatan, setMuatan] = useState({
    pertanian: 0,
    perikanan: 0,
    peternakan: 0,
    perkebunan: 0,
    pertambangan: 0,
  });

  useEffect(() => {
    fetchProduk();
  }, []);

  const fetchProduk = async () => {
    try {
      const response = await fetch("/api/produk");
      if (response.ok) {
        const data = await response.json();
        const newMuatan = {
          pertanian: 0,
          perikanan: 0,
          peternakan: 0,
          perkebunan: 0,
          pertambangan: 0,
        };
        data.forEach(p => {
          if (newMuatan.hasOwnProperty(p.kategori)) {
            newMuatan[p.kategori] += p.jumlah;
          }
        });
        setMuatan(newMuatan);
      }
    } catch (err) {
      console.error("Failed to fetch produk for muatan");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
      {Object.keys(muatan).map((kategori, index) => (
        <div key={index}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "3px" }}>
            <span style={{ color: "white", fontWeight: "bold" }}>{kategori}</span>
            <span style={{ color: "white", fontSize: "0.85rem" }}>
              {muatan[kategori]} / {MAX_KG} kg
            </span>
          </div>
          <ProgressBar style={{ height: "25px", backgroundColor: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: "8px" }}>
            <ProgressBar now={(muatan[kategori] / MAX_KG) * 100} style={{ backgroundColor: COLORS[kategori] }} />
          </ProgressBar>
        </div>
      ))}
    </div>
  );
};

export default MuatanBar;
