import React, { useEffect, useRef } from "react";
import Globe from "react-globe.gl";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useNavigate } from "react-router-dom";
import "./Geography.css";

export default function Geography() {
  const globeRef = useRef();
  const navigate = useNavigate();

  // 🌍 Auto-rotate globe
  useEffect(() => {
    const globe = globeRef.current;
    if (globe) {
      globe.controls().autoRotate = true;
      globe.controls().autoRotateSpeed = 0.7;
    }
  }, []);

  return (
    <div className="geo-container">
      {/* Header */}
      <h1 className="geo-title">🌍 Explore Geography</h1>
      <p className="geo-subtitle">
        Discover the beauty of Earth — from the vast universe to India’s landscapes.
      </p>

      {/* 3D Rotating Earth */}
      <div className="geo-earth-section">
        <h2 className="geo-section-title">🌐 Our Planet Earth</h2>
        <div className="geo-earth-wrapper">
          <Globe
            ref={globeRef}
            globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
            bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
            backgroundColor="rgba(0,0,0,0)"
            width={950}
            height={750}
          />
        </div>
      </div>

      {/* Live Map of India */}
      <div className="geo-map-section">
        <h2 className="geo-section-title">🗺️ Live Map of India</h2>
        <div className="geo-map-container">
          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={5}
            style={{ width: "100%", height: "100%", borderRadius: "20px" }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="© OpenStreetMap contributors"
            />
          </MapContainer>
        </div>
      </div>

      {/* Info Section */}
      <div className="geo-info-grid">
        {[
          { title: "Continents", desc: "Explore all seven continents of Earth." },
          { title: "Mountains", desc: "Learn about Earth's tallest and most famous mountains." },
          { title: "Oceans", desc: "Dive into the five great oceans of our planet." },
          { title: "Forests", desc: "Discover the lungs of the Earth — tropical and boreal forests." },
        ].map((item, i) => (
          <div key={i} className="geo-card">
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Back Button */}
      <button onClick={() => navigate(-1)} className="geo-back-btn">
        ← Back
      </button>
    </div>
  );
}
