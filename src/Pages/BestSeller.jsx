import React, { useEffect } from "react";

// ✅ Fixed import path (case-safe & production-safe)
// Change according to your actual folder/file location
// import { Button } from "";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaStar } from "react-icons/fa";

const bestSellers = [
  {
    id: 1,
    name: "Fossil Gen 6 Smartwatch",
    image: "/fossilBest.jpg",
    image2: "/fossilBest2.jpg",
    price: "₹24,495",
    description:
      "Stylish and connected smartwatch for everyday use. Includes heart rate and SpO2 tracking, fast charging, and Google Assistant.",
    extraInfo:
      "Merges traditional watch style with smart tech and a Snapdragon Wear 4100+ chip. Android and iOS compatible with 80% charge in 30 minutes.",
  },
  {
    id: 2,
    name: "Rolex Submariner",
    image: "/Rolex-Submeriner.jpg",
    image2: "/RolexBest2.jpg",
    price: "₹8,50,000",
    description:
      "Iconic diver’s watch with unmatched elegance. Built for deep-sea durability and timeless luxury styling.",
    extraInfo:
      "Crafted with Oystersteel, featuring a rotatable bezel and luminous markers. A symbol of prestige with 48-hour power reserve.",
  },
  {
    id: 3,
    name: "Apple Watch Series 9",
    image: "/Apple-WatchBest.jpg",
    image2: "/AppleWatchBest2.jpg",
    price: "₹45,900",
    description:
      "Advanced fitness tracking, bright display, and iPhone integration. Now with double-tap gesture and crash detection.",
    extraInfo:
      "Track ECG, oxygen, and sleep. Durable, swimproof design with S9 chip and personalized watch faces.",
  },
  {
    id: 4,
    name: "Casio G-Shock GA-2100",
    image: "/GshockBest.jpg",
    image2: "/GShockBest2.jpg",
    price: "₹7,995",
    description:
      "Slim, durable, and built for impact. The G-Shock GA-2100 is a rugged watch with a minimalist aesthetic.",
    extraInfo:
      "Carbon core guard, 200m water resistance, dual display, and 3-year battery life — all in a modern octagonal bezel.",
  },
];

const  BestSeller =()=> {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="container-fluid pt-0 bestContainer">
      {/* Heading Section */}
      <section
        className="headingSection position-relative w-100"
        style={{ height: "150px", overflow: "hidden" }}
        data-aos="fade-down"
      >
        <img
          src="/BestHeading.jpg"
          alt="Luxury Watches Banner"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            zIndex: 0,
          }}
        />
        <div
          className="position-relative text-white fw-bold d-flex flex-column justify-content-center align-items-center"
          style={{
            height: "100%",
            zIndex: 1,
            background: "rgba(0, 0, 0, 0.4)",
            fontSize: "3rem",
          }}
        >
          Best-Selling Watches for Every Style
        </div>
      </section>

      {
       
      bestSellers.map((watch, index) => (
        <div
          key={index}
          className="mb-5 border p-4 rounded shadow"
          data-aos="fade-up"
          data-aos-delay={index * 100}
        >
          <div
            className="text-bg-dark py-2 fs-3 mb-5 text-center"
            data-aos="zoom-in"
          >
            {watch.name.split(" ")[0]}
          </div>

          {/* First Row */}
          <div className="row align-items-center mb-4">
            <div className="col-md-6 ps-5" data-aos="fade-right">
              <h3 className="fw-bold fs-1">{watch.name}</h3>
              <p className="text-muted fs-6">{watch.description}</p>
              <div className="d-flex align-items-center mb-3">
                <span className="me-3 fw-semibold text-success">
                  Price {watch.price}
                </span>
                <span className="text-warning d-flex align-items-center">
                  <FaStar size={18} className="me-1" /> Rating 4.8
                </span>
              </div>
              <button className="rounded-pill px-4 py-2 text-sm fw-semibold">
                Buy Now
              </button>
            </div>
            <div className="col-md-6 text-center" data-aos="fade-left">
              <img
                src={watch.image}
                alt={watch.name}
                className="img-fluid rounded"
              />
            </div>
          </div>

          {/* Second Row */}
          <div className="row align-items-center">
            <div className="col-md-6 text-center" data-aos="fade-right">
              <img
                src={watch.image2}
                alt={`${watch.name} extra`}
                className="img-fluid rounded"
              />
            </div>
            <div className="col-md-6 ps-5" data-aos="fade-left">
              <h5 className="fw-semibold">{watch.name}</h5>
              <p className="text-muted">{watch.extraInfo}</p>
              <p className="text-muted fs-6 mt-3">{watch.description}</p>
              <div className="d-flex align-items-center mb-3">
                <span className="me-3 fw-semibold text-success">
                  Price {watch.price}
                </span>
                <span className="text-warning d-flex align-items-center">
                  <FaStar size={18} className="me-1" /> Rating 4.8
                </span>
              </div>
              <button className="rounded-pill px-4 py-2 text-sm fw-semibold">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BestSeller
