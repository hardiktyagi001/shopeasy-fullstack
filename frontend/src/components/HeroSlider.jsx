import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const HeroSlider = () => {
  const navigate = useNavigate();

  const slides = [
    {
      id: 1,
      image: "/images/offer2.webp",
      title: "Home Essentials Bonanza",
      link: "/product/25",
      subtitle: "Flat 40% off on kitchen & decor",
    },
    {
      id: 2,
      image: "/images/offer1.webp",
      title: "Mega Electronics Sale",
      link: "product/11",
      subtitle: "Up to 50% off on gadgets",
    },
    {
      id: 3,
      image: "/images/offer3.webp",
      title: "New Launches!",
      link: "product/27",
      subtitle: "Flat 20% off on New Launches",
    },
    {
      id: 4,
      image: "/images/offer4.webp",
      title: "New Launches!",
      link: "product/26",
      subtitle: "Flat 20% off on New Launches",
    },
    {
      id: 5,
      image: "/images/offer5.jpg",
      link: "/category/kids",
      title: "Playtime Just Got Beter!",
      subtitle: "Flat 15% off on Kids Toys",
    },
  ];

  const [current, setCurrent] = useState(0);

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const handleClick = () => {
    const destination = slides[current].link;
    if (destination.startsWith("http")) {

      window.open(destination, "_blank_");
    } else {
      navigate(destination);
    }
  };

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  

  return (
    <div className="hero-slider" >
      <div 
        className="slides-container"
      style={{ transform: `translateX(-${current * 100}%)` }}
      >
      {slides.map((slide) => (
        <div
          key={slide.id}
          className="slide"
          style={{ backgroundImage: `url(${slide.image})`, cursor: slide.link ? "pointer": "default" }}
          onClick={() => handleClick(slide)}
        >
          <div className="overlay">
            <h2>{slide.title}</h2>
            <p>{slide.subtitle}</p>
          </div>
        </div>
      ))}
      </div>

      <button className="arrow left" onClick={prevSlide}>&#10094;</button>
      <button className="arrow right" onClick={nextSlide}>&#10095;</button>

      <div className="progress-container">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`progress-bar-item ${i === current ? "active" : ""}`}
            style={{ animationDuration: "5s" }}
            onClick={() => setCurrent(i)}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;