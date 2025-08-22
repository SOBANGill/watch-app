import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Products = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="container py-5 product">
      {/* Main Heading */}
      <h2 className="text-center mb-5 fw-bold" data-aos="fade-down">
        Explore Our Watch Collections
      </h2>

      {/* Watch Categories Grid */}
      <div className="row g-4">
        {/* Luxury Watches */}
        <div className="col-12 col-md-6 col-lg-4" data-aos="zoom-in">
          <Link to="/luxury-watch" className="text-decoration-none text-dark" target="top">
            <div className="p-4 shadow rounded text-center bg-light h-100">
              <img src="/png01.png" className="w-100" style={{ height: '150px', objectFit: 'contain' }} alt="Luxury Watches" />
              <h5 className="mb-3">Luxury Watches</h5>
              <p>Elegant designs with premium materials for timeless sophistication.</p>
            </div>
          </Link>
        </div>

        {/* Smart Watches */}
        <div className="col-12 col-md-6 col-lg-4" data-aos="zoom-in">
          <Link to="/smart-watch" className="text-decoration-none text-dark">
            <div className="p-4 shadow rounded text-center bg-light h-100">
              <img src="/png02.png" className="w-100" style={{ height: '150px', objectFit: 'contain' }} alt="Smart Watches" />
              <h5 className="mb-3">Smart Watches</h5>
              <p>Tech-savvy styles with fitness, notifications, and connectivity features.</p>
            </div>
          </Link>
        </div>

        {/* Sport Watches */}
        <div className="col-12 col-md-6 col-lg-4" data-aos="zoom-in">
          <Link to="/sports-watch" className="text-decoration-none text-dark">
            <div className="p-4 shadow rounded text-center bg-light h-100">
              <img src="/png03.png" className="w-100" style={{ height: '150px', objectFit: 'contain' }} alt="Sport Watches" />
              <h5 className="mb-3">Sport Watches</h5>
              <p>Built for performance with durability and water resistance.</p>
            </div>
          </Link>
        </div>

        {/* Classic Analog */}
        <div className="col-12 col-md-6 col-lg-4" data-aos="zoom-in">
          <Link to="/classic-watch" className="text-decoration-none text-dark">
            <div className="p-4 shadow rounded text-center bg-light h-100">
              <img src="/png04.png" className="w-100" style={{ height: '150px', objectFit: 'contain' }} alt="Classic Analog Watches" />
              <h5 className="mb-3">Classic Analog</h5>
              <p>Traditional craftsmanship with timeless analog movements.</p>
            </div>
          </Link>
        </div>

        {/* Digital Watches */}
        <div className="col-12 col-md-6 col-lg-4" data-aos="zoom-in">
          <Link to="/digital-watch" className="text-decoration-none text-dark">
            <div className="p-4 shadow rounded text-center bg-light h-100">
              <img src="/png05.png" className="w-100" style={{ height: '150px', objectFit: 'contain' }} alt="Digital Watches" />
              <h5 className="mb-3">Digital Watches</h5>
              <p>Modern display watches with easy-to-read interfaces and features.</p>
            </div>
          </Link>
        </div>

        {/* Kids Watches */}
        <div className="col-12 col-md-6 col-lg-4" data-aos="zoom-in">
          <Link to="/kids-watch" className="text-decoration-none text-dark">
            <div className="p-4 shadow rounded text-center bg-light h-100">
              <img src="/png06.png" className="w-100" style={{ height: '150px', objectFit: 'contain' }} alt="Kids Watches" />
              <h5 className="mb-3">Kids Watches</h5>
              <p>Fun, colorful, and durable watches perfect for children.</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Products;
