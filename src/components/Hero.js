import React, { useEffect, useState, useContext } from "react";
import "../styles/style.css";
import { LanguageContext } from "../context/LanguageContext";
import { useNavigate } from "react-router-dom";

// images
import img1 from "../assets/images/bg1.jpg";
import img2 from "../assets/images/bg2.jpg";
import img3 from "../assets/images/bg3.webp";
import img4 from "../assets/images/bg4.webp";

export default function Hero() {
  const images = [img1, img2, img3, img4];

  const [index, setIndex] = useState(0);
  const { lang } = useContext(LanguageContext);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
<div className="relative w-full mt-20 h-[calc(100vh-5rem)] overflow-hidden">
      {/* SLIDER */}

      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{
          width: `${images.length * 100}vw`,
          transform: `translateX(-${index * 100}vw)`,
        }}
      >

        {images.map((img, i) => (

          <div
            key={i}
            className="w-screen flex-shrink-0 relative"
          >

            <img
              src={img}
              alt={`Government Scheme ${i + 1}`}
              className="w-full h-full object-cover block"
            />

          </div>

        ))}

      </div>

      {/* DARK OVERLAY */}

      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent pointer-events-none">
      </div>

      {/* CONTENT */}

      <div className="absolute inset-0 flex items-center px-10">

        <div className="max-w-2xl text-white space-y-6">

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">

            Government Schemes
            <br />

            
          </h1>

          <p className="text-gray-200 text-lg">
            Find and apply for government schemes easily in one place.
          </p>

        </div>

      </div>

      {/* DOTS */}

      {/* DOTS */}

<div
  className="absolute bottom-6 left-1/2 -translate-x-1/2 flex z-20"
  style={{ gap: "6px" }}
>
  {images.map((_, i) => (
    <button
      key={i}
      onClick={() => setIndex(i)}
      style={{
        width: "10px",
        height: "10px",
        minWidth: "5px",
        minHeight: "5px",
        padding: 0,
        margin: 0,
        borderRadius: "50%",
        border: "none",
        cursor: "pointer",
        backgroundColor: i === index ? "#588fe2" : "rgba(255,255,255,0.6)",
      }}
    />
  ))}
</div>

    </div>
  );
}