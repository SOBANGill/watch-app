import React, { useState } from 'react';
import SwicthingItemTab from './SwicthingItemTab';
import { Link } from 'react-router-dom';

const data = {
  smart: [
    { name: 'Apple Watch Series 9', img: '/AppleWatch9.png', price: 400, color: 'Space Gray', description: 'Advanced health tracking and always-on display.' },
    { name: 'Samsung Galaxy Watch 6', img: '/GalaxyWatch6.png', price: 350, color: 'Black', description: 'Smart design with fitness and sleep tracking.' },
    { name: 'Fitbit Versa 4', img: '/FitbitVersa4.png', price: 250, color: 'Pink', description: 'All-day activity tracking with modern design.' },
    { name: 'Garmin Venu 2', img: '/png02.png', price: 380, color: 'Blue', description: 'High-end GPS smartwatch with AMOLED display.' },
    { name: 'Fossil Gen 6', img: '/FossilGen.png', price: 300, color: 'Brown', description: 'Fashion-forward smartwatch powered by Wear OS.' },
    { name: 'Amazfit GTS 4', img: '/AmazfitGTS4.png', price: 180, color: 'Gold', description: 'Ultra-slim design with long battery life.' },
    { name: 'OnePlus Watch 2', img: '/OnePlusWatch2.png', price: 220, color: 'Silver', description: 'Fast charging and vibrant AMOLED screen.' },
    { name: 'Realme Watch 3 Pro', img: '/RealmeWatch.png', price: 100, color: 'Grey', description: 'Affordable smartwatch with GPS and calling features.' },
    { name: 'Noise ColorFit Pro 5', img: '/NoiseWatch.png', price: 110, color: 'Black', description: 'Budget-friendly smartwatch with AMOLED display and Bluetooth calling.' }
  ]
};

const SmartWatch = () => {
  const [category,setCategory] = useState('smart');

  const toINR = (usd) => `₹${(usd * 83).toLocaleString('en-IN')}`;

  return (
    <div className="container-fluid pb-5 bg-white smart-watch">
      {/* Hero Banner */}
      <section className="headingSection position-relative w-100" style={{ height: '150px', overflow: 'hidden' }}>
        <img
          src="SmartWatchHeading.jpg"
          alt="Smart Watches Banner"
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ objectFit: 'cover', objectPosition: 'center', zIndex: 0 }}
        />
        <div
          className="position-relative text-white fw-bold d-flex flex-column justify-content-center align-items-center"
          style={{ height: '100%', zIndex: 1, background: 'rgba(0, 0, 0, 0.4)', fontSize: '2.5rem' }}
        >
          Explore Smart Watches
        </div>
      </section>

      {/* Responsive Layout */}
      <div className="row mt-5 gx-4 gy-5">
        <SwicthingItemTab />
        
          {/* Sidebar */}
        <aside className="col-12 col-lg-3">
          <div className="p-3 border shadow-sm bg-light sticky-top" style={{ top: '100px',zIndex:0 }}>
            <h5>Filter Watches</h5>
            <hr />
            <div className="mb-3">
              <label className="form-label">Price Range (₹)</label>
              <input type="range" className="form-range" min="1000" max="500000" />
            </div>
            <div className="mb-3">
              <label className="form-label">Gender</label>
              <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value.toLowerCase())}>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="kids">Kids</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Strap Color</label>
              <input type="text" className="form-control" placeholder="e.g., Black" />
            </div>
            <div className="mb-3">
              <label className="form-label">Strap Material</label>
              <select className="form-select">
                <option>All</option>
                <option>Leather</option>
                <option>Metal</option>
                <option>Rubber</option>
                <option>Nylon</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Discount</label>
              <select className="form-select">
                <option>None</option>
                <option>10% or more</option>
                <option>20% or more</option>
                <option>50% or more</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Product Cards Section */}
        <div className="col-12 col-lg-9 p-4 mt-4">
          <div className="row g-3">
            {data[category].map((watch, idx) => (
              <div key={idx} className="col-12 col-sm-6 col-md-4 col-lg-4 col-xl-3">
                <div className="card shadow-sm border-0 h-100" style={{ fontSize: '1rem' }}>
                  <img
                    src={watch.img}
                    alt={watch.name}
                    className="card-img-top pt-4"
                    style={{ height: '170px', objectFit: 'contain' }}
                  />
                  <div className="text-center fw-semibold mt-2">{watch.name}</div>
                  <div className="card-body py-2 px-3">
                    <p
                      className="text-muted text-center mb-2"
                      style={{
                        height: '3.5em',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        fontSize: '0.75rem',
                      }}
                    >
                      {watch.description}
                    </p>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="badge bg-success">{toINR(watch.price)}</span>
                      <div className="d-flex align-items-center">
                        <span
                          className="me-1 rounded-circle border"
                          style={{
                            width: '12px',
                            height: '12px',
                            backgroundColor: watch.color.toLowerCase(),
                          }}
                        ></span>
                        <span className="text-muted">{watch.color}</span>
                      </div>
                    </div>
                    <div className="d-flex gap-1">
                         <button className="btn btn-sm btn-dark w-50 py-1">Add</button><Link
                                              to="/view"
                                              state={{
                                                watch,
                                                related: data[category].filter(w => w.name !== watch.name)
                                              }}
                                              className="w-50"
                                            >
                                              <button className="btn btn-sm btn-outline-dark w-100 py-1">
                                                View
                                              </button>
                                            </Link>
                      
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartWatch;
