import { useState, useEffect } from "react";
import "./CoverSlider.css";

const placeholderSlides = [
  { imagePath: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200" },
  { imagePath: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200" },
  { imagePath: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1200" },
];

export default function CoverSlider({ slides }) {
  const activeSlides = slides && slides.length > 0 ? slides : placeholderSlides;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % activeSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [activeSlides.length]);

  return (
    <div className="cover-slider">
      {activeSlides.map((slide, index) => (
        <div
          key={index}
          className={"cover-slide" + (index === current ? " active" : "")}
          style={{
            backgroundImage: "url(" + slide.imagePath + ")",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
      ))}
      <div className="cover-overlay"></div>
      <div className="cover-dots">
        {activeSlides.map((_, index) => (
          <span
            key={index}
            className={"cover-dot" + (index === current ? " active" : "")}
            onClick={() => setCurrent(index)}
          ></span>
        ))}
      </div>
    </div>
  );
}