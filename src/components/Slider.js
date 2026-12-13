import React, { useState, useEffect } from "react";

const slides = [
  {
    title: "Scholarship Portal",
    desc: "Apply for scholarships easily",
    img: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
  },
  {
    title: "Farmer Schemes",
    desc: "Support for farmers",
    img: "https://cdn-icons-png.flaticon.com/512/1995/1995574.png"
  }
];

export default function Slider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider">
      <h2>{slides[index].title}</h2>
      <p>{slides[index].desc}</p>
      <img src={slides[index].img} alt="" />
    </div>
  );
}